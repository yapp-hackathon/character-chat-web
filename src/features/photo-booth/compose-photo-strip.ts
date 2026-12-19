async function loadPhoto(src: string): Promise<HTMLImageElement> {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

export async function composePhotoStrip(photos: readonly string[], characterName: string): Promise<Blob> {
  if (photos.length !== 4) throw new Error('four-photos-required')
  const images = await Promise.all(photos.map(loadPhoto))
  const canvas = document.createElement('canvas')
  const photoWidth = 600
  const photoHeight = 800
  const padding = 24
  const gap = 20
  const footerHeight = 120
  canvas.width = photoWidth + padding * 2
  canvas.height = photoHeight * 4 + gap * 3 + padding * 2 + footerHeight
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas-unavailable')
  const theme = getComputedStyle(document.documentElement)
  context.fillStyle = theme.getPropertyValue('--color-raised').trim()
  context.fillRect(0, 0, canvas.width, canvas.height)
  images.forEach((image, index) => {
    context.drawImage(image, padding, padding + index * (photoHeight + gap), photoWidth, photoHeight)
  })
  const footerTop = padding + photoHeight * 4 + gap * 3
  context.textAlign = 'center'
  context.fillStyle = theme.getPropertyValue('--color-ink').trim()
  context.font = '600 26px sans-serif'
  context.fillText(`${characterName}와 함께한 네컷`, canvas.width / 2, footerTop + 48, photoWidth)
  context.fillStyle = theme.getPropertyValue('--color-ink-muted').trim()
  context.font = '18px sans-serif'
  context.fillText(new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date()), canvas.width / 2, footerTop + 84)
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('export-failed')), 'image/png')
  })
}
