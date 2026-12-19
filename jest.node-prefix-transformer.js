// Jest 26 cannot resolve `node:` core module specifiers used by nodemailer >= 10; strip the prefix.
module.exports = {
  process(src) {
    return src.replace(/require\((['"])node:/g, 'require($1');
  },
};
