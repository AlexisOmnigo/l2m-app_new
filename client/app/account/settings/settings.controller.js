'use strict';

angular.module('l2mApp')
  .controller('SettingsCtrl', function ($scope, User, Auth) {
    $scope.errors = {};

    $scope.user = {};
    $scope.user.entrepot = Auth.getCurrentUser().entrepot;

    $scope.setEntrepot = function(entrepot) {
      Auth.setEntrepot(entrepot).then(function() {
        //
      });
    };

    $scope.changePassword = function(form) {
      $scope.submitted = true;
      if(form.$valid) {
        Auth.changePassword( $scope.user.oldPassword, $scope.user.newPassword )
        .then( function() {
          $scope.message = 'Mot de passe modifié avec succès';
          $scope.user.oldPassword = '';
        })
        .catch( function() {
          form.password.$setValidity('mongoose', false);
          $scope.errors.other = 'Mot de passe incorrecte';
          $scope.message = '';
        });
      }
		};
  });
