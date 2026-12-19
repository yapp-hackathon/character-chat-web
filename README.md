<div align="center">

# Character Chat <sub>(가칭)</sub>

**크리스마스를 혼자 보내는 사람을 위한 캐릭터 챗** <sub>(한 줄 소개 가안)</sub>

YAPP × goorm 2026 얍커톤 · 23팀 · 키워드 `크리스마스` `솔로`

[데모](#) · [발표 자료](#) <sub>(링크는 배포 뒤에 채운다)</sub>

</div>

> [!NOTE]
> 디자인과 문구가 확정되기 전의 **기본 틀**이다. `(가안)` · `(준비 중)` 으로 표시한 곳은 정해지는 대로 채운다.

## 미리보기

| 온보딩 | 홈 | 캐릭터 상세 | 채팅방 |
| :---: | :---: | :---: | :---: |
| _(준비 중)_ | _(준비 중)_ | _(준비 중)_ | _(준비 중)_ |

<sub>화면 캡처는 디자인이 확정되면 `docs/screenshots/` 에 넣고 이 표에 건다.</sub>

## 어떤 서비스인가요

- 취향을 고르면 맞는 캐릭터를 추천하고, 그 캐릭터와 **한 장면 속에서** 대화한다.
- 나눈 대화는 웹툰(또는 사진)으로 만들어 저장하고 공유할 수 있다. _(준비 중)_
- _(서비스 소개 문구는 확정되면 다듬는다)_

| 키워드 | 서비스의 어디에 있나 |
| --- | --- |
| 크리스마스 | _(확정되면 채운다)_ |
| 솔로 | _(확정되면 채운다)_ |

## 사용자 흐름

```mermaid
flowchart LR
  A[온보딩<br/>성별 · 취향 · 키워드] --> B[홈<br/>추천 · 카테고리 · 소식]
  B --> C[캐릭터 상세<br/>프로필 · 첫 장면]
  C --> D[채팅방<br/>첫 장면 → 대화]
  D --> E[웹툰화]
  E --> F[공유 · 저장]
  F --> G[결제 유도]

  classDef todo stroke-dasharray: 4 4
  class E,F,G todo
```

<sub>점선은 아직 만들지 않은 단계다.</sub>

## 화면별 현황

| 화면 | 경로 | 상태 | 하는 일 |
| --- | --- | :---: | --- |
| 온보딩 | `/onboarding` | ✅ | 성별 → 선호 취향 → 키워드 3단계. 답은 브라우저에 저장하고 홈 추천에 쓴다 |
| 홈 | `/` | ✅ | 추천 켬/끔, 카테고리 여러 개 선택, 소식 배너, 캐릭터 카드, 취향 다시 고르기 |
| 캐릭터 상세 | `/character/:characterId` | ✅ | 큰 사진, 이름 · 대화 수 · 태그, 소개, 프로필, 첫 장면 미리보기, 대화 시작 |
| 채팅 목록 | `/chat` | ✅ | 대화 중인 방 목록 |
| 채팅방 | `/chat/:roomId` | ✅ | 첫 장면 타이틀 카드, 해설 · 대사가 한 글자씩 나오는 대화, 표정 전환, 이어하기 · 처음부터 |
| 내정보 | `/my` | ✅ | 프로필, 크레딧, 가까운 캐릭터, 페르소나 |
| 웹툰화 | — | ⏳ | 대화 내역으로 웹툰(또는 사진) 만들기 |
| 공유 · 저장 | — | ⏳ | 만든 결과물 내보내기 |
| 결제 유도 | — | ⏳ | 크레딧 소모와 충전 안내 |

지금은 API 가 없다. 캐릭터 · 채팅 응답 · 배너는 전부 정적 데이터이고, 서버에서 올 값은 스켈레톤으로 로딩을 흉내 낸다.

## 기술 스택

| 구분 | 사용 |
| --- | --- |
| 빌드 · 언어 | Vite 8 · TypeScript |
| UI | React 19 · Tailwind CSS v4 · lucide-react |
| 라우팅 | React Router 8 |
| GNB | [Liquid Glass UI](https://liquidglass.onemorethink.dev) (shadcn 방식 복사본) |
| 린트 | oxlint |
| 패키지 매니저 | pnpm 권장 (npm · yarn · bun 도 같은 스크립트 이름으로 동작) |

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
  features/     화면과 그 화면 전용 코드 (onboarding · home · character · chat · my)
  components/   공용 UI · GNB · 웹뷰 프레임 · liquid-glass(벤더 코드)
  data/         둘 이상의 화면이 쓰는 정적 데이터와 조회 함수
  constants/    경로 · 탭 구성
  stores/       전역 상태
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
- 논의와 결정 기록: [docs/character-chat-flow.md](./docs/character-chat-flow.md)
- _(서비스 안에서의 AI 활용과 작업 과정 정리는 준비 중)_

## 팀

| 이름 | 역할 | 맡은 부분 |
| --- | --- | --- |
| [@kimdoyoung1110](https://github.com/kimdoyoung1110) | FE | 온보딩 · 홈 · 캐릭터 상세 |
| [@LESANF](https://github.com/LESANF) | FE | _(채워 주세요)_ |
| [@leeleeleeleejun](https://github.com/leeleeleeleejun) | FE | _(채워 주세요)_ |
| _(채워 주세요)_ | 디자인 | _(채워 주세요)_ |
