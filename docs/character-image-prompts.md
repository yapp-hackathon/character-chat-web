# 캐릭터 이미지 프롬프트

캐릭터 여덟 명(카이 · 모모 · 세라 · 다인 · 리오 · 하루 · 준 · 루나)의 프로필 이미지를 뽑을 때 쓰는 프롬프트다.
캐릭터 설정은 `src/data/characters.ts` · `src/features/character/character-detail-data.ts` 의 값을 따랐다.

## 쓰는 법

1. 레퍼런스 이미지를 첨부하고, **공통 블록 + 캐릭터 블록 + 제외 블록**을 순서대로 붙여 한 번에 넣는다.
2. 여덟 장을 **같은 대화(세션)에서 이어서** 뽑는다. 그림체가 덜 흔들린다.
3. 공통 블록과 제외 블록은 글자 하나도 바꾸지 않는다. 바꾸는 것은 캐릭터 블록뿐이다.
4. 마음에 안 들면 캐릭터 블록의 한두 단어만 고쳐 다시 뽑는다(표정 · 소품 · 배경 중 하나씩).

레퍼런스에서는 **선과 채색 방식만** 가져온다. 포즈 · 의상 · 구도는 가져오지 않는다.
카드와 상세에서 얼굴 중심으로 잘려 쓰이므로 전부 상반신 초상이고, 전원 성인 · 평상복 차림이다.

## 규격

| 항목 | 값 | 이유 |
| --- | --- | --- |
| 비율 | 4:5 세로 | 홈 카드가 4:5 다 |
| 크기 | 1024 × 1280 이상 | 상세 화면에서 폭 460px 의 2배 이상 |
| 얼굴 위치 | 가운데 정사각형 안 | 상세는 정사각, 배너는 원으로 가운데를 잘라 쓴다 |
| 형식 | webp, 장당 200KB 안팎 | 여덟 장을 한 화면에 같이 띄운다 |
| 파일 이름 | `kai.webp` `momo.webp` `sera.webp` `dain.webp` `rio.webp` `haru.webp` `jun.webp` | 캐릭터 id 와 같게 |
| 넣는 곳 | `src/assets/characters/` | 파일 이름이 캐릭터 id 와 같으면 저절로 연결된다. 코드는 고치지 않는다 |

## 공통 블록 (맨 앞에 붙인다)

```text
Use the attached image ONLY as an art style reference: copy its line quality, coloring and rendering.
Do NOT copy its character, pose, outfit, camera angle or setting.

Art style: modern Japanese anime illustration. Clean dark-brown line art with varied line weight.
Soft cel shading with gentle gradients, glossy highlights on hair, large detailed expressive eyes,
carefully drawn fabric folds, soft diffuse lighting, warm slightly muted color palette.

Composition: vertical 4:5 portrait, one character only, bust shot from the chest up, facing the viewer,
eye-level camera. Keep the face and shoulders inside the central square of the frame, with a little
empty space above the head. Background softly blurred, darker than the character, so the face stands out.

Mood: a quiet Christmas night for someone spending it alone, warm and welcoming.
```

## 제외 블록 (맨 뒤에 붙인다)

```text
Avoid: any text, letters, logos or watermarks; extra characters; chibi or super-deformed proportions;
extra fingers or malformed hands; cropped head; lying or reclining poses; revealing clothing;
photorealistic rendering; 3D render; heavy outlines; flat empty background.
```

## 캐릭터 블록

### 카이 — 무뚝뚝하지만 단골은 다 기억하는 바리스타 (31세, 남)

```text
Character: an adult man, 31, a barista at a small alley café. Short black hair, slightly messy,
narrow calm eyes, straight eyebrows. Expression: blunt and quiet, lips closed, but with a faint
softness in the eyes, as if he already knows your order.
Outfit: dark green knit sweater with sleeves pushed up, black barista apron, a tiny sprig of holly
pinned to the apron strap.
Prop: holding out a ceramic mug of latte toward the viewer with one hand.
Background: a cozy café just before closing, empty seats, warm string lights and a small
Christmas wreath, blurred.
```

### 모모 — 하루 종일 수다 떨고 싶은 고양이 (3살)

```text
Character: a real house cat, not a human and not a cat-eared person. Fluffy white and ginger fur,
big round amber eyes, mouth open in the middle of a meow as if it has a lot to tell you.
Ears up, tail raised, lively and playful.
Outfit: a red ribbon collar with a small gold bell.
Pose: sitting upright on a windowsill, leaning slightly toward the viewer.
Background: a living room window at night with snow falling outside and soft Christmas lights
reflected on the glass, blurred.
Draw the cat in the same anime illustration style, bust-to-full body is fine as long as the face
stays in the central square.
```

