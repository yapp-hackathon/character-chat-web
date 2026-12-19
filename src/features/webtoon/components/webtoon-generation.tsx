import { LoaderCircle } from 'lucide-react'

export function WebtoonGeneration() {
  return (
    <section role="status" className="flex min-h-[60dvh] flex-col items-center justify-center px-6 text-center">
      <LoaderCircle aria-hidden className="size-10 animate-spin text-accent-ink motion-reduce:animate-none" />
      <h2 className="mt-6 text-xl font-bold">우리의 이야기를 웹툰으로 만들고 있어요</h2>
      <p className="mt-3 text-sm leading-6 text-ink-muted">대화 속 장면을 모으고 있어요.<br />잠시 후 완성된 이야기를 보여드릴게요.</p>
    </section>
  )
}
