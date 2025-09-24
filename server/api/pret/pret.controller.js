'use strict';

var _ = require('lodash');
var Pret = require('./pret.model');

// Get list of prets
exports.index = function(req, res) {
  Pret.find(function (err, prets) {
    if(err) { return handleError(res, err); }
    return res.json(200, prets);
  });
};

// Get a single pret
exports.show = function(req, res) {
  Pret
    .findById(req.params.id)
    .populate('_client')
    .exec(function (err, pret) {
      if(err) { return handleError(res, err); }
      if(!pret) { return res.send(404); }
      return res.json(pret);
    });
};

// count le nombre de prets selon le client
exports.count = function(req, res) {

  Pret.count(
    { '_client': req.body.id },
    function(err, nb) {
      if(err) { return handleError(res, err); }
      return res.json(nb);
    }
  );
};

exports.countActif = function(req, res) {
  Pret.count(
    {
      qteSorti: {$exists: true, $ne: null}
    }
  )
    .where('qteSorti').ne(0)
    .exec(function(err, nb) {
      if(err) { return handleError(res, err); }
      return res.json(nb);
    })
};

exports.listAllActif = function(req, res) {

  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  Pret.find(
    {
      qteSorti: {$exists: true, $ne: null}
    })
    .where('qteSorti').ne(0)
    .skip(itemsToSkip)
    .limit(req.body.itemsPerPage)
    .populate('_client')
    .sort(req.body.sort)
    .exec(function(err, nb) {
      if(err) { return handleError(res, err); }
      return res.json(nb);
    })
};

// retourne la liste des prets selon le client, le tri et la pagination
exports.list = function(req, res) {
  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  var pretQuery = Pret
    .find({ '_client': req.body.id })
    .populate('_pretItems')
    .skip(itemsToSkip)
    .limit(req.body.itemsPerPage)
    .sort(req.body.sort);
  if(req.body.historique) {
    pretQuery.where({qteSorti : 0});
  }else {
    pretQuery.where({qteSorti : {$ne : 0}});
  }
  pretQuery.exec(function (err, prets) {
      if(err) { return handleError(res, err); }
      return res.json(200, prets);
    });
};

exports.listAll = function(req, res) {
  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  var pretQuery = Pret;
  if(req.body.id) {
    pretQuery = Pret.find({ '_client': req.body.id });
  }else {
    pretQuery = Pret.find();
  }
  console.log(itemsToSkip);
  pretQuery.populate('_pretItems')
    .populate('_client')
    .skip(itemsToSkip)
    .limit(req.body.itemsPerPage)
    .sort(req.body.sort);
  if(req.body.historique) {
    pretQuery.where({qteSorti : 0});
  }else {
    pretQuery.where({qteSorti : {$ne : 0}});
  }
  pretQuery.exec(function (err, prets) {
    if(err) { return handleError(res, err); }
    return res.json(200, prets);
  });
};

// Creates a new pret in the DB.
exports.create = function(req, res) {
  req.body.entrepot = req.user.entrepot.toString().toUpperCase();
  Pret.create(req.body, function(err, pret) {
    if(err) { return handleError(res, err); }

    //ajouter id du nouveau pret dans client._prets
    var Client = require('../client/client.model');
    Client.findById(pret._client, function (err, client) {
      if (err) { return handleError(res, err); }
      if(!client) { return res.send(404); }
      client._prets.push(pret._id);
      client.save(function (err) {
        if (err) { return handleError(res, err); }
      });
    });

    //retourner le nouveau pret cree
    return res.json(201, pret);
  });
};

// Updates an existing pret in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  if(req.body._pretItems) { delete req.body._pretItems; }
  Pret.findById(req.params.id, function (err, pret) {
    if (err) { return handleError(res, err); }
    if(!pret) { return res.send(404); }
    var updated = _.merge(pret, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, pret);
    });
  });
};

