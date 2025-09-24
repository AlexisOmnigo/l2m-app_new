'use strict';

angular.module('l2mApp')
  .controller('NavbarCtrl', function ($scope, $location, Auth) {
    $scope.menu = [{
      'title': 'Inventaire',
      'link': '/inventaire'
    }, {
      'title': 'Clients',
      'link': '/clients/'
    }, {
      'title': 'Retour',
      'link': '/retour/'
    }, {
      'title': 'Fournisseurs',
      'link': '/fournisseurs'
    }, {
      'title': 'Resultats',
      'link': '/upload'
      }];

    $scope.isCollapsed = true;
    $scope.isLoggedIn = Auth.isLoggedIn;
    $scope.isAdmin = Auth.isAdmin;
    $scope.getCurrentUser = Auth.getCurrentUser;

    $scope.logout = function() {
      Auth.logout();
      $location.path('/login');
    };

    if(Auth.isAdmin()) {
      $scope.menu.push({
        'title': 'Vendeurs',
        'link': '/vendeurs'
      })
    }

    $scope.isActive = function(route) {
      //pour que Client reste actif en rouge dans la navbar meme si la route est prets, notes, contacts ou resultats
      var rt = route.split("/")[1];
      var pathArr = $location.path().split("/");
      var path = $location.path().split("/")[1];
      if (['prets', 'notes', 'contacts', 'resultats', 'escomptes'].indexOf(path) !== -1) {
        path = 'clients';
      }

      return rt === path;
    };
  });
