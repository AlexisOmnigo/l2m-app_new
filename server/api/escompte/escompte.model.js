'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var EscompteSchema = new Schema({
  _client : { type: Schema.Types.ObjectId, ref: 'Client'},
  _fournisseur : { type: Schema.Types.ObjectId, ref: 'Fournisseur'},
  numero: String,
  escompte: String
});

module.exports = mongoose.model('Escompte', EscompteSchema);
