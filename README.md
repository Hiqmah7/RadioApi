# Radio Stations API

A comprehensive API for managing radio stations, built with Node.js, Express, MongoDB, and Redis. Features include authentication, caching, pagination, GraphQL support, and Swagger documentation.

## Description

This API allows users to manage a database of radio stations with detailed information such as name, URL, country, language, tags, and geolocation data. It provides both REST and GraphQL endpoints for querying stations, with advanced filtering and pagination. Authentication is required for creating, updating, and deleting stations. Redis is used for caching to improve performance, and rate limiting is implemented for security.


## Hosted API & Documentation

- **API Base URL:** http://98.91.245.254:5000/api/docs/
- **Swagger Documentation:** http://98.91.245.254:5000/api/docs
- **Postman Collection:** https://web.postman.co/workspace/My-Workspace~716584a7-7c5e-42c5-8fb3-8c4261864978/collection/53861623-8db7a448-2ad9-4e9f-9833-9395ac731a43?action=share&source=copy-link&creator=53861623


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


### Postman Collection (Local)

You can also import the Postman collection file from [`docs/my_api_postman.json`](docs/my_api_postman.json) to test the API endpoints locally in Postman.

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
