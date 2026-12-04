// Metro config. EXPO_PUBLIC_VARIANT=f7 / nsbu swaps the question engine for the Financial Reporting (F7)
// or the national standards (НСБУ) one, or the SQL trainer's; the app code imports '@acca-fa/engine' either way (see src/lib/variant.ts).
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const ENGINES = { f7: 'f7', nsbu: 'nsbu', sql: 'sql' };
const variant = ENGINES[process.env.EXPO_PUBLIC_VARIANT];

if (variant) {
  const entry = path.resolve(__dirname, `../packages/engine/src/${variant}/index.js`);
  config.watchFolders = [...(config.watchFolders || []), path.resolve(__dirname, '../packages')];
  const upstream = config.resolver.resolveRequest;
  config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (moduleName === '@acca-fa/engine') return { type: 'sourceFile', filePath: entry };
    return (upstream || context.resolveRequest)(context, moduleName, platform);
  };
}

module.exports = config;
