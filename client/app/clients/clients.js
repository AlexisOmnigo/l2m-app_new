'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('clients', {
        url: '/clients/:id',
        templateUrl: 'app/clients/clients.html',
        controller: 'ClientsCtrl',
        authenticate: true
      });
  });

//angular.module('l2mApp')
//  .config(function ($stateProvider) {
//    $stateProvider
//      .state('client', {
//        url: '/clients/:id',
//        views: {
//          '': {
//            templateUrl: 'app/clients/clients.html',
//            controller: 'ClientsCtrl'
//          },
//          'infos@client': {
//            templateUrl: 'app/clients/views/infos.html',
//            controller: 'ClientsInfosCtrl'
//          },
//          'prets@client': {
//            templateUrl: 'app/clients/views/prets.html'
//          },
//          'notes@client': {
//            templateUrl: 'app/clients/views/notes.html'
//          },
//          'contacts@client': {
//            templateUrl: 'app/clients/views/contacts.html',
//            controller: 'ClientsContactsCtrl'
//          },
//          'resultats@client': {
//            templateUrl: 'app/clients/views/resultats.html'
//          }
//        }
//      });
//  });
//
