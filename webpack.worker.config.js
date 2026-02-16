/**
 * Webpack config to rebuild pdf.worker.js from lib/ (with Cardan struct-tree Lang/Alt changes)
 * Run: npx webpack --config webpack.worker.config.js
 */
const path = require('path');

module.exports = {
  mode: 'production',
  entry: path.join(__dirname, 'lib', 'pdf.worker.js'),
  output: {
    path: path.join(__dirname, 'build'),
    filename: 'pdf.worker.js',
    library: 'pdfjsWorker',
    libraryTarget: 'umd',
    globalObject: 'this'
  },
  resolve: {
    modules: [path.join(__dirname, 'lib'), 'node_modules']
  },
  resolveLoader: {
    modules: ['node_modules']
  },
  module: {
    rules: []
  },
  node: false,
  performance: { hints: false }
};
