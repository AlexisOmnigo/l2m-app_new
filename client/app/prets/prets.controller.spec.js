'use strict';

describe('Controller: PretsCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var PretsCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    PretsCtrl = $controller('PretsCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
