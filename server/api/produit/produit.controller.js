'use strict';

var _ = require('lodash');
var Produit = require('./produit.model');
var Pret = require('../pret/pret.model');
var PretItem = require('../pretItem/pretItem.model');
var Printing = require('./printing.model');
var async = require('async');


function tryParseInt(str, defaultValue){
  var retValue = defaultValue;
  if(str !== null) {
    if(str.length > 0) {
      if (!isNaN(str * 1)) {
        console.log('is a number');
        retValue = parseInt(str);
      }
    }
  }
  return retValue;
}
// Retourne le nombre de produits à afficher (pour calculer la pagination)
exports.count = function(req, res) {
  var query = Produit.count({});
  query.or([
    {"sku": new RegExp(req.body.search, "i")},
    {"nom": new RegExp(req.body.search, "i")}
  ]);
  if(req.body.fournisseursIds){
    query.where('_fournisseur').in(req.body.fournisseursIds);
  }
  var entrepot =req.body.entrepot;
  if(req.body.startPage && req.body.endPage){
    query.where('page')
      .gte(parseInt(req.body.startPage))
      .lte(parseInt(req.body.endPage));
  }else if(req.body.endPage){
    query.where('page')
      .lte(parseInt(req.body.endPage));
  }else if (req.body.startPage){
    query.where('page')
      .gte(parseInt(req.body.startPage))
  }
  if(req.body.dispo && req.body.dispo == 'dispo'){
    if(entrepot == 'mtl'){
      query
        .where({'qte.mtl' : {$exists: true}})
        .$where('this.qte.mtl.stock > this.qte.mtl.pret');
    }else{
      query
        .where({'qte.qbc' : {$exists: true}})
        .$where('this.qte.qbc.stock > this.qte.qbc.pret');
    }
  }
  query.exec(function (err, nb) {
    if(err) {
      console.error(err);
      return handleError(res, err);
    }
    return res.json(nb);
  });
  //Produit.count(
  //  { $or:
  //    [
  //      {"sku": new RegExp(req.body.search, "i")},
  //      {"nom": new RegExp(req.body.search, "i")}
  //    ]
  //  }, function (err, nb) {
  //    if(err) { return handleError(res, err); }
  //    return res.json(nb);
  //  });
};

// Retourne la liste des produits selon le numéro de page, le nb d'item par page, critère de recherche, tri
exports.list = function(req, res) {
  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  var searchCondition = {};
  if(req.body.startPage && req.body.endPage){
    searchCondition.page = {$gte: parseInt(req.body.startPage), $lte: parseInt(req.body.endPage)};
    //.gte()
    //.lte());
  }else if(req.body.endPage){
    searchCondition.page = {$lte: parseInt(req.body.endPage)};
    //query.where('page')
    //  .lte(parseInt(req.body.endPage));
  }else if (req.body.startPage){
    searchCondition.page = {$gte: parseInt(req.body.startPage)};
    //query.where('page')
    //  .gte(parseInt(req.body.startPage))
  }
  var query = Produit.find(searchCondition);
  query.or([
    {"sku": new RegExp(req.body.search, "i")},
    {"nom": new RegExp(req.body.search, "i")}
  ]);

  if(req.body.fournisseursIds){
    query.where({'_fournisseur': {$in: req.body.fournisseursIds}});
  }

  var entrepot = req.body.entrepot;

  if(req.body.dispo && req.body.dispo == 'dispo'){
    if(entrepot == 'mtl'){
      query
        .where({'qte.mtl' : {$exists: true}})
        .$where('this.qte.mtl.stock > this.qte.mtl.pret');
    }else{
      query
        .where({'qte.qbc' : {$exists: true}})
        .$where('this.qte.qbc.stock > this.qte.qbc.pret');
    }

  }
  query.skip(itemsToSkip);
  query.limit(req.body.itemsPerPage);
  query.populate('_fournisseur');
  query.sort(req.body.sort);
  query.exec(function (err, produits) {
    if(err) {
      console.error(err);
      return handleError(res, err);
    }
    return res.json(200, produits);
  });
};

