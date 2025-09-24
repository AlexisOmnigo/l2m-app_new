'use strict';

var express = require('express');
var controller = require('./resultat.controller');
var multipart = require('connect-multiparty');
var multipartMiddleware = multipart();

var router = express.Router();

router.get('/', controller.index);
router.get('/:id', controller.show);
router.get('/:annee/:fourn/:client', controller.grid);
router.get('/:fourn/:client', controller.chart);
router.post('/', controller.create);
router.put('/:id', controller.update);
router.patch('/:id', controller.update);
router.delete('/:id', controller.destroy);
router.post('/file/:mois/:annee/:fourn', multipartMiddleware, controller.excel);
router.get('/fullgrid/:mois/:annee/:client', controller.fullGrid);
router.get('/fullgraph/:annee/:fourn/:client', controller.fullGraph);
module.exports = router;
