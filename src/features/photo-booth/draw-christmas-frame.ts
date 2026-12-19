function star(context: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  context.beginPath()
  for (let point = 0; point < 10; point += 1) {
    const angle = point * Math.PI / 5 - Math.PI / 2
    const r = point % 2 ? radius * 0.43 : radius
    context.lineTo(x + Math.cos(angle) * r, y + Math.sin(angle) * r)
  }
  context.closePath()
  context.fill()
}

function snowflake(context: CanvasRenderingContext2D, x: number, y: number, radius: number) {
  context.save()
  context.translate(x, y)
  context.lineWidth = 1.5
  context.beginPath()
  for (let arm = 0; arm < 6; arm += 1) {
    context.moveTo(0, 0)
    context.lineTo(0, -radius)
    context.moveTo(-radius * 0.3, -radius * 0.7)
    context.lineTo(0, -radius * 0.4)
    context.lineTo(radius * 0.3, -radius * 0.7)
    context.rotate(Math.PI / 3)
  }
  context.stroke()
  context.restore()
}

function holly(context: CanvasRenderingContext2D, x: number, y: number, green: string, red: string, gold: string) {
  context.save()
  context.fillStyle = green
  context.strokeStyle = gold
  context.lineWidth = 1
  for (const direction of [-1, 1]) {
    context.beginPath()
    context.ellipse(x + direction * 18, y, 24, 9, direction * -0.25, 0, Math.PI * 2)
    context.fill()
    context.stroke()
  }
  context.fillStyle = red
  for (const offset of [-6, 0, 6]) {
    context.beginPath()
    context.arc(x + offset, y + (offset === 0 ? 4 : -3), 4.5, 0, Math.PI * 2)
    context.fill()
    context.stroke()
  }
  context.restore()
}

function pine(context: CanvasRenderingContext2D, x: number, y: number, angle: number, color: string) {
  context.save()
  context.translate(x, y)
  context.rotate(angle)
  context.strokeStyle = color
  context.lineCap = 'round'
  context.lineWidth = 3
  context.beginPath()
  context.moveTo(0, 0)
  context.lineTo(120, 0)
  for (let i = 8; i < 112; i += 8) {
    const length = 27 * (1 - i / 150)
    context.moveTo(i, 0)
    context.lineTo(i + 17, -length)
    context.moveTo(i, 0)
    context.lineTo(i + 17, length)
  }
  context.stroke()
  context.restore()
}

function bauble(context: CanvasRenderingContext2D, x: number, y: number, color: string, gold: string, ink: string) {
  context.strokeStyle = gold
  context.lineWidth = 2
  context.beginPath()
  context.moveTo(x, 12)
  context.lineTo(x, y - 22)
  context.stroke()
  context.fillStyle = gold
  context.fillRect(x - 6, y - 24, 12, 7)
  const gradient = context.createRadialGradient(x - 7, y - 8, 1, x, y, 22)
  gradient.addColorStop(0, ink)
  gradient.addColorStop(0.2, gold)
  gradient.addColorStop(1, color)
  context.fillStyle = gradient
  context.beginPath()
  context.arc(x, y, 21, 0, Math.PI * 2)
  context.fill()
  context.stroke()
  context.fillStyle = ink
  star(context, x, y, 9)
}

function gift(context: CanvasRenderingContext2D, x: number, y: number, size: number, color: string, ribbon: string) {
  context.fillStyle = color
  context.fillRect(x, y, size, size)
  context.fillRect(x - 3, y - 5, size + 6, 10)
  context.strokeStyle = ribbon
  context.lineWidth = 2
  context.strokeRect(x, y, size, size)
  context.fillStyle = ribbon
  context.fillRect(x + size * 0.43, y, size * 0.14, size)
  context.fillRect(x, y + size * 0.34, size, 7)
  context.beginPath()
  const center = x + size / 2
  context.moveTo(center, y - 4)
  context.bezierCurveTo(center - 35, y - 38, center - 35, y + 4, center, y - 4)
  context.bezierCurveTo(center + 35, y + 4, center + 35, y - 38, center, y - 4)
  context.fill()
}

