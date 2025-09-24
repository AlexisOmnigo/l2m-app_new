'use strict';

var _ = require('lodash');
var Escompte = require('./escompte.model');
var Client = require('../client/client.model');

// Get list of escomptes
exports.index = function(req, res) {
  Escompte.find(function (err, escomptes) {
    if(err) { return handleError(res, err); }
    return res.json(200, escomptes);
  });
};

// Get a single escompte
exports.show = function(req, res) {
  Escompte.findById(req.params.id, function (err, escompte) {
    if(err) { return handleError(res, err); }
    if(!escompte) { return res.send(404); }
    return res.json(escompte);
  });
};

// Creates a new escompte in the DB.
exports.create = function(req, res) {

  var fournisseurId = req.body._fournisseur._id;
  delete req.body._fournisseur;
  req.body._fournisseur = fournisseurId;
  console.log(req.body);
  Escompte.create(req.body, function(err, escompte) {
    if(err) { return handleError(res, err); }
    console.log(escompte);
    Client.findByIdAndUpdate(req.body._client, {"$push":
    {_escomptes : escompte._id}
    }, function(err, result) {
      if(err) { return handleError(res, err); }
      Escompte
        .findById(escompte._id)
        .populate('_fournisseur')
        .exec(function(err, esc) {
          if(err) { return handleError(res, err); }
          return res.json(201, esc);
        });
    });
  });
};

// Updates an existing escompte in the DB.
exports.update = function(req, res) {
  var fournisseurId = req.body._fournisseur._id;
  delete req.body._fournisseur;
  req.body._fournisseur = fournisseurId;

  if(req.body._id) { delete req.body._id; }
  console.log({FRFRFRFR:req.params});
  Escompte.findById(req.params.id, function (err, escompte) {
    if (err) { return handleError(res, err); }
    if(!escompte) { return res.send(404); }
    var updated = _.merge(escompte, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, escompte);
    });
  });
};

// Deletes a escompte from the DB.
exports.destroy = function(req, res) {
  Escompte.findById(req.params.id, function (err, escompte) {
    if(err) { return handleError(res, err); }
    if(!escompte) { return res.send(404); }
    escompte.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
