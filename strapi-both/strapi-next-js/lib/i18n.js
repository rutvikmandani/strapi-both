// Simple i18n utility - no external dependencies
export const locales = ['en', 'hi'];
export const defaultLocale = 'en';

export const localeNames = {
  en: 'English',
  hi: 'हिंदी',
};

export async function getTranslations(locale) {
  try {
    const messages = await import(`@/messages/${locale}.json`);
    return messages.default;
  } catch (error) {
    // Fallback to English if locale file doesn't exist
    const messages = await import(`@/messages/${defaultLocale}.json`);
    return messages.default;
  }
}

