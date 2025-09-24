'use strict';

angular.module('l2mApp')
  .controller('NotesCtrl', function ($scope, $http, $modal, $stateParams, $filter, Modal, Auth, Session) {

    var refreshListe = function() {
      $http.post('/api/notes/count', {'id': $stateParams.id}).success(function(nb) {
        $scope.totalItems = nb;
        $http.post('/api/notes/list', $scope.params).success(function(notes) {
          $scope.notes = notes;
        });
      });
    };

    $scope.editNote = function(note) {
      var modalInstance = $modal.open({
        templateUrl: 'app/notes/modals/note.html',
        controller: 'NoteCtrl',
        size: 'lg',
        resolve: {
          note: function() {
            return note;
          },
          client: function() {
            return Session.getClientActif();
          }
        }
      });
      modalInstance.result.then(function (note) {
        if (note) {
          var client = Session.getClientActif();
          client._notes.push(note._id);
          Session.setClientActif(client);
          $scope.notes.push(note);
        }
      });
    };

    $scope.deleteNote = Modal.confirm.delete(function(note) {
      $http.delete('/api/notes/' + note._id, note).success(function() {
        angular.forEach($scope.notes, function(n, i) {
          if (n === note) {
            $scope.notes.splice(i,1);
            Session.getClientActif()._notes.splice(i,1);
          }
        });
      });
    });

    $scope.emailNote = Modal.confirm.sendEmail(function(note) {
      var data = {
        note: note,
        sender: Auth.getCurrentUser(),
        client: Session.getClientActif()
      };
      data.note.dateCree = $filter('date')(data.note.dateCree, 'dd-MM-yyyy');
      console.log(data);
      $http.post('/api/notes/email/', data)
    });

    //init de la page
    $scope.params = {
      'id': $stateParams.id || null,
      'page': 1,
      'itemsPerPage': 100,
      'sort': 'dateCree'
    };

    $scope.getClientActif = Session.getClientActif;

    if ($stateParams.id) {
      refreshListe();
    }

  });
