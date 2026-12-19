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
  const padding = 40
  const gap = 32
  const headerHeight = 160
  const footerHeight = 220
  const photoTop = padding + headerHeight
  const footerTop = photoTop + photoHeight * 4 + gap * 3
  canvas.width = photoWidth + padding * 2
  canvas.height = footerTop + footerHeight + padding
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas-unavailable')
  const theme = getComputedStyle(document.documentElement)
  context.fillStyle = theme.getPropertyValue('--color-raised').trim()
  context.fillRect(0, 0, canvas.width, canvas.height)
  drawChristmasFrame(context, canvas.width, canvas.height, footerTop, characterName)
  images.forEach((image, index) => {
    const y = photoTop + index * (photoHeight + gap)
    context.save()
    context.beginPath()
    context.roundRect(padding, y, photoWidth, photoHeight, 10)
    context.clip()
    context.drawImage(image, padding, y, photoWidth, photoHeight)
    context.restore()
  })
  context.textAlign = 'center'
  context.fillStyle = theme.getPropertyValue('--color-ink').trim()
  context.font = '600 26px sans-serif'
  context.fillText(`${characterName}와 함께한 네컷`, canvas.width / 2, footerTop + 128, photoWidth)
  context.font = '18px sans-serif'
  context.fillText(new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date()), canvas.width / 2, footerTop + 165)
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('export-failed')), 'image/png')
  })
}
import { drawChristmasFrame } from './draw-christmas-frame'

