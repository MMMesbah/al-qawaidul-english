import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.alqawaidulenglish.app',
  appName: 'Al-Qawaidul English',
  webDir: 'dist',
  plugins: {
    LocalNotifications: {
      iconColor: '#14532d'
    }
  }
};

export default config;
