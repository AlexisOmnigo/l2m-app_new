'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('contacts', {
        url: '/contacts/:id',
        templateUrl: 'app/contacts/contacts.html',
        controller: 'ContactsCtrl',
        authenticate: true
      });
  });
