const path = require('path')
const webpack = require('webpack-node-externals')

const config = {
  entry: './src/index.ts',
  module: {
    rules: [
      {
        test: /.ts?$/,
        use: 'ts-loader',
        exclude: /node_modules/
      }
    ]
  },
  resolve: {
    extensions: ['.ts', '.js'],
  },
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'dist'),
    libraryTarget: "commonjs2",
  },
  target: 'node',
  externals: [webpack()],
};

module.exports = config;