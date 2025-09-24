'use strict';

describe('Controller: ResultatsCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var ResultatsCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    ResultatsCtrl = $controller('ResultatsCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
