'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('printing-inventaire', {
        url: '/inventaire/impression',
        templateUrl: 'app/impression/printing-inventaire.html',
        controller: 'PrintingInventaireCtrl',
        authenticate: true
      });
  });
