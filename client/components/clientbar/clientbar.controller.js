'use strict';

angular.module('l2mApp')
  .controller('ClientbarCtrl', function ($scope, $location, $modal, $http, $stateParams, $state, Session, Vendor) {
    $scope.getClientActif = Session.getClientActif;

    if ($stateParams.id) {
      if ($stateParams.id !== $scope.getClientActif()._id) {
        $http.get('/api/clients/' + $stateParams.id).success(function(client) {

          Session.setClientActif(client);
          $scope.nom = client.nom;
          $scope.id = client._id;
          $scope.notes = client.notes;
          console.log(Session);
          $scope.awe =$scope.getClientActif()._notes.length;
          //$scope.activeClient = client.active;
        });
      } else {
        $scope.nom = $scope.getClientActif().nom;
        $scope.id = $scope.getClientActif()._id;

        //$scope.activeClient = $scope.getClientActif().active;
      }
    } else {
      if (Session.getClientActif()._id) {
        $state.go('clients', {'id': Session.getClientActif()._id});
      }
    }
    //$scope.getNotes = function(){
    //  $http.get('/api/clients/' + $stateParams.id).success(function(client) {
    //    Session.setClientActif(client);
    //    $scope.notes = client.notes;
    //    console.log(client.notes);
    //  });
    //};

    $scope.getClients = function(viewValue) {
      return $http.post('/api/clients/typeahead', {'nom': viewValue, 'limit': 100}).then(function(res) {
        var clients = [];
        angular.forEach(res.data, function(item){
          clients.push({'nom': item.nom, '_id': item._id});
        });
        return clients;
      });
    };

    $scope.selectClient = function(item) {
      $state.go('clients', {'id': item._id});
    };

    $scope.newClient = function() {
      var modalInstance = $modal.open({
        templateUrl: 'app/clients/modals/client.html',
        controller : 'ClientModalCtrl',
        size: 'lg',
        windowClass: 'client-modal',
        resolve: {
          client : function() {
            return {};
          }
        }
      });

      modalInstance.result.then(function(c) {
        $state.go('clients', {'id': c._id});
      });
    };

    $scope.rechercheAvancee = function() {
      var modalInstance = $modal.open({
        templateUrl: 'app/clients/modals/recherche.html',
        controller: function($scope, $modalInstance, Client) {
          $scope.search ={};
          Vendor.getQuery({active : true}, function(vendors){
            //console.log({wdwqdqwdq: vendors});
            $scope.search.vendeurs = vendors;
            $scope.search.vendeurs.splice(0,0, {'_id': undefined, 'nom': 'Tous'});
          });

          Client.bannieres(function(b) {
            b.splice(0,0, {'_id': undefined, 'nom': 'Tous'});
            $scope.bannieres = b;
          });
          $scope.recherche = function(search) {
            console.log({FLFLFLFLFL: search});
            $http.post('/api/clients/recherche', search)
              .success(function(clients) {
                console.log({HEBENEEEN:clients});
                $scope.clients = clients;
              });
          };
          $scope.close = function() {
            $modalInstance.close();
          };
          $scope.cancel = function() {
            $modalInstance.dismiss();
          };
        },
        size: 'lg',
        windowClass: 'recherche-modal',
        resolve: {}
      });
    };

  });
