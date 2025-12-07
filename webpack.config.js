export default {
  mode: 'production',
  entry: './main.js',
  module: {
    rules: [
      {
        test: /\.png$/i,
        exclude: /node_modules/,
        type: "asset/resource",
      },
    ],
  },
};
