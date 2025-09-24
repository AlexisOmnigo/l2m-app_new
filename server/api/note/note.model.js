'use strict';

var mongoose = require('mongoose'),
    Schema = mongoose.Schema;

var NoteSchema = new Schema({
  dateCree: Date,
  createur: String,
  description: String,
  _client: { type: Schema.Types.ObjectId, ref: 'Client'}
});

module.exports = mongoose.model('Note', NoteSchema);
