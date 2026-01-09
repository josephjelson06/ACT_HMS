const swaggerJsdoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'ATC HMS API',
            version: '1.0.0',
            description: 'API Documentation for the AI-Enabled Multi-Tenant Hotel Management System',
            contact: {
                name: 'API Support',
                email: 'support@atc.com',
            },
        },
        servers: [
            {
                url: 'http://localhost:8000/api/v1',
                description: 'Local Development Server',
            },
            {
                url: 'http://localhost:8000',
                description: 'Root Server',
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./src/routes/*.js', './src/server.js'], // Files containing annotations
};

const specs = swaggerJsdoc(options);
module.exports = specs;
