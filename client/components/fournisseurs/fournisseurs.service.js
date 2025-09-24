'use strict';

angular.module('l2mApp')
  .factory('Fournisseur', function ($resource) {
    return $resource('/api/fournisseurs/:id/:controller', {
        id: '@_id'
      },
      {
        queryActive: {
          method: 'GET',
          isArray: true,
          params: {
            id:'active'
          }
        },
        update: {
          method: 'PUT'
        }
      });
  });
