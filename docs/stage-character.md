# 오른쪽 캐릭터 교체 방법

[StageCharacter](../src/components/layout/stage-character.tsx)는 오른쪽 칸 중앙에 미소 짓는 전신을 보여 준다. 그림은 칸 너비와 화면 높이의 90% 안에 맞춘다. 채팅방에서는 대화 상대가 이 자리를 사용한다.

표정과 확대 버튼은 개발 서버를 `VITE_STAGE_CONTROLS=true pnpm dev`로 실행할 때만 나타난다. 확대하면 상반신 원화로 바뀐다. 배포 빌드에서는 버튼과 버튼용 여백을 모두 뺀다.

버튼의 선택 표시는 즉시 바뀐다. 캐릭터는 120ms 동안 기다렸다가 300ms에 걸쳐 불투명도를 88%까지 낮춘다. 손과 얼굴을 한 컷으로 바꾼 뒤 480ms 동안 원래 밝기로 돌아온다. 교체 전에 다른 표정을 고르면 마지막 선택만 반영한다. 같은 표정을 다시 누르면 페이드는 생략하고 눈 깜빡임이나 손하트만 재생한다.

## 그림 정렬

| 그림 | 크기 | 표정 한 칸을 겹치는 위치와 크기 |
| --- | --- | --- |
| [전신](../src/assets/stage-full.webp) | 887×1774 | 왼쪽 297px, 위 210px에서 284×284px |
| [상반신 원화](../src/assets/stage-character.webp) | 1500×2000 | 왼쪽 460px, 위 420px에서 560×560px |

[표정 시트](../src/assets/stage-expressions.webp)는 560×560px 다섯 칸을 미소(꽃받침), 윙크(브이), 활짝(손하트), 깜짝(입가에 손), 삐침(두 주먹) 순으로 가로로 이었다. 좌우 손목이 모두 들어가야 원래 손이 비치지 않는다. 시트를 바꿀 때 두 그림의 눈과 리본이 일치하도록 `full.pose`와 `bust.pose`를 함께 맞춘다.

[포즈 마스크](../src/assets/stage-pose-mask.svg)의 왼쪽 칸은 소매의 흰 털 안쪽에서 손목을 연결한다. 오른쪽 칸은 손목이 더 벌어지는 손하트에 쓴다. 두 칸 모두 소매 외곽선과 가슴 리본은 원화에 남긴다.

[StageEyes](../src/components/layout/stage-eyes.tsx)는 표정 한 칸의 (70, 110)을 기준으로 눈꺼풀 안쪽을 따라 [홍채](../src/assets/stage-iris.webp)를 잘라 보여 준다. 홍채는 깜짝 표정의 (349, 163)부터 60×64px을 가져왔다. 윙크는 뜬 눈만 움직이고 활짝 웃을 때는 눈동자를 그리지 않는다. 눈을 감을 때는 활짝 웃는 그림에서 눈 부분만 겹친다.

[시선 처리](../src/components/layout/stage-gaze.ts)는 커서 위치를 양쪽 눈의 중점과 비교한다. 휠을 굴리면 위아래 시선만 잠깐 바꿨다가 마지막 입력 300ms 뒤 커서로 돌아간다. 동작 줄이기가 켜져 있으면 정지된 표정과 손 모양만 바뀐다.

## 내장 이미지 생성 도구에 사용한 프롬프트

### 전신

제공받은 원화를 1760×3520px 투명 캔버스 위쪽 중앙에 두고 896×1792px로 줄여 전달했다.

```text
Use case: identity-preserve, outpainting. This transparent tall 1:2 PNG is the actual editing target. Complete this exact standing anime Santa character so she is fully visible, from hat to boots, full-body sprite on a transparent background. The top portion of this image is already finished. Keep its POSITION, size, coloring, lines, face, gloved hands at cheeks, red dress, belt, flowing white hair, tiny hearts, and hat exactly where they are for animation alignment. Only fill the missing bottom part that was cropped off at the white trim of her skirt, and naturally finish the very tips of flowing hair at the far sides. Do not redraw or move any existing upper features.
Continue the red flared dress just enough to complete the curved fluffy white fur hem. Below that, give her completely opaque warm ivory tights down to the feet and beautiful matching red mid-calf Christmas boots with plush white fur cuffs, small forest-green velvet bows on the outer sides, tiny gold bells, rounded toes, and dark soles. Natural, charming standing pose with legs close together, one boot pointing very slightly outward and a little ahead, both boots on the same ground plane, complete feet visible with about 5% transparent space below. Anatomically balanced stylized anime proportions. Preserve the original delicate detailed hand-drawn linework and polished cel shading. Keep entire silhouette inside the canvas. No floor, no scene, no background, no shadow, no text, no white border. Transparent cutout.
```

