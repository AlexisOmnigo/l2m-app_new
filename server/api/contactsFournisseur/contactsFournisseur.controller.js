'use strict';

var _ = require('lodash');
var ContactsFournisseur = require('./contactsFournisseur.model');
var Fournisseur = require('../fournisseur/fournisseur.model.js');

// Get list of contactsFournisseurs
exports.index = function(req, res) {
  ContactsFournisseur.find(function (err, contactsFournisseurs) {
    if(err) { return handleError(res, err); }
    return res.json(200, contactsFournisseurs);
  });
};

// Get a single contactsFournisseur
exports.show = function(req, res) {
  ContactsFournisseur.findById(req.params.id, function (err, contactsFournisseur) {
    if(err) { return handleError(res, err); }
    if(!contactsFournisseur) { return res.send(404); }
    return res.json(contactsFournisseur);
  });
};

// Creates a new contactsFournisseur in the DB.
exports.create = function(req, res) {
  ContactsFournisseur.create(req.body, function(err, contactsFournisseur) {
    if(err) { return handleError(res, err); }
    return res.json(201, contactsFournisseur);
  });
};

// Updates an existing contactsFournisseur in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  ContactsFournisseur.findById(req.params.id, function (err, contactsFournisseur) {
    if (err) { return handleError(res, err); }
    if(!contactsFournisseur) { return res.send(404); }
    var updated = _.merge(contactsFournisseur, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, contactsFournisseur);
    });
  });
};

// Deletes a contactsFournisseur from the DB.
exports.destroy = function(req, res) {
  ContactsFournisseur.findById(req.params.id, function (err, contactsFournisseur) {
    if(err) { return handleError(res, err); }
    if(!contactsFournisseur) { return res.send(404); }
    contactsFournisseur.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

exports.commetuveux = function(req, res) {
  console.log(req.params.id);
  Fournisseur
    .findById(req.params.id)
    .populate('_ContactsFournisseur')
    .exec(function(err, fournisseur) {
    if(err) { return handleError(res, err); }
      console.log(fournisseur);
    return res.json(200, fournisseur._ContactsFournisseur);
  })
};

function handleError(res, err) {
  return res.send(500, err);
}
