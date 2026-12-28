// Uygulama ayarları — sürüm bilgisi kökteki version.json dosyasından gelir
const ver = require('../version.json');

module.exports = {
  expo: {
    name: 'DraBornCraft',
    slug: 'draborncraft',
    scheme: 'draborncraft',
    version: ver.version,
    orientation: 'landscape',
    userInterfaceStyle: 'dark',
    backgroundColor: '#07090f',
    icon: './assets/icon.png',
    platforms: ['android'],
    android: {
      package: 'com.draborneagle.draborncraft',
      versionCode: ver.androidCode,
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-fg.png',
        backgroundImage: './assets/adaptive-bg.png',
        monochromeImage: './assets/adaptive-mono.png',
        backgroundColor: '#1a1030',
      },
      permissions: ['INTERNET', 'VIBRATE', 'WAKE_LOCK', 'REQUEST_INSTALL_PACKAGES'],
      blockedPermissions: [
        'android.permission.READ_EXTERNAL_STORAGE',
        'android.permission.WRITE_EXTERNAL_STORAGE',
        'android.permission.SYSTEM_ALERT_WINDOW',
      ],
    },
    plugins: [
      'expo-asset',
      'expo-status-bar',
      ['expo-splash-screen', { image: './assets/splash.png', imageWidth: 220, resizeMode: 'contain', backgroundColor: '#07090f' }],
      ['expo-screen-orientation', { initialOrientation: 'LANDSCAPE' }],
      ['expo-build-properties', { android: { buildArchs: ['arm64-v8a', 'armeabi-v7a'], enableMinifyInReleaseBuilds: true, enableShrinkResourcesInReleaseBuilds: true, useLegacyPackaging: true } }],
      './plugins/android',
    ],
  },
};
