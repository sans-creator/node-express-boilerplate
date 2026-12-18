const { performance } = require('perf_hooks');
const { webcrypto } = require('crypto');
const mongoose = require('mongoose');

// The mongodb driver expects a global `performance`, which jest's node environment doesn't expose.
if (typeof global.performance === 'undefined') {
  global.performance = performance;
}

if (typeof global.crypto === 'undefined') {
  global.crypto = webcrypto;
}

// Mongoose 9's ObjectId is a class; keep supporting calls without `new`.
const { ObjectId } = mongoose.Types;
mongoose.Types.ObjectId = new Proxy(ObjectId, {
  apply: (Target, thisArg, args) => new Target(...args),
});
