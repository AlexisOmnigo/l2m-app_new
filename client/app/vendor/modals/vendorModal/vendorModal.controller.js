'use strict';

angular.module('l2mApp')
  .controller('vendorModalCtrl', function ($scope, $modalInstance, vendor, index, Vendor) {


    var tmpVendor;
    if (vendor) {
      $scope.vendor = vendor;
      tmpVendor = angular.copy(vendor);
    } else {
      $scope.vendor = {};
      $scope.vendor.active = true;
    }



    $scope.save = function(vendor) {
      if (vendor._id) {
        //delete vendor._id;
        Vendor.update(vendor, function(_vendor) {
          $modalInstance.close(_vendor);
        });
        $modalInstance.close();
      } else {
        Vendor.save(vendor, function(_vendor) {
          $modalInstance.close(_vendor);
        });
      }
    };
    $scope.cancel = function() {
      $modalInstance.dismiss({
          cancelEdits : tmpVendor,
          index: index
        }
      );
    };


    $(document).on('keyup',function(e){
      $(document).off('keyup');
      if(e.which == 27&&$('body').hasClass('modal-open')){
        console.log("ASD");

      }
    })
  });
