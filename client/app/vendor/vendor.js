'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('vendor', {
        url: '/vendeurs',
        templateUrl: 'app/vendor/vendor.html',
        controller: 'VendorCtrl',
        authenticate : true
      });
  });
