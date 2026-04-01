const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const { getStations, createStation, updateStation, deleteStation } = require("../controllers/stationController");

/**
 * @swagger
 * /api/stations:
 *   get:
 *     summary: Get paginated list of radio stations with advanced filters
 *     tags: [Stations]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: nameExact
 *         schema:
 *           type: string
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *       - in: query
 *         name: countryExact
 *         schema:
 *           type: string
 *       - in: query
 *         name: countrycode
 *         schema:
 *           type: string
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *       - in: query
 *         name: stateExact
 *         schema:
 *           type: string
 *       - in: query
 *         name: language
 *         schema:
 *           type: string
 *       - in: query
 *         name: languageExact
 *         schema:
 *           type: string
 *       - in: query
 *         name: tag
 *         schema:
 *           type: string
 *       - in: query
 *         name: tagExact
 *         schema:
 *           type: string
 *       - in: query
 *         name: tagList
 *         schema:
 *           type: string
 *         description: Comma-separated list of tags
 *       - in: query
 *         name: codec
 *         schema:
 *           type: string
 *       - in: query
 *         name: bitrateMin
 *         schema:
 *           type: integer
 *       - in: query
 *         name: bitrateMax
 *         schema:
 *           type: integer
 *       - in: query
 *         name: has_geo_info
 *         schema:
 *           type: string
 *           enum: [true, false]
 *       - in: query
 *         name: has_extended_info
 *         schema:
 *           type: string
 *           enum: [true, false]
 *       - in: query
 *         name: is_https
 *         schema:
 *           type: string
 *           enum: [true, false]
 *       - in: query
 *         name: geo_lat
 *         schema:
 *           type: number
 *       - in: query
 *         name: geo_long
 *         schema:
 *           type: number
 *       - in: query
 *         name: geo_distance
 *         schema:
 *           type: number
 *         description: Distance in km
 *       - in: query
 *         name: order
 *         schema:
 *           type: string
 *           default: name
 *       - in: query
 *         name: reverse
 *         schema:
 *           type: string
 *           enum: [true, false]
 *           default: false
 *       - in: query
 *         name: hidebroken
 *         schema:
 *           type: string
 *           enum: [true, false]
 *           default: false
 *     responses:
 *       200:
 *         description: List of stations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 page:
 *                   type: integer
 *                 total:
 *                   type: integer
 *                 totalPages:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Station'
 */

/**
 * @swagger
 * /api/stations:
 *   post:
 *     summary: Create a new radio station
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */

/**
 * @swagger
 * /api/stations/{id}:
 *   put:
 *     summary: Update an existing station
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       400:
 *         description: Invalid input
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 *       401:
 *         description: Unauthorized
 */

/**
 * @swagger
 * /api/stations/{id}:
 *   delete:
 *     summary: Delete a station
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
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *       401:
 *         description: Unauthorized
 */

router.get("/", getStations);
router.post("/", auth, createStation);
router.put("/:id", auth, updateStation);
router.delete("/:id", auth, deleteStation);

module.exports = router;