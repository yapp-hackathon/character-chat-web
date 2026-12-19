function drawContained(context: CanvasRenderingContext2D, image: HTMLImageElement, x: number, y: number, width: number, height: number) {
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight)
  const w = image.naturalWidth * scale
  const h = image.naturalHeight * scale
  const bottomAligned = getComputedStyle(image).objectPosition.includes('100%')
  context.drawImage(image, x + (width - w) / 2, y + (bottomAligned ? height - h : (height - h) / 2), w, h)
}

export function capturePhoto(video: HTMLVideoElement, preview: HTMLDivElement, mirrored: boolean): string {
  if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) throw new Error('camera-not-ready')
  const image = preview.querySelector<HTMLImageElement>('[data-camera-frame]')
  if (!image?.complete || !image.naturalWidth) throw new Error('frame-not-ready')
  const canvas = document.createElement('canvas')
  canvas.width = 600
  canvas.height = 800
  const context = canvas.getContext('2d')
  if (!context) throw new Error('canvas-unavailable')
  const bounds = preview.getBoundingClientRect()
  const scale = canvas.width / bounds.width
  const videoScale = Math.max(canvas.width / video.videoWidth, canvas.height / video.videoHeight)
  const width = video.videoWidth * videoScale
  const height = video.videoHeight * videoScale
  context.save()
  if (mirrored) {
    context.translate(canvas.width, 0)
    context.scale(-1, 1)
  }
  context.drawImage(video, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height)
  context.restore()

  const border = preview.querySelector<HTMLDivElement>('[data-frame-border]')
  if (border) {
    const rect = border.getBoundingClientRect()
    const css = getComputedStyle(border)
    const stroke = parseFloat(css.borderWidth) * scale
    context.strokeStyle = css.borderColor
    context.lineWidth = stroke
    context.beginPath()
    context.roundRect((rect.left - bounds.left) * scale + stroke / 2, (rect.top - bounds.top) * scale + stroke / 2, rect.width * scale - stroke, rect.height * scale - stroke, parseFloat(css.borderRadius) * scale)
    context.stroke()
  }
  const rect = image.getBoundingClientRect()
  drawContained(context, image, (rect.left - bounds.left) * scale, (rect.top - bounds.top) * scale, rect.width * scale, rect.height * scale)
  return canvas.toDataURL('image/png')
}
