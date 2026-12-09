import { useEffect } from 'react'

export function usePageTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | MOSAIC`
  }, [title])

  useEffect(() => {
    if (!description) return

    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!meta) return

    const previousDescription = meta.content
    meta.content = description
    return () => {
      meta.content = previousDescription
    }
  }, [description])
}
