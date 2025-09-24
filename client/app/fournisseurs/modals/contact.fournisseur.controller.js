/**
 * Created by Maxence on 2015-05-27.
 */
'use strict';

angular.module('l2mApp')
  .controller('ContactModalCtrl', function ($scope, $modalInstance, $http,Fournisseur, index,ContactsFournisseur ,contactFournisseur, fournisseur) {
    var tmpContact;
    console.log(fournisseur)
    if (contactFournisseur) {
      $scope.contact = contactFournisseur;
      tmpContact = angular.copy(contactFournisseur);
    } else {
      $scope.contact = {};
      $scope.contact.active = true;
    }

    $scope.save = function(contactFourn) {
      if ( $scope.contact._id) {
        contactFourn.id = $scope.contact._id;
        ContactsFournisseur.update({ id:  $scope.contact._id }, contactFourn);
        $modalInstance.close();
      } else {
        //contactFourn.idFournisseur =  $scope.contact._id;
        ContactsFournisseur.save(contactFourn, function(f) {

          fournisseur.newContact = f._id;
          //delete fournisseur._id;
          //console.log({BLOBLO: fournisseur});
          Fournisseur.update(fournisseur);
          $modalInstance.close(f);
        });
      }
    };
    $scope.cancel = function() {
      console.log({GO:tmpContact});
      $modalInstance.dismiss({
        cancelEdits: tmpContact,
        index: index
      });
    };
  }
);
