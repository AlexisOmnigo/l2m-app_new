'use strict';

angular.module('l2mApp')
  .factory('Session', function () {
    // Service logic
    // ...

    var clientActif = {};

    // Public API here
    return {
      getClientActif: function () {
        return clientActif;
      },
      setClientActif: function (client) {
        clientActif = client;
      },
      addContactToClientActif: function (contact) {
        clientActif._contacts.push(contact);
      },
      removeContactFromClientActif: function (id) {
        angular.forEach(clientActif._contacts, function(c, i) {
          if (c._id === id) {
            clientActif._contacts.splice(i,1);
          }
        });
      }
    };
  });
