import { X } from 'lucide-react'

import { toast, useToast } from '@/stores/toast'

/** 프레임 위쪽에 뜨는 알림 한 줄. 통째로 버튼이라 어디를 눌러도(X 포함) 닫힌다. RootLayout 에 한 번만 둔다. */
export function Toaster() {
  const { message, open } = useToast()

  return (
    <>
      <button
        type="button"
        inert={!open}
        onClick={toast.hide}
        className={`absolute inset-x-0 top-[calc(env(safe-area-inset-top)+10px)] z-50 mx-auto flex min-h-13 w-11/12 items-center gap-3 rounded-3xl bg-accent-soft py-2.5 pr-4.5 pl-5 text-left text-sm text-snow shadow-lg shadow-canvas/60 transition-[translate,opacity] ease-out-strong outline-none focus-visible:ring-2 focus-visible:ring-accent-ink motion-reduce:transition-[opacity] ${
          open ? 'duration-300' : '-translate-y-[calc(100%+24px)] opacity-0 duration-200'
        }`}
      >
        <span className="flex-1">{message}</span>
        <X aria-hidden className="size-4 shrink-0 opacity-70" />
        <span className="sr-only">닫기</span>
      </button>
      {/* 닫힌 버튼은 inert 라 읽히지 않는다. 화면 낭독기에는 이 줄로 알린다. */}
      <p role="status" className="sr-only">
        {open ? message : ''}
      </p>
    </>
  )
}
