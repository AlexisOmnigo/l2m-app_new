'use strict';

var _ = require('lodash');
var multipart = require('connect-multiparty');
var path = require('path');
var Resultat = require('./resultat.model');
var fs = require('fs');
var async = require('async');
var Fournisseur = require('../fournisseur/fournisseur.model');
var converter;

// Get list of resultats
exports.index = function(req, res) {
  Resultat.find(function (err, resultats) {
    if(err) { return handleError(res, err); }
    return res.json(200, resultats);
  });
};

// Get a single resultat
exports.show = function(req, res) {
  Resultat.findById(req.params.id, function (err, resultat) {
    if(err) { return handleError(res, err); }
    if(!resultat) { return res.send(404); }
    return res.json(resultat);
  });
};

// Creates a new resultat in the DB.
exports.create = function(req, res) {
  Resultat.create(req.body, function(err, resultat) {
    if(err) { return handleError(res, err); }
    return res.json(201, resultat);
  });
};

// Updates an existing resultat in the DB.
exports.update = function(req, res) {
  if(req.body._id) { delete req.body._id; }
  Resultat.findById(req.params.id, function (err, resultat) {
    if (err) { return handleError(res, err); }
    if(!resultat) { return res.send(404); }
    var updated = _.merge(resultat, req.body);
    updated.save(function (err) {
      if (err) { return handleError(res, err); }
      return res.json(200, resultat);
    });
  });
};

// Deletes a resultat from the DB.
exports.destroy = function(req, res) {
  Resultat.findById(req.params.id, function (err, resultat) {
    if(err) { return handleError(res, err); }
    if(!resultat) { return res.send(404); }
    resultat.remove(function(err) {
      if(err) { return handleError(res, err); }
      return res.send(204);
    });
  });
};

exports.grid = function(req,res) {
  //MX faire des if fournissuer
  Resultat.find({Year: req.params.annee, FournisseurId: req.params.fourn, ClientId :req.params.client},function(err,resultat){
    if(err) { return handleError(res, err); }
    if(!resultat) { return res.send(404); }
    res.json(resultat);
  })
};
exports.chart = function(req,res) {
  //MX faire des if fournissuer
  Resultat.find({FournisseurId: req.params.fourn, ClientId : req.params.client},function(err,resultat){
    if(err) { return handleError(res, err); }
    if(!resultat) { return res.send(404); }
    res.json(resultat);
  })
};

exports.fullGraph = function(req, res){
  //console.log("COUCOUCOCUOCUOUC!");
  var select = ' Jan' +' Feb'+' Mar' +' Apr'  +' May' +' Jun' +' Jul' + ' Aug' +' Sep' +' Oct' +' Nov' +' Dec' + ' Year';
  //console.log(req.params.client)
  Fournisseur.find({nom: req.params.fourn},function(err,resultat){
//console.log(resultat[0]._id);
    Resultat.find({
      $and: [
        {ClientId : req.params.client},
        {FournisseurId : resultat[0]._id},
        {$or: [
          {Year: req.params.annee},
          {Year: req.params.annee - 1},
          {Year: req.params.annee - 2},
          {Year: req.params.annee - 3},
          {Year: req.params.annee - 4}
        ]}
      ]
    })
      .select(select)
      .sort([['Year', 'descending']])
      .exec( function(err, resultatlol) {
        if (err) {
          console.error(err);
          return handleError(res, err);
        }
        if (!resultat) {
          return res.send(404);
        }
        //var result = _.chain(resultat).
        //  groupBy('Year').value();
        //console.log({BOIA:resultatlol});
        res.json(resultatlol);
      });
  });

};

