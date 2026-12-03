// Metro config. EXPO_PUBLIC_VARIANT=f7 swaps the question engine for the Financial Reporting (F7) one;
// the app code imports '@acca-fa/engine' either way (see src/lib/variant.ts).
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

if (process.env.EXPO_PUBLIC_VARIANT === 'f7') {
  const f7 = path.resolve(__dirname, '../packages/engine/src/f7/index.js');
  config.watchFolders = [...(config.watchFolders || []), path.resolve(__dirname, '../packages')];
  const upstream = config.resolver.resolveRequest;
  config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === '@acca-fa/engine') return { type: 'sourceFile', filePath: f7 };
    return (upstream || context.resolveRequest)(context, moduleName, platform);
  };
}

module.exports = config;
