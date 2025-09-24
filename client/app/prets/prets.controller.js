'use strict';

angular.module('l2mApp')
  .controller('PretsCtrl', function ($scope, $http, $modal, $stateParams, Session, Modal, Client) {
    //clochardmoélsac
    console.log(Session.getClientActif());
    if(Session.getClientActif() != {} && $stateParams.id != null){
      Client.get({id: $stateParams.id}, function(response) {
        console.log(response);
        Session.setClientActif(response);
        console.log(Session.getClientActif())
      });
    }
    var refreshListe = function() {
      $http.post('/api/prets/count', {'id': $stateParams.id}).success(function(nb) {
        $scope.totalItems = nb;
        console.log($scope.totalItems = nb)
        $http.post('/api/prets/list', $scope.params).success(function(prets) {
          $scope.prets = prets;
        });
        //$scope.params.historique = true;
        var params = {};
        params = angular.copy($scope.params);
        params.historique = true;
        $http.post('/api/prets/list', params).success(function(prets) {
          $scope.historique = prets;
        });
      });
    };


    $scope.deletePret =  Modal.confirm.delete(function(pret, index) {
      $http.delete('/api/prets/' + pret._id, pret)
        .success(function(data) {
          $scope.prets.splice(index, 1);
        })
        .error(function(err) {
          console.error(err)
        })
    });


    $scope.editPret = function(pret) {
      console.log(pret);
      var modalInstance = $modal.open({
        templateUrl: 'app/prets/modals/pret.html',
        controller: 'PretCtrl',
        size: 'lg',
        windowClass: 'contact-modal',
        resolve: {
          pret: function() {
            return pret;
          },
          client: function() {
            return Session.getClientActif();
          }
        }
      });
      modalInstance.result.then(function() {
        refreshListe();
      }, function() {
        refreshListe();
      });
    };

    $scope.creerPret = function() {
      var rappel = {
        frequence: Session.getClientActif().frequence,
        email: Session.getClientActif().email,
        dernier: new Date(),
        prochain: new Date()
      };
      var nouveauPret = {
        datePret: new Date(),
        rappel: rappel,
        _client: $stateParams.id || null
      };
      nouveauPret.rappel.prochain.setDate(nouveauPret.datePret.getDate() + Session.getClientActif().frequence);

      $http.post('/api/prets/', nouveauPret).success(function(pret) {
        $scope.prets.push(pret);
        $scope.editPret(pret);
      });
    };

    $scope.pageChanged = function() {
      refreshListe();
    };

    $scope.changeSort = function(sort) {
      if ($scope.params.sort[0] === '-') {
        if ($scope.params.sort.substr(1) === sort) {
          $scope.params.sort = sort;
        } else {
          $scope.params.sort = '-' + sort;
        }
      } else {
        if ($scope.params.sort === sort) {
          $scope.params.sort = '-' + sort;
        } else {
          $scope.params.sort = sort;
        }
      }
      refreshListe();
    };

    //init de la page
    $scope.params = {
      'id': $stateParams.id || null,
      'page': 1,
      'itemsPerPage': 15,
      'sort': '-numero'
    };

    $scope.getClientActif = Session.getClientActif;

    if ($stateParams.id) {
      refreshListe();
    }
  });
