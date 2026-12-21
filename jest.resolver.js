const fs = require('fs');
const os = require('os');
const path = require('path');

// Jest 26 cannot load `node:`-prefixed core modules (used by nodemailer >= 7).
// Resolve them to a tiny generated shim that re-exports the unprefixed core module.
module.exports = (request, options) => {
  if (!request.startsWith('node:')) {
    return options.defaultResolver(request, options);
  }
  const name = request.slice(5);
  const dir = path.join(os.tmpdir(), 'jest-node-prefix-shims');
  const file = path.join(dir, `${name.replace(/\//g, '__')}.js`);
  if (!fs.existsSync(file)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, `module.exports = require('${name}');\n`);
  }
  return file;
};
