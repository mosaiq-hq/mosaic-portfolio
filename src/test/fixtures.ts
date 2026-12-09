import type { Member, Post } from '../data/types'

export const sampleMember: Member = {
  slug: 'demo',
  available: false,
  color: 'neutral',
  name: { en: 'Sara Demo', fa: 'سارا نمونه' },
  role: { en: 'Frontend developer', fa: 'توسعه‌دهندهٔ فرانت‌اند' },
  bio: {
    en: 'A sample profile for building the shared Mosaic résumé page.',
    fa: 'پروفایل نمونه برای ساخت صفحهٔ رزومهٔ مشترک موزاییک.',
  },
  skills: ['React', 'TypeScript', 'CSS'],
  education: [
    {
      title: { en: 'Web development fundamentals', fa: 'مبانی توسعهٔ وب' },
      institution: { en: 'Self-directed study', fa: 'مطالعهٔ خودآموز' },
      period: { en: '2026', fa: '۱۴۰۵' },
    },
  ],
  experience: [
    {
      title: {
        en: 'Frontend bootcamp participant',
        fa: 'هنرجوی بوت‌کمپ فرانت‌اند',
      },
      organization: { en: 'Hamrah Academy', fa: 'آکادمی همراه' },
      period: { en: 'Autumn 2026', fa: 'پاییز ۱۴۰۵' },
    },
  ],
  contact: { email: 'sara@example.com' },
}

export const samplePost: Post = {
  status: 'draft',
  color: 'midnight',
  slug: 'why-a-shared-data-model',
  title: {
    en: 'Why share a data model?',
    fa: 'چرا از مدل دادهٔ مشترک استفاده می‌کنیم؟',
  },
  summary: {
    en: 'How stable slugs connect team members and their work.',
    fa: 'شناسه‌های ثابت چطور اعضای تیم و کارهایشان را به هم وصل می‌کنند؟',
  },
  body: {
    en: 'A project can refer to its contributors by slug. Their profile links and display names then come from a single member record. Adding a Persian translation or correcting a name is a change to that record, and every page can use the updated version.',
    fa: 'هر پروژه اعضای سازنده را با شناسهٔ آن‌ها معرفی می‌کند. لینک رزومه و نام نمایشی هر نفر از همان دادهٔ مشترک اعضا می‌آید. برای افزودن ترجمه یا اصلاح نام، کافی است دادهٔ عضو را به‌روز کنیم تا همهٔ صفحه‌ها از نسخهٔ جدید استفاده کنند.',
  },
  authorSlug: sampleMember.slug,
  publishedAt: '2026-11-27',
  tags: ['data-modeling'],
}
