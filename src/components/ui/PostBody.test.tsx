import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { PostBody } from './PostBody'

test('renders each paragraph and escapes script text', () => {
  const body = 'first\n\nsecond\n\n<script>alert(1)</script>'
  const markup = renderToStaticMarkup(<PostBody body={body} />)

  expect(markup).toContain('<p>first</p>')
  expect(markup).toContain('<p>second</p>')
  expect(markup).toContain('<p>&lt;script&gt;alert(1)&lt;/script&gt;</p>')
  expect(markup).not.toContain('<script')
})

test('renders an article image and its caption between paragraphs', () => {
  const markup = renderToStaticMarkup(
    <PostBody
      body={
        'Before\n\n![Early homepage](early "Mosaic in its first hours")\n\nAfter'
      }
      images={{ early: { src: '/early.webp', width: 3004, height: 1722 } }}
    />,
  )

  expect(markup).toContain('src="/early.webp"')
  expect(markup).toContain('alt="Early homepage"')
  expect(markup).toMatch(
    /<p>Before<\/p><figure[^>]*>.*<figcaption>Mosaic in its first hours<\/figcaption><\/figure><p>After<\/p>/,
  )
})

test('renders an article image without an empty caption', () => {
  const markup = renderToStaticMarkup(
    <PostBody
      body="![Early homepage](early)"
      images={{ early: { src: '/early.webp', width: 3004, height: 1722 } }}
    />,
  )

  expect(markup).toContain('src="/early.webp"')
  expect(markup).not.toContain('<figcaption')
})
