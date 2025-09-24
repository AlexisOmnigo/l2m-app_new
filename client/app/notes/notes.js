'use strict';

angular.module('l2mApp')
  .config(function ($stateProvider) {
    $stateProvider
      .state('notes', {
        url: '/notes/:id',
        templateUrl: 'app/notes/notes.html',
        controller: 'NotesCtrl',
        authenticate: true
      });
  });