export function drawChristmasFrame(context: CanvasRenderingContext2D, width: number, height: number, footerTop: number, characterName: string) {
  const theme = getComputedStyle(document.documentElement)
  const red = theme.getPropertyValue('--color-photo-red').trim()
  const gold = theme.getPropertyValue('--color-photo-gold').trim()
  const ink = theme.getPropertyValue('--color-ink').trim()
  const green = theme.getPropertyValue('--color-accent').trim()
  const dark = theme.getPropertyValue('--color-surface').trim()
  const center = width / 2
  context.save()
  context.fillStyle = red
  context.fillRect(0, 0, width, height)
  const shade = context.createLinearGradient(0, 0, width, 0)
  shade.addColorStop(0, dark)
  shade.addColorStop(0.5, red)
  shade.addColorStop(1, dark)
  context.globalAlpha = 0.22
  context.fillStyle = shade
  context.fillRect(0, 0, width, height)
  context.globalAlpha = 1
  context.strokeStyle = gold
  context.lineWidth = 2
  context.strokeRect(9, 9, width - 18, height - 18)
  context.globalAlpha = 0.55
  context.strokeRect(15, 15, width - 30, height - 30)
  context.globalAlpha = 1

  // 옆면 장식은 사진 영역 바깥에 배치한다.
  context.fillStyle = gold
  for (let y = 210; y < footerTop; y += 90) {
    star(context, 25, y, y % 180 === 30 ? 9 : 5)
    star(context, width - 25, y + 40, 6)
  }
  context.strokeStyle = ink
  for (let y = 260; y < footerTop; y += 180) {
    snowflake(context, 25, y, 10)
    snowflake(context, width - 25, y + 70, 10)
  }
  context.fillStyle = gold
  context.globalAlpha = 0.65
  for (let y = 190; y < footerTop; y += 24) {
    context.beginPath()
    context.arc(20 + Math.sin(y * 0.12) * 9, y, 1.5, 0, Math.PI * 2)
    context.arc(width - 20 - Math.cos(y * 0.12) * 9, y + 9, 1.5, 0, Math.PI * 2)
    context.fill()
  }
  context.globalAlpha = 1
  // 컷 사이 32px 여백에만 가랜드를 넣는다.
  for (let gap = 0; gap < 3; gap += 1) {
    const y = 1016 + gap * 832
    pine(context, center - 128, y, 0, green)
    pine(context, center + 128, y, Math.PI, green)
    holly(context, center, y, green, red, gold)
    context.fillStyle = gold
    star(context, center - 155, y, 7)
    star(context, center + 155, y, 7)
  }
  for (const angle of [0.15, 0.65, 1.15]) {
    pine(context, 4, 14, angle, green)
    pine(context, width - 4, 14, Math.PI - angle, green)
    pine(context, 4, height - 10, -angle, green)
    pine(context, width - 4, height - 10, Math.PI + angle, green)
  }
  bauble(context, 70, 112, red, gold, ink)
  bauble(context, width - 70, 112, green, gold, ink)
  bauble(context, 134, 53, green, gold, ink)
  bauble(context, width - 134, 53, red, gold, ink)
  holly(context, 44, 33, green, red, gold)
  holly(context, width - 44, 33, green, red, gold)
  context.strokeStyle = gold
  context.lineWidth = 1.5
  context.beginPath()
  context.moveTo(95, 15)
  context.quadraticCurveTo(center, 88, width - 95, 15)
  context.stroke()
  for (let i = 0; i < 9; i += 1) {
    const x = 112 + i * (width - 224) / 8
    const y = 22 + Math.sin(i * Math.PI / 8) * 30
    context.fillStyle = gold
    context.shadowColor = gold
    context.shadowBlur = 12
    context.beginPath()
    context.ellipse(x, y, 4, 6, 0, 0, Math.PI * 2)
    context.fill()
  }
  context.shadowBlur = 0
  context.fillStyle = gold
  star(context, center, 19, 12)
  star(context, 183, 67, 8)
  star(context, width - 183, 67, 8)
  context.fillStyle = ink
  context.textAlign = 'center'
  context.lineWidth = 6
  context.strokeStyle = dark
  context.font = '900 45px serif'
  context.strokeText('CHRISTMAS', center, 108)
  context.fillText('CHRISTMAS', center, 108)
  context.font = '700 26px sans-serif'
  context.fillText(characterName === '루나' ? 'WITH LUNA' : `${characterName}와 함께`, center, 150, width - 200)
  context.fillStyle = gold
  star(context, 168, 143, 9)
  star(context, width - 168, 143, 9)

  gift(context, 30, height - 95, 57, green, gold)
  gift(context, 83, height - 62, 34, red, gold)
  gift(context, width - 88, height - 95, 57, red, gold)
  gift(context, width - 120, height - 62, 34, green, gold)
  holly(context, center, height - 25, green, red, gold)
  context.strokeStyle = gold
  context.lineWidth = 2
  // 이름을 감싸는 리본 배너.
  context.fillStyle = green
  context.beginPath()
  context.moveTo(138, footerTop + 98)
  context.lineTo(100, footerTop + 91)
  context.lineTo(112, footerTop + 118)
  context.lineTo(98, footerTop + 145)
  context.lineTo(145, footerTop + 137)
  context.lineTo(width - 145, footerTop + 137)
  context.lineTo(width - 98, footerTop + 145)
  context.lineTo(width - 112, footerTop + 118)
  context.lineTo(width - 100, footerTop + 91)
  context.lineTo(width - 138, footerTop + 98)
  context.closePath()
  context.fill()
  context.stroke()
  context.fillStyle = dark
  context.fillRect(138, footerTop + 95, width - 276, 48)
  context.strokeRect(138, footerTop + 95, width - 276, 48)
  context.fillStyle = ink
  context.font = 'italic 42px serif'
  context.strokeStyle = dark
  context.lineWidth = 4
  context.strokeText('Merry Christmas', center, footerTop + 65)
  context.fillText('Merry Christmas', center, footerTop + 65)
  context.fillStyle = gold
  star(context, 94, footerTop + 53, 10)
  star(context, width - 94, footerTop + 53, 10)
  context.restore()
}
