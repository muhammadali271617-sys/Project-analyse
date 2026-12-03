// Dynamic config on top of app.json. EXPO_PUBLIC_VARIANT=f7 builds "FR Тренажёр" (ACCA F7) with its own
// package id, so it installs next to the FA app, and its own indigo icon and splash.
module.exports = ({ config }) => {
  if (process.env.EXPO_PUBLIC_VARIANT !== 'f7') return config;
  const img = './assets/images/f7/';
  return {
    ...config,
    name: 'FR Тренажёр',
    slug: 'fr-trainer',
    scheme: 'frtrainer',
    icon: img + 'icon.png',
    ios: { ...config.ios, icon: img + 'icon.png', bundleIdentifier: 'com.frtrainer.app' },
    android: {
      ...config.android,
      package: 'com.frtrainer.app',
      adaptiveIcon: {
        backgroundColor: '#4F3CC9',
        foregroundImage: img + 'android-icon-foreground.png',
        backgroundImage: img + 'android-icon-background.png',
        monochromeImage: img + 'android-icon-monochrome.png',
      },
    },
    web: { ...config.web, favicon: img + 'favicon.png' },
    plugins: config.plugins.map((p) =>
      Array.isArray(p) && p[0] === 'expo-splash-screen'
        ? ['expo-splash-screen', { ...p[1], backgroundColor: '#4F3CC9', image: img + 'splash-icon.png' }]
        : p,
    ),
  };
};
