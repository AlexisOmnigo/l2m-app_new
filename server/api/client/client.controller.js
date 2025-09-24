'use strict';

var _ = require('lodash');
var Client = require('./client.model');
var Escompte = require('../escompte/escompte.model');

// Get list of clients
exports.index = function(req, res) {
  Client.find(function (err, clients) {
    if(err) { return handleError(res, err); }
    return res.json(200, clients);
  });
};
// Get a single client
//exports.show = function(req, res) {
//  Client.findById(req.params.id, function (err, client) {
//    if(err) { return handleError(res, err); }
//    if(!client) { return res.send(404); }
//    return res.json(client);
//  });
//};
exports.show = function(req, res) {
  Client
    .findById(req.params.id)
    .populate({
      path: '_contacts',
      match: { active: true}
    })
    .populate({
      path: '_estMembreDe',
      select: 'nom'
    })
    .populate('_vendeur')
    .exec(function (err, client) {
      if(err) { return handleError(res, err); }
      if(!client) { return res.send(404); }
      return res.json(client);
    })
};
exports.getNom = function(req, res) {
  Client
    .findById(req.params.id)
    .select('nom')
    .exec(function (err, client) {
      if(err) { return handleError(res, err); }
      if(!client) { return res.send(404); }
      return res.json(client);
    })
};
exports.bannieres = function(req, res) {
  Client
    .find({ 'banniere': true })
    .select('nom')
    .exec(function (err, clients) {
      if(err) { return handleError(res, err); }
      if(!clients) { return res.send(404); }
      return res.json(200, clients);
    })
};
exports.getFournisseurs = function(req, res) {
  Client
    .findById(req.params.id)
    .populate('_escomptes')
    .exec(function(err, clients) {
      if(err) { return handleError(res, err); }
      if(!clients) { return res.send(404); }
      Client
        .populate(clients, {path : '_escomptes._fournisseur', model : 'Fournisseur'},
        function(err, result) {
        if(err) { return handleError(res, err); }
        if(!result) { return res.send(404); }
        return res.json(clients);
      });
    })
}
// Creates a new client in the DB.
exports.create = function(req, res) {
  Client.create(req.body, function(err, client) {
    if(err) { return handleError(res, err); }
    return res.json(201, client);
  });
};

// Updates an existing client in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  if(req.body._contacts) { delete req.body._contacts; }
  if(req.body._prets) { delete req.body._prets; }
  Client.findById(req.params.id, function (err, client) {
    if (err) { return handleError(res, err); }
    if(!client) { return res.send(404); }
    var updated = _.merge(client, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, client);
    });
  });
};

