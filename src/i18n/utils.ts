const BASE = (import.meta.env.BASE_URL || '/').replace(/\/+$/, ''); // '' or '/prompthub'

export const getLangFromUrl = (url: URL): 'ar' | 'en' => url.pathname.includes('/en/') ? 'en' : 'ar';

export const localizePath = (path: string, lang: 'ar' | 'en'): string => {
  const clean = path.startsWith('/') ? path : '/' + path;
  const withLang = lang === 'ar' ? clean : '/en' + clean;
  return BASE + withLang;
};

export const stripLang = (path: string): string => path.replace(/^\/en(?=\/|$)/, '') || '/';

export const stripBase = (path: string): string => {
  if (!BASE) return path;
  if (path === BASE) return '/';
  return path.startsWith(BASE + '/') ? path.slice(BASE.length) : path;
};
