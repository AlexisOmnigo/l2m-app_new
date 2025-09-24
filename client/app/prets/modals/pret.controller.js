'use strict';

angular.module('l2mApp')
  .controller('PretCtrl', function ($scope, $modalInstance, $http, pret, client, Auth, Session, Modal) {
    $scope.pret = pret;
    $scope.modif = [];
    $scope.items = [];
    $scope.item = {};
    $scope.item.qteEmprunt = 1;
    $scope.item._pret = pret._id;
    $scope.item.entrepot = Auth.getCurrentUser().entrepot;

    $http.get('/api/clients/' + client._id).success(function(client) {
      $scope.client = client;
    }); // get du client nécessaire pour aller chercher la liste de contacts

    $http.get('/api/pretItems/pret/' + pret._id).success(function(items) {
      $scope.items = items;
    });

    $scope.deleteClient = Modal.confirm.delete(function() {
      $scope.getClientActif().active = false;
      Client.update({ id: $scope.getClientActif()._id }, {active : false}, updatedClient);
    });


    $scope.getProduits = function(viewValue) {
      return $http.post('/api/produits/recherche', {'sku': viewValue, 'limit': 10}).then(function(res) {
        var produits = [];
        angular.forEach(res.data, function(item){
          produits.push({'sku': item.sku, '_id': item._id});
        });
        return produits;
      });
    };

    $scope.addItem = function(item) {
      $http.post('/api/prets/ajouterItem', item).success(function(produit) {
        produit.qteEmprunt = item.qteEmprunt;
        $scope.items.push(produit);
        $scope.item.sku = '';
      });
    };

    $scope.updateProchainRappel = function() {
      if (pret.rappel.dernier) {
        var dernier = new Date(pret.rappel.dernier);
      } else {
        var dernier = new Date(pret.datePret);
      }
      var prochain = new Date();
      prochain.setDate(dernier.getDate() + pret.rappel.frequence);
      $scope.pret.rappel.prochain = prochain;
    };

    $scope.remplirContact = function(contact) {
      if(!contact){return false;}
      var c = '', i = '';
      if (contact.prenom) { c += contact.prenom + ' '; }
      if (contact.nom) { c += contact.nom + ' '; }
      //if (contact.telBureau) { i += contact.telBureau + ' '; }
      if (contact.email) {
        console.log("contact has mail");
        //i += contact.email + ' ';
        var mails = $scope.pret.rappel.email || '';
        if((mails || '').indexOf(contact.email) == -1) {
          console.log("mail already in txt");
          if(mails) {
            mails += ';';
          }
          mails += contact.email;
          console.log(mails);
        }
        $scope.pret.rappel.email = mails;
      }

      $scope.pret.contactNom = c;
      //$scope.pret.contactInfo = i;
      $scope.selectedContact = '';
      //$scope.save(contact);
    };

    $scope.retourTout = function(item, index) {
      item.modifRetour = item.qteEmprunt || 0;
      $scope.saveModif(item, index);
    };

    $scope.saveModif = function(item, index) {
      var data = {
        '_id': item._id,
        '_pret': item._pret,
        'modifEmprunt': item.modifEmprunt || 0,
        'modifRetour': item.modifRetour || 0
      };
      $http.post('/api/prets/modifierItem', data).success(function(updatedItem) {
        $scope.items[index].qteEmprunt = updatedItem.qteEmprunt;
        $scope.items[index].qteRetour = updatedItem.qteRetour;
        $scope.modif[index] = false;
      });
    };


    $scope.ouvrirRapportPret = function(){
      window.open('/prets/' + pret._id + '/rapport');
    };


    $scope.save = function(pret) {
      var p = {};  // utiliser nouvel object pour pas overwriter qteSortie
      p.contactNom = pret.contactNom;
      p.contactInfo = pret.contactInfo;
      p.rappel = pret.rappel;
      p.frequence = pret.frequence;

      $http.put('/api/prets/' + pret._id, p).success(function() {
        $modalInstance.close();
      });
    };
    $scope.cancel = function() {
      $modalInstance.dismiss();
    };
    $scope.getEmailInputType = function(email) {
      if(!email){return 'email';}
      if(email.indexOf('@') == -1){return 'email';}
      return 'text';
    }
  });

