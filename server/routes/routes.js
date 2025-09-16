const express = require('express'); // As in the server.js
const route = express.Router(); // Allows us use express router in this file
const services = require('../services/render'); // uses the render.js file from services here
const middleware = require('../middleware/middlewareDrug'); // uses the middleware file here
const controller = require('../controller/controller'); // uses the controller file here

// Frontend routes
route.get('/', services.home);
route.get('/manage', services.manage);
route.get('/dosage', services.dosage);
route.get('/purchase', services.purchase);
route.get('/add-drug', services.addDrug);
route.get('/update-drug', services.updateDrug);

route.get('/error', (req, res) => {
    res.send(`
      <h1 style="color:red; text-align:center;">⚠️ Something went wrong!</h1>
      <p style="text-align:center;">Please try again later.</p>
      <div style="text-align:center;"><a href="/">Go back to Home</a></div>
    `);
});

// API for CRUD operations
route.post('/api/drugs', middleware, controller.create);
route.get('/api/drugs', controller.find);
route.put('/api/drugs/:id', middleware, controller.update);
route.delete('/api/drugs/:id', controller.delete);

// Purchase drug API
route.post('/api/drugs/:id/purchase', controller.purchase);

module.exports = route; // exports this so it can always be used elsewhere