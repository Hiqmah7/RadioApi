const Station = require("../models/Station");
const redisClient = require("../config/redis");
const stationSchema = require("../validators/stationValidator");
const clearCache = require("../utils/cacheInvalidation");
const axios = require("axios");

exports.getStations = async (req, res) => {
  const {
    page = 1,
    limit = 20,
    name,
    nameExact,
    country,
    countryExact,
    countrycode,
    state,
    stateExact,
    language,
    languageExact,
    tag,
    tagExact,
    tagList,
    codec,
    bitrateMin,
    bitrateMax,
    has_geo_info,
    has_extended_info,
    is_https,
    geo_lat,
    geo_long,
    geo_distance,
    order = "name",
    reverse = "false",
    hidebroken = "false"
  } = req.query;

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const skip = (pageNum - 1) * limitNum;

  // Build Query
  const query = {};
  if (nameExact) query.name = nameExact;
  else if (name) query.name = new RegExp(name, "i");

  if (countryExact) query.country = countryExact;
  else if (country) query.country = new RegExp(country, "i");

  if (countrycode) query.countrycode = countrycode.toUpperCase();

  if (stateExact) query.state = stateExact;
  else if (state) query.state = new RegExp(state, "i");

  if (languageExact) query.language = languageExact;
  else if (language) query.language = new RegExp(language, "i");

  if (tagExact) query.tags = new RegExp(`(^|,)${tagExact}(,|$)`, "i");
  else if (tag) query.tags = new RegExp(tag, "i");
  else if (tagList) {
    const tags = tagList.split(",").map(t => t.trim());
    query.tags = { $all: tags.map(t => new RegExp(t, "i")) };
  }

  if (codec) query.codec = codec;
  if (bitrateMin || bitrateMax) {
    query.bitrate = {};
    if (bitrateMin) query.bitrate.$gte = parseInt(bitrateMin);
    if (bitrateMax) query.bitrate.$lte = parseInt(bitrateMax);
  }

  if (has_geo_info !== undefined) query.has_geo_info = has_geo_info === "true";
  if (has_extended_info !== undefined) query.has_extended_info = has_extended_info === "true";
  if (is_https !== undefined) query.is_https = is_https === "true";
  if (hidebroken === "true") query.lastcheckok = 1;

  if (geo_lat && geo_long && geo_distance) {
    // Basic bounding box for geo distance search
    const lat = parseFloat(geo_lat);
    const lon = parseFloat(geo_long);
    const dist = parseFloat(geo_distance) / 111; // Approx 111km per degree
    query.geo_lat = { $gte: lat - dist, $lte: lat + dist };
    query.geo_long = { $gte: lon - dist, $lte: lon + dist };
  }

  const sort = {};
  sort[order] = reverse === "true" ? -1 : 1;

  const cacheKey = `stations_${JSON.stringify(req.query)}`;

  try {
    const cached = await redisClient.get(cacheKey);
    if (cached) return res.json(JSON.parse(cached));
  } catch (err) {
    console.warn("Redis GET failed, proceeding without cache:", err.message);
  }

  try {
    let totalCount = await Station.countDocuments();
    if (totalCount === 0) {
      console.log("Database is empty, fetching from external API...");
      const response = await axios.get(process.env.RADIO_API_URL);
      const stationsData = response.data.map(s => ({
        name: s.name,
        url: s.url_resolved || s.url,
        country: s.country,
        countrycode: s.countrycode,
        state: s.state,
        language: s.language,
        tags: s.tags,
        favicon: s.favicon,
        codec: s.codec,
        bitrate: s.bitrate,
        has_geo_info: s.has_geo_info === 1,
        has_extended_info: s.has_extended_info === 1,
        is_https: (s.url_resolved || s.url).startsWith("https"),
        geo_lat: s.geo_lat,
        geo_long: s.geo_long,
        lastcheckok: s.lastcheckok
      }));
      await Station.insertMany(stationsData);
    }

    const stations = await Station.find(query).sort(sort).skip(skip).limit(limitNum);
    const total = await Station.countDocuments(query);

    const result = { 
      success: true,
      page: pageNum, 
      limit: limitNum,
      total, 
      totalPages: Math.ceil(total / limitNum), 
      data: stations 
    };

    try {
      await redisClient.set(cacheKey, JSON.stringify(result), { EX: 60 });
    } catch (err) {
      console.warn("Redis SET failed, cache not updated:", err.message);
    }

    res.json(result);
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.createStation = async (req, res) => {
  const { error } = stationSchema.validate(req.body);
  if (error) return res.status(400).json({ success: false, message: "Validation failed", error: error.details[0].message });

  try {
    const station = new Station(req.body);
    await station.save();
    await clearCache();
    res.json({ success: true, message: "Station created", data: station });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.updateStation = async (req, res) => {
  try {
    const station = await Station.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!station) return res.status(404).json({ success: false, message: "Station not found" });
    await clearCache();
    res.json({ success: true, message: "Station updated", data: station });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};

exports.deleteStation = async (req, res) => {
  try {
    const station = await Station.findByIdAndDelete(req.params.id);
    if (!station) return res.status(404).json({ success: false, message: "Station not found" });
    await clearCache();
    res.json({ success: true, message: "Station deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error", error: err.message });
  }
};