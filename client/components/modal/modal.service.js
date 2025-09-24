'use strict';

angular.module('l2mApp')
  .factory('Modal', function ($rootScope, $modal) {
    /**
     * Opens a modal
     * @param  {Object} scope      - an object to be merged with modal's scope
     * @param  {String} modalClass - (optional) class(es) to be applied to the modal
     * @return {Object}            - the instance $modal.open() returns
     */
    function openModal(scope, modalClass, modalSize) {
      var modalScope = $rootScope.$new();
      scope = scope || {};
      modalClass = modalClass || 'modal-default';
      modalSize = modalSize || '';

      angular.extend(modalScope, scope);
      return $modal.open({
        templateUrl: 'components/modal/modal.html',
        windowClass: modalClass,
        size: modalSize,
        scope: modalScope
      });
    }

    // Public API here
    return {

      /* Confirmation modals */
      confirm: {

        /**
         * Create a function to open a delete confirmation modal (ex. ng-click='myModalFn(name, arg1, arg2...)')
         * @param  {Function} del - callback, ran when delete is confirmed
         * @return {Function}     - the function to open the modal (ex. myModalFn)
         */
        delete: function(del) {
          del = del || angular.noop;

          /**
           * Open a delete confirmation modal
           * @param  {String} name   - name or info to show on modal
           * @param  {All}           - any additional args are passed staight to del callback
           */
          return function() {
            var args = Array.prototype.slice.call(arguments),
              name = args.shift(),
              deleteModal;

            deleteModal = openModal({
              modal: {
                dismissable: true,
                title: 'Confirmation',
                html: '<p>Êtes-vous certain de vouloir supprimer <strong>' + name + '</strong> ?</p>',
                buttons: [{
                  classes: 'btn-danger',
                  text: 'Supprimer',
                  click: function(e) {
                    deleteModal.close(e);
                  }
                }, {
                  classes: 'btn-default',
                  text: 'Cancel',
                  click: function(e) {
                    deleteModal.dismiss(e);
                  }
                }]
              }
            }, 'modal-danger');

            deleteModal.result.then(function(event) {
              del.apply(event, args);
            });
          };
        },

        warning: function(warn) {
          warn = warn || angular.noop;
          /**
           * Open a delete confirmation modal
           * @param  {String} name   - name or info to show on modal
           * @param  {All}           - any additional args are passed staight to del callback
           */
          return function() {
            var args = Array.prototype.slice.call(arguments),
              message = args[0],
              name = args[1],
              warningModal;
            console.log(args);
            warningModal = openModal({
              modal: {
                dismissable: true,
                title: 'Avertissement',
                html: '<p>' + message + ' <strong>' + name + '</strong> ?</p>',
                buttons: [{
                  classes: 'btn-warning',
                  text: 'Confirmer',
                  click: function(e) {
                    warningModal.close(e);
                  }
                }, {
                  classes: 'btn-default',
                  text: 'Cancel',
                  click: function(e) {
                    warningModal.dismiss(e);
                  }
                }]
              }
            }, 'modal-warning');

            warningModal.result.then(function() {
              warn(true);
            });
          };
        },

        /**
         * Cree une fonction pour ouvrir un modal de configmation d'envoi de courriel
         * @params
         * @return {Function}     - la function pour ouvrir le modal
         */
        sendEmail: function(cb) {
          cb = cb || angular.noop;

          /**
           * Ouvre un modal de confirmation d'envoi
           * @param  {All}  -tous les arguments sont passé directement au callback cb
           */
          return function() {
            var args = Array.prototype.slice.call(arguments),
              confirmModal;

            confirmModal = openModal({
              modal: {
                dismissable: true,
                title: 'Confirmation',
                html: '<p>En cliquant sur <strong>Envoyer</strong><br/>vous allez envoyer cette note par courriel à tous les employés de L2 Marketing</p>',
                buttons: [{
                  classes: 'btn-info',
                  text: 'Envoyer',
                  click: function(e) {
                    confirmModal.close(e);
                  }
                }, {
                  classes: 'btn-default',
                  text: 'Cancel',
                  click: function(e) {
                    confirmModal.dismiss(e);
                  }
                }]
              }
            }, 'modal-info', '');

            confirmModal.result.then(function(event) {
              cb.apply(event, args);
            });
          };
        }
      }
    };
  });
