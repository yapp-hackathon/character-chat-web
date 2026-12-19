type ChatMessageContentProps = {
  readonly content: string
}

export function ChatMessageContent({ content }: ChatMessageContentProps) {
  return (
    <>
      {content.split(/(\*[^*]+\*)/g).map((part, index) => (
        part.startsWith('*') && part.endsWith('*') && part.length > 2 ? (
          <em key={index} className="italic opacity-80">
            <span className="sr-only">행동·상황 설명: </span>
            {part.slice(1, -1)}
          </em>
        ) : <span key={index}>{part}</span>
      ))}
    </>
  )
}
