const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');
const path = require('path');

const config = getDefaultConfig(__dirname);

config.resolver = {
  ...(config.resolver ?? {}),
  extraNodeModules: {
    ...(config.resolver?.extraNodeModules ?? {}),
    'missing-asset-registry-path': path.resolve(__dirname, 'missing-asset-registry-path.js'),
  },
};

module.exports = withNativeWind(config, { input: './app/global.css' });
