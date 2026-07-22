const express = require('express');
const router = express.Router();
const { createTrip, getUserTrips } = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

/**
 * @openapi
 * /api/trips:
 *   post:
 *     summary: Utworzenie nowej planowanej podróży
 *     tags:
 *       - Podróże
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - destination
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Wyprawa w Tatry"
 *               destination:
 *                 type: string
 *                 example: "Zakopane, Polska"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-10"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-08-17"
 *               budget:
 *                 type: object
 *                 properties:
 *                   category:
 *                     type: string
 *                     enum: [low, medium, high, luxury, custom]
 *                     example: "medium"
 *                   amount:
 *                     type: number
 *                     example: 3500
 *                   currency:
 *                     type: string
 *                     example: "PLN"
 *               travelStyle:
 *                 type: string
 *                 enum: [backpacking, relaxation, adventure, cultural, family, other]
 *                 example: "adventure"
 *               interests:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["góry", "fotografia", "trekking"]
 *     responses:
 *       201:
 *         description: Podróż utworzona pomyślnie
 *       401:
 *         description: Wymagana autoryzacja JWT
 */
router.post('/', protect, createTrip);

/**
 * @openapi
 * /api/trips:
 *   get:
 *     summary: Pobranie listy podróży zalogowanego użytkownika
 *     tags:
 *       - Podróże
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista podróży użytkownika
 *       401:
 *         description: Wymagana autoryzacja JWT
 */
router.get('/', protect, getUserTrips);

module.exports = router;
