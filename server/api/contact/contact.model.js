
/**
 * Created by Antoine on 2015-02-09.
 */
'use strict';

var mongoose = require('mongoose'),
  Schema = mongoose.Schema;

var _ = require('lodash');

var ContactSchema = new Schema({
  prenomSearchable: String,
  prenom: String,
  isPrincipal : Boolean,
  nomSearchable : String,
  nom: String,
  email: String,
  telBureauSearchable: String,
  telBureau: String,
  telCellSearchable: String,
  telCell: String,
  fonction: String,
  active: Boolean,
  _client: { type: Schema.Types.ObjectId, ref: 'Client'},
  _user: { type: Schema.Types.ObjectId, ref: 'User'}
});

ContactSchema.pre('save', function(next) {
  if(this.prenom) {
    this.prenomSearchable = _.deburr(this.prenom || '').toLowerCase();
  }
  if(this.nom) {
    this.nomSearchable = _.deburr(this.nom || '').toLowerCase();
  }
  if(this.telBureau) {
    this.telBureauSearchable = (this.telBureau || '').replace(/\s/g, '').replace('(', '').replace(')', '').replace('-', '');
  }
  if(this.telCell) {
    this.telCellSearchable = (this.telCell || '').replace(/\s/g, '').replace('(', '').replace(')', '').replace('-', '');
  }
  next();
});

module.exports = mongoose.model('Contact', ContactSchema);
