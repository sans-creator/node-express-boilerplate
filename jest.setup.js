// Jest 26's node environment doesn't expose `performance`, which the mongodb driver used by mongoose 9 requires.
if (typeof global.performance === 'undefined') {
  // eslint-disable-next-line global-require
  global.performance = require('perf_hooks').performance;
}

if (typeof global.crypto === 'undefined') {
  // eslint-disable-next-line global-require
  global.crypto = require('crypto').webcrypto;
}

// mongoose 9 made ObjectId a class; the test fixtures still call `mongoose.Types.ObjectId()` without `new`.
// eslint-disable-next-line global-require
const mongoose = require('mongoose');

const { ObjectId } = mongoose.Types;
mongoose.Types.ObjectId = new Proxy(ObjectId, {
  apply: (target, thisArg, args) => new target(...args), // eslint-disable-line new-cap
});
