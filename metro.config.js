const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

config.resolver.blockList = [/WinSAT/];

module.exports = withNativeWind(config, {
  input: "./app/global.css", // importante: ruta correcta
});
