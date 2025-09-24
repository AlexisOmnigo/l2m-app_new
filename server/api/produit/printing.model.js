/**
 * Created by antoine on 2015-08-10.
 */
'use strict';

var mongoose = require('mongoose'),
  Schema = mongoose.Schema;

var ProduitSchema = new Schema({
  sku: String,
  nom: String,
  page: String,
  prix: Number,
  userName: String,
  userId: String,
  time: {
    type: Date,
    default: new Date()
  }
});

module.exports = mongoose.model('Printing', ProduitSchema);
