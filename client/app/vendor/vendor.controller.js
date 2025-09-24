'use strict';

angular.module('l2mApp')
  .controller('VendorCtrl', function ($scope, Vendor, Modal, $modal) {
    $scope.editVendor = function(vendor, index) {

      var modalInstance = $modal.open({
        templateUrl: 'app/vendor/modals/vendor.html',
        controller: 'vendorModalCtrl',
        size: '',
        windowClass: 'vendeur-modal',
        backdrop:false,
          resolve: {
          vendor: function() {
            return vendor;
          },
          index: function() {
            return index;
          }
        }
      });
      modalInstance.result.then(function(_vendor, pot) {
        if(_vendor) { $scope.vendors.push(_vendor); }
      },
        function(callback) {
          if(callback.cancelEdits){
            $scope.vendors.splice(callback.index, 1, callback.cancelEdits);
          }
      });
    };

    $scope.disableVendor = Modal.confirm.delete(function(fournisseur) {
      fournisseur.active = false;

      Vendor.update({ id: fournisseur._id }, fournisseur);
    });

  });
