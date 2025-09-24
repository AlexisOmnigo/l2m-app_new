'use strict';

angular.module('l2mApp')
  .controller('UploadCtrl', function ($scope, $log, FileUploader, $timeout) {

    var months = new Array(12);
    months[0] = "January";
    months[1] = "February";
    months[2] = "March";
    months[3] = "April";
    months[4] = "May";
    months[5] = "June";
    months[6] = "July";
    months[7] = "August";
    months[8] = "September";
    months[9] = "October";
    months[10] = "November";
    months[11] = "December";

    $scope.init = function() {
      var asdsad = new Date();
      var qwerty = new Date();
      $scope.items = [
        {value: asdsad.getFullYear()},
        {value: asdsad.getFullYear() - 1},
        {value: asdsad.getFullYear() - 2},
        {value: asdsad.getFullYear() - 3},
        {value: asdsad.getFullYear() - 4}
      ];

      $scope.MyYear = $scope.items[0];
      var ert = months[qwerty.getMonth()];
      var tyur = ert.substring(0, 3);
      $scope.MyMonth = tyur;
      $scope.radioModel = '';

      //var timerId;
      //timerId = setInterval(function() {
      //  if($('#userPhotoInput').val() !== '') {
      //    clearInterval(timerId);
      //
      //    $scope.upload();
      //  }
      //}, 500);
    };

    var uploader = $scope.uploader = new FileUploader({
      url: 'api/resultats/file/', //+  $scope.slectedOrder._id || ''
      autoUpload : false
    });
    var dataBin;
    uploader.onAfterAddingFile= function(data){
      dataBin = data;
      console.log(dataBin);
    };
    uploader.onBeforeUploadItem = function(item) {
      console.info('onBeforeUploadItem', item);
      uploader.url = item.url = 'api/resultats/file/' +$scope.MyMonth + "/" + $scope.MyYear + "/"  + $scope.radioModel;
    };
    uploader.onCompleteAll = function(e) {
      $scope.uploadButtonText = "Terminé.";
      $timeout(function() {
        $scope.isUploading = false;
        $scope.uploadButtonText = "Charger";
      }, 1750)
    };

    $scope.upload = function() {
      if ($scope.radioModel == '') {
        console.log('NONONNONONNON');
      } else {
        $scope.uploadButtonText = 'Loading...';
        $scope.isUploading = true;
        console.log($scope.radioModel);
        uploader.uploadAll()
      }
    };
  });
