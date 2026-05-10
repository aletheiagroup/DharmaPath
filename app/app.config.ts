import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'DharmaPath',
  slug: 'dharmapath',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'light',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#F5EFE0',
  },
  ios: {
    supportsTablet: false,
    bundleIdentifier: 'com.aletheia.dharmapath',
    usesAppleSignIn: true,
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#F5EFE0',
    },
    package: 'com.aletheia.dharmapath',
    googleServicesFile: './google-services.json',
  },
  web: {
    favicon: './assets/favicon.png',
  },
  plugins: [
    'expo-router',
    'expo-font',
    [
      'expo-notifications',
      {
        icon: './assets/notification-icon.png',
        color: '#8B5E3C',
        sounds: [],
      },
    ],
    [
      'expo-av',
      {
        microphonePermission: false,
      },
    ],
    'expo-sqlite',
  ],
  scheme: 'dharmapath',
  experiments: {
    typedRoutes: true,
  },
  extra: {
    SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
    SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
    API_URL: process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:4000',
  },
});
