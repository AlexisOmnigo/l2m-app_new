'use strict';

angular.module('l2mApp')
  .controller('ClientsCtrl', function ($scope, $http, $modal, Modal, $state, $stateParams, Session, Client) {

    $scope.getClientActif = Session.getClientActif;

    //console.log($scope.getClientActif ());

    $scope.editClient = function() {
      var modalInstance = $modal.open({
        templateUrl: 'app/clients/modals/client.html',
        controller: 'ClientModalCtrl',
        size: 'lg',
        backdrop : false,
        windowClass: 'client-modal',
        resolve: {
          client: function() {
            return Session.getClientActif();
          }
        }
      });

      modalInstance.result.then(function() {
        $http.get('/api/clients/' + $stateParams.id).success(function(client) {
          Session.setClientActif(client);
        });
      },
      function(callback) {
        if(callback.cancelEdits){
          Session.setClientActif(callback.cancelEdits);
        }
      });
    };

    $scope.deleteClient = Modal.confirm.delete(function() {
      $scope.getClientActif().active = false;
      Client.update({ id: $scope.getClientActif()._id }, {active : false}, updatedClient);
    });

    $scope.enableClient = Modal.confirm.warning(function(result) {
      if(!result){return;}
      $scope.getClientActif().active = true;
      Client.update({ id: $scope.getClientActif()._id }, {active : true}, updatedClient);
    });

    $scope.validateWebsite = function() {
      var website = $scope.getClientActif().siteweb || '';
      if (website.indexOf('http://') == -1 && website.indexOf('https://') == -1)
        return 'http://' + website;
      else
        return website;
    };

    function updatedClient(err, numAffected) {
      if(err){return;}
      if(!numAffected){return;}
    }

  });
