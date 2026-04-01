# Radio Stations API

A comprehensive API for managing radio stations, built with Node.js, Express, MongoDB, and Redis. Features include authentication, caching, pagination, GraphQL support, and Swagger documentation.

## Description

This API allows users to manage a database of radio stations with detailed information such as name, URL, country, language, tags, and geolocation data. It provides both REST and GraphQL endpoints for querying stations, with advanced filtering and pagination. Authentication is required for creating, updating, and deleting stations. Redis is used for caching to improve performance, and rate limiting is implemented for security.

## Hosted API

The API is hosted at: https://your-api-hosted-on-aws.com

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   cd my_api
   ```

2. Install dependencies:
   ```
   npm install
   ```


3. Start the server:
   - For development: `npm run dev`
   - For production: `npm start`

## Usage

Once the server is running, you can access:

- **API Documentation (Swagger)**: http://localhost:5000/api/docs
- **GraphQL Playground**: http://localhost:5000/graphql
- **REST Endpoints**:
  - `GET /api/stations` - Get paginated list of stations (public)
  - `POST /api/auth/register` - Register a new user
  - `POST /api/auth/login` - Login and get JWT token
  - `POST /api/stations` - Create a new station (requires auth)
  - `PUT /api/stations/:id` - Update a station (requires auth)
  - `DELETE /api/stations/:id` - Delete a station (requires auth)

### Postman Collection

Import the Postman collection from `docs/my_api_postman.json` to test the API endpoints.

### Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Caching**: Redis
- **Authentication**: JWT
- **GraphQL**: Express-GraphQL
- **Documentation**: Swagger/OpenAPI
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Joi

### The Core Team

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
