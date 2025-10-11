const { defineConfig } = require("@vue/cli-service");
const MonacoWebpackPlugin = require("monaco-editor-webpack-plugin");
module.exports = defineConfig({
  transpileDependencies: true,
  chainWebpack: (config) => {
    // 这是正确的链式调用语法
    config
      .plugin("monaco") // 'monaco' 是你给这个插件起的名字
      .use(new MonacoWebpackPlugin());
    config.module
      .rule("js")
      .use("babel-loader")
      .tap((options) => {
        options.plugins = options.plugins || [];
        options.plugins.push("@babel/plugin-transform-class-static-block");
        return options;
      });
  },
});
