const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Radio Stations API",
      version: "1.0.0",
      description: "API for managing radio stations with authentication, caching, and pagination"
    },
    servers: [{ url: "http://localhost:5000" }],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
      },
      schemas: {
        Station: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            url: { type: "string" },
            country: { type: "string" },
            countrycode: { type: "string" },
            state: { type: "string" },
            language: { type: "string" },
            tags: { type: "string" },
            favicon: { type: "string" },
            codec: { type: "string" },
            bitrate: { type: "integer" },
            has_geo_info: { type: "boolean" },
            has_extended_info: { type: "boolean" },
            is_https: { type: "boolean" },
            geo_lat: { type: "number" },
            geo_long: { type: "number" },
            lastcheckok: { type: "integer" }
          }
        },
        StationInput: {
          type: "object",
          required: ["name", "url", "country"],
          properties: {
            name: { type: "string" },
            url: { type: "string" },
            country: { type: "string" },
            countrycode: { type: "string" },
            state: { type: "string" },
            language: { type: "string" },
            tags: { type: "string" },
            favicon: { type: "string" },
            codec: { type: "string" },
            bitrate: { type: "integer" },
            has_geo_info: { type: "boolean" },
            has_extended_info: { type: "boolean" },
            is_https: { type: "boolean" },
            geo_lat: { type: "number" },
            geo_long: { type: "number" },
            lastcheckok: { type: "integer" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            message: { type: "string" }
          }
        }
      }
    }
  },
  apis: ["./routes/*.js"]
};

module.exports = swaggerJsDoc(options);