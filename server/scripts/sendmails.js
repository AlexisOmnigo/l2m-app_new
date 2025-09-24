var mongoose = require('mongoose');
var async = require('async');
var nodemailer = require('nodemailer');
var fs = require('fs');

mongoose.connect('mongodb://localhost/l2m');

var Pret = require('../api/pret/pret.model.js');
var PretItem = require('../api/pretItem/pretItem.model.js')
var Produit = require('../api/produit/produit.model.js')

var transporter = nodemailer.createTransport({
  host:  '10.254.0.30',
  port: 25,
  secure: false,
  tls: {
    rejectUnauthorized: false
  }
});

try{
  var stats = fs.lstatSync('./rappels.json');
  var rappels = fs.readFileSync('./rappels.json');
  if(rappels == ''){
    return process.exit();
  }
  rappels = JSON.parse(rappels);
  if(Object.prototype.toString.call(rappels) !== '[object Array]'){
    return process.exit();
  }
  if(rappels.length < 1){
    return process.exit();
  }

  var rappel = rappels[0];
  var now = new Date();
  var pretItems = [];

  Pret.findById(rappel._id, function(err, pret) {
    pret.rappel.dernier = now;
    pret.rappel.prochain = now;
    pret.rappel.prochain = pret.rappel.prochain.setDate(
      pret.rappel.prochain.getDate() + pret.rappel.frequence
    );

    PretItem.find({_pret: pret._id})
      .exec(function (err, items) {
        if(err){return handleError(err);}
        pretItems = items;
        Produit.find({_id: {$in: items.map(x => x._produit)}})
          .exec(function (err, products) {
            pret.save(function(err){
              if(err){return handleError(err);}
              var yyyy = pret.datePret.getFullYear().toString();
              var mm = (pret.datePret.getMonth()+1).toString(); // getMonth() is zero-based
              var dd  = pret.datePret.getDate().toString();
              var parsedDate = yyyy + '-' + (mm[1]?mm:"0"+mm[0]) + '-' + (dd[1]?dd:"0"+dd[0]);
              var html =
                '<p><strong>Bonjour,</strong></p> ' +
                '<p><strong>&nbsp;</strong></p> ' +
                '<p><strong>Cet avis est un petit rappel pour les items emprunt&eacute;s de notre salle de montre.</strong></p> ' +
                '<p><strong>&nbsp;</strong></p> ' +
                '<p><strong>En date du&nbsp;: ' + parsedDate + '</strong></p> ' +
                '<p><strong>Entrepôt: ' + pret.entrepot + '</strong></p>' +
                '<br/>' +
                '<strong>Liste des produits en prêts: </strong>' +
                '<ul>' +
                products.map(function (product) {
                  return '<li>' + product._doc.nom + '(' + product._doc.sku + ')' + '</li>'
                }).join('') +
                '</ul>' +
                '<br/>' +
                '<p><strong>&nbsp;</strong></p> ' +
                '<p><strong>La personne contact sur le pr&ecirc;t est&nbsp;: ' + pret.contactNom + '</strong></p> ' +
                '<p><strong>&nbsp;</strong></p> ' +
                '<p><strong>Un retour dans les plus brefs d&eacute;lais serait appr&eacute;ci&eacute;, n&rsquo;h&eacute;sitez surtout pas &agrave; nous contacter si vous en avez encore besoin pour quelques jours.</strong></p> ' +
                '<ul> ' +
                '<li><strong>De Qu&eacute;bec 418-667-6587</strong></li> ' +
                '<li><strong>De Montr&eacute;al &nbsp;&nbsp;514-437-6587</strong></li> ' +
                '<li><a href="mailto:prets@l2marketing.ca"><strong>prets</strong><strong>@l2marketing.ca</strong></a></li> ' +
                '</ul> ' +
                '<p><strong>&nbsp;</strong></p> ' +
                '<p><strong>Merci</strong></p> ' +
                '<p style="color:red"><strong>L&rsquo;&eacute;quipe de L2marketing</strong></p> ' +
                '<p></p>' +
                '<p style="color:red">VEUILLEZ NOTER QUE LES ÉCHANTILLONS VOUS SERONT AUTOMATIQUEMENT FACTURÉS S’ILS NE SONT PAS RETOURNÉS APRES 30 JOURS. VEUILLEZ NOUS AVERTIR SI VOUS AVEZ BESOIN D’UN DÉLAI ADDITIONNEL.</p>' +
                '<p style="color:red">PLEASE NOTE THAT THE SAMPLES WILL BE AUTOMATICALLY INVOICED IF NOT RETURNED WITHIN 30 DAYS. PLEASE ADVISE US IF YOU NEED ADDITIONAL TIME.</p>';

              transporter.sendMail({
                from: 'Rappel des prets <noreply@l2marketing.ca>',
                to: 'prets@l2marketing.ca;' + (pret.rappel.email || ''),
                subject: 'Pret en retard',
                html: html
              }, function(err, info){
                if(err){return handleError(err);}
                rappels.shift();
                fs.writeFile('./rappels.json',
                  JSON.stringify(rappels),
                  function(err){
                    if(err){
                      return handleError(err);
                    }
                    process.exit();
                  }
                );
              })
            });
          })
      });
  })
}catch(err) {
  return handleError(err)
}
function handleError(err) {
  console.error('ERROR:');
  console.error(err);
  process.exit();
}
