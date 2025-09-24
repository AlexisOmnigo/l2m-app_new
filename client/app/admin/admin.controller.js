'use strict';

angular.module('l2mApp')
  .controller('AdminCtrl', function ($scope, $http, Auth, User) {

    // Use the User $resource to fetch all users
    $scope.users = User.query();

    //console.log($scope.users);
    //setTimeout(function() {
    //  console.log($scope.users);
    //}, 2000);

    $scope.delete = function(user) {
      User.remove({ id: user._id });
      angular.forEach($scope.users, function(u, i) {
        if (u === user) {
          $scope.users.splice(i, 1);
        }
      });
    };

    $scope.createUser = function(form) {
      $scope.submitted = true;

      if(form.$valid) {
        User.save($scope.new, function() {
          $scope.users = User.query();
          $scope.new = {};
        });
      }

    };

  });
