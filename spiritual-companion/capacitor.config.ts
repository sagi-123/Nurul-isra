import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nurulisra.app',
  appName: 'Nurul Isra',
  webDir: 'dist',
  server: {
    url: 'http://192.168.0.105:8081',
    cleartext: true
  }
};

export default config;
