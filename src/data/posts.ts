import bootcampWinner from '../assets/posts/bootcamp-winner.webp'
import twoPersonTeam from '../assets/posts/two-person-team.webp'
import mosaicColorPalette from '../assets/posts/mosaic-color-palette.webp'
import firstCommitToFinal from '../assets/posts/first-commit-to-final.webp'
import designToCode from '../assets/posts/design-to-code.webp'
import type { Post } from './types'

const pendingSummary = {
  en: 'Summary coming soon.',
  fa: 'خلاصه به‌زودی اضافه می‌شود.',
}

export const posts: readonly Post[] = [
  {
    status: 'draft',
    slug: 'why-a-shared-data-model',
    title: { en: 'Why share a data model?', fa: 'چرا از مدل دادهٔ مشترک استفاده می‌کنیم؟' },
    summary: {
      en: 'How stable slugs connect team members and their work.',
      fa: 'شناسه‌های ثابت چطور اعضای تیم و کارهایشان را به هم وصل می‌کنند؟',
    },
    body: {
      en: 'A project can refer to its contributors by slug. Their profile links and display names then come from a single member record. Adding a Persian translation or correcting a name is a change to that record, and every page can use the updated version.',
      fa: 'هر پروژه اعضای سازنده را با شناسهٔ آن‌ها معرفی می‌کند. لینک رزومه و نام نمایشی هر نفر از همان دادهٔ مشترک اعضا می‌آید. برای افزودن ترجمه یا اصلاح نام، کافی است دادهٔ عضو را به‌روز کنیم تا همهٔ صفحه‌ها از نسخهٔ جدید استفاده کنند.',
    },
    authorSlug: 'demo',
    publishedAt: '2026-11-27',
    tags: ['data-modeling'],
  },
  {
    status: 'published',
    slug: 'two-person-team',
    title: {
      en: 'How was a team of two more productive than teams of four?',
      fa: 'چطور تیم ۲ نفره از تیم‌های ۴ نفره پروداکتیوتر بود؟',
    },
    summary: pendingSummary,
    // TODO(author): replace
    body: {
      en: 'The full article will be added soon.',
      fa: 'متن کامل مقاله به‌زودی اضافه می‌شود.',
    },
    cover: {
      src: twoPersonTeam,
      alt: { en: 'A seesaw balances two large blocks against four small ones.', fa: 'یک الاکلنگ دو قطعهٔ بزرگ را در برابر چهار قطعهٔ کوچک نشان می‌دهد.' },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-11-29',
    tags: ['teamwork'],
  },
  {
    status: 'published',
    slug: 'mosaic-color-palette',
    title: {
      en: 'How did we build Mosaic’s color palette?',
      fa: 'چطور پالت رنگ موزاییک را ساختیم؟',
    },
    summary: pendingSummary,
    // TODO(author): replace
    body: {
      en: 'The full article will be added soon.',
      fa: 'متن کامل مقاله به‌زودی اضافه می‌شود.',
    },
    cover: {
      src: mosaicColorPalette,
      alt: { en: 'Four mosaic tiles in burgundy, salmon, green, and gold.', fa: 'چهار قطعهٔ موزاییک به رنگ‌های زرشکی، گلبهی، سبز و طلایی.' },
    },
    authorSlug: 'baran',
    publishedAt: '2026-11-27',
    tags: ['design'],
  },
  {
    status: 'published',
    slug: 'design-to-code',
    title: {
      en: 'From design to code, what changed?',
      fa: 'از طراحی تا کد، چه چیزهایی عوض شد؟',
    },
    summary: pendingSummary,
    // TODO(author): replace
    body: {
      en: 'The full article will be added soon.',
      fa: 'متن کامل مقاله به‌زودی اضافه می‌شود.',
    },
    cover: {
      src: designToCode,
      alt: { en: 'Nested orange, gold, and cream arches.', fa: 'قوس‌های تودرتوی نارنجی، طلایی و کرم.' },
    },
    authorSlug: 'baran',
    publishedAt: '2026-11-25',
    tags: ['design', 'development'],
  },
  {
    status: 'published',
    slug: 'first-commit-to-final',
    title: {
      en: 'From the first commit to the final version',
      fa: 'از اولین کامیت تا نسخهٔ نهایی',
    },
    summary: pendingSummary,
    // TODO(author): replace
    body: {
      en: 'The full article will be added soon.',
      fa: 'متن کامل مقاله به‌زودی اضافه می‌شود.',
    },
    cover: {
      src: firstCommitToFinal,
      alt: { en: 'A green asterisk on a yellow background.', fa: 'ستاره‌ای سبز روی زمینهٔ زرد.' },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-11-26',
    tags: ['development'],
  },
  {
    status: 'published',
    featured: true,
    slug: 'bootcamp-winner',
    title: {
      en: 'We took first place at the Hamrah Aval and Snapp frontend bootcamp.',
      fa: 'در بوت‌کمپ فرانت‌اند همراه اول و اسنپ اول شدیم.',
    },
    summary: pendingSummary,
    // TODO(author): replace
    body: {
      en: 'The full article will be added soon.',
      fa: 'متن کامل مقاله به‌زودی اضافه می‌شود.',
    },
    cover: {
      src: bootcampWinner,
      alt: { en: 'Two teammates at a laptop under a gold medal.', fa: 'دو هم‌تیمی پشت لپ‌تاپ زیر یک مدال طلا.' },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-11-28',
    tags: ['frontend', 'bootcamp'],
  },
]
