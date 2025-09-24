'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var PretItemSchema = new Schema({
  _pret: { type: Schema.Types.ObjectId, ref: 'Pret' },
  _produit: { type: Schema.Types.ObjectId, ref: 'Produit' },
  dateCree: Date,
  dateModifie: Date,
  entrepot: String,
  qteEmprunt: Number,
  qteRetour: Number
  //active: Boolean
});

module.exports = mongoose.model('PretItem', PretItemSchema);
