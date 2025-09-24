'use strict';

var _ = require('lodash');
var Fournisseur = require('./fournisseur.model');

// Get list of fournisseurs
exports.index = function(req, res) {
  Fournisseur
    .find({})
    .sort({ active: -1, nom: 1})
    .exec(function (err, fournisseurs) {
      if(err) { return handleError(res, err); }
      return res.json(200, fournisseurs);
    });
};

// Get list of active fournisseurs
exports.active = function(req, res) {
  Fournisseur
    .find({ active: true })
    .sort({ nom: 1})
    .exec(function (err, fournisseurs) {
      if(err) { return handleError(res, err); }
      return res.json(200, fournisseurs);
    });
};

// Creates a new fournisseur in the DB.
exports.create = function(req, res) {
  Fournisseur.create(req.body, function(err, fournisseur) {
    if(err) { return handleError(res, err); }
    return res.json(201, fournisseur);
  });
};

// Updates an existing fournisseur in the DB.
exports.update = function(req, res) {
  var callback = function (err, _fournisseur) {
    console.log('QWE');
    if (err) { return handleError(res, err); }
    if(!_fournisseur) { return res.json(404, {}); }
    var updated = _.merge(_fournisseur, req.body);

    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      console.log(_fournisseur);
      return res.json(200, _fournisseur);
    });
  };

  if(req.body._id) { delete req.body._id; }
  var query;
  if(req.body.newContact)
    Fournisseur.findByIdAndUpdate(req.params.id, {
      $push:{
        _ContactsFournisseur : req.body.newContact
      }
    }, callback);
  else
    Fournisseur.findById(req.params.id, callback);



};

//// Get a single fournisseur
//exports.show = function(req, res) {
//  Fournisseur.findById(req.params.id, function (err, fournisseur) {
//    if(err) { return handleError(res, err); }
//    if(!fournisseur) { return res.send(404); }
//    return res.json(fournisseur);
//  });
//};
//
//// Deletes a fournisseur from the DB.
//exports.destroy = function(req, res) {
//  Fournisseur.findById(req.params.id, function (err, fournisseur) {
//    if(err) { return handleError(res, err); }
//    if(!fournisseur) { return res.send(404); }
//    fournisseur.remove(function(err) {
//      if(err) { return handleError(res, err); }
//      return res.send(204);
//    });
//  });
//};

function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
