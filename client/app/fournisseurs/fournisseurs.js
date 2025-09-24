'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('fournisseurs', {
        url: '/fournisseurs',
        templateUrl: 'app/fournisseurs/fournisseurs.html',
        controller: 'FournisseursCtrl',
        authenticate: true
      });
  });
