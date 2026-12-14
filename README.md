# Minseo Kim Portfolio

현대모비스 MNAe에서 MES Administrator로 일하며 만든 생산라인 도구와, Windows 데스크톱 앱 및 웹 개발 프로젝트를 소개하는 개인 포트폴리오입니다. Next.js App Router, React, TypeScript, CSS로 구성했습니다.

## 프로젝트

| 프로젝트 | 소개 |
| --- | --- |
| NG Message Monitoring | 배터리 생산라인의 NG 메시지를 중복 제거하고, 라인별로 정리해 순차 갱신하는 MES 대시보드입니다. |
| WindowWise | SQLite로 클립보드 기록을 관리하고, 다운로드 정리와 파일 공유를 지원하는 C#·WPF 앱입니다. |
| Coturial | 프로그래밍 튜토리얼 탐색과 커뮤니티 Q&A를 제공하는 웹 서비스입니다. |
| SAM | Stony Brook University의 수업 및 학위 요건 관리를 위한 대시보드입니다. |
| Spikformer | 스파이킹 신경망을 활용한 컴퓨터 비전 실험입니다. |

## 실행 명령

저장소 루트에서 의존성을 설치하고 개발 서버를 실행합니다. Node.js 24와 npm으로 확인했습니다.

```powershell
npm ci
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

```powershell
npm run build
npm run typecheck
```

`npm run build`는 정적 사이트를 `out/`에 생성합니다. `npm run typecheck`는 TypeScript 타입을 검사합니다. 새 체크아웃에서는 빌드를 먼저 실행하면 Next.js가 필요한 타입 파일을 생성합니다.

## 주요 코드

| 파일 | 역할 |
| --- | --- |
| [app/page.tsx](app/page.tsx) | About Me와 연락처를 표시하고, 프로젝트 데이터로 설명·기여 내용·스택·스크린샷을 렌더링합니다. |
| [app/projects.ts](app/projects.ts) | 프로젝트 순서와 소개, 직접 구현한 내용, 이미지, 스택 로고 경로를 관리합니다. |
| [app/portfolio-intro.tsx](app/portfolio-intro.tsx) | 첫 방문 인트로를 재생하고, 진행 바가 끝나면 Continue 버튼을 표시합니다. |
| [app/intro-scene.ts](app/intro-scene.ts) | Canvas에서 검객의 세 자세, 검광과 건물을 그립니다. 검광이 통과하는 위치에 맞춰 `Min`, `seo`, `Kim`이 드러납니다. |
| [app/scroll-effects.tsx](app/scroll-effects.tsx) | 스크롤 진행 표시와 프로젝트 등장 상태를 관리합니다. 화면 밖으로 나갔다 돌아오면 설명과 스택이 다시 함께 올라옵니다. |
| [app/globals.css](app/globals.css) | 반응형 레이아웃, 원본 비율을 유지하는 썸네일, 등장 모션을 정의합니다. |
| [next.config.ts](next.config.ts) | 정적 내보내기와 로컬 개발 서버 설정을 관리합니다. |

## 프로젝트 추가 및 수정

1. 스크린샷 원본을 `assets/projects/`에 넣습니다.
2. [app/projects.ts](app/projects.ts)의 `projects`에 고유한 `id`, 소개, 기여 내용, 스택과 이미지 대체 텍스트를 추가합니다. 배열의 순서대로 화면에 표시됩니다.
3. 새 기술 아이콘이 필요하면 `public/technology/`에 파일을 추가하고 `technologyLogos`에 등록합니다.
4. `npm run build`와 `npm run typecheck`를 실행합니다.

