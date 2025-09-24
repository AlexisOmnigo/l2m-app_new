'use strict';

var express = require('express');
var controller = require('./pretItem.controller');
var auth = require('../../auth/auth.service');

var router = express.Router();

//router.get('/', controller.index);
router.get('/pret/:id', auth.isAuthenticated(), controller.getByPret);
//router.post('/addItemToPret', auth.isAuthenticated(), controller.addItemToPret);
//router.post('/modifier', auth.isAuthenticated(), controller.modifier);

module.exports = router;
