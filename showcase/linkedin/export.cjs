const { chromium } = require('playwright')
const qr = require('qrcode'),
  decode = require('jsqr'),
  sharp = require('sharp')
const fs = require('node:fs/promises'),
  { pathToFileURL } = require('node:url'),
  path = require('node:path')
const { PDFDocument } = require('pdf-lib')
process.chdir(__dirname)
const out = 'output/'
const size = { width: 1080, height: 1350 }
async function run() {
  await fs.mkdir(out, { recursive: true })
  await qr.toFile('assets/qr.svg', 'https://mosaiq.ir/', {
    margin: 4,
    errorCorrectionLevel: 'M',
    color: { dark: '#24151d', light: '#ffe08c' },
  })
  const browser = await chromium.launch({
    executablePath: process.env.CHROME || undefined,
    args: ['--disable-gpu'],
  })
  try {
    const page = await browser.newPage({
      viewport: size,
      deviceScaleFactor: 1,
    })
    await page.goto(pathToFileURL(path.resolve('index.html')).href)
    const names = await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(
        [...document.images].map(async (img) => {
          try {
            await img.decode()
          } catch {
            throw Error(img.src)
          }
        }),
      )
      for (const font of [
        '600 100px Fraunces',
        'italic 600 100px Fraunces',
        '400 38px Inter',
        '700 23px Inter',
      ]) {
        if (!(await document.fonts.load(font)).length)
          throw Error('Missing ' + font)
      }
      return [...document.querySelectorAll('section')].map((s, i) => {
        const main = s.querySelector('main'),
          r = main.getBoundingClientRect()
        let last = r.top
        for (const item of main.children) {
          const b = item.getBoundingClientRect()
          if (
            b.left < r.left - 10 ||
            b.right > r.right + 10 ||
            b.bottom > r.bottom + 10 ||
            item.scrollWidth > item.clientWidth + 4
          )
            throw Error(
              'Overflow ' +
                s.className +
                ' ' +
                item.tagName +
                ' ' +
                [b.bottom - r.bottom, item.scrollWidth - item.clientWidth],
            )
          if (!item.matches('.blocks') && b.top < last - 2)
            throw Error(
              'Overlap ' +
                s.className +
                ' ' +
                item.tagName +
                ' ' +
                (b.top - last),
            )
          last = Math.max(last, b.bottom)
        }
        return String(i + 1).padStart(2, '0') + '-' + s.className + '.png'
      })
    })
    if (names.length !== 7) throw Error('Expected seven slides')
    const tiles = []
    for (const [i, name] of names.entries()) {
      const buf = await page
        .locator('section')
        .nth(i)
        .screenshot({ path: out + name, animations: 'disabled' })
      const img = sharp(buf),
        meta = await img.metadata()
      if (meta.width !== size.width || meta.height !== size.height)
        throw Error('PNG size')
      if (i === 6) {
        const rgba = await img.clone().ensureAlpha().raw().toBuffer()
        if (
          decode(new Uint8ClampedArray(rgba), 1080, 1350)?.data !==
          'https://mosaiq.ir/'
        )
          throw Error('QR check')
      }
      tiles.push({
        input: await img.resize(480, 600).png().toBuffer(),
        left: 16 + (i % 3) * 496 + (i === 6 ? 496 : 0),
        top: 16 + Math.floor(i / 3) * 616,
      })
    }
    await sharp({
      create: { width: 1504, height: 1864, channels: 3, background: '#d9d5cf' },
    })
      .composite(tiles)
      .png()
      .toFile(out + 'Mosaic-Preview.png')
    const pdf = await PDFDocument.load(
      await page.pdf({
        printBackground: true,
        preferCSSPageSize: true,
        tagged: true,
      }),
    )
    for (const p of pdf.getPages()) {
      const h = p.getWidth() * 1.25,
        delta = p.getHeight() - h
      if (Math.abs(delta) > 1) throw Error('Unexpected page height')
      p.setMediaBox(0, delta, p.getWidth(), h)
    }
    pdf.setAuthor('Alireza Arabshahi & Baran Sheikhestani')
    pdf.setTitle(
      'Mosaic | 2nd Place | Hamrah Aval Frontend Bootcamp',
    )
    if (
      pdf.getPageCount() !== 7 ||
      pdf
        .getPages()
        .some((p) => Math.abs(p.getWidth() / p.getHeight() - 0.8) > 0.001)
    )
      throw Error('PDF shape')
    await fs.writeFile(out + 'Mosaic-LinkedIn.pdf', await pdf.save())
    console.log('Verified 7 slides, fonts, dimensions and QR code.')
  } finally {
    await browser.close()
  }
}
run().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
