import mosaicIntroCover from '../assets/posts/mosaic-intro/apartment-cover.webp'
import mosaicIntroCharacters from '../assets/posts/mosaic-intro-characters.webp'
import bootcampWinner from '../assets/posts/bootcamp-winner.webp'
import twoPersonTeam from '../assets/posts/two-person-team.webp'
import mosaicColorPalette from '../assets/posts/mosaic-color-palette.webp'
import introCourtyardMockup from '../assets/posts/mosaic-intro/courtyard-mockup.webp'
import introWindowMockup from '../assets/posts/mosaic-intro/window-mockup.webp'
import introNightArtwork from '../assets/posts/mosaic-intro/night-artwork.webp'
import inspirationBuilding from '../assets/posts/mosaic-intro/inspiration-building.webp'
import inspirationWindow from '../assets/posts/mosaic-intro/inspiration-window.webp'
import inspirationCloseUp from '../assets/posts/mosaic-intro/inspiration-close-up.webp'
import mosaicIntroPoster from '../assets/windows/apartment-light-poster.webp'
import designToCode from '../assets/posts/design-to-code.webp'
import firstCommit from '../assets/posts/two-person-team/first-commit.webp'
import uiFoundation from '../assets/posts/two-person-team/ui-foundation.webp'
import mosaicThen from '../assets/posts/two-person-team/mosaic-then.webp'
import mosaicNow from '../assets/posts/two-person-team/mosaic-now.webp'
import communicationChannels from '../assets/posts/two-person-team/communication-channels.svg'
import gitHistory from '../assets/posts/two-person-team/git-history.webp'
import twoPersonTeamFa from './articles/two-person-team.fa.md?raw'
import twoPersonTeamEn from './articles/two-person-team.en.md?raw'
import mosaicColorPaletteFa from './articles/mosaic-color-palette.fa.md?raw'
import mosaicColorPaletteEn from './articles/mosaic-color-palette.en.md?raw'
import designToCodeFa from './articles/design-to-code.fa.md?raw'
import designToCodeEn from './articles/design-to-code.en.md?raw'
import mosaicIntroFa from './articles/mosaic-intro.fa.md?raw'
import mosaicIntroEn from './articles/mosaic-intro.en.md?raw'
import bootcampWinnerFa from './articles/bootcamp-winner.fa.md?raw'
import bootcampWinnerEn from './articles/bootcamp-winner.en.md?raw'
import type { Post } from './types'

