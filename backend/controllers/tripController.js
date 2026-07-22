const Trip = require('../models/Trip');

// @desc    Utworzenie nowej podróży
// @route   POST /api/trips
// @access  Private
const createTrip = async (req, res) => {
  try {
    const {
      title,
      destination,
      startDate,
      endDate,
      budget,
      travelStyle,
      interests,
      itinerary
    } = req.body;

    if (!title || !destination) {
      return res.status(400).json({ message: 'Tytuł oraz cel podróży są wymagane' });
    }

    const trip = await Trip.create({
      user: req.user._id,
      title,
      destination,
      startDate,
      endDate,
      budget: {
        category: budget?.category || 'medium',
        amount: budget?.amount || 0,
        currency: budget?.currency || 'PLN'
      },
      travelStyle: travelStyle || 'adventure',
      interests: interests || [],
      itinerary: itinerary || []
    });

    res.status(201).json(trip);
  } catch (error) {
    res.status(500).json({ message: 'Błąd podczas tworzenia podróży: ' + error.message });
  }
};

// @desc    Pobranie listy podróży zalogowanego użytkownika
// @route   GET /api/trips
// @access  Private
const getUserTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: 'Błąd podczas pobierania podróży: ' + error.message });
  }
};

module.exports = {
  createTrip,
  getUserTrips
};
