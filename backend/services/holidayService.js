const axios = require('axios');

/**
 * Service do pobierania świąt z Nager.Date API
 * @param {string} startDate - Data początkowa w formacie YYYY-MM-DD
 * @param {string} endDate - Data końcowa w formacie YYYY-MM-DD
 * @param {string} countryCode - Kod kraju (domyślnie 'PL')
 * @returns {Promise<Array>} Lista świąt przypadających w podanym przedziale czasowym
 */
const getHolidaysBetween = async (startDate, endDate, countryCode = 'PL') => {
  try {
    if (!startDate || !endDate) {
      return [];
    }

    const startYear = parseInt(startDate.slice(0, 4), 10);
    const endYear = parseInt(endDate.slice(0, 4), 10);

    const yearRequests = [];
    for (let year = startYear; year <= endYear; year++) {
      yearRequests.push(
        axios.get(`https://date.nager.at/api/v3/PublicHolidays/${year}/${countryCode}`)
      );
    }

    const responses = await Promise.allSettled(yearRequests);
    
    let allHolidays = [];
    for (const res of responses) {
      if (res.status === 'fulfilled' && Array.isArray(res.value.data)) {
        allHolidays = allHolidays.concat(res.value.data);
      }
    }

    // Filtrowanie świąt, które wpadają między datę wyjazdu a powrotu
    const filteredHolidays = allHolidays.filter(holiday => {
      return holiday.date >= startDate && holiday.date <= endDate;
    });

    // Mapowanie na czysty obiekt DTO
    return filteredHolidays.map(holiday => ({
      date: holiday.date,
      localName: holiday.localName,
      name: holiday.name,
      isGlobal: holiday.global !== undefined ? holiday.global : true
    }));
  } catch (error) {
    console.error('Błąd podczas pobierania świąt z Nager.Date API:', error.message);
    return [];
  }
};

module.exports = {
  getHolidaysBetween
};