exports.fullGrid = function(req,res){
  var select = ' Jan' +' Feb'+' Mar' +' Apr'  +' May' +' Jun' +' Jul' + ' Aug' +' Sep' +' Oct' +' Nov' +' Dec' + ' FournisseurId' + ' Year' + ' Fournisseur.nom';
  //console.log(select);
  Resultat.find({
    $and: [
      {ClientId : req.params.client},
      {$or: [
        {Year: req.params.annee},
        {Year: req.params.annee - 1}
      ]}
    ]
  })
    .populate({path:'FournisseurId',model:'Fournisseur'})
    .select(select)
    .exec( function(err, resultat){
      if(err) {
        console.error(err);
        return handleError(res, err); }
      if(!resultat) { return res.send(404); }

      var result = _.chain(resultat)
        .groupBy('FournisseurId').value();
//JSON.stringify(result)
//      console.log({BOYATA : result});
      res.json(result);

      //console.log(result);
      //for(var chaqueFournisseur in result) {
      //  if (result.hasOwnProperty(chaqueFournisseur)) {
      //    result[chaqueFournisseur]._ytd = 0;
      //    result[chaqueFournisseur]._pytd = 0;
      //    result[chaqueFournisseur].forEach(function (jk) {
      //      var pytdOrYtd = false;
      //      console.log(jk);
      //      if (jk.Year == req.params.annee - 1) {//pytd
      //        pytdOrYtd = '_pytd';
      //        //console.log("PPPPPPPPPPPPYYYYYYYYYYYYYYTTTTTTTTTTTTTTTTTTDDDDDDDDDDDDDD");
      //      } else if (jk.Year == req.params.annee) {//ytd
      //        pytdOrYtd = '_ytd';
      //        //console.log("YYYYYYYYYYYYYYYYYYYYYYYYTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTDDDDDDDDDDDDDD");
      //      }
      //      if (pytdOrYtd) {
      //        for (var k in jk) {
      //          //console.log("1")
      //          if (jk.hasOwnProperty(k)) {//important a faire
      //            //console.log("2")
      //            if (k.length == 3 && k != '_id'&& k != '$__') { //les mois font 3 de long
      //              //console.log(jk[k])
      //              //console.log('dfguiytuiuiyu')
      //              //console.log(k)
      //              result[chaqueFournisseur][pytdOrYtd] += jk[k];
      //            }
      //          }
      //        }
      //      }
      //    });
      //  }
      //}

    });
};


