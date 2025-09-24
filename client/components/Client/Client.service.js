'use strict';

angular.module('l2mApp')
  .factory('Client', function ($resource) {
    return $resource('/api/clients/:id', {
        id: '@_id'
      },
      {
        bannieres: {
          method: 'GET',
          isArray: true,
          params: {
            id:'bannieres'
          }
        },
        update: {
          method: 'PUT'
        }
      });
  })
