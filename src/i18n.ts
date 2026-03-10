import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      appName: 'Food Safety & Health Hub',
      appTagline: 'Your Trusted Health Partner',
      navHome: 'Home',
      navHealthConditions: 'Health Conditions',
      navFoodAllergies: 'Food Allergies',
      navFoodSafety: 'Food Safety',
      navQuestionnaire: 'Questionnaire',
      navCalculators: 'Calculators',
      navGame: 'Game',
      navResources: 'Resources',
      navDownloadResources: 'Download Resources',
      mobileCore: 'Core',
      mobileToolsResources: 'Tools & Resources',
      mobileInformation: 'Information',
      aboutUs: 'About Us',
      contact: 'Contact',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      selectLanguage: 'Select Language',
      emergency: 'Emergency',
      signIn: 'Sign In',
      profile: 'Profile',
      settings: 'Settings',
      signOut: 'Sign Out',
      user: 'User',
    },
  },
  es: {
    translation: {
      appName: 'Food Safety & Health Hub',
      appTagline: 'Tu socio de salud',
      mobileCore: 'Principal',
      mobileToolsResources: 'Herramientas y recursos',
      mobileInformation: 'Informacion',
      navHome: 'Inicio',
      navHealthConditions: 'Condiciones de salud',
      navFoodAllergies: 'Alergias alimentarias',
      navFoodSafety: 'Seguridad alimentaria',
      navQuestionnaire: 'Cuestionario',
      navCalculators: 'Calculadoras',
      navGame: 'Juego',
      navResources: 'Recursos',
      navDownloadResources: 'Descargar recursos',
      aboutUs: 'Sobre nosotros',
      contact: 'Contacto',
      darkMode: 'Modo oscuro',
      lightMode: 'Modo claro',
      signIn: 'Iniciar sesion',
      profile: 'Perfil',
      settings: 'Configuracion',
      signOut: 'Cerrar sesion',
      selectLanguage: 'Seleccionar idioma',
      emergency: 'Emergencia',
      user: 'Usuario',
    },
  },
  fr: { translation: {} },
  de: { translation: {} },
  zh: { translation: {} },
  ja: { translation: {} },
  hi: { translation: {} },
  ar: { translation: {} },
  pt: { translation: {} },
  ru: { translation: {} },
};

const storedLanguage =
  typeof window !== 'undefined' ? localStorage.getItem('app_language') : null;
const browserLanguage =
  typeof navigator !== 'undefined' ? navigator.language.split('-')[0] : 'en';
const initialLanguage = storedLanguage || browserLanguage || 'en';

i18n.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', (lng) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('app_language', lng);
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lng;
  }
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = i18n.language;
}

export default i18n;
