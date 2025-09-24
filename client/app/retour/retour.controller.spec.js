'use strict';

describe('Controller: RetourCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var RetourCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    RetourCtrl = $controller('RetourCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
