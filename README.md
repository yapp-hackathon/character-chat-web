<div align="center">

<img src="docs/readme/banner.webp" alt="스르륵 — 크리스마스를 혼자 보내는 사람을 위한 캐릭터 챗" width="100%" />

<br />

**YAPP × goorm 2026 얍커톤 · 23팀** &nbsp;·&nbsp; 키워드 `크리스마스` `솔로`

### [▶ 바로 써 보기 · srrrr-chat.vercel.app](https://srrrr-chat.vercel.app/)

<sub>로그인 없이 열린다. 폰에서 열면 앱처럼 보이고, 넓은 화면에서는 로고 · 앱 · 캐릭터 3칸으로 보인다.</sub>

</div>

## 미리보기

<div align="center">

| 온보딩 | 홈 | 캐릭터 상세 | 채팅방 | 크레딧 충전 |
| :---: | :---: | :---: | :---: | :---: |
| <img src="docs/readme/screen-onboarding.webp" alt="온보딩: 성별 고르기" width="160" /> | <img src="docs/readme/screen-home.webp" alt="홈: 소식 배너와 추천 캐릭터" width="160" /> | <img src="docs/readme/screen-character.webp" alt="캐릭터 상세: 루나" width="160" /> | <img src="docs/readme/screen-chat.webp" alt="채팅방: 루나와의 첫 장면과 보관함 버튼" width="160" /> | <img src="docs/readme/screen-charge.webp" alt="크레딧 충전: 상품 구성" width="160" /> |

</div>

