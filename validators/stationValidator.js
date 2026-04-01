const Joi = require("joi")

module.exports = Joi.object({
  name: Joi.string().required(),
  url: Joi.string().uri().required(),
  country: Joi.string().required(),
  countrycode: Joi.string().length(2).optional(),
  state: Joi.string().allow("").optional(),
  language: Joi.string().allow("").optional(),
  tags: Joi.string().allow("").optional(),
  favicon: Joi.string().uri().allow("").optional(),
  codec: Joi.string().optional(),
  bitrate: Joi.number().optional(),
  has_geo_info: Joi.boolean().optional(),
  has_extended_info: Joi.boolean().optional(),
  is_https: Joi.boolean().optional(),
  geo_lat: Joi.number().optional(),
  geo_long: Joi.number().optional(),
  lastcheckok: Joi.number().optional()
})