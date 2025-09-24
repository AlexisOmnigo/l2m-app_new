'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('resultats', {
        url: '/resultats/:id',
        templateUrl: 'app/resultats/resultats.html',
        controller: 'ResultatsCtrl',
        authenticate: true
      });
  });