exports.preparePrint = function(req, res) {
  var query = Produit.find({});
  query.or([
    {"sku": new RegExp(req.body.search, "i")},
    {"nom": new RegExp(req.body.search, "i")}
  ]);
  console.log(req.body.fournisseursIds);
  if(req.body.fournisseursIds){
    query.where({'_fournisseur': {$in: req.body.fournisseursIds}});
  }
  var entrepot =req.body.entrepot;
  if(req.body.startPage && req.body.endPage){
    query.where('page')
      .gt(req.body.startPage)
      .lt(req.body.endPage);
  }else if(req.body.endPage){
    query.where('page')
      .lt(req.body.endPage);
  }else if (req.body.startPage){
    query.where('page')
      .gt(req.body.startPage)
  }

  if(req.body.dispo && req.body.dispo == 'dispo'){
    if(entrepot == 'mtl'){
      query
        .where({'qte.mtl' : {$exists: true}})
        .$where('this.qte.mtl.stock > this.qte.mtl.pret');
    }else{
      query
        .where({'qte.qbc' : {$exists: true}})
        .$where('this.qte.qbc.stock > this.qte.qbc.pret');
    }

  }
  query.sort(req.body.sort);
  query.exec(function (err, produits) {
    if(err) {
      console.error(err);
      return handleError(res, err);
    }
    var productsToPrint = [];
    var selected = req.body.selected || [];

    if(!selected.length){
      res.json(false);
    }

    console.log(produits);

    for(var i in produits){
      if(!!selected[i]){
        productsToPrint.push({
          sku: produits[i].sku,
          page: produits[i].page || 0,
          price: produits[i].prix,
          qte: produits[i].qte
        })
      }
    }
    res.json({results: productsToPrint, asd: 'ASD'})
  });
  //res.json('ASD');
};

// Retourne un produit a partir de son sku exact
exports.getBySku = function(req, res) {
  Produit.findOne({ 'sku': req.params.sku}, function (err, produit) {
    if(err) { return handleError(res, err); }
    if(!produit) { return res.send(404); }
    return res.json(produit);
  });
};

// Get list of produits
exports.index = function(req, res) {
  Produit.find(function (err, produits) {
    if(err) { return handleError(res, err); }
    return res.json(200, produits);
  });
};

// Get a single produit
exports.show = function(req, res) {
  Produit.findById(req.params.id, function (err, produit) {
    if(err) { return handleError(res, err); }
    if(!produit) { return res.send(404); }
    return res.json(produit);
  });
};

// Creates a new produit in the DB.
exports.create = function(req, res) {
  Produit.create(req.body, function(err, produit) {
    if(err) { return handleError(res, err); }
    return res.json(201, produit);
  });
};

// Updates an existing produit in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  Produit.findById(req.params.id, function (err, produit) {
    if (err) { return handleError(res, err); }
    if(!produit) { return res.send(404); }
    var updated = _.merge(produit, req.body);
    updated.markModified('quantite');
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, produit);
    });
  });
};

// Deletes a produit from the DB.
exports.destroy = function(req, res) {
  Produit.findById(req.params.id, function (err, produit) {
    if(err) { return handleError(res, err); }
    if(!produit) { return res.send(404); }
    PretItem.find({_produit: req.params.id}, function(err, pretItem) {
      if(err) { return handleError(res, err); }
      if(!_.isEmpty(pretItem)) { return res.json({hasPret: true}); }
      produit.remove(function(err) {
        if(err) { return handleError(res, err); }
        return res.send(204);
      });
    });
  });
};

// Sortir array de produits selon les criteres de recherche (pour le typeahead)
exports.recherche = function(req, res) {
  var limit = req.body.limit || 25;
  Produit
    .find({})
    .or([
      {"sku": new RegExp(req.body.sku, "i")}
    ])
    .sort('sku')
    .limit(limit)
    .select('sku nom')
    .exec(function (err, clients) {
      if(err) { return handleError(res, err); }
      return res.json(200, clients);
    });
};

//exports.printing = function(req, res) {
//  console.log(req.body);
//  return res.json(200, {msg: "ASD"});
//};

exports.preparePrinting = function(req, res) {
  var produit = req.body.printInfo.produit;
  var qte = req.body.printInfo.qte;
  var user = req.body.user;

  console.log(req.body);

  var insertingArray = [];

  async.timesSeries(qte, function(n, callback){
    Printing.create({
      sku: produit.sku,
      nom: produit.nom || '',
      page: produit.page || 0,
      prix: produit.prix,
      userName: user.name,
      userId: user._id
    }, function(err) {
      callback(err);
    })
  }, function callbackDone(err) {
    if(err){
      return handleError(err);
    }else{
      res.json({success: true})
    }
  });

};

