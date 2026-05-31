const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  // 1. Application Entry Point
  entry: './src/index.js',

  // 2. Production Output Destination
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.[contenthash].js',
    clean: true, // Empties dist folder before every build
  },

  // 3. Rules for File Processing
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'], // Enables CSS imports
      },
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: 'asset/resource', // Handles images and assets
      },
    ],
  },

  // 4. File Extension Resolution
  resolve: {
    extensions: ['.js', '.jsx'], // Lets you import files without writing extensions
  },

  // 5. Automation Plugins
  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html', // Injects bundle automatically into this HTML file
    }),
  ],

  // 6. Development Server Settings
  devServer: {
    static: './dist',
    port: 3000,
    open: true, // Automatically opens browser
    hot: true,  // Enables Hot Module Replacement (HMR)
    historyApiFallback: true, // Fixes 404 errors for client-side routing (React Router)
  },
};