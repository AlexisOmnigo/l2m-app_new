'use strict';

angular.module('l2mApp')
  .controller('ContactsCtrl', function ($scope, $http, $modal, $stateParams, Modal, Session) {

    $scope.getClientActif = Session.getClientActif;

    $scope.editContact = function(contact) {
      var modalInstance = $modal.open({
        templateUrl: 'app/contacts/modals/contact.html',
        controller: function($scope, $modalInstance, client, contact) {
          $scope.contact = contact;
          $scope.save = function(contact) {
            if (contact._id) {
              //modifier contact existant
              $http.put('/api/contacts/' + contact._id, contact).success(function() {
                $modalInstance.close();
              });
            } else {
              //creer nouveau contact
              contact._client = client._id;
              contact.active = true;
              $http.post('/api/contacts', contact).success(function(c) {
                $modalInstance.close(c);
              });
            }
          };
          $scope.cancel = function() {
            $modalInstance.dismiss();
          };
        },
        size: 'lg',
        windowClass: 'contact-modal',
        resolve: {
          contact: function() {
            return contact;
          },
          client: function() {
            return Session.getClientActif();
          }
        }
      });

      modalInstance.result.then(function (contact) {
        if (contact) {
          Session.addContactToClientActif(contact);
          $scope.getClientActif = Session.getClientActif;
        }
      });
    };

    $scope.deleteContact = Modal.confirm.delete(function(contact) {
      contact.active = false;
      $http.put('/api/contacts/' + contact._id, contact).success(function() {
        Session.removeContactFromClientActif(contact._id);
        $scope.getClientActif = Session.getClientActif;

        //angular.forEach($scope.client._contacts, function(c, i) {
        //  if (c === contact) {
        //    $scope.client._contacts.splice(i,1);
        //  }
        //});

      });
    });

  });
