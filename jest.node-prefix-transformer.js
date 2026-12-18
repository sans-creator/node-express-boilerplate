// Jest 26 cannot resolve `node:`-prefixed core modules (used by superagent 8+/formidable).
// Strip the prefix from require calls so they resolve as plain core modules.
module.exports = {
  process(src) {
    return src.replace(/(require\(\s*['"])node:/g, '$1');
  },
};
