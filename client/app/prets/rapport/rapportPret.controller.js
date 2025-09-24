/**
 * Created by Maxence on 2015-05-15.
 */
'use strict';

angular.module('l2mApp')
  .controller('RapportPretCtrl', function ($scope, $http, $stateParams) {

// Simple GET request example :
    //TODO
    $http.get('/api/prets/' + $stateParams.id).
      success(function(data, status, headers, config) {
        // this callback will be called asynchronously
        // when the response is available
        $scope.infoPret = data;
        console.log(data);

      }).
      error(function(data, status, headers, config) {
        // called asynchronously if an error occurs
        // or server returns response with an error status.

       // console.log($scope.infoPret._client.name);
      });

    $http.get('/api/pretItems/pret/' + $stateParams.id).
      success(function(data, status, headers, config) {
        // this callback will be called asynchronously
        // when the response is available
        $scope.infoItemPret = data;
        console.log(data);

      }).
      error(function(data, status, headers, config) {
        // called asynchronously if an error occurs
        // or server returns response with an error status.

        // console.log($scope.infoPret._client.name);
        console.log(data)
      });


  });
