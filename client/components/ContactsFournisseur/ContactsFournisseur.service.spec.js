'use strict';

describe('Service: ContactsFournisseur', function () {

  // load the service's module
  beforeEach(module('l2mApp'));

  // instantiate service
  var ContactsFournisseur;
  beforeEach(inject(function (_ContactsFournisseur_) {
    ContactsFournisseur = _ContactsFournisseur_;
  }));

  it('should do something', function () {
    expect(!!ContactsFournisseur).toBe(true);
  });

});
