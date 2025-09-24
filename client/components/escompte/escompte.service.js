'use strict';

angular.module('l2mApp')
  .factory('Escompte', function ($resource) {
    return $resource('/api/escomptes/:id/:controller', {
        id: '@_id'
      },
      {
        update: {
          method: 'PUT'
        }
      });
  });
