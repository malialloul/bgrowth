import { createContext, useContext } from 'react';

export type Lang = 'en' | 'ar';
export const LangContext = createContext<Lang>('en');
export const useLang = () => useContext(LangContext);

/** Pick the string for the current language: t('Save', 'حفظ'). */
export function useT() {
  const lang = useLang();
  return (en: string, ar: string) => (lang === 'ar' ? ar : en);
}

/** Text that exists in both languages. */
export type Bi = string | { en: string; ar: string };
export const bi = (v: Bi | undefined, lang: Lang) => (v == null ? '' : typeof v === 'string' ? v : v[lang]);
export function useBi() {
  const lang = useLang();
  return (v: Bi | undefined) => bi(v, lang);
}
