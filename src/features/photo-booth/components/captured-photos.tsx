export function CapturedPhotos({ photos }: { readonly photos: readonly string[] }) {
  if (!photos.length) return null

  return (
    <section aria-label="촬영한 사진" className="mt-5">
      <p role="status" className="mb-3 text-sm text-ink-muted">{photos.length === 4 ? '네 장의 사진을 모두 촬영했어요.' : `${photos.length} / 4장 촬영했어요.`}</p>
      <ol className="grid grid-cols-4 gap-2">
        {photos.map((photo, index) => (
          <li key={index}><img src={photo} alt={`${index + 1}번째 촬영 사진`} className="aspect-[3/4] w-full rounded-lg object-cover" /></li>
        ))}
      </ol>
    </section>
  )
}