exports.excel = function(req, res) {
  var TrimarkId ,LeedsId ,BulletId ;
  console.log(req.files);
  var data = _.pick(req.body, 'type')
    , uploadPath = path.normalize(path.dirname(require.main.filename) + '/../server/api/resultat/Excel/');
  if(!req.files) {
    console.error('no files');
    return res.send(404);
  }
  if(!req.files.file){console.error('no files'); return res.send(404);}
  var uploadedFile = req.files.file;
  //var File = require('../resultat/resultat.model.js');
  var ext = uploadedFile.name.split('.');
  ext = ext[ext.length - 1];
  var d = new Date();
  var n = d.getTime();
  uploadedFile.name = n;
  var fullNameFile = uploadedFile.name + '.' + ext;
  //
  console.log(uploadedFile.path);
  copyFile(uploadedFile.path, uploadPath + uploadedFile.name + '.' + ext, function(err) {
    //move('C:\\Users\\antoine.BZ\\AppData\\Local\\Temp\\13872-1t7tcpl.msg', 'C:\\Prog\\spaq03\\spaq\\client\\uploads\\55280fc1055cba30364545a2.msg', function(err){
    if(err){
      console.error(err);
      return handleError(res, err);
    }

    if(fullNameFile.indexOf('.xlsx') != -1 || fullNameFile.indexOf('.xlsm') != -1 ){
      converter = require("xlsx-to-json");
    }else if(fullNameFile.indexOf('.xls') != -1){
      converter = require("xls-to-json");
    }


    converter({
      input: uploadPath + uploadedFile.name + '.' + ext,
      output: null
    }, function(err, result) {
      if(err){
        console.error(err);
        alert(err);
      } else {
        var lesColsAChecker = [];
        //console.log('DATA', result);
        // console.log(req.params);
        // var _resultat = new Resultat();
        // _resultat.FournisseurId = req.params.fourn;
        // return res.json(result);
        var year;
        //console.log({'Fournisseur: ':req.params.fourn});
        if(req.params.fourn == 'Bull') {
          year = req.params.annee;
          if (req.params.mois == 'Jan') {

            lesColsAChecker.push({colName: 'Sales_MTD_31-Jan-' + year, tableColName: 'Jan'})
          }
          if (req.params.mois == 'Feb') {
            // BZAF checker pour les années bisectiles
            lesColsAChecker.push({colName: 'Sales_MTD_28-Feb-' + year, tableColName: 'Feb'})
          }
          if (req.params.mois == 'Mar') {
            lesColsAChecker.push({colName: 'Sales_MTD_31-Mar-' + year, tableColName: 'Mar'})
          }
          if (req.params.mois == 'Apr') {
            lesColsAChecker.push({colName: 'Sales_MTD_30-Apr-' + year, tableColName: 'Apr'})
            //console.log(lesColsAChecker[0].colName);
          }
          if (req.params.mois == 'May') {
            lesColsAChecker.push({colName: 'Sales_MTD_30-May-' + year, tableColName: 'May'})
          }
          if (req.params.mois == 'Jun') {
            lesColsAChecker.push({colName: 'Sales_MTD_31-Jun-' + year, tableColName: 'Jun'});
          }
          if (req.params.mois == 'Jul') {
            lesColsAChecker.push({colName: 'Sales_MTD_30-Jul-' + year, tableColName: 'Jul'});
          }
          if (req.params.mois == 'Aug') {
            lesColsAChecker.push({colName: 'Sales_MTD_31-Aug-' + year, tableColName: 'Aug'});
          }
          if (req.params.mois == 'Sep') {
            lesColsAChecker.push({colName: 'Sales_MTD_30-Sep-' + year, tableColName: 'Sep'});
          }
          if (req.params.mois == 'Oct') {
            lesColsAChecker.push({colName: 'Sales_MTD_31-Oct-' + year, tableColName: 'Oct'});
          }
          if (req.params.mois == 'Nov') {
            lesColsAChecker.push({colName: 'Sales_MTD_30-Nov-' + year, tableColName: 'Nov'});
          }
          if (req.params.mois == 'Dec') {
            lesColsAChecker.push({colName: 'Sales_MTD_31-Dec-' + year, tableColName: 'Dec'});
          }
        }
        if(req.params.fourn == 'Leed') {

          if (req.params.mois == 'Jan') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Jan'});
          }
          if (req.params.mois == 'Feb') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Feb'});
          }
          if (req.params.mois == 'Mar') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Mar'});
          }
          if (req.params.mois == 'Apr') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Apr'});
            //console.log(lesColsAChecker[0].colName);
          }
          if (req.params.mois == 'May') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'May'});
            //console.log("LOOOOOOOOL")
          }
          if (req.params.mois == 'Jun') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Jun'});
          }
          if (req.params.mois == 'Jul') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Jul'});
          }
          if (req.params.mois == 'Aug') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Aug'});

          }
          if (req.params.mois == 'Sep') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Sep'});
          }
          if (req.params.mois == 'Oct') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Oct'});
          }
          if (req.params.mois == 'Nov') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Nov'});
          }
          if (req.params.mois == 'Dec') {
            lesColsAChecker.push({colName: 'Last Month', tableColName: 'Dec'});
          }
        }
        if(req.params.fourn == 'Tri'){

          year=req.params.annee.slice(-2);
          if(req.params.mois == 'Jan'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'})
          }
          if(req.params.mois == 'Feb'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'})
          }
          if(req.params.mois =='Mar'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'})
          }
          if(req.params.mois =='Apr'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'})
          }
          if(req.params.mois =='May'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'})
          }
          if(req.params.mois =='Jun'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
          }
          if(req.params.mois =='Jul'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
          }
          if(req.params.mois =='Aug'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
            lesColsAChecker.push({colName: 'Aug-' + year, tableColName: 'Aug'});
          }
          if(req.params.mois =='Sep'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
            lesColsAChecker.push({colName: 'Aug-' + year, tableColName: 'Aug'});
            lesColsAChecker.push({colName: 'Sep-' + year, tableColName: 'Sep'});
          }
          if(req.params.mois =='Oct'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
            lesColsAChecker.push({colName: 'Aug-' + year, tableColName: 'Aug'});
            lesColsAChecker.push({colName: 'Sep-' + year, tableColName: 'Sep'});
            lesColsAChecker.push({colName: 'Oct-' + year, tableColName: 'Oct'});
          }
          if(req.params.mois =='Nov'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
            lesColsAChecker.push({colName: 'Aug-' + year, tableColName: 'Aug'});
            lesColsAChecker.push({colName: 'Sep-' + year, tableColName: 'Sep'});
            lesColsAChecker.push({colName: 'Oct-' + year, tableColName: 'Oct'});
            lesColsAChecker.push({colName: 'Nov-' + year, tableColName: 'Nov'});
          }
          if(req.params.mois =='Dec'){
            lesColsAChecker.push({colName: 'Jan-' + year, tableColName: 'Jan'});
            lesColsAChecker.push({colName: 'Feb-' + year, tableColName: 'Feb'});
            lesColsAChecker.push({colName: 'Mar-' + year, tableColName: 'Mar'});
            lesColsAChecker.push({colName: 'Apr-' + year, tableColName: 'Apr'});
            lesColsAChecker.push({colName: 'May-' + year, tableColName: 'May'});
            lesColsAChecker.push({colName: 'Jun-' + year, tableColName: 'Jun'});
            lesColsAChecker.push({colName: 'Jul-' + year, tableColName: 'Jul'});
            lesColsAChecker.push({colName: 'Aug-' + year, tableColName: 'Aug'});
            lesColsAChecker.push({colName: 'Sep-' + year, tableColName: 'Sep'});
            lesColsAChecker.push({colName: 'Oct-' + year, tableColName: 'Oct'});
            lesColsAChecker.push({colName: 'Nov-' + year, tableColName: 'Nov'});
            lesColsAChecker.push({colName: 'Dec-' + year, tableColName: 'Dec'});
          }}

        async.eachSeries(result, function(row, callback){
          var fournisseurName, fournisseurCol;
          if(req.params.fourn=='Tri'){
            fournisseurName = 'Trimark Sportswear';
            fournisseurCol = 'Customer';
          }else if(req.params.fourn == 'Leed'){
            fournisseurName = 'Leed' + "'" + 's';
            fournisseurCol = 'Acct#';
            //return res.json(result);
          }else if(req.params.fourn == 'Bull') {
            fournisseurName = 'Bullet';
            fournisseurCol = 'Cust#';
          }

          getFournisseurId(fournisseurName, function(fournisseurId){
            verification(fournisseurCol,fournisseurId,req.params.annee, row,lesColsAChecker, function(){
              callback();
            })
          })
        },function whenDone(){
          //console.log("TERMIIIIIIIINEEEEEEEEEEEEE");
          deleteFile(uploadPath + uploadedFile.name + '.' + ext);
          lesColsAChecker=[];

          return res.json(result);
        });
      }
    });
  })
};
var getFournisseurId = function(fournisseurName, callback) {
  Fournisseur.findOne({nom :fournisseurName}, function(err, data){
    if (err) {
      //console.log(err);
    }else{
      callback(data._id);
    }
  });
};

