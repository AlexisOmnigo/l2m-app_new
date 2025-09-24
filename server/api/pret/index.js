'use strict';

var express = require('express');
var controller = require('./pret.controller');
var auth = require('../../auth/auth.service');

var router = express.Router();

router.get('/', auth.isAuthenticated(), controller.index);
router.get('/:id', auth.isAuthenticated(), controller.show);

router.get('/actif/count', auth.isAuthenticated(), controller.countActif);
router.post('/actif/listAll', auth.isAuthenticated(), controller.listAllActif);

router.post('/count', auth.isAuthenticated(), controller.count);
router.post('/list', auth.isAuthenticated(), controller.list);
router.post('/listAll', auth.isAuthenticated(), controller.listAll);

router.post('/', auth.isAuthenticated(), controller.create);
router.put('/:id', auth.isAuthenticated(), controller.update);
//router.patch('/:id', controller.update);
router.delete('/:id', controller.destroy);

router.post('/ajouterItem', auth.isAuthenticated(), controller.ajouterItem);
router.post('/modifierItem', auth.isAuthenticated(), controller.modifierItem);

router.post('/retour/count', auth.isAuthenticated(), controller.retourCount);
router.post('/retour/list', auth.isAuthenticated(), controller.retourList);

module.exports = router;
