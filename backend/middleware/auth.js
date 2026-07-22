const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'smarttrip_super_secret_jwt_key_2026_dev');

      // Fetch user from token id excluding password
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'Użytkownik powiązany z tokenem nie istnieje' });
      }

      next();
    } catch (error) {
      console.error('Błąd autoryzacji tokena JWT:', error.message);
      return res.status(401).json({ message: 'Nieautoryzowany dostęp - nieprawidłowy token JWT' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Brak tokena autoryzacyjnego w nagłówku' });
  }
};

module.exports = { protect };
