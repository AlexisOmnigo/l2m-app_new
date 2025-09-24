'use strict';

angular.module('l2mApp')
  .controller('RetourCtrl', function ($scope, $http, $modal, Modal) {

    $scope.flag = true;
    $scope.params = {
      'page': 1,
      'itemsPerPage': 20,
      'sort': '-qteSorti',
      'sku': ''
    };

    $scope.nbItemParPage = [
      2,5,8,10,15,20,25,50
    ];

    $scope.getProduits = function(viewValue) {
      return $http.post('/api/produits/recherche', {'sku': viewValue, 'limit': 10}).then(function(res) {
        var produits = [];
        angular.forEach(res.data, function(item){
          produits.push({'sku': item.sku, '_id': item._id});
        });
        return produits;
      });
    };

    $scope.selectProduit = function() {
      $http.post('/api/prets/retour/count', $scope.search).success(function(nb) {
        $scope.totalItems = nb;
        if($scope.search && $scope.search.sku)
          $scope.params.sku = $scope.search.sku;
        if (nb) {
          $http.post('/api/prets/retour/list', $scope.params).success(function(prets) {
            $scope.prets = prets;
            $('#search.sku').blur();
          });
        }
      });
    };

    $scope.selectPrets = function() {
      $http.get('/api/prets/actif/count').success(function(nb) {
        $scope.totalItems = nb;
        console.log(nb);
        if(nb) {
          $http.post('/api/prets/actif/listAll', {
            page: $scope.params.page,
            itemsPerPage: $scope.params.itemsPerPage,
            sort: $scope.params.sort
            })
            .success(function(data) {
              console.log(data);
              $scope.pretsEnCours = data;
            })
            .error(function(err) {
              console.error(err);
            })
        }
        //$scope.params.sku = $scope.search.sku;
        //if (nb) {
        //  console.log({WDWWFFWFF:$scope.totalItems});
        //  $http.post('/api/prets/listAll',{
        //    page: 1,
        //    itemsPerPage: 32,
        //    sort: $scope.params.sort,
        //    itemsToSkip: 4})
        //    .success(function(prets) {
        //    $scope.pretsEnCours = prets;
        //      console.log($scope.pretsEnCours);
        //      $scope.pretsEnCours.forEach(function(onche, index){
        //        if(onche.qteSorti != undefined){
        //
        //        }
        //        else
        //        {
        //          $scope.pretsEnCours.splice(index,1);
        //        }
        //      });
        //      //console.log({LOOOOOL : prets});
        //    //$('#search.sku').blur();
        //  });
        //}
      });
      //console.log($scope.params);
      //if($scope.params.itemsPerPage)
      //  getParams.limit = $scope.params.itemsPerPage;
      //if($scope.params.page && $scope.params.itemsPerPage)
      //  getParams.offset = ($scope.params.page -1) * $scope.params.itemsPerPage;
    };
    $scope.changeSortbis = function(sort) {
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
      //console.log($scope.params.sort)
      $scope.selectPrets();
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
      $scope.selectProduit();
    };

    $scope.editPret = function(pret) {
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
            return pret._client;
          }
        }
      });
      modalInstance.result.then(function () {
        if($scope.search && $scope.search.sku)
          $scope.selectProduit();
        else
          $scope.selectPrets();
      }, function() {
        //if($scope.search && $scope.search.sku)
        //  $scope.selectProduit();
        //else
        //  $scope.selectPrets();
      });
    };

    $scope.deletePret =  Modal.confirm.delete(function(pret, index) {
      $http.delete('/api/prets/' + pret._id, pret)
        .success(function(data) {
          console.log(index);
          $scope.pretsEnCours.splice(index, 1);
        })
        .error(function(err) {
          console.error(err)
        })
    });

  });
