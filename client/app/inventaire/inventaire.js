'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('inventaire', {
        url: '/inventaire',
        templateUrl: 'app/inventaire/inventaire.html',
        controller: 'InventaireCtrl',
        authenticate: true
      });
  });
