'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var ResultatSchema = new Schema({
  FournisseurId: String,
  ClientCode: String,
  NomClient: String,
  ClientId: String,
  Jan: Number,
  Feb: Number,
  Mar: Number,
  Apr: Number,
  May: Number,
  Jun: Number,
  Jul: Number,
  Aug: Number,
  Sep: Number,
  Oct: Number,
  Nov: Number,
  Dec: Number,
  Year: Number
});

module.exports = mongoose.model('Resultat', ResultatSchema);
