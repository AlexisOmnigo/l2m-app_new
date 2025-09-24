'use strict';

angular.module('l2mApp')
  .factory('User', function ($resource) {
    return $resource('/api/users/:id/:controller', {
      id: '@_id'
    },
    {
      changePassword: {
        method: 'PUT',
        params: {
          controller:'password'
        }
      },
      get: {
        method: 'GET',
        params: {
          id:'me'
        }
      },
      setEntrepot: {
        method: 'PUT',
        params: {
          controller:'entrepot'
        }
      }
	  });
  });
