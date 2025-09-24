'use strict';

describe('Controller: VendorCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var VendorCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    VendorCtrl = $controller('VendorCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
