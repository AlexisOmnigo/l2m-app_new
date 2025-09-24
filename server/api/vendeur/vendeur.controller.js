'use strict';

var _ = require('lodash');
var Vendeur = require('./vendeur.model');

// Get list of vendeurs
exports.index = function(req, res) {
  Vendeur
    .find()
    .sort({active: -1, nom : 1})
    .exec(function (err, vendeurs) {
    if(err) { return handleError(res, err); }
    return res.json(200, vendeurs);
  });
};

// Get a single vendeur
exports.show = function(req, res) {
  Vendeur.findById(req.params.id, function (err, vendeur) {
    if(err) { return handleError(res, err); }
    if(!vendeur) { return res.send(404); }
    return res.json(vendeur);
  });
};

// Creates a new vendeur in the DB.
exports.create = function(req, res) {
  Vendeur.create(req.body, function(err, vendeur) {
    if(err) { return handleError(res, err); }
    return res.json(201, vendeur);
  });
};

// Updates an existing vendeur in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  Vendeur.findById(req.params.id, function (err, vendeur) {
    if (err) { return handleError(res, err); }
    if(!vendeur) { return res.send(404); }
    var updated = _.merge(vendeur, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, vendeur);
    });
  });
};

// Deletes a vendeur from the DB.
exports.destroy = function(req, res) {
  Vendeur.findById(req.params.id, function (err, vendeur) {
    if(err) { return handleError(res, err); }
    if(!vendeur) { return res.send(404); }
    vendeur.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

exports.query = function(req, res) {
  var query = req.body;
  console.log(query);
  Vendeur
    .find(query)
    .exec(function(err, vendeurs) {
      if(err){return handleError(res, err);}
      return res.json(200, vendeurs);
    });
};

function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
