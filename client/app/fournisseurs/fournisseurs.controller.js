'use strict';

angular.module('l2mApp')
  .controller('FournisseursCtrl', function ($scope, $http, $modal, $stateParams, Modal, Fournisseur, ContactsFournisseur) {
    //init de la page
    $scope.fournisseurs = Fournisseur.query();
    $scope.contacts = ContactsFournisseur.query();
    var tachatte;
    document.getElementById("btnAjouterContact").style.display="none";

    $scope.idSelectedFourn = null;
    $scope.setSelected = function (idSelectedFourn){
      console.log({SALUTLOL: idSelectedFourn});
      $scope.idSelectedFourn = idSelectedFourn;
    };

    $scope.editFournisseur = function(fournisseur, index) {
      var modalInstance = $modal.open({
        templateUrl: 'app/fournisseurs/modals/fournisseur.html',
        controller: 'FournisseurModalCtrl',
        size: '',
        windowClass: 'fournisseur-modal',
        backdrop:false,
        resolve: {
          fournisseur: function() {
            return fournisseur;
          },
          index: function() {
            return index;
          }
        }
      });
      modalInstance.result.then(function(f) {
          console.log({BONJOUR:f});
        if(f) { $scope.fournisseurs.push(f); }
      },
        function(callback) {
          if(callback.cancelEdits){
            $scope.fournisseurs.splice(callback.index, 1, callback.cancelEdits);
          }
      });
    };

    $scope.deleteContact = Modal.confirm.delete(function(contact, index) {
      $http.delete('/api/contactsFournisseurs/' + contact._id)
        .success(function(){
          $scope._ContactsFournisseur.splice(index, 1);
      }).error(function(err) {
          console.error(err)
        })
    });

    $scope.disableFournisseur = Modal.confirm.delete(function(fournisseur) {
      fournisseur.active = false;
      Fournisseur.update({ id: fournisseur._id }, fournisseur);
    });

    $scope.getContacts = function(fournisseur){
      //console.log(fournisseurid);
      tachatte=fournisseur;
      document.getElementById("btnAjouterContact").style.display="block";
    $http.get('api/contactsFournisseurs/fournisseur/' + fournisseur._id)
      .success(function(trois, ou, quatres, mots){
        $scope._ContactsFournisseur= trois;
        //console.log({CONTACTS : $scope._ContactsFournisseur});
      })
      .error(function(err){
console.log(err)
      })
    };
    $scope.editContact = function(contact, index) {
      var modalInstance = $modal.open({
        templateUrl: 'app/fournisseurs/modals/contact.fournisseur.html',
        controller: 'ContactModalCtrl',
        size: '',
        windowClass: 'contact-modal',
        backdrop:false,
        resolve: {
          contactFournisseur: function() {
            console.log({BIDON:contact});
            return contact;
          },
          fournisseur: function(){
            return tachatte;
          },
          index: function() {
            return index;
          }
        }
      });
      modalInstance.result.then(function(f) {
          console.log(f);
          if(f) { $scope._ContactsFournisseur.push(f); }
        },
        function(callback) {
          console.log({callback:callback});
          if(callback.cancelEdits){
            //console.log($scope._ContactsFournisseur);
            $scope._ContactsFournisseur.splice(callback.index, 1, callback.cancelEdits);
          }
        });
    };
  });
