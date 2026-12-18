const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDefinition = require('../../docs/swaggerDef');

const router = express.Router();

// swagger-jsdoc is loaded lazily so it is only required when the docs are actually served
let docsHandler;

router.use('/', swaggerUi.serve);
router.get('/', (req, res, next) => {
  if (!docsHandler) {
    // eslint-disable-next-line global-require
    const swaggerJsdoc = require('swagger-jsdoc');
    const specs = swaggerJsdoc({
      swaggerDefinition,
      apis: ['src/docs/*.yml', 'src/routes/v1/*.js'],
    });
    docsHandler = swaggerUi.setup(specs, {
      explorer: true,
    });
  }
  return docsHandler(req, res, next);
});

module.exports = router;