<sub>2026-12-19 제출 시점의 화면이다(크레딧 충전만 강조색을 민트로 바꾸기 전의 캡처다). 캡처는 `docs/readme/` 에 있고, 지금 화면은 [배포 주소](https://srrrr-chat.vercel.app/)에서 볼 수 있다.</sub>

## 어떤 서비스인가요

크리스마스를 혼자 보내는 사람이 캐릭터와 **한 장면 속에서** 대화하고, 그 시간을 사진과 웹툰으로 남기는 캐릭터 챗이다.

- **취향을 고르면 맞는 캐릭터를 추천한다.** 온보딩에서 성별 · 선호 취향 · 키워드를 고르면 홈의 추천이 달라진다.
- **대화는 장면에서 시작한다.** 채팅방에 들어서면 첫 장면의 타이틀 카드가 뜨고, 해설과 대사가 한 글자씩 이어진다.
- **대화를 남긴다.** 캐릭터와 나란히 네컷 사진을 찍고, 나눈 대화로 웹툰을 만든다. 만든 것은 보관함에 모인다.
- **지금 만날 수 있는 캐릭터는 루나다.** 겨울밤 천문대 옥상에서 별을 보여 주겠다던 천문학자. 나머지 캐릭터는 COMING SOON 으로 보인다.

| 키워드 | 서비스의 어디에 있나 |
| --- | --- |
| 크리스마스 | 홈의 크리스마스 이벤트(선물로 받는 무료 크레딧), 양말 · 선물 상자 모양의 크레딧, 캐릭터와 찍는 크리스마스 네컷, 키링 이벤트 |
| 솔로 | 혼자 보내는 크리스마스에 약속 상대가 되어 주는 캐릭터. "혼자여도 크리스마스 네컷은 같이 찍어요" |

## 사용자 흐름

```mermaid
flowchart LR
  A[온보딩<br/>성별 · 취향 · 키워드] --> B[홈<br/>추천 · 카테고리 · 소식]
  B --> C[캐릭터 상세<br/>프로필 · 첫 장면]
  C --> D[채팅방<br/>첫 장면 → 대화]
  D --> E[캐릭터 네컷<br/>촬영 · 저장]
  D --> F[웹툰 만들기]
  E --> I[보관함<br/>네컷 · 웹툰 모아 보기]
  F --> I
  I --> G[공유]
  B --> H[크레딧 충전<br/>구매 · 무료로 받기]

  classDef todo stroke-dasharray: 4 4
  class G todo
```

<sub>점선은 아직 만들지 않은 단계다.</sub>

## 화면별 현황

| 화면 | 경로 | 상태 | 하는 일 |
| --- | --- | :---: | --- |
| 온보딩 | `/onboarding` | ✅ | 성별 → 선호 취향 → 키워드 3단계. 답은 브라우저에 저장하고 홈 추천에 쓴다 |
| 홈 | `/` | ✅ | 소식 배너 4장(크리스마스 이벤트 · 루나 · 캐릭터 네컷 · 키링)이 4초마다 넘어간다. 추천 켬/끔, 카테고리 여러 개 선택, 사진이 들어간 캐릭터 카드, 취향 다시 고르기, 크레딧 → 충전 |
| 캐릭터 상세 | `/character/:characterId` | ✅ | 큰 사진, 이름 · 대화 수 · 태그, 소개, 프로필, 첫 장면 미리보기, 대화 시작 |
| 채팅 목록 | `/chat` | ✅ | 대화 중인 방 목록(지금은 루나) |
| 채팅방 | `/chat/:roomId` | ✅ | 첫 장면 타이틀 카드, 해설 · 대사가 한 글자씩 나오는 대화, 표정 전환, 이어하기 · 처음부터, 위쪽의 보관함 버튼 |
| 캐릭터 네컷 | `/chat/:roomId/photo-booth` | ✅ | 카메라 미리보기, 캐릭터 프레임, 네 장 촬영, 세로 네컷으로 합쳐 PNG 저장 |
| 웹툰 | `/webtoon/:webtoonId` | ✅ | 대화방에서 만들기 → 생성 중 화면 → 보기. 루나와의 대화가 3쪽짜리 웹툰이 된다 |
| 보관함 | `/chat/:roomId/archive` · `/my/archive` | ✅ | 만든 네컷 · 웹툰을 전체 · 네컷 · 웹툰으로 나눠 최신순 3열로 보여 준다. 채팅방과 내정보에서 들어간다 |
| 보관한 네컷 | `/chat/:roomId/archive/photos/:photoId` | ✅ | 보관함에서 고른 네컷을 크게 본다 |
| 내정보 | `/my` | ✅ | 로그인(가짜 상태), 프로필, 크레딧, 가까운 캐릭터, 보관함 미리보기 |
| 크레딧 충전 | `/my/charge` | ✅ | 일반 구매 · 무료로 받기(크리스마스 선물). 시연용이라 실제 결제는 일어나지 않는다 |
| 없는 주소 | `*` | ✅ | 안내 화면 |
| 공유 | — | ⏳ | 만든 네컷 · 웹툰 내보내기 |
| 크레딧 소모 | — | ⏳ | 대화 · 만들기에 크레딧 쓰기 |

지금은 API 가 없다. 캐릭터 · 채팅 응답 · 배너는 전부 정적 데이터이고, 서버에서 올 값은 스켈레톤으로 로딩을 흉내 낸다. 만든 네컷 · 웹툰과 온보딩 답은 브라우저에 저장한다. 알림은 프레임 위쪽에 한 줄 토스트로 뜬다.

## 브랜드

| | |
| --- | --- |
| 이름 | **스르륵** |
| 워드마크 | [Gasoek One](https://github.com/JAMO-TYPEFACE/Gasoek)(SIL OFL 1.1)의 세 글자를 외곽선으로 옮긴 것. 글자 속으로 빛이 쓰는 순서대로 지나간다 |
| 앱 아이콘 · 파비콘 | 키링 캐릭터의 얼굴(`public/favicon.png` · `public/apple-touch-icon.png`) |
| 톤 | 다크 고정. 키 컬러는 민트 하나이고, 크리스마스 빨강 · 밤하늘 남색 · 트리 초록 · 주황빛 장식을 얹는다 |

색은 전부 `src/styles/global.css` 의 토큰이고, 쓰임은 [AGENTS.md](./AGENTS.md#코드-규칙) 의 표에 있다.

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `surface` · `raised` · `canvas` | `#121413` · `#1c1f1e` · `#0a0b0b` | 화면 바탕 · 올라온 면 · 프레임 바깥 |
| `ink` · `ink-muted` | `#e4e7e5` · `#9ca3a0` | 본문 · 보조 글자 |
| `accent` · `accent-ink` | `#4dffcc` (같은 값) | 채움 강조(버튼 · 배지 · 선택 표시) · 어두운 바탕 위 강조 글자 |
| `on-accent` | `#0a0b0b` | 민트 채움 위 글자. 흰 글자는 읽히지 않는다 |
| `accent-soft` · `snow` | `#2d8469` · `#ffffff` | 토스트 바탕 · 그 위 글자 |
| `festive` | `#e5484d` | 크레딧 아이콘 · 충전 화면 장식 |
| `festive-pine` · `festive-leaf` | `#047857` · `#34d399` | 시즌 그림의 초록(양말 · 선물 · 트리) |
| `night` · `pine` · `ember` | `#111a33` · `#0e2a21` · `#f2a66d` | 밤하늘 바탕 · 트리 초록 바탕 · 별과 전구 장식 |
| `photo-red` · `photo-gold` | `#a72b2c` · `#f2d18c` | 네컷 출력물 배경 · 장식 |

## 기술 스택

| 구분 | 사용 |
| --- | --- |
| 빌드 · 언어 | Vite 8 · TypeScript |
| UI | React 19 · Tailwind CSS v4 · lucide-react |
| 라우팅 | React Router 8 |
| GNB | [Liquid Glass UI](https://liquidglass.onemorethink.dev) (shadcn 방식 복사본) |
| 린트 | oxlint |
| 패키지 매니저 | pnpm 권장 (npm · yarn · bun 도 같은 스크립트 이름으로 동작) |
| 배포 | Vercel · [srrrr-chat.vercel.app](https://srrrr-chat.vercel.app/) |

## 시작하기

Node 20.19 이상 또는 22.12 이상이 필요하다.

```bash
pnpm install
pnpm dev          # http://localhost:5173
pnpm check-all    # 작업 끝 검증: 린트 + 타입체크 + 빌드
```

같은 네트워크의 폰에서 보려면 `pnpm dev:host` 를 쓴다. 전체 명령어 표는 [AGENTS.md](./AGENTS.md#명령어) 에 있다.

## 폴더 구조

```
src/
  app/          라우팅(router.tsx · 레이아웃)
  features/     화면과 그 화면 전용 코드 (onboarding · home · character · chat · photo-booth · webtoon · archive · my · not-found)
  components/   공용 UI · GNB · 웹뷰 프레임 · liquid-glass(벤더 코드)
  data/         둘 이상의 화면이 쓰는 정적 데이터와 조회 함수
  constants/    경로 · 탭 구성
  stores/       전역 상태 (가짜 로그인 · 크레딧 · 토스트)
  types/        도메인 타입
  styles/       Tailwind 진입점 · 색 토큰
```

모든 화면은 최대 460px 의 웹뷰 프레임 안에서 그린다. 1280px 이상에서는 로고 | 앱 | 캐릭터 3칸으로 보인다.

## 함께 일하는 방식

- 작업은 `feature/*` 에서 하고 PR 은 **항상 `develop`** 으로 보낸다. `main` 은 레포 소유자만 반영한다.
- 올리기 전에 `pnpm check-all` 을 한 번 돌린다.
- 코드 규칙 · 폴더 책임 · 금지 사항은 [AGENTS.md](./AGENTS.md) 하나에 있다. 사람도 에이전트도 작업 전에 그것부터 읽는다.

## AI 활용

- 팀원 각자가 코딩 에이전트와 함께 작업했다. 에이전트가 같은 모양의 코드를 내도록 [AGENTS.md](./AGENTS.md) 를 단일 기준으로 뒀다.
- 논의와 결정 기록: [채팅 흐름](./docs/character-chat-flow.md) · [캐릭터 네컷](./docs/character-photo-booth-flow.md) · [보관함](./docs/chat-archive-flow.md) · [오른쪽 캐릭터 교체](./docs/stage-character.md)
- 캐릭터 그림 · 네컷 프레임 · 배너 그림은 이미지 생성 모델로 뽑았다. 캐릭터별 프롬프트: [docs/character-image-prompts.md](./docs/character-image-prompts.md)
- 기능 하나를 브랜치 하나로 만들어 PR 로 합쳤다. PR 본문에는 본 것과 보지 않은 것을 나눠 적었다.

## 팀

| 이름 | 역할 | 맡은 부분 |
| --- | --- | --- |
| [@kimdoyoung1110](https://github.com/kimdoyoung1110) | FE | 온보딩 · 홈 · 캐릭터 상세 |
| [@LESANF](https://github.com/LESANF) | FE | 웹뷰 프레임 · GNB · 내정보 · 크레딧 충전 · 채팅 |
| [@leeleeleeleejun](https://github.com/leeleeleeleejun) | FE | 채팅방 · 웹툰 · 캐릭터 네컷 |
| _(채워 주세요)_ | 디자인 | _(채워 주세요)_ |

<sub>맡은 부분은 커밋 기록을 보고 적었다. 다르면 고쳐 주세요.</sub>
