const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const authorize = require("../middleware/authorize");
const { getStations, createStation, updateStation, deleteStation } = require("../controllers/stationController");

/**
 * @swagger
 * /api/v1/stations:
 *   get:
 *     summary: Get paginated list of radio stations with advanced filters
 *     tags: [Stations]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of stations per page
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Search by station name (partial match)
 *       - in: query
 *         name: nameExact
 *         schema:
 *           type: string
 *         description: Search by exact station name
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Search by country (partial match)
 *       - in: query
 *         name: countryExact
 *         schema:
 *           type: string
 *         description: Search by exact country
 *       - in: query
 *         name: countrycode
 *         schema:
 *           type: string
 *         description: Search by ISO 3166-1 alpha-2 country code
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *         description: Search by state (partial match)
 *       - in: query
 *         name: stateExact
 *         schema:
 *           type: string
 *         description: Search by exact state
 *       - in: query
 *         name: language
 *         schema:
 *           type: string
 *         description: Search by language (partial match)
 *       - in: query
 *         name: languageExact
 *         schema:
 *           type: string
 *         description: Search by exact language
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *         description: Search by a single tag (partial match)
 *       - in: query
 *         name: tagExact
 *         schema:
 *           type: string
 *         description: Search by exact tag name
 *       - in: query
 *         name: tagList
 *         schema:
 *           type: string
 *         description: Comma-separated list of tags (must match all)
 *       - in: query
 *         name: codec
 *         schema:
 *           type: string
 *         description: Filter by audio codec
 *       - in: query
 *         name: bitrateMin
 *         schema:
 *           type: integer
 *         description: Minimum bitrate in kbps
 *       - in: query
 *         name: bitrateMax
 *         schema:
 *           type: integer
 *         description: Maximum bitrate in kbps
 *       - in: query
 *         name: has_geo_info
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filter by presence of geolocation data
 *       - in: query
 *         name: has_extended_info
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filter by presence of extended information
 *       - in: query
 *         name: is_https
 *         schema:
 *           type: string
 *           enum: [true, false]
 *         description: Filter by HTTPS support
 *       - in: query
 *         name: geo_lat
 *         schema:
 *           type: number
 *         description: Latitude for distance-based search
 *       - in: query
 *         name: geo_long
 *         schema:
 *           type: number
 *         description: Longitude for distance-based search
 *       - in: query
 *         name: geo_distance
 *         schema:
 *           type: number
 *         description: Distance radius in kilometers
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           default: name
 *         description: Field to sort by
 *       - in: query
 *         name: reverse
 *         schema:
 *           type: string
 *           enum: [true, false]
 *           default: "false"
 *         description: Reverse sort order
 *       - in: query
 *         name: hidebroken
 *         schema:
 *           type: string
 *           enum: [true, false]
 *           default: "false"
 *         description: Hide stations that are currently not working
 *     responses:
 *       200:
 *         description: List of stations
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/PaginatedStations'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/v1/stations:
 *   post:
 *     summary: Create a new radio station (Admin only)
 *     tags: [Stations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StationInput'
 *     responses:
 *       200:
 *         description: Station created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin role required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/v1/stations/{id}:
 *   put:
 *     summary: Update an existing station (Admin only)
 *     tags: [Stations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Station ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StationInput'
 *     responses:
 *       200:
 *         description: Station updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin role required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/v1/stations/{id}:
 *   delete:
 *     summary: Delete a station (Admin only)
 *     tags: [Stations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Station ID
 *     responses:
 *       200:
 *         description: Station deleted
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessResponse'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden - Admin role required
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

router.get("/", getStations);
router.post("/", auth, authorize("admin"), createStation);
router.put("/:id", auth, authorize("admin"), updateStation);
router.delete("/:id", auth, authorize("admin"), deleteStation);

module.exports = router;