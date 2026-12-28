// Android'e özel küçük ayarlar: telefon döndüğünde iki yatay yön, oyun kategorisi
const { withAndroidManifest } = require('expo/config-plugins');

module.exports = config =>
  withAndroidManifest(config, c => {
    const app = c.modResults.manifest.application[0];
    app.$['android:appCategory'] = 'game';
    app.$['android:allowBackup'] = 'true';
    const main = app.activity.find(a => a.$['android:name'] === '.MainActivity');
    main.$['android:screenOrientation'] = 'sensorLandscape';
    return c;
  });
