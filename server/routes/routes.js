const express = require('express');
const route = express.Router();

// Services (rendering views)
const services = require('../services/render');

// Controllers (CRUD logic)
const controller = require('../controller/controller');

// Middlewares (validate input)
const checkName = require('../middlewares/checkName');
const checkDosage = require('../middlewares/checkDosage');
const checkCard = require('../middlewares/checkCard');
const checkPack = require('../middlewares/checkPack');
const checkPerDay = require('../middlewares/checkPerday');

/* ----------------------- 
   View Routes 
----------------------- */
route.get('/', services.home);
route.get('/manage', services.manage);
route.get('/dosage', services.dosage);
route.get('/purchase', services.purchase);
route.get('/add-drug', services.addDrug);
route.get('/update-drug', services.updateDrug);

/* ----------------------- 
   API Routes (CRUD) 
----------------------- */
// Create
route.post(
    '/api/drugs',
    checkName,
    checkDosage,
    checkCard,
    checkPack,
    checkPerDay,
    controller.create
);

// Read
route.get('/api/drugs', controller.find);

// Update
route.put(
    '/api/drugs/:id',
    checkName,
    checkDosage,
    checkCard,
    checkPack,
    checkPerDay,
    controller.update
);

// Delete
route.delete('/api/drugs/:id', controller.delete);



module.exports = route;