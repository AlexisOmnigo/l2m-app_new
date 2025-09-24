'use strict';

var express = require('express');
var controller = require('./produit.controller');
var auth = require('../../auth/auth.service');

var router = express.Router();

router.get('/:id/prets', controller.getPrets);

router.get('/', auth.isAuthenticated(), controller.index);
router.get('/:id', auth.isAuthenticated(), controller.show);
router.get('/sku/:sku', auth.isAuthenticated(), controller.getBySku);

router.post('/count', auth.isAuthenticated(), controller.count);
router.post('/list', auth.isAuthenticated(), controller.list);
router.post('/recherche', auth.isAuthenticated(), controller.recherche);

router.post('/prepareprint', auth.isAuthenticated(), controller.preparePrint);
router.post('/reset-inventory', auth.isAuthenticated(), controller.resetInventory)

//router.get('/printing/prepared', controller.getPrinting);
//router.post('/printing/prepare', controller.preparePrinting);
//router.post('/printing/remove/:userId', controller.removePrinting);



//router.post('/printing', controller.printing);

router.post('/', auth.isAuthenticated(), controller.create);
router.put('/:id', auth.isAuthenticated(), controller.update);
router.patch('/:id', auth.isAuthenticated(), controller.update);
router.delete('/:id', auth.isAuthenticated(), controller.destroy);

module.exports = router;
