/**
 * Created by Maxence on 2015-05-15.
 */

'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('rapportPret', {
        url: '/prets/:id/rapport',
        templateUrl: 'app/prets/rapport/rapportPret.html',
        controller: 'RapportPretCtrl',
        authenticate: true
      });
  });