// Deletes a pret from the DB.
exports.destroy = function(req, res) {
  Pret.findById(req.params.id, function (err, pret) {
    if(err) { return handleError(res, err); }
    if(!pret) { return res.send(404); }
    pret.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

// Ajouter un item à un pret
exports.ajouterItem = function(req, res) {
  Pret
    .findById(req.body._pret, function (err, pret) {
      if(err) { return handleError(res, err); }
      if(!pret) { return res.send(404); }
      // trouver le produit
      var Produit = require('../produit/produit.model');
      Produit.findOne({ 'sku': req.body.sku}, function(err, produit) {
        if (err) { return handleError(res, err); }
        if (!produit) { return res.send(404); }
        var retValue = { _produit: {} };
        retValue._produit.sku = produit.sku;
        retValue._produit.nom = produit.nom;
        // modifier produit (quantité et _prets)
        produit.qte[req.body.entrepot].pret = (produit.qte[req.body.entrepot].pret) ? produit.qte[req.body.entrepot].pret + req.body.qteEmprunt : req.body.qteEmprunt;
        produit._prets.push(pret._id);
        produit.markModified('_prets');
        produit.save(function (err) {
          if(err) { return handleError(res, err); }
          // creer le pretItem
          var item = {
            _pret: req.body._pret,
            _produit: produit._id,
            dateCree: new Date(),
            entrepot: req.body.entrepot,
            qteEmprunt: req.body.qteEmprunt
          };
          var PretItem = require('../pretItem/pretItem.model');
          PretItem.create(item, function(err, pretItem) {
            if (err) { return handleError(res, err); }
            retValue._id = pretItem._id;
            retValue._pret = pretItem._pret;
            // modifier pret (_pretItems et qteSorti)
            pret._pretItems.push(pretItem._id);
            pret.markModified('_pretItems');
            var qte = pret.qteSorti || 0;
            pret.qteSorti = qte + req.body.qteEmprunt;
            // save le document Pret
            pret.save(function (err) {
              if (err) { return handleError(res, err); }
              return res.json(200, retValue);
            });
          });
        });
      });
    });
};

// Modifier les qte sorti ou retourné d'un pretItem
exports.modifierItem = function(req, res) {
  Pret
    .findOne({'_id': req.body._pret})
    .populate({ path: '_pretItems', match: {'_id': req.body._id }})
    .exec(function (err, pret) {
      if(err) { return handleError(res, err); }
      if(!pret) { return res.send(404); }
      Pret.populate(pret._pretItems[0], { path: '_produit', model: 'Produit'}, function (err, item) {
        var diffEmprunt = (req.body.modifEmprunt || 0) - (item.qteEmprunt || 0);
        var diffRetour = (req.body.modifRetour || 0) - (item.qteRetour || 0);
        //update la qte en transit dans le document Produit (sorti par le populate)
        item._produit.qte[item.entrepot].pret += diffEmprunt;
        item._produit.qte[item.entrepot].pret -= diffRetour;
        item._produit.markModified('transit');
        //update qteRetour et qteEmprunt de le document PretItem
        item.qteEmprunt = req.body.modifEmprunt;
        item.qteRetour = req.body.modifRetour;
        item.dateModifie = new Date();
        //save du Produit
        item._produit.save(function(err) {
          if(err) { return handleError(res, err); }
          //save du PretItem
          item.save(function (err, updatedItem) {
            if(err) { return handleError(res, err); }
            //update Pret.qteSorti
            pret.qteSorti = pret.qteSorti || 0;
            pret.qteSorti += diffEmprunt;
            pret.qteSorti -= diffRetour;
            pret.save(function (err) {
              if(err) { return handleError(res, err); }
              return res.json(200, updatedItem);
            });
          });
        });

      });
    });
};

//Sortir le nombre de prets qui ont le sku demande en pret
exports.retourCount = function(req, res) {
  var Produit = require('../produit/produit.model');
  Produit
    .findOne({'sku': req.body.sku}, function (err, produit) {
      if(err) { return handleError(res, err); }
      // compter et retourner le nombre de valeur unique dans produit._prets
      // (pour éliminer les cas où le même produit serait entrer 2 fois dans un pret)
      var counts = {}, t = 0;
      if (produit) {
        for (var i = 0; i < produit._prets.length; i++) {
          counts[produit._prets[i]] = 1 + (counts[produit._prets[i]] || 0);
          if (counts[produit._prets[i]] === 1) { t++; }
        }
      }
      return res.json(t);
    });
};

//Sortir la liste des prets qui ont le sku demande en pret
exports.retourList = function(req, res) {
  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  var Produit = require('../produit/produit.model');
  Produit
    .findOne({'sku': req.body.sku}, function (err, produit) {
      if(err) { return handleError(res, err); }
      if (produit) {
        Pret
          .find({ '_id': { $in: produit._prets }})
          .populate({ path: '_client'})
          .skip(itemsToSkip)
          .limit(req.body.itemsPerPage)
          .sort(req.body.sort)
          .exec(function (err, prets) {
            if(err) { return handleError(res, err); }
            return res.json(200, prets);
          });
      } else {
        return res.send(500);
      }
    });
};

function handleError(res, err) {
  console.error(err)
  return res.send(500, err);
}
