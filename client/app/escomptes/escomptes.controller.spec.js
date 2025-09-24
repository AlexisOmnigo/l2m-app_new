'use strict';

describe('Controller: EscomptesCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var EscomptesCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    EscomptesCtrl = $controller('EscomptesCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
