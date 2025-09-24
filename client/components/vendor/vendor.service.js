'use strict';

angular.module('l2mApp')
  .factory('Vendor', function ($resource) {
    return $resource('/api/vendeurs/:id', {
        id: '@_id'
      },
      {
        update: {
          method: 'PUT'
        },
        getQuery: {
          method: 'POST',
          isArray: true,
          params: {
            id : 'query'
          }
        }
      });
  });
