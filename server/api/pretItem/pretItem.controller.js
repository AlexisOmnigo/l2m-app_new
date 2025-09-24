'use strict';

var _ = require('lodash');
var PretItem = require('./pretItem.model');

exports.getByPret = function(req, res) {
  PretItem
    .find({'_pret': req.params.id})
    .populate('_produit')
    .exec(function(err, items) {
      if(err) { return handleError(res, err); }
      return res.json(200, items);
  });
};

//exports.addItemToPret = function(req, res) {
//  var retValue = {
//    _produit: {}
//  };
//  // get Produit by sku
//  var Produit = require('../produit/produit.model');
//  Produit.findOne({ 'sku': req.body.sku}, function(err, produit) {
//    if(err) { return handleError(res, err); }
//    if(!produit) { return res.send(404); }
//    retValue._produit.sku = produit.sku;
//    retValue._produit.nom = produit.nom;
//
//    //update la quantite en pret dans la collection produits
//    produit.qte[req.body.entrepot].pret = (produit.qte[req.body.entrepot].pret) ? produit.qte[req.body.entrepot].pret + req.body.qteEmprunt : req.body.qteEmprunt;
//    produit.markModified('transit'); //necessaire pour que .save sache qu'un array a ete modifie
//    produit.save(function (err) {
//      if (err) { return handleError(res, err); }
//      // add Produit to pretItems
//      var item = {
//        _pret: req.body._pret,
//        entrepot: req.body.entrepot,
//        qteEmprunt: req.body.qteEmprunt,
//        _produit: produit._id,
//        dateCree: new Date(),
//        active: true
//      };
//      PretItem.create(item, function(err, createdItem) {
//        if(err) { return handleError(res, err); }
//        retValue._id = createdItem._id;
//        retValue._pret = createdItem._pret;
//        //update le document Pret
//        var Pret = require('../pret/pret.model');
//        Pret.findById(createdItem._pret, function(err, pret) {
//          if (err) { return handleError(res, err); }
//          //update Pret._pretItems
//          pret._pretItems.push(createdItem._id);
//          pret.markModified('_pretItems');
//          //update Pret.qteSorti
//          var qte = pret.qteSorti || 0;
//          pret.qteSorti = qte + req.body.qteEmprunt;
//          //save le document Pret
//          pret.save(function (err) {
//            if (err) { return handleError(res, err); }
//            return res.json(200, retValue);
//          });
//        });
//      });
//    });
//  });
//};

//exports.modifier = function(req, res) {
//  PretItem
//    .findOne({'_id': req.body._id})
//    .populate('_produit')
//    .exec(function (err, item) {
//      if (err) { return handleError(res, err); }
//      if(!item) { return res.send(404); }
//      //update la qte en transit dans l'objet Produit (sorti par le populate)
//      item._produit.qte[item.entrepot].pret += (req.body.modifEmprunt || 0) - (item.qteEmprunt || 0);
//      item._produit.qte[item.entrepot].pret -= (req.body.modifRetour || 0) - (item.qteRetour || 0);
//      item._produit.markModified('transit');
//      //update qteRetour et qteEmprunt de l'objet PretItem
//      item.qteEmprunt = req.body.modifEmprunt;
//      item.qteRetour = req.body.modifRetour;
//      item.dateModifie = new Date();
//      //save du Produit
//      item._produit.save(function(err) {
//        if (err) { return handleError(res, err); }
//        //save du PretItem
//        item.save(function (err, updatedItem) {
//          if (err) { return handleError(res, err); }
//          return res.json(200, updatedItem);
//        });
//      });
//    });
//};

function handleError(res, err) {
  return res.send(500, err);
}

// Get list of pretItems
//exports.index = function(req, res) {
//  PretItem.find(function (err, pretItems) {
//    if(err) { return handleError(res, err); }
//    return res.json(200, pretItems);
//  });
//};
