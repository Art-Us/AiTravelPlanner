const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'SmartTrip Architect API',
      version: '1.0.0',
      description: 'Interactive API Testing Console for SmartTrip Architect Backend',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Serwer deweloperski (Local)',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Wklej swój token JWT uzyskany z endpointu /api/auth/login lub /api/auth/register',
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },
  apis: ['./routes/*.js'], // Files containing annotations
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
