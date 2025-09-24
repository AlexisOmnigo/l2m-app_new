'use strict';

angular.module('l2mApp')
  .controller('InventaireCtrl', function ($scope, $http, $modal, Auth, Modal, Fournisseur) {

    $scope.getCurrentUser = Auth.getCurrentUser;
    //console.log({'Auth.getCurrentUser().entrepot' : Auth.getCurrentUser().entrepot});
    //setPrinterName('bz-zebra-' + Auth.getCurrentUser().entrepot || 'qbc');
    var fournisseurs = Fournisseur.queryActive();

    $scope.refreshListe = function() {
      $http.post('/api/produits/count', $scope.params).success(function(nb) {
        $scope.totalItems = nb;
        $http.post('/api/produits/list', $scope.params).success(function(produits) {
          $scope.produits = produits;
        });
      });
    };

    $scope.editProduit = function(produit) {
      var modalInstance = $modal.open({
        templateUrl: 'app/inventaire/modals/produit.html',
        controller: 'ProduitModalCtrl',
        size: 'lg',
        windowClass: 'produit-modal',
        resolve: {
          produit: function() {
            return produit;
          },
          fournisseurs: function() {
            return fournisseurs;
          }
        }
      });
      modalInstance.result.then(function() {
        $scope.refreshListe();
      }, function() {
        console.log('dismiss');
      });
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

    $scope.pageChanged = function() {
      $scope.refreshListe();
    };

    $scope.deleteProduit = Modal.confirm.delete(function(produit, index) {
      $http.delete('/api/produits/' + produit._id).success(function(res) {
        if(res.hasPret){
          var template = ' \
          <div class="modal-header" ng-init="init()"> \
            <h3>Action impossible</h3> \
          </div> \
          <div class="modal-body"> \
            Cet item est lié a un prêt. Il ne peut pas être supprimé. \
          </div> \
          <div class="modal-footer"> \
            <button type="button" class="btn btn-default" ng-click="vm.cancel()">Fermer</button> \
          </div>';
          var modalInstance = $modal.open({
            template: template,
            controllerAs: 'vm',
            controller: function($modalInstance) {
              var vm = this;
              vm.cancel = function() {
                $modalInstance.dismiss('cancel');
              }
            },
            resolve: {
              produit: function() {
                return produit;
              }
            }
          });
          modalInstance.result.then(function() {
            $scope.refreshListe();
          }, function() {
            console.log('dismiss');
          });
        }else{
          $scope.produits.splice(index,1);
        }
      });
    });

    $scope.params = {
      'page': 1,
      'itemsPerPage': 30,
      'search': '',
      'sort': 'sku',
      'entrepot': Auth.getCurrentUser().entrepot || 'qbc'
    };
    $scope.refreshListe();

    $scope.showPrets = function(produit) {
      var modalInstance = $modal.open({
        templateUrl: 'app/inventaire/modals/prets/inventaire.prets.view.html',
        controller: 'InventairePretsCtrl',
        resolve: {
          produit: function() {
            return produit;
          }
        }
      });
      modalInstance.result.then(function() {
        $scope.refreshListe();
      }, function() {
        console.log('dismiss');
      });
    };

    $scope.printProduit = function(produit) {
      var modalInstance = $modal.open({
        templateUrl: 'app/inventaire/modals/printing/printing.view.html',
        controller: 'PrintingCtrl',
        size: 'sm',
        //windowClass: 'produit-modal',
        resolve: {
          produit: function() {
            return produit;
          }
        }
      });
      modalInstance.result.then(function() {
        $scope.refreshListe();
      }, function() {
        console.log('dismiss');
      });
      //$http.get('').success(function() {
      //
      //})
    };

    $scope.resetInventory = function() {
      var modalInstance = $modal.open({
        template:
        '<div class="modal-header">' +
          '<h3>Confirmation</h3>' +
        '</div>' +
        '<div class="modal-body">' +
          '<h4>' +
          '<strong>' +
            'Êtes vous certains de vouloir remetter l\'inventaire a zéro?' +
          '</strong>' +
          '</h4>' +
          '<p>' +
             'Remettre l\'inventaire a zéro remettra les quantitées de <strong>tout</strong> les produits de l\'inventaire de MTL et de QBC a zéro. <br>' +
             '<strong>Tout</strong> les prêts seront aussi supprimés.' +
          '</p>' +
          '<div class="pull-right">' +
            '<label for="">' +
              'Oui, je suis certains.' +
              '<input type="checkbox" ng-model="confirmReset">' +
            '</label>' +
          '</div>' +
          '<div class="clearfix"></div>' +
        '</div>' +
        '<div class="modal-footer">' +
         '<button type="submit" class="btn btn-warning" ng-disabled="!confirmReset || hasStarted" ng-click="resetInventory()">' +
            '<i class="fa fa-refresh fa-spin ng-hide" ng-show="hasStarted"></i>' +
            'Remettre l\'inventaire a zéro' +
          '</button>' +
          '<button type="button" class="btn btn-default" ng-click="cancel()">Annuler</button>' +
        '</div>',
        controller: function($scope, $modalInstance, $http) {
          $scope.hasStarted = false;
          $scope.cancel = function() {
            $modalInstance.dismiss();
          };

          $scope.resetInventory = function() {
            $scope.hasStarted = true;
            $http.post('/api/produits/reset-inventory')
              .success(function(data) {
                alert(data.itemsUpdated + ' items remis a zéro. Tout les prêts sont supprimés. ')
                $modalInstance.close();
              })
              .error(function() {
                alert('ERREUR');
                $modalInstance.dismiss();
              })
          };
        },
      });
      modalInstance.result.then(function() {
        $scope.refreshListe();
      }, function() {
        console.log('dismiss');
      });
    }

  });
