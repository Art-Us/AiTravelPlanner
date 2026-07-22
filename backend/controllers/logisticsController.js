const { getHolidaysBetween } = require('../services/holidayService');
const { getTravelLogistics } = require('../services/mapsService');

/**
 * @desc    Analiza logistyczna podróży i sprawdzanie świąt państwowych
 * @route   POST /api/logistics/analyze
 * @access  Public
 */
const analyzeLogistics = async (req, res) => {
  try {
    const { origin, destination, startDate, endDate, countryCode = 'PL' } = req.body;

    if (!origin || !destination || !startDate || !endDate) {
      return res.status(400).json({
        status: 'error',
        message: 'Wymagane są pola: origin (Skąd), destination (Dokąd), startDate (Data startu) oraz endDate (Data końca).'
      });
    }

    // Użycie Promise.all() do jednoczesnego odpytania Google Maps API i Nager.Date API
    const [holidaysFound, logistics] = await Promise.all([
      getHolidaysBetween(startDate, endDate, countryCode),
      getTravelLogistics(origin, destination)
    ]);

    // Zbudowanie czystego obiektu Data Transfer Object (DTO)
    const dto = {
      status: 'success',
      summary: {
        origin,
        destination,
        travelDates: {
          start: startDate,
          end: endDate
        }
      },
      holidaysFound,
      logistics
    };

    res.status(200).json(dto);
  } catch (error) {
    console.error('Błąd podczas analizy logistyki:', error);
    res.status(500).json({
      status: 'error',
      message: 'Wystąpił błąd podczas analizy logistycznej: ' + error.message
    });
  }
};

module.exports = {
  analyzeLogistics
};
