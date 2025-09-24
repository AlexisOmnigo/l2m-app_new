'use strict';

var express = require('express');
var controller = require('./note.controller');
var auth = require('../../auth/auth.service');

var router = express.Router();

router.get('/', auth.isAuthenticated(), controller.index);

router.post('/count', auth.isAuthenticated(), controller.count);
router.post('/list', auth.isAuthenticated(), controller.list);
router.post('/email', auth.isAuthenticated(), controller.email);

router.post('/', auth.isAuthenticated(), controller.create);
router.put('/:id', auth.isAuthenticated(), controller.update);

router.delete('/:id', auth.isAuthenticated(), controller.destroy);


module.exports = router;
