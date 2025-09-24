'use strict';

describe('Service: qzPrint', function () {

  // load the service's module
  beforeEach(module('l2mApp'));

  // instantiate service
  var qzPrint;
  beforeEach(inject(function (_qzPrint_) {
    qzPrint = _qzPrint_;
  }));

  it('should do something', function () {
    expect(!!qzPrint).toBe(true);
  });

});
