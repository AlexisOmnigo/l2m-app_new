/**
 * Created by Maxence on 2015-05-15.
 */

'use strict';

describe('Controller: RapportPretCtrl', function () {

  // load the controller's module
  beforeEach(module('l2mApp'));

  var RapportPretCtrl, scope;

  // Initialize the controller and a mock scope
  beforeEach(inject(function ($controller, $rootScope) {
    scope = $rootScope.$new();
    RapportPretCtrl = $controller('RapportPretCtrl', {
      $scope: scope
    });
  }));

  it('should ...', function () {
    expect(1).toEqual(1);
  });
});
