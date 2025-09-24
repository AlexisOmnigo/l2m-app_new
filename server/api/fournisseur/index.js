'use strict';

var express = require('express');
var controller = require('./fournisseur.controller');

var router = express.Router();

router.get('/', controller.index);
router.get('/active', controller.active);
router.post('/', controller.create);
router.put('/:id', controller.update);


//router.get('/:id', controller.show);
//router.patch('/:id', controller.update);
//router.delete('/:id', controller.destroy);

module.exports = router;
