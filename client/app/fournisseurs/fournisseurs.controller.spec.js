'use strict';

describe('Controller: FournisseursCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var FournisseursCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    FournisseursCtrl = $controller('FournisseursCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
