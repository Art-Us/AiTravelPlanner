const axios = require('axios');

/**
 * Generowanie realistycznych danych awaryjnych (fallback) w przypadku braku / błędu klucza Google Maps API
 */
const getFallbackLogistics = (origin, destination) => {
  const normOrigin = (origin || '').trim().toLowerCase();
  const normDest = (destination || '').trim().toLowerCase();

  // Przykładowe popularne trasy w Polsce
  if (
    (normOrigin.includes('warszaw') && normDest.includes('kraków')) ||
    (normOrigin.includes('kraków') && normDest.includes('warszaw'))
  ) {
    return {
      driving: { distance: '293 km', duration: '3 hours 20 mins', status: 'OK' },
      transit: { distance: '295 km', duration: '2 hours 35 mins', status: 'OK' }
    };
  }

  if (
    (normOrigin.includes('warszaw') && normDest.includes('gdańsk')) ||
    (normOrigin.includes('gdańsk') && normDest.includes('warszaw'))
  ) {
    return {
      driving: { distance: '340 km', duration: '3 hours 35 mins', status: 'OK' },
      transit: { distance: '328 km', duration: '2 hours 45 mins', status: 'OK' }
    };
  }

  if (
    (normOrigin.includes('wrocław') && normDest.includes('kraków')) ||
    (normOrigin.includes('kraków') && normDest.includes('wrocław'))
  ) {
    return {
      driving: { distance: '270 km', duration: '2 hours 50 mins', status: 'OK' },
      transit: { distance: '265 km', duration: '3 hours 10 mins', status: 'OK' }
    };
  }

  // Domyślna szacowana wartość dla dowolnej innej trasy
  return {
    driving: { distance: '250 km', duration: '2 hours 45 mins', status: 'OK' },
    transit: { distance: '260 km', duration: '3 hours 15 mins', status: 'OK' }
  };
};

/**
 * Service do pobierania logistyki z Google Distance Matrix API
 * @param {string} origin - Punkt początkowy (np. "Warszawa")
 * @param {string} destination - Punkt docelowy (np. "Kraków")
 * @returns {Promise<Object>} Obiekt z danymi dla mode=driving i mode=transit
 */
const getTravelLogistics = async (origin, destination) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;

  if (!apiKey || apiKey.trim() === '' || apiKey === 'your_google_maps_api_key_here') {
    console.log('ℹ️ Brak podanego GOOGLE_MAPS_API_KEY w .env. Używam danych awaryjnych (mock).');
    return getFallbackLogistics(origin, destination);
  }

  try {
    const drivingUrl = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&mode=driving&key=${apiKey}`;
    const transitUrl = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${encodeURIComponent(origin)}&destinations=${encodeURIComponent(destination)}&mode=transit&key=${apiKey}`;

    // Równoległe wysłanie dwóch zapytań do Google API (driving oraz transit)
    const [drivingRes, transitRes] = await Promise.all([
      axios.get(drivingUrl),
      axios.get(transitUrl)
    ]);

    const extractData = (resData, modeName) => {
      if (
        resData.status === 'OK' &&
        resData.rows &&
        resData.rows[0] &&
        resData.rows[0].elements &&
        resData.rows[0].elements[0] &&
        resData.rows[0].elements[0].status === 'OK'
      ) {
        const elem = resData.rows[0].elements[0];
        return {
          distance: elem.distance.text,
          duration: elem.duration.text,
          status: 'OK'
        };
      } else {
        console.warn(`⚠️ [Google API - ${modeName}] Nieprawidłowy status odpowiedzi Google Maps:`);
        console.warn(`   Status główny: "${resData.status}"`);
        if (resData.error_message) {
          console.warn(`   Komunikat błędu (error_message): "${resData.error_message}"`);
        }
        if (resData.rows && resData.rows[0] && resData.rows[0].elements && resData.rows[0].elements[0]) {
          console.warn(`   Status elementu: "${resData.rows[0].elements[0].status}"`);
        }
        console.warn('   Pełna odpowiedź od Google:', JSON.stringify(resData, null, 2));
        return null;
      }
    };

    const drivingData = extractData(drivingRes.data, 'driving');
    const transitData = extractData(transitRes.data, 'transit');

    if (!drivingData || !transitData) {
      console.warn('⚠️ Google Distance Matrix API zwróciło status inny niż OK. Używam danych awaryjnych (fallback).');
      const fallback = getFallbackLogistics(origin, destination);
      return {
        driving: drivingData || fallback.driving,
        transit: transitData || fallback.transit
      };
    }

    return {
      driving: drivingData,
      transit: transitData
    };
  } catch (error) {
    console.error('❌ Błąd podczas zapytania HTTP do Google Maps API:');
    if (error.response) {
      console.error('   Kod odpowiedzi HTTP:', error.response.status);
      console.error('   Dane błędu z serwera Google:', JSON.stringify(error.response.data, null, 2));
    } else {
      console.error('   Komunikat błędu:', error.message);
    }
    return getFallbackLogistics(origin, destination);
  }
};


module.exports = {
  getTravelLogistics
};
