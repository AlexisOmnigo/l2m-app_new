'use strict';

describe('Controller: InventaireCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var InventaireCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    InventaireCtrl = $controller('InventaireCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