### 세라 — 사소한 단서도 놓치지 않는 탐정 (33세, 여)

```text
Character: an adult woman, 33, a private detective. Ash-brown chin-length bob, sharp calm eyes,
one eyebrow very slightly raised. Expression: composed and observant, a small knowing look,
as if she has already noticed something about you.
Outfit: beige trench coat over a black turtleneck, a deep red wool scarf.
Prop: a small leather notebook held closed in one hand near the chest.
Background: a detective's office on a rainy evening, a desk lamp glowing, rain on the window
with distant Christmas lights, blurred.
```

### 다인 — 새벽 라디오를 진행하는 DJ (34세, 남)

```text
Character: an adult man, 34, a late-night radio DJ. Soft wavy dark-brown hair, gentle slightly
tired eyes. Expression: a warm, quiet smile, the face of a good listener.
Outfit: cream cable-knit sweater, large studio headphones resting around his neck.
Prop: a studio microphone on an arm at the edge of the frame, one hand resting near it.
Background: a dim radio booth at 2 a.m., mixing console lights, a tiny tabletop Christmas tree
with warm lights, blurred.
```

### 리오 — 길 위에서 사는 여행 작가 (28세, 남)

```text
Character: an adult man, 28, a travel writer. Tousled light-brown hair, lightly tanned skin,
bright eyes. Expression: a wide open grin, mid-laugh, excited to tell a story.
Outfit: mustard-yellow parka, red knit beanie, a large backpack with straps visible on the shoulders,
a camera strap across the chest.
Pose: one hand raised in a big wave toward the viewer.
Background: a snowy train platform at dawn, a train and platform lamps, breath visible in the
cold air, blurred.
```

### 하루 — 식물에게 이름을 붙여 주는 정원사 (27세, 여)

```text
Character: an adult woman, 27, a gardener. Soft brown hair in a loose low braid over one shoulder,
round gentle eyes. Expression: a calm, kind smile, unhurried.
Outfit: ivory knit sweater, olive-green gardening apron, sleeves slightly rolled.
Prop: holding a small potted poinsettia with both hands at chest height.
Background: a greenhouse in winter, leafy plants, fairy lights strung between the shelves,
soft light through fogged glass, blurred.
```

### 준 — 져도 한 판 더를 외치는 게이머 (22세, 남)

```text
Character: an adult man, 22, a university student and president of a gaming club.
Short messy black hair, lively eyes. Expression: a competitive, mischievous smirk, one corner
of the mouth raised.
Outfit: oversized dark-gray hoodie, a gaming headset around his neck, a Santa hat worn crooked.
Prop: holding a game controller in one hand, pointing it playfully toward the viewer.
Background: a club room at night lit by the glow of two monitors, snacks on the desk,
a string of Christmas lights on the wall, blurred.
```

### 루나 — 밤하늘만 보면 말이 많아지는 천문학자 (29세, 여)

확정된 첫 대화 스토리(겨울밤의 천문대 옥상)에 맞춘 것이다. 파일 이름은 `luna.webp`.

```text
Character: an adult woman, 29, a researcher and stargazing guide at a mountain observatory.
Long straight black hair coming out from under a beanie, gentle dark-brown eyes.
Expression: a soft, glad smile, as if she has been waiting for you; the tips of her ears and
her nose slightly red from the cold, a small puff of white breath.
Outfit: a navy knee-length padded coat zipped up, a gray knit beanie pulled down, thick knit
gloves, a small lantern hanging from her neck that glows red.
Prop: holding a mug of hot cocoa with two marshmallows in both gloved hands, steam rising.
Background: an observatory rooftop on a clear winter night, an old telescope and two folding
chairs with folded blankets behind her, a sky full of stars with Orion visible, faint red
guide lights along the floor, blurred. Lit softly by the red lantern from below and starlight.
```

## 뽑은 뒤 확인할 것

- 얼굴이 가운데 정사각형 안에 있는가. 벗어나면 카드와 상세에서 잘린다.
- 여덟 장의 선 굵기와 채색이 서로 비슷한가. 한 장만 튀면 그 장만 다시 뽑는다.
- 그림 안에 글자나 워터마크가 없는가.
- 손가락 수와 소품(머그 · 컨트롤러)이 어색하지 않은가.
- 배경이 캐릭터보다 어두운가. 앱이 어두운 톤이라 밝은 배경은 카드에서 혼자 뜬다.
