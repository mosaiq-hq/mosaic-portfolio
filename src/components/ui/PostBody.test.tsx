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
