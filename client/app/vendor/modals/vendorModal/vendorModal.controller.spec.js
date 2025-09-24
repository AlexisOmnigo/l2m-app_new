'use strict';

describe('Controller: VendormodalCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var VendormodalCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    VendormodalCtrl = $controller('vendorModalCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
