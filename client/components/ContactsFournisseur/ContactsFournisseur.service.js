'use strict';

angular.module('l2mApp')
  .factory('ContactsFournisseur', function ($resource) {

    return $resource('/api/contactsFournisseurs/:id', {
        id: '@_id'
      },
      {
        save:{
          method: 'POST'
        },
        update: {
          method: 'PUT'
        }
      });
  });
