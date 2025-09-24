'use strict';

var should = require('should');
var app = require('../../app');
var request = require('supertest');

describe('GET /api/escomptes', function() {

  it('should respond with JSON array', function(done) {
    request(app)
      .get('/api/escomptes')
      .expect(200)
      .expect('Content-Type', /json/)
      .end(function(err, res) {
        if (err) return done(err);
        res.body.should.be.instanceof(Array);
        done();
      });
  });
});