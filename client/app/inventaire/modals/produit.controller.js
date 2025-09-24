'use strict';

angular.module('l2mApp')
  .controller('ProduitModalCtrl', function ($scope, $modalInstance, $http, Auth, fournisseurs, produit) {
    $scope.getCurrentUser = Auth.getCurrentUser;

    $scope.fournisseurs = fournisseurs.slice(); //retoune un nouveau array pour pas overwrité l'original
    $scope.produit = produit;

    // Si le fournisseur est désactivé, l'ajouter dans le dropdown quand même
    if (produit) {
      if (!produit._fournisseur.active) {
        $scope.fournisseurs.push(produit._fournisseur);
      }
    }

    $scope.save = function(produit) {
      produit._fournisseur = produit._fournisseur._id;
      if (produit._id) {
        $http.put('/api/produits/' + produit._id, produit).success(function() {
          $modalInstance.close();
        });
      } else {
        $http.post('/api/produits', produit).success(function() {
          $modalInstance.close();
        });
      }
    };
    $scope.cancel = function() {
      $modalInstance.dismiss();
    };
  }
);
