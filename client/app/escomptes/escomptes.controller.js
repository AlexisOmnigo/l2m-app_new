'use strict';

angular.module('l2mApp')
  .controller('EscomptesCtrl', function ($scope, $http, $stateParams, $modal, Session, Modal, Escompte) {
    //console.log($stateParams.id);
    $http.get('/api/clients/' + $stateParams.id + '/escomptes')
      .success(function(data) {
        $scope.escomptes = data._escomptes;
        console.log($scope.escomptes);
      })
      .error(function(err) {
        console.error(err);
      })
    $scope.editEscompte = function(escompte, index) {
      var modalInstance = $modal.open({
        templateUrl: 'app/escomptes/modals/escompte.html',
        controller: function($scope, $modalInstance, client, escompte, Escompte, Fournisseur, index, Session) {
          $scope.fournisseurs = Fournisseur.query();

          //console.log($scope.fourniseurs);
          console.log(escompte);
          $scope.escompte = escompte;
          $scope.save = function(escompte) {
            if($scope.escompte._id){
              console.log('update');
              console.log($scope.escompte);
              Escompte.update(escompte, function(esc) {
                //$modalInstance.close(esc);
                $modalInstance.dismiss();
              });
            }else{
              console.log('new');
              escompte._client = Session.getClientActif()._id;
              Escompte.save(escompte, function(esc) {
                console.log(esc);
                $modalInstance.close(esc, true);
              });
            }
          };
          $scope.cancel = function() {
            $modalInstance.dismiss();
          };
        },
        size: 'lg',
        windowClass: 'contact-modal',
        resolve: {
          escompte: function() {
            return escompte;
          },
          client: function() {
            return Session.getClientActif();
          },
          index : function() {
            return index;
          }
        }
      });

      modalInstance.result.then(function (updatedEscompte) {
        if(updatedEscompte) {
          $scope.escomptes.push(updatedEscompte);
        }
      });


    };
    $scope.deleteEscompte = Modal.confirm.delete(function(escompte) {
      Escompte.delete({id : escompte._id}, function(res) {
        angular.forEach($scope.escomptes, function(c, i) {
          if (c === escompte) {
            $scope.escomptes.splice(i,1);
          }
        });
      });
      //$http.put('/api/contacts/' + contact._id, contact).success(function() {
      //  Session.removeContactFromClientActif(contact._id);
      //  $scope.getClientActif = Session.getClientActif;



      //});
    });
  });