export const posts: readonly Post[] = [
  {
    status: 'published',
    slug: 'two-person-team',
    color: 'pink',
    title: {
      en: 'How was a team of two more productive than teams of four?',
      fa: 'چطور یک تیم دونفره از تیم‌های چهارنفره بهره‌ورتر بود؟',
    },
    summary: {
      en: 'From the first commit to Mosaic’s visual identity in under 15 hours. A reflection on Brooks’ Law, coordination costs, and team productivity in the age of AI.',
      fa: 'از اولین کامیت تا شکل‌گیری هویت موزاییک در کمتر از ۱۵ ساعت؛ تأملی بر قانون بروکس، هزینهٔ هماهنگی و معنای بهره‌وری تیمی در عصر هوش مصنوعی.',
    },
    body: { fa: twoPersonTeamFa, en: twoPersonTeamEn },
    bodyImages: {
      'first-commit': { src: firstCommit, width: 1138, height: 362 },
      'ui-foundation': { src: uiFoundation, width: 884, height: 284 },
      'mosaic-then': { src: mosaicThen, width: 3004, height: 1722 },
      'mosaic-now': { src: mosaicNow, width: 3004, height: 1722 },
      'communication-channels': {
        src: communicationChannels,
        width: 640,
        height: 280,
      },
      'git-history': { src: gitHistory, width: 1680, height: 872 },
    },
    cover: {
      src: twoPersonTeam,
      alt: {
        en: 'A seesaw balances two large blocks against four small ones.',
        fa: 'یک الاکلنگ دو قطعهٔ بزرگ را در برابر چهار قطعهٔ کوچک نشان می‌دهد.',
      },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-11-29',
    tags: ['teamwork'],
  },
  {
    status: 'published',
    featuredOnHome: true,
    slug: 'mosaic-color-palette',
    color: 'marigold',
    title: {
      en: 'How did we build Mosaic’s color palette?',
      fa: 'چطور پالت رنگ موزاییک را ساختیم؟',
    },
    summary: {
      en: 'From choosing the name MOSAIC to building a cohesive color system, our experience of designing a colorful, cheerful, and distinctive visual identity.',
      fa: 'از انتخاب نام موزاییک تا ساخت یک سیستم رنگی منسجم؛ تجربه ما از طراحی هویت بصری سایتی رنگارنگ، شاد و متفاوت.',
    },
    // TODO(author): replace
    body: { fa: mosaicColorPaletteFa, en: mosaicColorPaletteEn },
    cover: {
      src: mosaicColorPalette,
      alt: {
        en: 'Four mosaic tiles in burgundy, salmon, green, and gold.',
        fa: 'چهار قطعهٔ موزاییک به رنگ‌های زرشکی، گلبهی، سبز و طلایی.',
      },
    },
    authorSlug: 'baran',
    publishedAt: '2026-11-27',
    tags: ['design'],
  },
  {
    status: 'published',
    slug: 'design-to-code',
    color: 'champagne',
    title: {
      en: 'From design to code, what changed?',
      fa: 'از طراحی تا کد، چه چیزهایی عوض شد؟',
    },
    summary: {
      en: 'Our experience of turning design ideas into code, the challenges of building a responsive, bilingual website, and the impact of teamwork on the final result.',
      fa: 'تجربه تبدیل ایده‌های طراحی به کد، چالش‌های ساخت یک وب‌سایت دوزبانه و واکنش‌گرا و تأثیر همکاری تیمی بر کیفیت نتیجه نهایی.',
    },
    // TODO(author): replace
    body: { fa: designToCodeFa, en: designToCodeEn },
    cover: {
      src: designToCode,
      alt: {
        en: 'Nested orange, gold, and cream arches.',
        fa: 'قوس‌های تودرتوی نارنجی، طلایی و کرم.',
      },
    },
    authorSlug: 'baran',
    publishedAt: '2026-11-25',
    tags: ['design', 'development'],
  },
  {
    status: 'published',
    slug: 'mosaic-intro',
    color: 'berry',
    title: {
      en: 'How did we come up with Mosaic’s entrance animation?',
      fa: 'چطور ایدهٔ انیمیشن ورودی موزاییک به ذهنمان رسید؟',
    },
    summary: {
      en: 'How a video inspired two lit windows, a transition from pixel art to real portraits, and an entrance that shows Mosaic’s personality from the first moment.',
      fa: 'چطور الهام از یک ویدئو به دو پنجرهٔ روشن، گذار از تصویر پیکسلی به عکس واقعی و ورودی‌ای رسید که از همان لحظهٔ اول شخصیت موزاییک را نشان می‌دهد.',
    },
    body: { fa: mosaicIntroFa, en: mosaicIntroEn },
    bodyImages: {
      'intro-characters': {
        src: mosaicIntroCharacters,
        width: 1774,
        height: 887,
      },
      'intro-poster': { src: mosaicIntroPoster, width: 840, height: 555 },
      'inspiration-building': {
        src: inspirationBuilding,
        width: 333,
        height: 602,
        compact: true,
      },
      'inspiration-window': {
        src: inspirationWindow,
        width: 322,
        height: 588,
        compact: true,
      },
      'inspiration-close-up': {
        src: inspirationCloseUp,
        width: 306,
        height: 594,
        compact: true,
      },
      'courtyard-mockup': {
        src: introCourtyardMockup,
        width: 640,
        height: 520,
      },
      'window-mockup': { src: introWindowMockup, width: 1280, height: 685 },
      'night-artwork': { src: introNightArtwork, width: 1531, height: 1027 },
    },
    cover: {
      src: mosaicIntroCover,
      alt: {
        en: 'A coral apartment building at night with two lit windows, one showing a person at a laptop and the other a newspaper reader.',
        fa: 'ساختمان مرجانی در شب با دو پنجرهٔ روشن؛ یک نفر پشت لپ‌تاپ و دیگری در حال خواندن روزنامه.',
      },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-12-09',
    tags: ['design', 'development'],
  },
  {
    status: 'published',
    featured: true,
    featuredOnHome: true,
    slug: 'bootcamp-winner',
    color: 'darkGreen',
    title: {
      en: 'We took first place at the Hamrah Aval and Snapp Market frontend bootcamp!',
      fa: 'ما در بوت‌کمپ فرانت اند همراه اول و اسنپ مارکت اول شدیم!',
    },
    summary: {
      en: 'This article isn’t what you think it is.',
      fa: 'این مقاله آن چیزی نیست که فکر می‌کنید.',
    },
    body: { fa: bootcampWinnerFa, en: bootcampWinnerEn },
    cover: {
      src: bootcampWinner,
      alt: {
        en: 'Two teammates at a laptop under a gold medal.',
        fa: 'دو هم‌تیمی پشت لپ‌تاپ زیر یک مدال طلا.',
      },
    },
    authorSlug: 'alireza',
    publishedAt: '2026-11-28',
    tags: ['frontend', 'bootcamp'],
  },
]
