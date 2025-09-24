'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('prets', {
        url: '/prets/:id',
        templateUrl: 'app/prets/prets.html',
        controller: 'PretsCtrl',
        authenticate: true
      });
  });
/*
Kio centre de santé
418 842 6255

erreur 462
  pas capable de caller le server

  Ptete les clefs de registre

  t'as bien raison mec, j'en pense pas moins


 */
