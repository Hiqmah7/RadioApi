const mongoose = require("mongoose")

const stationSchema = new mongoose.Schema({
  name: String,
  url: String,
  country: String,
  countrycode: String,
  state: String,
  language: String,
  tags: String,
  favicon: String,
  codec: String,
  bitrate: Number,
  has_geo_info: Boolean,
  has_extended_info: Boolean,
  is_https: Boolean,
  geo_lat: Number,
  geo_long: Number,
  lastcheckok: Number
})

module.exports = mongoose.model("Station", stationSchema)