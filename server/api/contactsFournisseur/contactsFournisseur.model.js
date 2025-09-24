'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var ContactsFournisseurSchema = new Schema({
  name: String,
  info: String,
  active: Boolean,
  email: String,
  extension: String,
  numcomp: String,
  departement: String
});

module.exports = mongoose.model('ContactsFournisseur', ContactsFournisseurSchema);
