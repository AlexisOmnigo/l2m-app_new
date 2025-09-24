/**
 * Created by antoine on 2015-02-11.
 */
'use strict';

var mongoose = require('mongoose'),
  Schema = mongoose.Schema;

var FournisseurSchema = new Schema({
  nom: String,
  logo: String,
  adresse:String,
  ville:String,
  cp: String,
  telephone:String,
  web:String,
  courriel:String,
  fax:String,
  note:String,
  active: Boolean,
  _clients : [{ type: Schema.Types.ObjectId, ref: 'Client'}],
  _ContactsFournisseur : [{ type: Schema.Types.ObjectId, ref: 'ContactsFournisseur'}]
});

module.exports = mongoose.model('Fournisseur', FournisseurSchema);
