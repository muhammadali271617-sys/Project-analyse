// Dynamic config on top of app.json. EXPO_PUBLIC_VARIANT=f7 builds "FR Тренажёр" (ACCA F7) and
// EXPO_PUBLIC_VARIANT=nsbu builds "НСБУ Тренажёр" (Uzbekistan national standards). Each has its own
// package id, so it installs next to the FA app, and its own icon colour and splash.
const VARIANTS = {
  f7: { name: 'FR Тренажёр', slug: 'fr-trainer', scheme: 'frtrainer', pkg: 'com.frtrainer.app', color: '#4F3CC9', img: './assets/images/f7/' },
  nsbu: { name: 'НСБУ Тренажёр', slug: 'nsbu-trainer', scheme: 'nsbutrainer', pkg: 'com.nsbutrainer.app', color: '#0E7C86', img: './assets/images/nsbu/' },
  sql: { name: 'SQL Тренажёр', slug: 'sql-trainer', scheme: 'sqltrainer', pkg: 'com.sqltrainer.app', color: '#B4530F', img: './assets/images/sql/' },
};

module.exports = ({ config }) => {
  const v = VARIANTS[process.env.EXPO_PUBLIC_VARIANT];
  if (!v) return config;
  const img = v.img;
  return {
    ...config,
    name: v.name,
    slug: v.slug,
    scheme: v.scheme,
    icon: img + 'icon.png',
    ios: { ...config.ios, icon: img + 'icon.png', bundleIdentifier: v.pkg },
    android: {
      ...config.android,
      package: v.pkg,
      adaptiveIcon: {
        backgroundColor: v.color,
        foregroundImage: img + 'android-icon-foreground.png',
        backgroundImage: img + 'android-icon-background.png',
        monochromeImage: img + 'android-icon-monochrome.png',
      },
    },
    web: { ...config.web, favicon: img + 'favicon.png' },
    plugins: config.plugins.map((p) =>
      Array.isArray(p) && p[0] === 'expo-splash-screen'
        ? ['expo-splash-screen', { ...p[1], backgroundColor: v.color, image: img + 'splash-icon.png' }]
        : p,
    ),
  };
};
