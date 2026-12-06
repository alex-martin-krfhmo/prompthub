export const categories = {
  image:     { ar: 'صور',    en: 'Image',     descAr: 'بورتريه، منتج، سينمائي، شعار، أفاتار، ثامبنيل.', descEn: 'Portraits, product, cinematic, logos, avatars, thumbnails.' },
  video:     { ar: 'فيديو',  en: 'Video',     descAr: 'ريل عمودي، مشاهد قصيرة، حركة كاميرا.',          descEn: 'Vertical reels, short scenes, camera movement.' },
  text:      { ar: 'نصوص',   en: 'Text',      descAr: 'إيميل، ملخص، إعادة صياغة، مقال.',               descEn: 'Email, summaries, rewriting, articles.' },
  code:      { ar: 'كود',    en: 'Code',      descAr: 'مراجعة، تحسين، اختبار، SQL.',                    descEn: 'Review, refactor, tests, SQL.' },
  audio:     { ar: 'صوت',    en: 'Audio',     descAr: 'تعليق صوتي، موسيقى، بودكاست.',                   descEn: 'Voiceover, music, podcast.' },
  marketing: { ar: 'تسويق',  en: 'Marketing', descAr: 'إعلان، سيو، بوست سوشيال.',                        descEn: 'Ads, SEO, social posts.' },
} as const;
export type CategoryKey = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as CategoryKey[];
