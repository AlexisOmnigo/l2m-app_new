'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('retour', {
        url: '/retour/',
        templateUrl: 'app/retour/retour.html',
        controller: 'RetourCtrl',
        authenticate: true
      });
  });
