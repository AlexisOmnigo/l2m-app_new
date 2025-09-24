'use strict';

var _ = require('lodash');
var Note = require('./note.model');
var nodemailer = require('nodemailer');

// Get list of notes
exports.index = function(req, res) {
  Note.find(function (err, notes) {
    if(err) { return handleError(res, err); }
    return res.json(200, notes);
  });
};

// count le nombre de notes selon le client
exports.count = function(req, res) {
  Note.count(
    { '_client': req.body.id },
    function(err, nb) {
      if(err) { return handleError(res, err); }
      return res.json(nb);
    }
  );
};

// retourne la liste des notes selon le client, le tri et la pagination
exports.list = function(req, res) {
  var itemsToSkip = (req.body.page - 1) * req.body.itemsPerPage;
  Note
    .find({ '_client': req.body.id })
    .skip(itemsToSkip)
    .limit(req.body.itemsPerPage)
    .sort(req.body.sort)
    .populate('_alerte')
    .exec(function (err, notes) {
      if(err) { return handleError(res, err); }
      return res.json(200, notes);
    });
};

// Creates a new note in the DB.
exports.create = function(req, res) {
  req.body.dateCree = new Date();
  Note.create(req.body, function(err, note) {
    if(err) { return handleError(res, err); }

    //update _notes dans Client
    var Client = require('../client/client.model');
    Client.findById(note._client, function(err, client) {
      if(err) { return handleError(res, err); }
      client._notes.push(note._id);
      client.markModified('_notes');
      client.save(function (err) {
        if(err) { return handleError(res, err); }
        return res.json(201, note);
      })
    });
  });
};

// Updates an existing note in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  Note.findById(req.params.id, function (err, note) {
    if (err) { return handleError(res, err); }
    if(!note) { return res.send(404); }
    var updated = _.merge(note, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, note);
    });
  });
};

// Deletes a Note from the DB.
exports.destroy = function(req, res) {
  Note.findById(req.params.id, function (err, note) {
    if(err) { return handleError(res, err); }
    if(!note) { return res.send(404); }
    var Client = require('../client/client.model');
    Client.findById(note._client, function(err, client) {
      if(err) { return handleError(res, err); }
      client._notes.remove(note._id);
      client.save(function (err) {
        if(err) { return handleError(res, err); }
        note.remove(function(err) {
          if(err) { return handleError(res, err); }
          return res.send(204);
        });
      });
    });
  });
};

// Envoyer la note par courriel à tous le monde chez L2M
exports.email = function(req, res) {

  var html =
    "<html>" +
    "<style>@font-face {font-family:Calibri; panose-1:2 15 5 2 2 2 4 3 2 4;}</style>" +
    "<p>Une note a été ajouté pour le client <strong>" + req.body.client.nom + "</strong></p>" +
    "<hr><p>" + req.body.note.description + "</p><hr>" +
    "<p>Date: <strong>" + req.body.note.dateCree + "</strong><br>" +
    "Créateur: <strong>" + req.body.sender.name + "</strong></p>" +
    "<p><i>Ce courriel a été envoyer à partir de l'Intranet de L2 Marketing</i></p>" +
    "</html>";

  var transporter = nodemailer.createTransport({
    host: 'smtp.oricom.ca' || 'mailsec06.bzinc.ca',
    port: 25,
    secure: false,
    tls: {
      rejectUnauthorized: false
    }
  });

  transporter.sendMail({
    from: '' + req.body.sender.name + ' <' + req.body.sender.email + '>',
    to: 'tous@l2marketing.ca',
    subject: 'Une note a été ajouté à l\'Intranet',
    html: html
  }, function(error, info){
    if(error){
      console.log(error);
      return res.send(500, error)
    }else{
      console.log('Message sent: ' + info.response);
      return res.send(200, info);
    }
  });
};

function handleError(res, err) {
  return res.send(500, err);
}
