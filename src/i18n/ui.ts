export const locales = ['en', 'ru'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeStorageKey = 'locale';

export const ui = {
  en: {
    htmlLang: 'en',
    title: 'Eugene Savin',
    github: 'GitHub',
    instagram: 'Instagram',
    support: 'Support',
    supportTitle: 'Support',
    supportClose: 'Close',
    supportLinks: {
      boosty: 'Boosty',
      donationalerts: 'DonationAlerts',
      tribute: 'Tribute',
      tributeTelegram: 'Tribute in Telegram',
    },
    featured: 'Projects',
    compact: 'More',
    openProject: 'Open',
    openScreenshot: 'Open screenshot',
    screenshotTitle: 'Screenshot',
    screenshotClose: 'Close',
    screenshotPrev: 'Previous screenshot',
    screenshotNext: 'Next screenshot',
    language: 'Language',
    detectFallback: 'Continue in English',
  },
  ru: {
    htmlLang: 'ru',
    title: 'Евгений Савин',
    github: 'GitHub',
    instagram: 'Instagram',
    support: 'Поддержать',
    supportTitle: 'Поддержать',
    supportClose: 'Закрыть',
    supportLinks: {
      boosty: 'Boosty',
      donationalerts: 'DonationAlerts',
      tribute: 'Tribute',
      tributeTelegram: 'Tribute в Telegram',
    },
    featured: 'Проекты',
    compact: 'Ещё',
    openProject: 'Открыть',
    openScreenshot: 'Открыть скриншот',
    screenshotTitle: 'Скриншот',
    screenshotClose: 'Закрыть',
    screenshotPrev: 'Предыдущий скриншот',
    screenshotNext: 'Следующий скриншот',
    language: 'Язык',
    detectFallback: 'Продолжить на английском',
  },
} as const;

export function isLocale(value: string | null | undefined): value is Locale {
  return value === 'en' || value === 'ru';
}
