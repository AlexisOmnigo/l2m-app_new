/*

 ZebraPrinter.js
 mlabelle@bzinc
 ----------------------------
░░░░░░░░░░░░░░▄▄▄▄▄▄▄▄▄▄▄▄░░░░░░░░░░░░░░
░░░░░░░░░░░░▄████████████████▄░░░░░░░░░░
░░░░░░░░░░▄██▀░░░░░░░▀▀████████▄░░░░░░░░
░░░░░░░░░▄█▀░░░░░░░░░░░░░▀▀██████▄░░░░░░
░░░░░░░░░███▄░░░░░░░░░░░░░░░▀██████░░░░░
░░░░░░░░▄░░▀▀█░░░░░░░░░░░░░░░░██████░░░░
░░░░░░░█▄██▀▄░░░░░▄███▄▄░░░░░░███████░░░
░░░░░░▄▀▀▀██▀░░░░░▄▄▄░░▀█░░░░█████████░░
░░░░░▄▀░░░░▄▀░▄░░█▄██▀▄░░░░░██████████░░
░░░░░█░░░░▀░░░█░░░▀▀▀▀▀░░░░░██████████▄░
░░░░░░░▄█▄░░░░░▄░░░░░░░░░░░░██████████▀░
░░░░░░█▀░░░░▀▀░░░░░░░░░░░░░███▀███████░░
░░░▄▄░▀░▄░░░░░░░░░░░░░░░░░░▀░░░██████░░░
██████░░█▄█▀░▄░░██░░░░░░░░░░░█▄█████▀░░░
██████░░░▀████▀░▀░░░░░░░░░░░▄▀█████████▄
██████░░░░░░░░░░░░░░░░░░░░▀▄████████████
██████░░▄░░░░░░░░░░░░░▄░░░██████████████
██████░░░░░░░░░░░░░▄█▀░░▄███████████████
███████▄▄░░░░░░░░░▀░░░▄▀▄███████████████
 */

var express = require('express');
var https = require('https');
var url = require('url');
var fs = require('fs');
var cors = require('cors');
var winston = require('winston');
var app = express();

var printer = require("printer");
//  , template = "\n\nN\nB50,4,0,1A,2,1,45,B,\"0011-02BK\"\nA99,50,\nA330,70,0,3,1,1,N,\"P.0\"\nA330,110,0,4,1,1,N,\"11.07$\"\nP1,1\n\n\nN\nB50,4,0,1A,2,1,45,B,\"0011-02BK\"\nA99,50,\nA330,70,0,3,1,1,N,\"P.0\"\nA330,110,0,4,1,1,N,\"11.07$\"\nP1,1\n\n\nN\nB50,4,0,1A,2,1,45,B,\"0011-02BK\"\nA99,50,\nA330,70,0,3,1,1,N,\"P.0\"\nA330,110,0,4,1,1,N,\"11.07$\"\nP1,1\n";


winston.add(winston.transports.File, { filename: 'c:\\ZebraPrinter\\ZebraPrinter.log' });
winston.remove(winston.transports.Console);

var currentTime = new Date();
winston.info('Starting up...' + ' @ '+ currentTime);

app.use(cors());

app.get('/test', function(req, res) {
  res.send('OK');
})

app.get('/ZebraPrinter', function (req, res) {

  console.log('Printing');
  var urlParts = url.parse(req.url, true);

  var querystring = decodeURIComponent(urlParts.query["job"]);

  querystring = new Buffer(querystring, 'base64');

  var currentTime = new Date();
  winston.info('New job: ' + querystring.toString() + ' @ '+ currentTime);

  querystring = JSON.parse(querystring.toString());

  var printer_name_qc = "bz-zebra-qbc";
  var printer_name_mtl = "bz-zebra-mtl";

  var calibrateString = "\nq448\nQ152,024\nZT\nS4\nD15\nO\nOD\nUN\nI8,0,032\nJF\n\n";

  var itemString = '\n\nN\nB50,4,0,1A,2,1,45,B,"[SKU]"\nA99,50,\nA330,70,0,3,1,1,N,"[PAGE]"\nA330,110,0,4,1,1,N,"[PRICE]$"';

  itemString = itemString.replace('[SKU]', querystring.sku);

  itemString = itemString.replace('[PAGE]', 'A partir');

  itemString = itemString.replace('[PRICE]', parseFloat(querystring.price).toFixed(2));

  var printingString = "";

  for(var i = 0;i < querystring.quantity; i++) {

    printingString += itemString + '\nP1,1\n';

  }

  if (querystring.qbc) {
    printer.printDirect({data: calibrateString + printingString
      , printer:printer_name_qc
      , type: "RAW"
      , success:function(){
        console.log("printing @ qc... ");
      }
      , error:function(err){console.log(err);}
    });
  }

  if (querystring.mtl) {
    printer.printDirect({data: calibrateString + printingString
      , printer:printer_name_mtl
      , type: "RAW"
      , success:function(){
        console.log("printing @ mtl... ");
      }
      , error:function(err){console.log(err);}
    });
  }

  res.status(200).send('OK');
});

app.post('/ZebraPrinterMassive', function(req, res) {
  var toPrint = req.body.data;

  var currentTime = new Date();
  winston.info('New job: ' + querystring.toString() + ' @ '+ currentTime);

  var printer_name_qc = "bz-zebra-qbc";
  var printer_name_mtl = "bz-zebra-mtl";

  var calibrateString = "\nq448\nQ152,024\nZT\nS4\nD15\nO\nOD\nUN\nI8,0,032\nJF\n\n";

  var itemString = '\n\nN\nB50,4,0,1A,2,1,45,B,"[SKU]"\nA99,50,\nA330,70,0,3,1,1,N,"[PAGE]"\nA330,110,0,4,1,1,N,"[PRICE]$"';
  var printstr = calibrateString + '';
  toPrint.forEach(function(produit) {
    printstr += (itemString + '')
      .replace('[SKU]',produit.sku)
      .replace('[PAGE]', 'A partir')
      .replace('[price]', parseFloat(querystring.price).toFixed(2))
  });

  console.log(printstr);
  if (req.body.entrepot.toLowerCase() == 'mtl') {
    console.log('mtl');
    /*
        printer.printDirect({
          data: printstr
          , printer:printer_name_qc
          , type: "RAW"
          , success:function(){
            console.log("printing @ qc... ");
          }
          , error:function(err){
            res.status(500).send(err);
            console.log(err);
          }
        });
        */
  }else {
    console.log('qbc');
    /*
    printer.printDirect({data: printstr
      , printer:printer_name_mtl
      , type: "RAW"
      , success:function(){
        console.log("printing @ mtl... ");
      }
      , error:function(err){
        res.status(500).send(err);
        console.log(err);
      }
    });
    */
  }

});

var privateKey  = fs.readFileSync('localhost.key', 'utf8');
var certificate = fs.readFileSync('localhost.crt', 'utf8');

var credentials = {key: privateKey, cert: certificate};

var httpsServer = https.createServer(credentials, app);
httpsServer.listen(3030);
console.log('im listening');
