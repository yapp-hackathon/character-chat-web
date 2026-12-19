import { BrandMark } from './brand-mark'

export function ComingSoon({ className = '' }: { readonly className?: string }) {
  return (
    <span lang="en" className={`inline-flex items-center gap-1 leading-none font-extrabold whitespace-nowrap ${className}`}>
      {/* 로고는 글자색을 따른다. 따로 칠하면 키 컬러 바탕 위에서 묻힌다 */}
      <BrandMark className="size-[1.45em]" />
      COMING SOON
    </span>
  )
}
