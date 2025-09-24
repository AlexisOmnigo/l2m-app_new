'use strict';

angular.module('l2mApp')
  .controller('NoteCtrl', function ($scope, $modalInstance, note, client, $http, Auth) {

    $scope.note = {};
    if (note) {
      $scope.note = note;
    } else {
      $scope.note.createur = Auth.getCurrentUser().email;
    }

    $scope.save = function(note) {
      if (note._id) {
        //modifier une note existante
        $http.put('/api/notes/' + note._id, note).success(function() {
          $modalInstance.close();
        });
      } else {
        //creer nouvelle note
        note._client = client._id;
        $http.post('/api/notes', note).success(function(n) {
          $modalInstance.close(n);
        });
      }
    };
    $scope.cancel = function() {
      $modalInstance.dismiss();
    };

  });