exports.getPrinting = function(req, res) {
  console.log('l asdjl;ffjl;askdfj l;asdjlsd')
  Printing.find({}, function(err, printings) {
    if(err) {
      console.error(err);
      handleError(err);
    }else{
      console.log(printings)
      res.json(printings);
    }

  })
};

exports.removePrinting = function(req, res) {
  if(req.params.userId){
    var userId = req.params.userId;
    Printing.remove({userId: userId}, function(err) {
      if(err) {
        return handleError(err);
      }else{
        res.json({success:true});
      }
    })
  }else{
    res.json({error: true, message: 'No user id specified'})
  }


};

exports.getPrets = function(req, res) {
  var itemId = req.params.id;
  console.log(itemId);
  PretItem.find({$and : [{_produit: itemId}, {qteEmprunt : {$gt: 0}}]})
    //.where('qteSorti').gt(0)
    .exec(function(err, pretItems) {
      if(err) {
        return res.status(500).send(err);
      }else{
        console.log(pretItems)
        var pretItemIds = _.map(pretItems, '_id');
        console.log(pretItemIds);
        Pret.find({$and: [{_pretItems: {$in: pretItemIds}}, {qteSorti: {$gt: 0}}]})
          .populate('_client')
          .exec(function(err, prets) {
            if(err) {
              return res.status(500).send(err);
            }else{
              res.json(prets);
            }
          })
      }

    })

};

exports.resetInventory = function(req, res) {

  function resetInventory(cb) {
    var query = {};
    console.log('updating inventory!')
    var value = {
      _prets: [],
      qte: {
        qbc: {
          pret: 0,
          stock: 0,
        },
        mtl: {
          pret: 0,
          stock: 0,
        }
      }
    };
    // Produit.find(query)
    //   .exec(cb);
    Produit
      .update(query, value, {multi: true})
      .exec(cb);
  }

  function resetPrets(cb) {
    var queryPret = {};
    var queryPretItem = {};
    console.log('Resseting prets items!')
    PretItem
      .remove(queryPret)
      .exec(function(err, data) {
        if(err){
          console.log('has errrored');
          return cb(err);
        }
        console.log('Resseting prets!')
        Pret.remove(queryPretItem)
          .exec(function(err, data) {
            return cb(err, data);
          })
      });
  }

  // function run () {
  //   Pret.find({
  //     qteSorti: {$exists: true, $ne: null}
  //   })
  //     .where('qteSorti').ne(0)
  //     .populate('_client')
  //     .populate('_pretItems')
  //     .populate('_pretItems._produit')
  //     .exec(function(err, prets) {
  //       var out = [];
  //       let pretItems = [].concat(...prets.map(x => x._pretItems.map(y => y._produit.toString())));
  //
  //       async.eachSeries(prets, function(pret, next) {
  //         Produit.find()
  //           .where('_id').in(pret._pretItems.map(x => x._produit))
  //           .exec((err, produits) => {
  //             // console.log(pret);
  //             // console.log(produits[0]);
  //             if(err) {
  //               console.error(err);
  //             }
  //             out.push({
  //               date: moment(pret.datePret).format('YYYY-MM-DD HH:mm:ss'),
  //               contact: pret.contactNom,
  //               compagnie_nom: pret._client.nom,
  //               compagnie_courriel: pret.rappel.email,
  //               items: produits.map(x => x.sku).join(', ')
  //             })
  //             next();
  //           })
  //       }, function done(err) {
  //         console.log('Done preping data.');
  //         require('fs').writeFileSync('prets.xlsx', json2xls(out), 'binary');
  //         console.log('Done writing file.');
  //       })
  //     })
  //
  // }
  //
  // run();
  resetInventory(function(err, data) {
    var itemsUpdated = data.n;
    if(err) {
      return handleError(res, err);
    }
    resetPrets(function(err, data) {
      if(err) {
        return handleError(res, err);
      }

      return res.json({
        itemsUpdated: itemsUpdated,
      });
    })
  })
};

function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
