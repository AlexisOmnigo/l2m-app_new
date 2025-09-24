'use strict';

angular.module('l2mApp')
  .controller('FournisseurModalCtrl', function ($scope, $modalInstance, $http, fournisseur, index, Fournisseur) {
    var tmpFournisseur;
    if (fournisseur) {
      $scope.fournisseur = fournisseur;
      tmpFournisseur = angular.copy(fournisseur);
    } else {
      $scope.fournisseur = {};
      $scope.fournisseur.active = true;
    }

    $scope.save = function(fournisseur) {
      if (fournisseur._id) {
        var x = angular.copy(fournisseur);
        delete x._ContactsFournisseur;
        console.log({FOURNISSEUR: x});
        Fournisseur.update(fournisseur, function(res) {
          console.log(res);
        });
        $modalInstance.close();
      } else {
        Fournisseur.save(fournisseur, function(f) {
          $modalInstance.close(f);
        });
      }
    };
    $scope.cancel = function() {
      $modalInstance.dismiss({
        cancelEdits: tmpFournisseur,
        index: index
      });
    };
  }
);
