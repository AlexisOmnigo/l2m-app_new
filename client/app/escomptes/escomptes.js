'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('escomptes', {
        url: '/escomptes/:id',
        templateUrl: 'app/escomptes/escomptes.html',
        controller: 'EscomptesCtrl',
        authenticate: true
      });
  });
