import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Capacitor sozlamalari (Android ilova).
 * appId — vaqtincha; Play Market'ga chiqarishdan oldin o'zgartirish mumkin.
 */
const config: CapacitorConfig = {
  appId: 'uz.mathmate.app',
  appName: 'MathMate',
  webDir: 'dist',
  android: {
    // Ilova faqat oflayn ishlaydi — aralash (http) kontent kerak emas
    allowMixedContent: false,
  },
  plugins: {
    StatusBar: {
      // Status bar ilova ustiga chiqmaydi; rang useTheme ichida rejimga qarab o'rnatiladi
      overlaysWebView: false,
      backgroundColor: '#FBF6EE',
      style: 'LIGHT',
    },
  },
};

export default config;
