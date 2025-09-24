'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema,
    autoIncrement = require('mongoose-auto-increment');

autoIncrement.initialize(mongoose);

var PretSchema = new Schema({
  datePret: Date,
  contactNom: String,
  contactInfo: String,
  qteSorti: Number,
  entrepot: String,
  rappel : {
    email: String,
    frequence: Number,
    prochain: Date,
    dernier: Date
  },
  _client: { type: Schema.Types.ObjectId, ref: 'Client' },
  _pretItems: [{ type: Schema.Types.ObjectId, ref: 'PretItem' }]
});

PretSchema.plugin(autoIncrement.plugin, {
  model: 'Pret',
  field: 'numero',
  startAt: 1,
  incrementBy: 1
});

module.exports = mongoose.model('Pret', PretSchema);
