'use strict';

angular.module('l2mApp')
  .directive('numbersOnly', function () {
    return {
      //restrict: 'AE',
      //require: 'ngModel',
      //link: function (scope, element, attr, ngModelCtrl) {
      //  function fromUser(text) {
      //    //if(isNaN(text)) {
      //    //  return;
      //    //}
      //    var transformedInput = text.replace(/[^0-9]/g, '');
      //    console.log(transformedInput);
      //    if(transformedInput !== text) {
      //      ngModelCtrl.$setViewValue(transformedInput);
      //      ngModelCtrl.$render();
      //    }
      //    return Number(transformedInput);  // or return Number(transformedInput)
      //  }
      //  console.log(ngModelCtrl);
      //  ngModelCtrl.$parsers.push(fromUser);
      //}
    };
  });
