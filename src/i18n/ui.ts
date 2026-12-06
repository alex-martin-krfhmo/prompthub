export const languages = { ar: 'العربية', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const ui = {
  ar: {
    siteName: 'prompthub', tagline: 'برومبتات عربية مجرّبة',
    search: 'ابحث في البرومبتات', searchPh: 'ابحث: صورة بورتريه، فيديو ريل، إيميل متابعة…',
    copy: 'انسخ البرومبت', copied: 'اتنسخ', fill: 'عبّي المتغيرات', copyHint: 'النص بينسخ زي ما هو', clear: 'امسح', illustrative: 'صورة توضيحية للفكرة، مش مخرج حقيقي للبرومبت.',
    categories: 'التصنيفات', latest: 'آخر الإضافات', top: 'أفضل 20', start: 'ابدأ هنا', about: 'عن الموقع',
    allPrompts: 'كل البرومبتات', mostUsed: 'الأكثر استخدامًا', dialect: 'اللهجة', tool: 'الأداة', all: 'الكل',
    variables: 'المتغيرات', example: 'مثال المخرج', testedOn: 'اتجرب في', settings: 'الإعدادات',
    worked: 'اشتغل معاك؟', yes: 'أيوة', no: 'لأ', thanks: 'شكرًا، ساعدتنا',
    noResults: 'مفيش نتائج، جرّب كلمة أعم', notTranslated: 'النسخة الإنجليزية غير متاحة بعد',
    promptCount: 'برومبت', updated: 'آخر تحديث', related: 'برومبتات ذات صلة',
    untested: 'البرومبت ده لسه متجربش على نموذج، ومش هيتنشر قبل التجربة',
    langSwitch: 'English', home: 'الرئيسية', rank: 'الترتيب', criteria: 'معيار الاختيار',
    zeroCost: 'صفر تكلفة · بلا حسابات · بلا كوكيز', rights: 'مكتبة برومبتات عربية · محتوى أصلي',
    notFound: 'الصفحة مش موجودة', backHome: 'ارجع للرئيسية', sortNew: 'مرتبة بالأحدث',
  },
  en: {
    siteName: 'prompthub', tagline: 'Tested Arabic prompts',
    search: 'Search prompts', searchPh: 'Search: portrait, reel, follow-up email…',
    copy: 'Copy prompt', copied: 'Copied', fill: 'Fill variables', copyHint: 'Copies the raw text', clear: 'Clear', illustrative: 'Illustrative image, not a real output of this prompt.',
    categories: 'Categories', latest: 'Latest', top: 'Top 20', start: 'Start here', about: 'About',
    allPrompts: 'All prompts', mostUsed: 'Most used', dialect: 'Dialect', tool: 'Tool', all: 'All',
    variables: 'Variables', example: 'Example output', testedOn: 'Tested on', settings: 'Settings',
    worked: 'Did it work?', yes: 'Yes', no: 'No', thanks: 'Thanks, that helps',
    noResults: 'No results. Try a broader word.', notTranslated: 'Arabic version is the source',
    promptCount: 'prompts', updated: 'Updated', related: 'Related prompts',
    untested: 'This prompt has not been run on a model yet and will not publish before it is',
    langSwitch: 'العربية', home: 'Home', rank: 'Rank', criteria: 'Selection criteria',
    zeroCost: 'Zero cost · no accounts · no cookies', rights: 'Arabic prompt library · original content',
    notFound: 'Page not found', backHome: 'Back to home', sortNew: 'Newest first',
  },
} as const;

export function t(lang: Lang, key: keyof typeof ui['ar']): string {
  return (ui[lang] as Record<string, string>)[key] ?? ui.ar[key];
}
