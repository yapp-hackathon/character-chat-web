# 이 프로젝트에서 일하는 법

캐릭터 챗 웹뷰 **MVP/POC**. 여러 명이 각자 에이전트로 동시에 작업한다.
목표는 **동작하는 화면을 빨리 만드는 것**이고, 이 문서는 서로의 코드가 같은 모양이 되게 하는 단일 기준이다.
(`CLAUDE.md` 는 이 파일을 가리키기만 한다. 규칙은 여기에만 적는다.)

스택은 고정이다: Vite 8 · React 19 · TypeScript · Tailwind CSS v4 · React Router 8 · lucide-react ·
Liquid Glass UI(shadcn 복사본). 패키지 매니저는 pnpm 을 권장하지만 강제하지 않고, 도구 버전도 고정하지 않는다.

## 금지 — 먼저 읽는다

1. **테스트 코드를 쓰지 않는다.** `*.test.*` · `*.spec.*` · `__tests__` · 테스트 러너(vitest·jest·playwright 등) 설치 ·
   스토리북 전부 금지. 요청받지 않은 "검증용" 스크립트도 만들지 않는다.
2. **검증에 토큰을 쓰지 않는다.** 작업 끝에 `pnpm check-all` 한 번(린트 + 타입체크 + 빌드)이 검증의 전부다.
   dev 서버를 띄워 브라우저 자동화·스크린샷으로 확인하는 루프를 돌리지 않는다. 눈으로 보는 확인은 사람이 한다.
3. **API·서버 상태 계층을 만들지 않는다.** 지금은 API 가 없다. TanStack Query · axios · fetch 래퍼 · 목 서버 ·
   전역 상태 라이브러리를 추가하지 않는다. 데이터는 전부 정적 모듈이다(아래 "정적 데이터").
4. **의존성을 임의로 추가하지 않는다.** 필요하면 이유와 함께 사람에게 먼저 묻는다.
5. **`src/components/liquid-glass/` 를 수정하지 않는다.** 원본 그대로 복사한 벤더 코드다(아래 "리퀴드 글래스").
6. **요청받지 않은 리팩터링·포맷 변경·파일 이동을 하지 않는다.** 남의 작업과 충돌만 만든다.
7. **`main` 을 건드리지 않는다.** 커밋·푸시·PR·머지 전부 금지다. 작업은 `feature/*` 에서 하고 `develop` 으로 넣는다(아래 "브랜치").

## 브랜치

상시 브랜치는 둘뿐이다. 그 외는 전부 잠깐 쓰고 지우는 `feature/*` 다.

| 브랜치 | 역할 | 누가 넣나 |
| --- | --- | --- |
| `main` | 확정본 | 레포 소유자(사람)만 `develop` → `main` 으로 반영한다. 에이전트는 손대지 않는다 |
| `develop` | 통합 브랜치(GitHub 기본 브랜치) | 각자의 `feature/*` 가 PR 로 들어온다 |
| `feature/<kebab-case-설명>` | 작업 하나 | 작업자 본인 |

```bash
git switch develop && git pull
git switch -c feature/chat-room
# … 작업 · 커밋 …
git push -u origin feature/chat-room
gh pr create --base develop
```

- PR 의 base 는 **항상 `develop`** 이다. `--base` 를 생략하지 않는다.
- `feature/*` 는 최신 `develop` 에서 딴다. 뒤처지면 `develop` 을 merge 해서 맞춘다.
- `main` · `develop` 에 force-push 하지 않는다. `main` · `develop` 외의 상시 브랜치(`release` · `hotfix` 등)를 만들지 않는다.
- 머지된 `feature/*` 는 지운다.

## 명령어

전부 `package.json` 의 스크립트로만 실행한다(`npx vite` 처럼 스크립트를 건너뛰지 않는다).
아래는 pnpm 기준이고, 다른 매니저를 쓰면 같은 스크립트 이름으로 돌린다(`npm run dev` · `yarn dev` · `bun run dev`).
커밋하는 lock 파일은 `pnpm-lock.yaml` 하나다. 다른 매니저의 lock 은 `.gitignore` 에 있고, 의존성을 추가·변경할 때는 pnpm 으로 한다.
Node 는 Vite 8 이 도는 버전(20.19 이상 또는 22.12 이상)이면 된다.

