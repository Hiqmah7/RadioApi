const { buildSchema } = require("graphql")
const Station = require("../models/Station")

const schema = buildSchema(`
type Station {
  _id: ID
  name: String
  url: String
  country: String
  favicon: String
  tags: String
}

type StationResponse {
  page: Int
  total: Int
  totalPages: Int
  data: [Station]
}

type Query {
  stations(page: Int): StationResponse
}
`)

const root = {
  stations: async ({ page }) => {
    const limit = 20
    const skip = ((page || 1)-1)*limit
    const data = await Station.find().skip(skip).limit(limit)
    const total = await Station.countDocuments()
    return { page: page||1, total, totalPages: Math.ceil(total/limit), data }
  }
}

module.exports = { schema, root }