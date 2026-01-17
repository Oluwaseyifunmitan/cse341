const routes = require('express').Router();
const lesson1Controller = require('../controllers/index');
 
routes.get('/',lesson1Controller.seyiRoute);
routes.get('/kore',lesson1Controller.koreRoute);

module.exports = routes;