function verification(columnName, FournId, year, row, lesColsAChecker, ProtectionCallback){
  var Escompte = require('../escompte/escompte.model.js');
  //console.log('_');
  //console.log({numero: row[columnName], _fournisseur: FournId, columnName:columnName});
  //console.log('----');
  Escompte.findOne({numero: row[columnName], _fournisseur: FournId}, function (err,escompte) {
    if (err) {
      console.error(err);
      return res.status(500).send(err);
    }
    else {
      //console.log('escompte : ' + (escompte || {_id: 'NONE'})._id);
      if (escompte) {
        //console.log({numero: row[columnName], _fournisseur: FournId});
        async.eachSeries(lesColsAChecker, function (colDuMoisObject, cb) {
          Resultat.findOne({
            ClientCode: escompte.numero,
            FournisseurId: FournId,
            Year: year
          }, function (err, _resultat) {
            if (err) {
              console.error(err);
              return res.status(500).send(err);
            }
            else {
              if (_resultat) {
                //console.log('FAIRE UN UPDATE');
                if (!row[colDuMoisObject.colName] && row[colDuMoisObject.colName] != '0') {
                  return cb();
                }
                if (row[colDuMoisObject.colName].indexOf('USA') != -1) {
                  row[colDuMoisObject.colName].slice(6);
                }
                row[colDuMoisObject.colName] = row[colDuMoisObject.colName].replace(',', '');
                _resultat.FournisseurId = escompte._fournisseur;
                _resultat.ClientCode = escompte.numero;
                var contenuDeLaColonneDuMachinEnDateDuMoisSelected = row[colDuMoisObject.colName];
                if (contenuDeLaColonneDuMachinEnDateDuMoisSelected.indexOf("(") == -1) {
                  _resultat[colDuMoisObject.tableColName] = parseFloat(contenuDeLaColonneDuMachinEnDateDuMoisSelected.toString().replace('--','-'));
                }
                else {

                  var gogo = contenuDeLaColonneDuMachinEnDateDuMoisSelected.replace('(', '').replace(')', '') * -1;
                  _resultat[colDuMoisObject.tableColName] = gogo;
                }
                _resultat.save(function (err) {
                  cb();
                });
              }
              else {
                //console.log('Must insert new result');
                //FAIRE UN INSERT
                if (!row[colDuMoisObject.colName] && row[colDuMoisObject.colName] != '0') {
                  //console.log('c nul pis c pas 0');
                  return cb();
                }
                var contenuDeLaColonneDuMachinEnDateDuMoisSelected = row[colDuMoisObject.colName];
                if (contenuDeLaColonneDuMachinEnDateDuMoisSelected.indexOf("USA") != -1) {
                  row[colDuMoisObject.colName].slice(6);
                }
                row[colDuMoisObject.colName] = row[colDuMoisObject.colName].replace(',', '');
                var contenuDeLaColonneDuMachinEnDateDuMoisSelected = row[colDuMoisObject.colName];
                var newResultat = new Resultat();

                //if(escompte._client == '54ecd93ef91860382050d1fa'){
                //  console.error("PANUSsdefvsgbhngfdsafghadfevgbcnhgfdsavgbcnvhgfdsadsgbdfedswafv hbcd bgvSSSSSSSSSSSSSSSSSSSSSS");
                //}
                newResultat.FournisseurId = escompte._fournisseur;
                newResultat.ClientId = escompte._client;
                newResultat.ClientCode = escompte.numero;
                newResultat.NomClient = row["Customer Name"];
                if (contenuDeLaColonneDuMachinEnDateDuMoisSelected.indexOf("(") == -1) {
                  //if(contenuDeLaColonneDuMachinEnDateDuMoisSelected.indexOf("--") == -1){
                  //  newResultat[colDuMoisObject.tableColName] = contenuDeLaColonneDuMachinEnDateDuMoisSelected;
                  //}else {
                  //  contenuDeLaColonneDuMachinEnDateDuMoisSelected.slice(10);
                  //console.log('contenuDeLaColonneDuMachinEnDateDuMoisSelected:',contenuDeLaColonneDuMachinEnDateDuMoisSelected)
                  newResultat[colDuMoisObject.tableColName] = parseFloat(contenuDeLaColonneDuMachinEnDateDuMoisSelected.toString().replace('--','-'));
                  //}
                }
                else {
                  //console.log("ICIKESABUGINSERT");
                  var gogo = contenuDeLaColonneDuMachinEnDateDuMoisSelected.replace('(', '').replace(')', '') * -1;
                  newResultat[colDuMoisObject.tableColName] = gogo;
                }

                newResultat.Year = year;
                newResultat.save(function (err) {
                  cb();
                });
              }
            }m
          });
        },function cbDone(){
          ProtectionCallback();
        });
      }
      else {
        ProtectionCallback();
      }
    }
  });
}
function move (oldPath, newPath, callback) {

  fs.rename(oldPath, newPath, function (err) {
    if (err) {
      //if (err.code === 'EXDEV') {
      //  copy();
      //} else {
      //  callback(err);
      //}
      callback(err);
      return;
    }
    callback();
  });
}
function copy () {
  var readStream = fs.createReadStream(oldPath);
  var writeStream = fs.createWriteStream(newPath);
  readStream.on('error', callback);
  writeStream.on('error', callback);
  readStream.on('close', function () {
    fs.unlink(oldPath, callback);
  });
  readStream.pipe(writeStream);
}
function deleteFile(uploadpath) {
  var fs = require('fs');
  fs.unlink(uploadpath);
}
function handleError(res, err) {
  console.error(err);
  return res.send(500, err);
}
function copyFile(source, target, cb) {
  var cbCalled = false;

  var rd = fs.createReadStream(source);
  rd.on("error", function(err) {
    done(err);
  });
  var wr = fs.createWriteStream(target);
  wr.on("error", function(err) {
    done(err);
  });
  wr.on("close", function(ex) {
    done();
  });
  rd.pipe(wr);

  function done(err) {
    if (!cbCalled) {
      cb(err);
      cbCalled = true;
    }
  }
}
