'use strict';

describe('Controller: ClientModalCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var ClientCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    ClientCtrl = $controller('ClientModalCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
