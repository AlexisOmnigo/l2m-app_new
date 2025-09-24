var mongoose = require('mongoose');
var async = require('async');
var nodemailer = require('nodemailer');
var fs = require('fs');

mongoose.connect('mongodb://localhost/l2m');

var Pret = require('../../server/api/pret/pret.model.js');

var transporter = nodemailer.createTransport({
  host: 'smtp.fibrenoire.ca',
  port: 25,
  secure: false,
  tls: {
    rejectUnauthorized: false
  }
});
/*
 sortir les prets qui ont des qte sorti,
 dont la frequence est plus que 0 et dont la date de prochain rappel est passé
 */
Pret
  .find()
  .where('qteSorti').gt(0)
  .where('rappel.frequence').gt(0)
  .where('rappel.prochain').lt(Date.now())
  //.where('contactNom').equals('pppp')
  .select('datePret rappel qteSorti contactNom ')
  .select('_id numero rappel')
  .exec(function (err, prets) {
    if(err) { handleError(err); }
    if(!prets.length){
      console.log('Aucun pret');
    }
    console.log('Nombre total de pret a faire un rappel:' + prets.length);

    //Monter un fichier de reference pour crontab

    fs.writeFile('rappels.json',
      JSON.stringify(prets),
      function(err){
        if(err){
          return handleError(err);
        }
        process.exit();
      }
    );
  });

function handleError(err) {
  console.error('ERROR:');
  console.error(err);
  process.exit();
}
