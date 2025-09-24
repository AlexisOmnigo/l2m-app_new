'use strict';

describe('Service: escompte', function () {

  // load the service's module
  beforeEach(module('l2mApp'));

  // instantiate service
  var escompte;
  beforeEach(inject(function (_escompte_) {
    escompte = _escompte_;
  }));

  it('should do something', function () {
    expect(!!escompte).toBe(true);
  });

});
