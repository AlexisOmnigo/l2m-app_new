'use strict';

angular.module('l2mApp')
  .controller('PrintingInventaireCtrl', function (
    $scope, $http, $modal, Auth, Modal, Fournisseur) {
    function createArray(length) {
      var arr = new Array(length || 0),
        i = length;

      if (arguments.length > 1) {
        var args = Array.prototype.slice.call(arguments, 1);
        while(i--) arr[length-1 - i] = createArray.apply(this, args);
      }

      return arr;
    }

    $scope.params = {
      'page': 1,
      'itemsPerPage': 30,
      'search': '',
      'sort': 'sku',
      'entrepot'  : Auth.getCurrentUser().entrepot || 'qbc',
      dispo: 'dispo'
    };
    $scope.setSelect = function(index, value) {
      //console.log(window.firstIndex)
      //if(window.firstIndex == false) {
      //  console.log('asd');
      //  window.firstIndex = index;
      //}
      //if(window.shiftDown){
      //  console.log('firstIndex', window.firstIndex,'index', index);
      //  var selected = $scope.produits.slice(window.firstIndex, index);
      //  var state;
      //  if($scope.produits[window.firstIndex].doPrint){
      //    state = true;
      //  }else{
      //    state = false;
      //  }
      //  console.log('selected.length',selected.length);
      //  selected.forEach(function(item){
      //    item.doPrint = state;
      $scope.setStoredValue(index, state);
      //  });
      //  //firstIndex = 0;
      //}
      //else if(!window.shiftDown && window.firstIndex){
      //  window.firstIndex = false;
      //}
    };

    $scope.selectAll = function(){
      for(var index in $scope.produits){
        $scope.produits[index].doPrint = true;
      }
      var storedData = JSON.parse(window.sessionStorage.selectedValues);
      for(var i = 0; i < storedData.length; i++) {
        for(var j = 0; j < storedData[i].length; j++) {
          storedData[i][j] = true;
        }
      }
      window.sessionStorage.selectedValues = JSON.stringify(storedData);
    };

    $scope.selectCurrent = function(){
      for(var index in $scope.produits){
        $scope.produits[index].doPrint = true;
      }
      var storedData = JSON.parse(window.sessionStorage.selectedValues);
      storedData.forEach(function(row) {
        row.forEach(function(col) {
          col = false;
        })
      });
      window.sessionStorage.selectedValues = JSON.stringify(storedData);
    };

    $scope.selectRange = function(){
      if($scope.params.page >= $scope.startPage && $scope.params.page < $scope.endPage)
        for(var index in $scope.produits){
          $scope.produits[index].doPrint = true;
        }
      var storedData = JSON.parse(window.sessionStorage.selectedValues);
      for(var i = ($scope.startPage || 1) -1; i < $scope.endPage || 0; i++) {
        for(var j = 0; j < storedData[i].length; j++) {
          storedData[i][j] = true;
        }
      }
      window.sessionStorage.selectedValues = JSON.stringify(storedData);
    };

    $scope.selectNone = function(){
      for(var index in $scope.produits){
        $scope.produits[index].doPrint = false;
      }
      var storedData = JSON.parse(window.sessionStorage.selectedValues);
      for(var i = 0; i < storedData.length; i++) {
        for(var j = 0; j < storedData[i].length; j++) {
          storedData[i][j] = false;
        }
      }
      window.sessionStorage.selectedValues = JSON.stringify(storedData);
    };

    $scope.getCurrentUser = Auth.getCurrentUser;
    Fournisseur.queryActive(function(res){
      var fournisseurs = res;
      fournisseurs.forEach(function(fourn) {
        fourn.selected = false;
      });
      $scope.fournisseurs = res;
      $scope.refreshListe();
    });
    $scope.fetchProduits = function() {
      return $scope.produits;
    };
    $scope.preparePrint = Modal.confirm.warning(function(result) {
      if(!result){return;}
      var fournisseursIds = [];

      angular.forEach($scope.fournisseurs, function(fourn) {
        if(!!fourn.selected){
          fournisseursIds.push(fourn._id);
        }
      });

      var params = angular.copy($scope.params);
      params.fournisseursIds = fournisseursIds;
      var storedData = JSON.parse(window.sessionStorage.selectedValues);
      params.selected = [].concat.apply([], storedData);
      $http.post('/api/produits/prepareprint', params)
        .success(function(res) {
          console.log(res);
          var data = {
            username: Auth.getCurrentUser().email,
            entrepot: Auth.getCurrentUser().entrepot || 'qbc',
            data: res
          };
          var promise = $http({
            url: 'https://localhost:3030/ZebraPrinterMassive/',
            method: "POST",
            data: data
          });
          promise.success(function(response) {
            console.log('success')
          }).error(function(err) {
            console.error(err);
            alert('Erreur');
            //alert('ERREUR 32225');
          });
        })
        .error(function(err) {
          console.error(err);
          alert('Une erreur est survenue.');
        })
    });
    $scope.refreshListe = function(keepStoredValues) {
      var fournisseursIds = [];
      angular.forEach($scope.fournisseurs, function(fourn) {
        if(!!fourn.selected){
          fournisseursIds.push(fourn._id);
        }
      });
      if(!keepStoredValues){
        if(window.sessionStorage.selectedValues){
          delete window.sessionStorage.selectedValues;
        }
      }

      console.log($scope.params);

      var params = angular.copy($scope.params);
      params.fournisseursIds = fournisseursIds;
      $http.post('/api/produits/count', params)
        .success(function(nb) {
          $scope.totalItems = nb;
          $http.post('/api/produits/list', params)
            .success(function(produits) {
              $scope.produits = produits;
              if(!keepStoredValues){
                var storedData = new createArray($scope.numPages, 30);
                $scope.endPage = angular.copy($scope.numPages);
                window.sessionStorage.selectedValues = JSON.stringify(storedData);
                $scope.selectAll();
              }
            });
        });
    };

    $scope.getStoredValue = function(rowNumber) {
      if(window.sessionStorage.selectedValues){
        var storedData = JSON.parse(window.sessionStorage.selectedValues);
        return !!storedData[$scope.params.page - 1 ][rowNumber]
      }else{
        return true;
      }
    };
    $scope.setStoredValue = function(rowNumber, value) {
      console.log('value', value);
      console.log('rowNumber', rowNumber);

      if(window.sessionStorage.selectedValues){
        console.log('selectedValues');
        var storedData = JSON.parse(window.sessionStorage.selectedValues);
        storedData[$scope.params.page - 1][rowNumber] = value;
        window.sessionStorage.selectedValues = JSON.stringify(storedData);
      }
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
      $scope.refreshListe();
    };
  });
/*
 Shift click page detection
 */
window.shiftDown = false;
window.firstIndex = false;
document.addEventListener('keydown', function(evt) {
  var e = window.event || evt;
  var key = e.which || e.keyCode;
  if(16 == key) {
    window.shiftDown = true;
  }
}, false);

document.addEventListener('keyup', function(evt) {
  var e = window.event || evt;
  var key = e.which || e.keyCode;
  if(16 == key) {
    window.shiftDown = false;
  }
}, false);