// Deletes a client from the DB.
exports.destroy = function(req, res) {
  Client.findById(req.params.id, function (err, client) {
    if(err) { return handleError(res, err); }
    if(!client) { return res.send(404); }
    client.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

// Sortir array de client selon les criteres de recherche (pour le typeahead)
exports.typeahead = function(req, res) {
  //Client.find({})
  //  .exec(function(err, clients) {
  //    clients.forEach(function(client) {
  //      client.save(function(err, rows) {
  //
  //      })
  //
  //    })
  //  });
//  var Contact = require('../contact/contact.model');
//  Contact.find({})
//    .exec(function(err, contacts){
//      contacts.forEach(function(contact) {
//        contact.save();
//      })
//    })
//}
  var limit = req.body.limit || 25;
    Client
      .find({"nom": new RegExp(req.body.nom, "i")})
      .and({active : true})
      .sort('nom')
      .limit(limit)
      .select('nom')
      .exec(function (err, clients) {
        if(err) { return handleError(res, err); }
        return res.json(200, clients);
      });
};

// Sortir array de client selon les criteres de recherche avancé (cherche dans client et contact)
exports.recherche = function(req, res) {

  var limit = req.body.limit || 100;
  var Contact = require('../contact/contact.model');
  var search = req.body;
  console.log(search);

  var contactQuery = Contact.find({});
  var isContactQuery = false;
  var isEscompteQuery = false;
  if(search.contact){
    if(search.contact.nom){
      var tmp = _.deburr(search.contact.nom).toLowerCase();
      if(tmp) {
        isContactQuery = true;
        console.log('Search : contact nom');
        contactQuery.and(
          {
            "nomSearchable": new RegExp(tmp, "i")
          });
      }
    }
    if(search.contact.prenom){
      var tmp = _.deburr(search.contact.prenom).toLowerCase();
      if(tmp) {
        isContactQuery = true;
        console.log('Search : contact prenom');
        contactQuery.and(
          {
            "prenomSearchable": new RegExp(tmp, "i")
          });
      }
    }
    if(search.contact.cellulaire) {
      var tmp = (search.contact.cellulaire).replace(/\s/g, '').replace('(', '').replace(')', '').replace('-', '');
      if(tmp) {
        isContactQuery = true;
        console.log('Search : contact cell');
        contactQuery.and(
          {
            "telCellSearchable": new RegExp(tmp, "i")
          });
      }
    }
  }

  //if(search.cellulaire) {
  //  contactQuery.and( {"telCell": new RegExp(req.body.crit, "i")});
  //}

  contactQuery.select('_client');
  contactQuery.exec(function(err, idsMatchContact) {


    var escompteQuery = Escompte
      .find({})
      .select('_client -_id');
    if(search.numCompte){
      isEscompteQuery = true;
      escompteQuery.and({"numero": search.numCompte});
    }
    escompteQuery.exec(function(err, escompteIds){
      if(err) { return handleError(res, err); }
      var clientQuery = Client.find({});
      if(isEscompteQuery){
        var _escompteIds = [];
        escompteIds.forEach(function(eachRow){
          _escompteIds.push(eachRow._client);
        });

        clientQuery.and({"_id": {$in: _escompteIds}})
      }
      if(isContactQuery) {
        console.log('Search : ya des contacts');
        clientQuery.and({"_contacts": {$in: idsMatchContact}})
      }
      if(search.nom){
        var tmp = _.deburr(search.nom).toLowerCase();
        if(tmp) {
          console.log('Search : nom');
          clientQuery.and(
            {
              "nomSearchable": new RegExp(tmp, "i")
            });
        }
      }
      if(search.ville){
        var tmp = _.deburr(search.ville).replace('-', '').replace(/\s/g, '').toLowerCase();
        if(tmp) {
          console.log('Search : ville');
          clientQuery.and(
            {
              "villeSearchable": new RegExp(tmp, "i")
            });
        }
      }
      if(search.codePostal){
        var tmp = _.deburr(search.codePostal).toLowerCase().replace(/\s/g, '');
        if(tmp) {
          console.log('Search : code postal');
          clientQuery.and(
            {
              "codePostalSearchable": new RegExp(tmp, "i")
            });
        }
      }
      if(search.telephone){
        var tmp = _.deburr(search.telephone).replace('(', '').replace(')', '').replace('-', '');
        if(tmp) {
          console.log('Search : tel');
          clientQuery.and(
            {
              "telephoneSearchable": new RegExp(tmp, "i")
            });
        }
      }
      if(search.banniere){
        console.log('Search : Bannière');
        clientQuery.and(
          {
            "_estMembreDe": search.banniere
          });
      }
      if(search.vendeur){
        clientQuery.and(
          {
            "_vendeur": search.vendeur
          });
      }
      //
      //
      //console.log({RESULAT: resultat});
      //

      clientQuery.sort('nom')
        .limit(limit)
        .select('nom adresse')
        .exec(function (err, clients) {
          if(err) { return handleError(res, err); }
          return res.json(200, clients);
        });


    });

  });
  //}
  //if(err) { return handleError(res, err); }
  //
  //console.log(idsMatchContact.length);
  ////if(idsMatchContact.length){


  //Client
  //      .find({})
  //      .or([
  //        {"nom": new RegExp(req.body.crit, "i")},
  //        {"telephone": new RegExp(req.body.crit, "i")},
  //{"_contacts": { $in: idsMatchContact } }
  //])
  //.sort('nom')
  //.limit(limit)
  //.select('nom adresse')
  //.exec(function (err, clients) {
  //  if(err) { return handleError(res, err); }
  //  return res.json(200, clients);
  //});

  //Contact
  //  .find({})
  //  .or([
  //    {"nom": new RegExp(req.body.crit, "i")},
  //    {"prenom": new RegExp(req.body.crit, "i")},
  //    {"email": new RegExp(req.body.crit, "i")},
  //    {"telBureau": new RegExp(req.body.crit, "i")},
  //    {"telCell": new RegExp(req.body.crit, "i")}
  //  ])
  //  .select('_client')
  //  .exec(function (err, idsMatchContact) {
  //    Client
  //      .find({})
  //      .or([
  //        {"nom": new RegExp(req.body.crit, "i")},
  //        {"telephone": new RegExp(req.body.crit, "i")},
  //        {"_contacts": { $in: idsMatchContact } }
  //      ])
  //      .sort('nom')
  //      .limit(limit)
  //      .select('nom adresse')
  //      .exec(function (err, clients) {
  //        if(err) { return handleError(res, err); }
  //        return res.json(200, clients);
  //      });
  //  });
};

function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
