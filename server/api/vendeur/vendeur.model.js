'use strict';

var mongoose = require('mongoose'),
  Schema = mongoose.Schema;

var VendeurSchema = new Schema({
  nom: String,
  email: String,
  telephone: String,
  active: Boolean

});

module.exports = mongoose.model('Vendeur', VendeurSchema);