| 하려는 것 | 명령 |
| --- | --- |
| 의존성 설치 | `pnpm install` |
| 개발 서버 (http://localhost:5173) | `pnpm dev` |
| 같은 네트워크의 폰에서 접속 | `pnpm dev:host` |
| 작업 끝 검증 — 린트 + 타입체크 + 빌드 | `pnpm check-all` |
| 프로덕션 빌드 (`dist/`) | `pnpm build` |
| 빌드 결과 미리보기 | `pnpm preview` |
| 타입체크만 | `pnpm type-check` |
| 린트 / 자동 수정 | `pnpm lint` / `pnpm lint:fix` |

스크립트를 새로 추가하거나 이름을 바꾸면 이 표도 같이 고친다.

## 폴더 구조와 책임

```
src/
  app/            라우팅만. router.tsx(경로 표) · *-layout.tsx. 화면 로직·마크업을 두지 않는다
  features/       화면과 그 화면 전용 코드. 도메인별 폴더
    <domain>/
      <name>-screen.tsx     라우터가 붙이는 화면 하나
      components/           이 도메인에서만 쓰는 컴포넌트
      <name>-data.ts        이 도메인에서만 쓰는 정적 데이터
  components/
    ui/           도메인을 모르는 공용 UI(Screen · Avatar …). index.ts 배럴로 내보낸다
    navigation/   GNB(tab-bar · tab-button) · 탭 화면 제목 줄의 크레딧 표시(credit-badge)
    layout/       웹뷰 프레임 · 프레임 옆 칸(StageBrand · StageCharacter)
    liquid-glass/ 벤더 코드. 수정 금지
  constants/      런타임 상수(tab-routes.ts). 컴포넌트를 import 하지 않는다
  data/           둘 이상의 도메인이 쓰는 정적 데이터 + 조회 함수
  stores/         전역 상태. 라이브러리 없이 useSyncExternalStore 로 쓴다(auth.ts — 가짜 로그인 상태 · credits.ts — 가짜 크레딧 · toast.ts — 알림)
  types/          도메인 타입
  styles/         global.css (Tailwind 진입점 · CSS 변수)
```

의존 방향은 한쪽으로만 흐른다: `app → features → components · data · constants · types`.

- `features/a` 가 `features/b` 를 import 하지 않는다. 둘이 같이 쓰게 되면 `components/ui` 나 `data` 로 올린다.
- `components/ui` 는 `features` · `data` 를 import 하지 않는다. 필요한 값은 props 로 받는다.
- 폴더는 필요해질 때 만든다. 빈 폴더·빈 파일을 미리 깔지 않는다(`hooks/` · `lib/` · `utils/` 는 아직 없다).

## 코드 규칙

- 파일명은 **kebab-case**, 컴포넌트는 **named export** 한 파일에 하나. `export default` 를 쓰지 않는다.
- 화면 파일은 `*-screen.tsx`, 컴포넌트 이름은 `XxxScreen`. 화면은 `<Screen title="…">` 으로 시작한다.
- props 타입은 `readonly`. import 는 `@/` 절대 경로, 같은 폴더 안에서만 상대 경로.
- 스타일은 Tailwind 클래스만. CSS 파일·CSS-in-JS·인라인 `style` 을 추가하지 않는다.
- **색은 `styles/global.css` 의 토큰만 쓴다.** 다크 톤 고정이다(라이트 모드 · `dark:` 변형 없음).
  Tailwind 기본 팔레트(`neutral-*` · `emerald-*` · `white` · `black`)와 임의 값(`bg-[#…]`)을 화면에 직접 쓰지 않는다.
  | 쓰임 | 클래스 |
  | --- | --- |
  | 화면 바탕 / 올라온 면 / 프레임 바깥 | `bg-surface` / `bg-raised` / `bg-canvas` |
  | 본문 / 보조 글자 | `text-ink` / `text-ink-muted` |
  | 구분선 · 테두리 | `border-line` · `divide-line` |
  | 채움 강조(버튼 · 배지 · 선택 표시)와 그 위 글자 | `bg-accent` + `text-on-accent` |
  | 어두운 바탕 위 강조 글자 · 아이콘 | `text-accent-ink` |
  | 옅은 채움 강조(토스트 바탕)와 그 위 글자 | `bg-accent-soft` + `text-snow` |
  | 시즌 그림 전용 초록 · 흰색(양말 · 선물 · 트리 · 캐릭터 눈). 버튼 · 글자에 쓰지 않는다(예외: 홈 카드 사진 위 COMING SOON 딱지) | `fill-festive-pine` · `fill-festive-leaf` · `fill-snow` |
  | 시즌 장식(크리스마스 빨강). 크레딧 아이콘 · 충전 화면 장식 전용, 버튼 · 글자에 쓰지 않는다 | `fill-festive` · `bg-festive/15` |
  | 네컷 출력물 배경 · 장식 전용. 일반 화면에는 쓰지 않는다 | `photo-red` · `photo-gold` |
  | 밤하늘 바탕(루나의 장면을 꾸미는 배너). 화면 바탕으로 쓰지 않는다 | `bg-night` |
  | 크리스마스 트리 초록 바탕(키링 배너). 화면 바탕으로 쓰지 않는다 | `bg-pine` |
  | 주황빛 별 · 랜턴 불빛 · 전구 · 반짝임 장식. 버튼 · 글자에 쓰지 않는다 | `fill-ember` · `bg-ember/25` |
  키 컬러는 민트(`#4dffcc`) 하나다. `accent`(채움)와 `accent-ink`(어두운 바탕 위 글자)는 같은 값이고, 쓰임으로만 나눈다.
  **채움 위 글자는 반드시 `text-on-accent`(검정)** 다. 흰 글자(`text-ink` · `text-snow`)는 민트 위에서 읽히지 않는다.
  강조색은 화면에서 눈이 가야 하는 곳에만 쓴다. 넓은 면을 키 컬러로 칠하지 않는다.
  새 색이 필요하면 토큰을 추가하고(대비비를 주석에 적는다) 이 표에 한 줄 넣는다.
- 아이콘은 `lucide-react` 만 쓴다. 장식 아이콘에는 `aria-hidden`.
- 서식: 세미콜론 없음 · 작은따옴표 · 2칸 들여쓰기(Vite 템플릿과 벤더 코드에 맞춘 것).
- 화면이 80줄을 넘기 시작하면 `features/<domain>/components/` 로 쪼갠다. 한 번만 쓰는 것을 공용으로 올리지 않는다.

## 웹뷰 프레임

전체 화면 웹은 없다. 모든 화면은 `WebviewFrame`(최대 460px) 안에서만 그린다.

- **`position: fixed` 를 쓰지 않는다.** 데스크톱에서 프레임 밖으로 나간다. 프레임 기준 `absolute` 를 쓴다.
- 스크롤은 `Screen` 이 프레임 안에서 처리한다. `body` 를 스크롤시키지 않는다.
- 탭 바에 가려지는 하단 여백은 `--tab-bar-inset`(global.css) 하나로 관리한다. 화면마다 숫자를 새로 정하지 않는다.
- 1280px 이상에서는 로고 | 앱 | 캐릭터 3칸이다(옆 칸 비율 4:6). 왼쪽은 `components/layout/stage-brand.tsx`,
  오른쪽은 `stage-character.tsx` 에서만 다루고, 칸 비율과 앱 폭은 `webview-frame.tsx` 한 곳에서만 바꾼다.

## 정적 데이터

- 화면에 데이터 배열을 직접 적지 않는다. 한 도메인 전용이면 `features/<domain>/<name>-data.ts`,
  둘 이상이 쓰면 `src/data/<name>.ts` 에 두고 타입은 `src/types/` 에서 가져온다.
- 화면·컴포넌트는 `data` 의 배열과 조회 함수(`getCharacter(id)`)만 쓴다. 나중에 API 로 바뀌어도 고칠 곳이 이 경계 하나가 되게 한다.
- 다른 데이터를 가리킬 때는 객체를 복사하지 않고 id 로 참조한다(`ChatRoom.characterId`).

## 작업 레시피

**화면 추가** — `features/<domain>/<name>-screen.tsx` 를 만들고 `app/router.tsx` 에 경로 한 줄을 넣는다.
탭 바가 보여야 하면 `TabsLayout` 의 children, 아니면(채팅방 등) 그 밖에 둔다.

**알림(토스트)** — `toast.show('문구')`(`@/stores/toast`). 프레임 위쪽에 한 줄로 뜨고 3초 뒤 · 누르면 닫힌다.
화면마다 알림 UI 를 따로 만들지 않는다. 탭 화면(홈 · 채팅 · 내정보)의 제목 줄 오른쪽에는 `<CreditBadge />` 를 둔다.

**탭 추가** — `constants/tab-routes.ts` 에 한 줄 → `app/router.tsx` 의 `tabScreens` 와
`components/navigation/tab-bar.tsx` 의 `tabIcons` 에 한 줄씩. 빠뜨리면 타입 에러가 알려 준다.

## 리퀴드 글래스

GNB 는 [Liquid Glass UI](https://liquidglass.onemorethink.dev/llms.txt) 의 `GlassLens` 를 쓴다(WebGL2, 미지원·모션 축소 환경에서는 CSS 로 대체된다).

- 컴포넌트 추가는 **버전을 고정한** shadcn CLI 로만 한다. `@latest` 금지, 엔진·셰이더 재구현 금지.
  ```bash
  pnpm dlx shadcn@4.24.1 add https://liquidglass.onemorethink.dev/r/<component>.json
  ```
- 커스터마이즈는 문서에 있는 props 와 className 으로만 한다. 쓰기 전에 해당 컴포넌트 문서(`/docs/<name>.md`)를 읽는다.
- 유리는 **컨트롤에만** 쓴다. 패널·카드·화면 배경은 평범한 요소다.
- `tab-bar.tsx` 의 `GlassLens` 계약(컨테이너 `relative isolate` · border 금지 · 렌즈가 첫 자식 · 옵션 `role="tab"` ·
  선택 옵션 안의 `data-glass-highlight`)을 깨지 않는다.

## 충돌 줄이기

- 내 작업은 가능한 한 `features/<내 도메인>/` 안에서 끝낸다.
- 여럿이 건드리는 파일(`app/router.tsx` · `constants/tab-routes.ts` · `components/ui/index.ts` · `styles/global.css` · `package.json`)은
  **줄을 추가만** 한다. 기존 줄의 순서·서식을 바꾸지 않는다.
- 공용 컴포넌트(`components/ui`)의 props 를 바꿔야 하면 기존 사용처가 깨지지 않게 선택 prop 으로 추가한다.
- 이 문서의 규칙을 바꾸고 싶으면 코드로 먼저 어기지 말고 이 문서를 고치는 변경을 따로 올린다.
