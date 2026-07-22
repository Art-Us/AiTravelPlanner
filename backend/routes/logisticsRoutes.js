const express = require('express');
const router = express.Router();
const { analyzeLogistics } = require('../controllers/logisticsController');

/**
 * @openapi
 * /api/logistics/analyze:
 *   post:
 *     summary: Agregator logistyki i świąt państwowych
 *     description: Pyta Google Distance Matrix API oraz Nager.Date API równolegle i zwraca skonsolidowane dane tras oraz świąt w podanym terminie.
 *     tags:
 *       - Logistyka i Usługi Zewnętrzne
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - origin
 *               - destination
 *               - startDate
 *               - endDate
 *             properties:
 *               origin:
 *                 type: string
 *                 example: "Warszawa"
 *               destination:
 *                 type: string
 *                 example: "Kraków"
 *               startDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-11-10"
 *               endDate:
 *                 type: string
 *                 format: date
 *                 example: "2026-11-12"
 *               countryCode:
 *                 type: string
 *                 example: "PL"
 *     responses:
 *       200:
 *         description: Zwraca skonsolidowany DTO z logistyką i świętami
 *       400:
 *         description: Brak wymaganych pól w ciele zapytania
 */
router.post('/analyze', analyzeLogistics);

module.exports = router;
