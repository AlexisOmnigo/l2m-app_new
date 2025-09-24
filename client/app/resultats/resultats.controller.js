'use strict';

angular.module('l2mApp')
  .controller('ResultatsCtrl', function ($scope, $log, FileUploader, $http, $stateParams) {
    var months = new Array(12);
    months[0] = "January";
    months[1] = "February";
    months[2] = "March";
    months[3] = "April";
    months[4] = "May";
    months[5] = "June";
    months[6] = "July";
    months[7] = "August";
    months[8] = "September";
    months[9] = "October";
    months[10] = "November";
    months[11] = "December";

    $scope.init = function() {
      var asdsad = new Date();
      var qwerty = new Date();
      $scope.items = [
        {value : asdsad.getFullYear()},
        {value : asdsad.getFullYear() -1},
        {value : asdsad.getFullYear() -2},
        {value : asdsad.getFullYear() -3},
        {value : asdsad.getFullYear() -4}
      ];
  $scope.MyYearGraph = $scope.items[0];
      $scope.MyYear =  $scope.items[0];
      var ert = months[qwerty.getMonth()];
      var tyu = ert.substring(0,3);
      $scope.MyMonth= tyu;
      $scope.radioModel = '';

      //var timerId;
      //timerId = setInterval(function() {
      //  if($('#userPhotoInput').val() !== '') {
      //    clearInterval(timerId);
      //
      //    $scope.upload();
      //  }
      //}, 500);
    };
    //var mois = $scope.MyMonth;
    var uploader = $scope.uploader = new FileUploader({
      url: 'api/resultats/file/', //+  $scope.slectedOrder._id || ''
      autoUpload : false
    });
    var dataBin;
    uploader.onAfterAddingFile= function(data){
      dataBin = data;
      console.log(dataBin);
    };
    uploader.onBeforeUploadItem = function(item) {
      console.info('onBeforeUploadItem', item);
      uploader.url = item.url = 'api/resultats/file/' +$scope.MyMonth + "/" + $scope.MyYear + "/"  + $scope.radioModel;
    };

    $scope.upload = function() {
      if ($scope.radioModel == '') {
        console.log('NONONNONONNON');
      } else {
        console.log($scope.radioModel);
        uploader.uploadAll();
      }
    };

    $scope.getStuffForGraph = function() {

     // $http.get("/api/resultats/"+$scope.radioModel + '/' + $stateParams.id)
      $http.get("/api/resultats/fullgraph/" + $scope.MyYearGraph + '/' +$scope.radioModel + '/' + $stateParams.id)
        .success(function(data){
          //console.log({GOULOUGLOUG:data});
          var jan = [];var feb = [];var mar = [];var apr = [];var may = [];var jun = [];var jul = [];var aug = [];var sep = [];var oct = [];var nov = [];var dec = [];var year=[];

          data.forEach(function(entry){
            if(entry.Year != null){
              year.push(entry.Year);
            }
            if(entry.Jan == null){
              jan.push(0);
            }else {
              jan.push(entry.Jan);
            }
            if(entry.Feb == null){
              feb.push(0);
            }else {
              feb.push(entry.Feb);
            }
            if(entry.Mar == null){
              mar.push(0);
            }else {
              mar.push(entry.Mar);
            }
            if(entry.Apr == null){
              apr.push(0);
            }else {
              apr.push(entry.Apr);
            }
            if(entry.May == null){
              may.push(0);
            }else {
              may.push(entry.May);
            }
            if(entry.Jun == null){
              jun.push(0);
            }else {
              jun.push(entry.Jun);
            }
            if(entry.Jul == null){
              jul.push(0);
            }else {
              jul.push(entry.Jul);
            }
            if(entry.Aug == null){
              aug.push(0);
            }else {
              aug.push(entry.Aug);
            }
            if(entry.Sep == null){
              sep.push(0);
            }else {
              sep.push(entry.Sep);
            }
            if(entry.Oct == null){
              oct.push(0);
            }else {
              oct.push(entry.Oct);
            }
            if(entry.Nov == null){
              nov.push(0);
            }else {
              nov.push(entry.Nov);
            }
            if(entry.Dec == null){
              dec.push(0);
            }else {
              dec.push(entry.Dec);
            }
          });

          $scope.chartObj2 ={};
          var poi = [];
          for(var i = 0; i < 12; i++){
            poi[i] = {
              c: [
                {
                  v: months[i]
                }
              ]
            };
            for(var j = 0; j < $scope.items.length; j++){
              //le j est la où les données doivent aller
              //if(month[i] = "January") then v:Jan[0]
              //console.log({YEAAAAAAAAAAAAAR:year[j]});
              //if($scope.items[j].value == 2015 || $scope.items[j].value == 2014){
                switch(months[i]){
                  case 'January':
                    poi[i].c.push({v : jan[j]});
                        break;
                  case 'February':
                    poi[i].c.push({v : feb[j]});
                        break;
                  case 'March':
                    poi[i].c.push({v : mar[j]});
                      break;
                  case 'April':
                    poi[i].c.push({v : apr[j]});
                      break;
                  case 'May':
                    poi[i].c.push({v : may[j]});
                      break;
                  case 'June':
                    poi[i].c.push({v : jun[j]});
                      break;
                  case 'July':
                    poi[i].c.push({v : jul[j]});
                      break;
                  case 'August':
                    poi[i].c.push({v : aug[j]});
                      break;
                  case 'September':
                    poi[i].c.push({v : sep[j]});
                      break;
                  case 'October':
                    poi[i].c.push({v : oct[j]});
                    break;
                  case 'November':
                    poi[i].c.push({v : nov[j]});
                    break;
                  case 'December':
                    poi[i].c.push({v : dec[j]});
                    break;
                }
              }
            }
          //}
         // console.log(poi);
          $scope.chartObj2=poi;
         // console.log({DWDWDWWDWDWD:poi});

          var colRow = [{
            "id": "month",
            "label": "Mois",
            "type": "string"
          }];
          //console.log($scope.items.length);
          for(var i = 0; i < $scope.items.length; i++){
            colRow[i+1] = {
              id: "dwqdq-" + i,
              label:year[i], //$scope.items[i].value,
              type: "number"
            };
          }//console.log({DQDQDQDQDQ:colRow});
          $scope.column = colRow;
          $scope.chartObject = {};
          $scope.chartObject.data = {"cols": $scope.column
            , "rows": $scope.chartObj2 };
          $scope.chartObject.type = 'LineChart';
          $scope.chartObject.options = {
            'title': 'Montant par mois pour ce client',
            "vAxis": {
              "title": "Ventes",
              "gridlines": {
                "count": 5
              }
            }
          };
        //  console.log($scope.chartObject);
        });
    };

    $scope.getStuffForTableau = function() {
      $http.get("/api/resultats/fullgrid/"+$scope.MyMonth +"/"+ $scope.MyYear + "/"+ $stateParams.id)
        .success(function(data){
         //data.push({});
          //console.log(data);
          $scope.afficherGrid=true;
          $scope.Year = $scope.MyYear;
          $scope.Month = $scope.MyMonth;
          console.log(data)
          //for(var index in data){
            if(data[Object.keys(data)[0]] != null){
              if(data[Object.keys(data)[0]].length == 1){
                if(data[Object.keys(data)[0]][0].Year == $scope.MyYear){
                  data[Object.keys(data)[0]].push({});
                  data[Object.keys(data)[0]].reverse();
                  console.log(data)
                }else{
                  data[Object.keys(data)[0]].push({});
                }
              }
            }
          if(data[Object.keys(data)[1]] != null){
            if(data[Object.keys(data)[1]].length == 1){
              if(data[Object.keys(data)[1]][0].Year == $scope.MyYear){
                data[Object.keys(data)[1]].push({});
                data[Object.keys(data)[1]].reverse();
                console.log(data)
              }else{
                data[Object.keys(data)[1]].push({});
              }
            }
          }
          if(data[Object.keys(data)[2]] != null){
            if(data[Object.keys(data)[2]].length == 1){
              if(data[Object.keys(data)[2]][0].Year == $scope.MyYear){
                data[Object.keys(data)[2]].push({});
                data[Object.keys(data)[2]].reverse();
                console.log(data)
              }else{
                data[Object.keys(data)[2]].push({});
              }
            }
          }
          //}



          // if length = 1 je check si mon year de mon chose est = a mon myYear
          // si oui je push un truc vide et je reverse
          // si non je push un truc vide normal

        //for ( var index in data ){
        //  console.log(data[index].length)
        //
        //}
//data[0].length
          $scope.fullData = data;
          //$scope.fullData.forEach(function(ligne){
          //  if(ligne.Year == $scope.MyYear) {
          //    console.log("HIOPIHPH")
          //  }
          //});
//          console.log(data)

        });
    }
  });
