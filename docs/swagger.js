const swaggerJsDoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Radio Stations API",
      version: "1.0.0",
      description:
        "API for managing radio stations with authentication, caching (Redis), pagination, search, GraphQL, and rate limiting.\n\n" +
        "### ⚡ Redis Caching\n" +
        "The `GET /api/stations` endpoint implements Redis caching to improve performance. " +
        "Requests with the same query parameters are cached for 60 seconds. " +
        "Cache is automatically invalidated when stations are created, updated, or deleted."
    },

    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server"
      },
      {
        url: "http://98.91.245.254:5000",
        description: "Production server"
      }
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },

      schemas: {
        // ================= AUTH =================
        RegisterInput: {
          type: "object",
          required: ["username", "email", "password"],
          properties: {
            username: { type: "string", example: "admin" },
            email: { type: "string", example: "admin@test.com" },
            password: { type: "string", example: "123456" }
          }
        },

        LoginInput: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", example: "admin@test.com" },
            password: { type: "string", example: "123456" }
          }
        },

        AuthResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            token: { type: "string" }
          }
        },

        // ================= STATION =================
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
            countrycode: { type: "string", minLength: 2, maxLength: 2 },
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

        // ================= PAGINATION =================
        PaginatedStations: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            total: { type: "integer" },
            page: { type: "integer" },
            limit: { type: "integer" },
            totalPages: { type: "integer" },
            data: {
              type: "array",
              items: { $ref: "#/components/schemas/Station" }
            }
          }
        },

        // ================= GENERIC =================
        StandardResponse: {
          type: "object",
          properties: {
            success: { type: "boolean" },
            message: { type: "string" },
            data: { type: "object" }
          }
        },

        SuccessResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: true },
            message: { type: "string" }
          }
        },

        ErrorResponse: {
          type: "object",
          properties: {
            success: { type: "boolean", example: false },
            message: { type: "string" },
            error: { type: "string" }
          }
        },

        HealthCheck: {
          type: "object",
          properties: {
            status: { type: "string", example: "OK" },
            uptime: { type: "number" },
            timestamp: { type: "string", format: "date-time" }
          }
        }
      }
    }
  },

  apis: ["./routes/*.js"]
};

module.exports = swaggerJsDoc(options);