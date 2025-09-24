'use strict';
var mongoose = require('mongoose'),
  Schema = mongoose.Schema;
var  _ = require('lodash');

var ClientSchema = new Schema({
  nomSearchable : String,
  nom: String,
  adresse: String,
  villeSearchable: String,
  ville: String,
  province: String,
  codePostalSearchable: String,
  codePostal: String,
  telephoneSearchable: String,
  telephone: String,
  telecopie: String,
  email: String,
  transporteur: String,
  frequence: Number,
  categorie: String,
  siteweb: String,
  active: {
    type : Boolean,
    default : true
  },

  _fournisseurs : [{ type: Schema.Types.ObjectId, ref: 'Fournisseur'}],
  _vendeur : { type: Schema.Types.ObjectId, ref: 'Vendeur'},
  _escomptes : [{ type: Schema.Types.ObjectId, ref: 'Escompte'}],

  _contacts: [{ type: Schema.Types.ObjectId, ref: 'Contact'}],
  _prets: [{ type: Schema.Types.ObjectId, ref: 'Pret'}],
  _representant: { type: Schema.Types.ObjectId, ref: 'Representant'},
  _notes: [{ type: Schema.Types.ObjectId, ref: 'Note'}],
  _rappels: [{ type: Schema.Types.ObjectId, ref: 'Rappel'}],

  // Pour les clients qui représentent une banniere
  banniere: Boolean,
  _membres: [{ type: Schema.Types.ObjectId, ref: 'Client'}],

  //Pour les clients qui sont membre d'une bannière
  _estMembreDe: { type: Schema.Types.ObjectId, ref: 'Client'},
  numeroMembre: String
});

ClientSchema.pre('save', function(next) {
  //Searchable
  if (this.nom) {
    this.nomSearchable = _.deburr(this.nom || '').toLowerCase();
  }
  if(this.ville) {
    this.villeSearchable = _.deburr(this.ville || '').replace('-', '').replace(/\s/g, '').toLowerCase();
  }
  if(this.codePostal) {
    this.codePostalSearchable = _.deburr(this.codePostal || '').toLowerCase().replace(/\s/g, '');
  }
  if(this.telephone) {
    this.telephoneSearchable = (this.telephone || '').replace(/\s/g, '').replace('(', '').replace(')', '').replace('-', '');
  }
  next();
});

module.exports = mongoose.model('Client', ClientSchema);
