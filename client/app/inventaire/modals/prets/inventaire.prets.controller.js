'use strict';

angular.module('l2mApp')
  .controller('InventairePretsCtrl', function ($scope, $modalInstance, $http, Auth, produit, $state) {
    $scope.init = function() {
      $http.get('/api/produits/' + produit._id + '/prets')
        .success(function(response) {
          console.log(response);
          $scope.prets = response;
        })
        .error(function(response) {
          console.error(response);
          alert('erreur');
        });
    };

    $scope.goToPretClientInfo = function(pret){
      $state.go('prets', {id : pret._client._id});
      $modalInstance.dismiss('cancel');
    };

    $scope.cancel = function () {
      $modalInstance.dismiss('cancel');
    };
  });
