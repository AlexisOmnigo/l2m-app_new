'use strict';

var mongoose = require('mongoose'),
  Schema = mongoose.Schema;

var ProduitSchema = new Schema({
  sku: String,
  nom: String,
  description: String,
  page: Number,
  prix: Number,
  qte: {
    qbc: {
      stock: Number,
      pret: Number
    },
    mtl: {
      stock: Number,
      pret: Number
    }
  },
  _fournisseur: { type: Schema.Types.ObjectId, ref: 'Fournisseur'},
  _prets: [{ type: Schema.Types.ObjectId, ref: 'Pret'}]
});

module.exports = mongoose.model('Produit', ProduitSchema);
