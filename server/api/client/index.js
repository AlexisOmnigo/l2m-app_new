'use strict';

var express = require('express');
var controller = require('./client.controller');
var auth = require('../../auth/auth.service');

var router = express.Router();

router.get('/bannieres', auth.isAuthenticated(), controller.bannieres);
router.get('/', auth.isAuthenticated(), controller.index);
router.get('/:id', auth.isAuthenticated(), controller.show);
router.get('/:id/escomptes', auth.isAuthenticated(), controller.getFournisseurs);
router.get('/nom/:id', auth.isAuthenticated(), controller.getNom);
router.post('/recherche', auth.isAuthenticated(), controller.recherche);
router.post('/typeahead', auth.isAuthenticated(), controller.typeahead);
router.post('/', auth.isAuthenticated(), controller.create);
router.put('/:id', auth.isAuthenticated(), controller.update);
router.patch('/:id', auth.isAuthenticated(), controller.update);
router.delete('/:id', auth.isAuthenticated(), controller.destroy);

module.exports = router;
