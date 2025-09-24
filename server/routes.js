/**
 * Main application routes
 */

'use strict';
var path = require('path'),
  errors = require('./components/errors'),
  fs = require('fs'),
  _ = require('lodash'),
  crypto = require('crypto');

var auth = require(path.join(__dirname, './auth/auth.service.js'));

module.exports = function(app) {

  // Insert routes below
  app.use('/api/resultats', require('./api/resultat'));
  app.use('/api/contactsFournisseurs', require('./api/contactsFournisseur'));
  app.use('/api/escomptes', require('./api/escompte'));
  app.use('/api/vendeurs', require('./api/vendeur'));
  app.use('/api/fournisseurs', require('./api/fournisseur'));
  app.use('/api/pretItems', require('./api/pretItem'));
  app.use('/api/prets', require('./api/pret'));
  app.use('/api/contacts', require('./api/contact'));
  app.use('/api/notes', require('./api/note'));
  app.use('/api/clients', require('./api/client'));
  app.use('/api/produits', require('./api/produit'));
  app.use('/api/users', require('./api/user'));

  app.use(function(req, res, next){
    req.isAuthenticated = false;
    next();
  });

  app.use('/auth', require('./auth'));

  app.post('/cert/request', /* Auth validation middleware , */ function(req, res) {

    var toSign = req.body.requestToSign;

    fs.readFile(path.join(__dirname, './certs/qztray_rsa'), 'utf-8', function(err, privateKey) {
      var sign = crypto.createSign('SHA1');

      sign.update(toSign);
      var signature = sign.sign(privateKey, 'base64');

      res.set('Content-Type', 'text/html');
      res.send(signature);

    });
  });

  app.get('/cert', /* Auth validation middleware , */ function(req, res) {
    fs.readFile(path.join(__dirname, './certs/qztray-cert.x509'), 'utf-8', function(err, cert) {
      res.set('Content-Type', 'text/html');
      res.send(cert);
    });
  });


  app.get('/printer/qz-print',  function(req, res) {
    res.sendfile(path.join(__dirname, '../printer/', 'qz-print.jar'));
    //res.senfile('/client/printer/qz-print.jar');
  });
  app.get('/printer/qz-websocket.js',  function(req, res) {
    res.sendfile(path.join(__dirname, '../printer/', 'qz-websocket.js'));
    //res.senfile('/client/printer/qz-print.jar');
  });
  app.get('/printer/deploy-java',  function(req, res) {
    res.sendfile(path.join(__dirname, '../printer/', 'deployJava.js'));
    //res.senfile('/client/printer/qz-print.jar');
  });
  app.get('/js/deployJava.js', function (req, res) {
    res.sendfile(path.join(__dirname, '../printer/', 'deployJava.js'));
  });
  app.get('/printer/plugin-detect',  function(req, res) {
    res.sendfile(path.join(__dirname, '../printer/', 'PluginDetect.js'));
    //res.senfile('/client/printer/qz-print.jar');
  });

  //app.get('/asd/qweqweasd123dgasd', function(req, res) {
  //  var mongoose = require('mongoose');
  //  var async = require('async');
  //  var LOCAL_DB_CONNECTION = 'mongodb://localhost/l2m';
  //  var PROD_DB_CONNECTION = 'mongodb://antoine:Mous44tache@10.254.0.13:27017/l2m';
  //  var localProduits = [];
  //
  //  mongoose.connect(LOCAL_DB_CONNECTION, function(err, cn) {
  //    var Produit = mongoose.connection.models.Produit;
  //    Produit.find({}, function(err, produits) {
  //      for(var i in produits) {
  //        //if(localProduits.length > 15)
  //        //  continue;
  //        localProduits.push(
  //          {
  //            sku: produits[i].sku,
  //            _id: produits[i]._id,
  //            prix:  produits[i].prix
  //          }
  //        )
  //      }
  //
  //      //console.log(localProduits[444]);
  //      mongoose.connection.close();
  //      mongoose.connect(PROD_DB_CONNECTION, function(err) {
  //        //console.log(mongoose.connection);
  //        Produit = mongoose.connection.models.Produit;
  //        async.eachSeries(localProduits, function(produit, next){
  //          console.log(produit);
  //          Produit.findByIdAndUpdate(produit._id, {prix: (produit.prix || 0)}, function(err) {
  //            if(err){return next(err);}
  //            return next(null);
  //          })
  //        }, function done(err) {
  //          if(err){console.error(err); return res.send(err)}
  //          res.send('DONE');
  //        })
  //      });
  //
  //    });
  //
  //  });
  //
  //});
  // All undefined asset or api routes should return a 404
  app.route('/:url(api|auth|components|app|bower_components|assets)/*')
    .get(errors[404]);

  // All other routes should redirect to the index.html
  app.route('/*')
    .get(function(req, res) {
      res.sendfile(app.get('appPath') + '/index.html');
    });



};
