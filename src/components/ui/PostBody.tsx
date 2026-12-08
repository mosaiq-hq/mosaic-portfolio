type PostBodyProps = {
  body: string
  className?: string
  headingClassName?: string
  excerptClassName?: string
}

export function PostBody({ body, className, headingClassName, excerptClassName }: PostBodyProps) {
  const paragraphs = body.split(/\n\s*\n/).filter((paragraph) => paragraph.trim())

  return (
    <div className={className}>
      {paragraphs.map((paragraph, index) => {
        if (paragraph.startsWith('## ')) {
          return <h2 className={headingClassName} key={index}>{paragraph.slice(3)}</h2>
        }

        return paragraph.startsWith('> ') ? (
          <blockquote className={excerptClassName} key={index}>
            {paragraph.slice(2).split(/\n> /).map((line, lineIndex) => (
              <p key={lineIndex}>{line}</p>
            ))}
          </blockquote>
        ) : (
          <p key={index}>
            {paragraph.split(/\*\*([^*\n]+)\*\*/).map((part, partIndex) => (
              partIndex % 2 === 0 ? part : <strong key={partIndex}>{part}</strong>
            ))}
          </p>
        )
      })}
    </div>
  )
}
