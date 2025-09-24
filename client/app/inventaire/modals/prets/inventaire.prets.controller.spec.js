'use strict';

describe('Controller: PrintingCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var PrintingCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    PrintingCtrl = $controller('PrintingCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
