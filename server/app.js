/**
 * Main application file
 */

'use strict';

// Set default node environment to development
process.env.NODE_ENV = process.env.NODE_ENV || 'development';

// Set serveur SMTP
process.env.SMTPSRV = process.env.SMTPSRV || '10.100.0.3';

var express = require('express');
var mongoose = require('mongoose');

var config = require('./config/environment');

// Connect to database
mongoose.connect(config.mongo.uri, config.mongo.options);

/*
  BZ AF : hack pour clearer la table des escomptes
  Décommenter, repartir le server et recommenter
  -> Ne doit s'executer qu'UNE seule fois
*/

//var async = require('async');
//var Escompte = require('./api/escompte/escompte.model');
//var Client = require('./api/client/client.model');
//var toDelete = [];
//Escompte.find({
//}).populate('_client').exec(function(err, escomptes) {
//  async.eachSeries(escomptes, function(escompte, cb) {
//    Client.findById(escompte._client, function(err, client) {
//      if(!client){
//        toDelete.push(escompte);
//        escompte.remove(function(err){
//          console.error(err);
//          cb();
//        });
//      }else{
//        cb();
//      }
//    })
//  }, function done(){
//    console.log(toDelete);
//  });
//});




// Populate DB with sample data
if(config.seedDB) { require('./config/seed'); }


console.log(config);
if(config.debug) {
  mongoose.set('debug', true);
}

//SSL
//var fs = require('fs');
//var sslOptions = {
//  key: fs.readFileSync('server/ssl/intranet.key'),
//  cert: fs.readFileSync('server/ssl/intranet.crt')
  //key: fs.readFileSync('/etc/ssl/certs/l2m/l2m.key'),
  //cert: fs.readFileSync('/etc/ssl/certs/l2m/l2m.crt')
//};
//var server = require('https').createServer(sslOptions, app);

// Setup server
var app = express();
var server = require('http').createServer(app);
require('./config/express')(app);
require('./routes')(app);



//Create Prod User
//
//var User = require('./api/user/user.model');
//User.create({
//    provider: 'local',
//    role: 'admin',
//    name: 'Maxence Deslandes',
//    email: 'mdeslandes@bzinc.ca',
//    password: 'bonjour123',
//    entrepot: 0
//  }, function() {
//    console.log('finished populating users');
//  }
//);


// Start server
server.listen(config.port, config.ip, function () {
  console.log('Express server listening on %d, in %s mode', config.port, app.get('env'));
});

// Expose app
var exports = module.exports = app;
