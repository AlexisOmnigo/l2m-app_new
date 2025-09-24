'use strict';

angular.module('l2mApp')
  .controller('ClientModalCtrl', function($scope, $modalInstance, Client, client, Vendor, $http) {
    var tmpClient = angular.copy(client);
    Vendor.getQuery({active : true}, function(vendors) {
      $scope.vendors = vendors;
    });

    $scope.validateWebsite = function(website) {
      if (website.indexOf('http://') == -1 && website.indexOf('https://') == -1)
        return 'http://' + website;
      else
        return website;
    };

    $scope.client = client;
    $scope.categories = ['A','B','C','D','E'];

    //$http.get('/api/clients/bannieres').success(
    Client.bannieres(function(b) {
      b.push({'_id': null, 'nom': '---n\'est membre d\'aucune bannière---'});
      $scope.bannieres = b;
    });

    $scope.save = function(client) {
      console.log(client);
      if($scope.client._estMembreDe) { $scope.client._estMembreDe = $scope.client._estMembreDe._id; }
      if($scope.client._vendeur) { $scope.client._vendeur = $scope.client._vendeur._id; }
      if(client._id){
        Client.update(client, function() {
          $modalInstance.close();
        });
      }else{
        Client.save(client, function(_client) {
          $modalInstance.close(_client);
        });
      }

    };
    $scope.cancel = function() {
      $modalInstance.dismiss({
        cancelEdits: tmpClient
      });
    };
  });