### 손동작

아래 얼굴 표정을 원화에 얹고 (390, 420)부터 700×560px씩 잘라 윙크, 활짝, 깜짝, 삐침 순서로 2×2로 배열했다. 결과를 1400×1120px로 맞추고 각 칸의 좌우 70px씩을 잘라 원화의 같은 위치에 맞춰 투명도를 적용했다. 미소는 원래 꽃받침 포즈를 유지했다.

```text
Use case: precise-object-edit. This image is the edit target: an anime visual novel 2x2 sprite sheet, four different facial expressions. Keep the original exact 2x2 composition, four equal quadrants with abutting edges, same dimensions and crop. Change ONLY THE WHITE GLOVED HANDS in each quadrant. They should make four different expressive gestures. Keep the face, expression, green eyes, eyebrows, mouth, hair, fur cuffs, bow, and camera REGISTRATION exactly as supplied in each quadrant. The wrists stay attached inside the white fur cuffs, hands are small, delicate white satin gloves with convincing anatomy. These alternate sprites must line up perfectly for animation.
TOP LEFT (winking): viewer-left glove makes a playful V peace sign beside the closed eye, two raised fingers, remaining fingers folded, viewer-right hand still cups cheek.
TOP RIGHT (eyes happily closed): BOTH gloved hands make a clearly readable heart shape with thumbs and curved index fingers meeting, centered just UNDER her smiling mouth, framing her chin. Leave her mouth fully visible.
BOTTOM LEFT (surprised): both gloved hands come close to her lips in a gasp, fingers pointing up, fingertips almost touching just underneath the little round mouth. Leave her round mouth visible.
BOTTOM RIGHT (pout): both hands become cute little closed gloved fists pressed into her cheeks, knuckles facing viewer.
No additional limbs or hands, no missing gloves, no extra fingers. No text, divider lines, borders, graphic symbols or decorations. Don't move the heads, do not change the expressions or eye shapes. Preserve the precise clean anime line work, highlights and colors of the input.
```

### 얼굴 표정

원화에서 (440, 360)부터 600×480px을 잘라 같은 얼굴을 2×2로 배열했다. 결과를 1200×960px로 맞추고 네 칸의 좌우를 각각 60px씩 잘랐다. 윙크는 원화에서 직접 가져왔다.

```text
Use case: identity-preserve. This image is the EDIT TARGET, an exact 2x2 facial sprite atlas of four copies of the same close-up. Return this same full-bleed 2x2 sprite atlas with each quadrant in the exact same place. Edit ONLY the eyes, brows, and mouth in each tile. The four drawings MUST register on top of one another as interchangeable face layers. Keep the existing hair, framing, skin tone, nose, gloves, cheek hatching, chin, hat, lighting, and proportions EXACTLY fixed. Keep the same delicate polished anime illustration, translucent jewel green irises matching the existing open eye, and fine eyelashes. No gutter, border, labels, new symbols or text. Equal quadrants, 5:4 overall landscape canvas.
TOP LEFT: calm, friendly. BOTH emerald eyes fully open looking at viewer. Small closed gentle smiling mouth.
TOP RIGHT: laughing with delight. BOTH eyes closed into happy upward arcs, wide joyful open smiling mouth, warm flushed cheeks.
BOTTOM LEFT: startled gasp. BOTH green eyes wide round with slightly smaller irises, raised brows, tiny round open 'o' mouth.
BOTTOM RIGHT: playfully grumpy pout. Half-lidded green eyes, eyebrows slant down towards center, cheeks puffed, little closed wavy frowning mouth.
Do not zoom out or move any face. The hands hold both cheeks in all four images exactly as shown.
```
