'use strict';

angular.module('l2mApp')
  .controller('PrintingCtrl', function ($scope, $modalInstance, $http, Auth, produit) {

    $scope.print = {};
    $scope.print.produit = {};
    $scope.print.produit.prix = produit.prix || 0;
    $scope.print.produit.sku = produit.sku || '0000-0000';
    $scope.print.produit.page = produit.page || 0;

    $scope.cancel = function () {
      $modalInstance.dismiss('cancel')
    };

    $scope.print.entrepot = Auth.getCurrentUser().entrepot || 'qbc';
    if(produit.qte) {
      if(produit.qte[$scope.print.entrepot]){
        $scope.print.qte = produit.qte[$scope.print.entrepot].stock;
      }else{
        $scope.print.qte = 1;
      }
    }else{
      $scope.print.qte = 1;
    }

    //$scope.print.deployQZ = function () {
      //async(function() {
      //  if (!isLoaded()) {
      //    var attributes = {
      //      id: "qz", code: 'qz.PrintApplet.class',
      //      archive: 'qz-print.jar', width: 1, height: 1
      //    };
      //    var parameters = {
      //      jnlp_href: '/printer/qz-print_jnlp.jnlp',
      //      cache_option: 'plugin', disable_logging: 'false',
      //      initial_focus: 'false'
      //    };
      //    if (deployJava.versionCheck("1.7+") == true) {
      //    }
      //    else if (deployJava.versionCheck("1.6+") == true) {
      //      delete parameters['jnlp_href'];
      //    }
      //    deployJava.runApplet(attributes, parameters, '1.6');
      //    window["qz"] = document.getElementById('qz');
      //    var title = document.getElementById("title");
      //    if (qz) {
      //      try {
      //      } catch (err) { // LiveConnect error, display a detailed meesage
      //        alert("ERROR:  \nThe applet did not load correctly.  Communication to the " +
      //        "applet has failed, likely caused by Java Security Settings.  \n\n" +
      //        "CAUSE:  \nJava 7 update 25 and higher block LiveConnect calls " +
      //        "once Oracle has marked that version as outdated, which " +
      //        "is likely the cause.  \n\nSOLUTION:  \n  1. Update Java to the latest " +
      //        "Java version \n          (or)\n  2. Lower the security " +
      //        "settings from the Java Control Panel.");
      //      }
      //    }
      //  }
      //}, async(function() {
      //  if (isLoaded()) {
      //    findPrinter();
      //  }
      //}, null))

    //};
    $scope.print.go = function(){

      var querystring = {
        username: Auth.getCurrentUser().email,
        sku:      $scope.print.produit.sku,
        page:     $scope.print.produit.page,
        price:    ($scope.print.produit.prix || 0).toFixed(2),
        quantity: $scope.print.qte,
        qbc:      $scope.print.entrepot == 'qbc',
        mtl:      $scope.print.entrepot == 'mtl'
      };
      //console.log(Auth.getCurrentUser());
      console.log(querystring);
      var promise = $http({
        url: 'https://localhost:3030/ZebraPrinter/',
        method: "JSONP",
        params: {job: btoa(JSON.stringify(querystring))},
        //withCredentials: true,
        headers: {
          'Content-Type': 'application/json; charset=utf-8'
        }
      });
      promise.success(function(response) {
        $scope.cancel();
      }).error(function(err) {
        $scope.cancel();
        //alert('ERREUR 32225');
      });
    };
  });
