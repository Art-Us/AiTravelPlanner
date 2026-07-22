const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     summary: Rejestracja nowego użytkownika
 *     tags:
 *       - Autoryzacja
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Jan Kowalski
 *               email:
 *                 type: string
 *                 example: jan.kowalski@example.com
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       201:
 *         description: Użytkownik zarejestrowany pomyślnie
 *       400:
 *         description: Błąd walidacji danych
 */
router.post('/register', registerUser);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Logowanie użytkownika (Generuje Token JWT)
 *     tags:
 *       - Autoryzacja
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: jan.kowalski@example.com
 *               password:
 *                 type: string
 *                 example: secret123
 *     responses:
 *       200:
 *         description: Logowanie udane (zwraca token JWT)
 *       401:
 *         description: Nieprawidłowe dane logowania
 */
router.post('/login', loginUser);

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     summary: Pobranie profilu zalogowanego użytkownika
 *     tags:
 *       - Autoryzacja
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil użytkownika
 *       401:
 *         description: Brak lub nieprawidłowy token JWT
 */
router.get('/me', protect, getMe);

module.exports = router;
