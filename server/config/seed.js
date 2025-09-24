/**
 * Populate DB with sample data on server start
 * to disable, edit config/environment/index.js, and set `seedDB: false`
 */

'use strict';

var User = require('../api/user/user.model');

User.find({}).remove(function() {
  User.create({
    provider: 'local',
    name: 'Test User',
    email: 'test',
    password: 'test',
    entrepot: 'qbc'
  }, {
      provider: 'local',
      role: 'admin',
      name: 'Francois Zicat',
      email: 'fzicat@bzinc.ca',
      password: 'admin',
      entrepot: 'mtl'
    }, {
      provider: 'local',
      role: 'admin',
      name: 'Antoine',
      email: 'admin',
      password: 'admin',
      entrepot: 'mtl'
    }, function() {
      console.log('finished populating users');
    }
  );
});
