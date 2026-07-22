const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'smarttrip_super_secret_jwt_key_2026_dev', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

// @desc    Rejestracja nowego użytkownika
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Podaj imię, email oraz hasło' });
    }

    // Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Użytkownik o podanym adresie email już istnieje' });
    }

    // Create User
    const user = await User.create({
      name,
      email,
      password
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        token: generateToken(user._id)
      });
    } else {
      res.status(400).json({ message: 'Nieprawidłowe dane użytkownika' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera podczas rejestracji: ' + error.message });
  }
};

// @desc    Logowanie użytkownika i generowanie tokena JWT
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Podaj e-mail oraz hasło' });
    }

    // Find user by email (include password field for comparison)
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Nieprawidłowy e-mail lub hasło' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Błąd serwera podczas logowania: ' + error.message });
  }
};

// @desc    Pobranie profilu aktualnie zalogowanego użytkownika
// @route   GET /api/auth/me
// @access  Private (Protected by JWT)
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: 'Użytkownik nie znaleziony' });
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (error) {
    res.status(500).json({ message: 'Błąd podczas pobierania profilu: ' + error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe
};
