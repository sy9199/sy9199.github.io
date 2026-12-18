mfh 으# 연금관리시스템 UI

첫 화면은 [평가 및 관리](http://localhost:5173/)입니다. 플랜과 평가 조건을 조회하고 표의 행을 선택해 샘플 작업을 실행할 수 있습니다. [작업 목록](http://localhost:5173/tasks)에서 기존 마크업 예제를 확인하세요. 샘플 데이터는 새로고침하면 초기화됩니다.

## 실행

Node.js 24와 npm이 필요합니다.

```sh
npm ci
npm run dev
```

로컬에서는 http://localhost:5173 을 엽니다. GitHub Codespaces에서는 개발 컨테이너가 `npm ci`를 실행합니다. 개발 서버를 실행한 뒤 **포트** 탭에서 5173 포트의 미리보기를 열 수 있습니다.

## iPad에서 실행

iPad 터미널에서 프로젝트 루트로 이동한 뒤 처음 한 번만 실행합니다.

```sh
npm run setup:ipad
```

이 명령은 `--ignore-scripts` 옵션으로 설치 스크립트를 건너뛰고 Webpack 관련 패키지를 개발 의존성에 추가합니다. 실행하면 `package.json`과 `package-lock.json`이 변경될 수 있습니다.

개발할 때는 아래 명령을 실행하고 http://127.0.0.1:5173 을 엽니다.

```sh
npm run dev:ipad
```

빌드 결과를 확인하려면 개발 서버를 Ctrl+C로 종료한 뒤 아래 두 명령을 순서대로 실행합니다.

```sh
npm run build:ipad
npm run preview:ipad
```

미리보기는 Python 3의 `python` 명령으로 `dist-ipad/`를 제공합니다. http://127.0.0.1:8080 에서 확인하세요. [마크업](http://127.0.0.1:8080/markup)과 [폼 예시](http://127.0.0.1:8080/markup/form)도 직접 열거나 새로고침할 수 있습니다.

## 검증과 빌드 미리보기

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

빌드 결과는 `dist/`에 생성됩니다. 미리보기는 로컬의 http://localhost:4173 또는 Codespaces의 4173 포트에서 실행됩니다.

## 폴더 구성

- `src/components/`에 공통 레이아웃과 재사용 컴포넌트를 둡니다.
- `src/pages/`에 업무·마크업 페이지를 둡니다. 홈은 `evaluations/EvaluationPage.tsx`, 작업 목록은 `TaskPage.tsx`입니다.
- `src/routes/workspace.ts`의 메뉴에 페이지를 등록하면 `AppRoutes.tsx`의 `MainLayout` 하위 경로와 왼쪽 메뉴, 헤더 검색 및 열린 탭에 함께 반영됩니다. `/guide/*` 하위 경로는 `src/guide/GuideRoutes.tsx`에서 관리합니다.
- `src/styles/`에 공통 CSS를 둡니다. 업무 화면을 추가할 때는 [스타일 가이드](docs/STYLE_GUIDE.md)와 [공통 CSS 실행 예제](http://localhost:5173/guide/antd/custom-style#dashboard)를 참고하세요.
- `src/main.tsx`에서 BrowserRouter, [Ant Design 공통 테마](src/theme/antdTheme.ts)와 한국어 설정, React Query를 구성합니다. `@/`는 `src/`를 가리킵니다.

작업 보드에서 [급여 등록/수정](http://localhost:5173/benefits)을 선택하면 단수제 등록 창이 열립니다. 닫으면 급여설계 목록에서 수정할 행을 선택할 수 있습니다. 급여 예시 데이터는 탭을 닫거나 새로고침하면 초기화됩니다.

작업 목록의 샘플 데이터는 React Query 캐시에서 관리합니다. Axios는 의존성으로 설치되어 있으며, 샘플 화면은 브라우저 내부 데이터만 사용합니다.

## 개발 가이드

`npm run dev` 실행 후 [가이드 홈](http://localhost:5173/guide)을 열거나 왼쪽 메뉴 하단의 **개발 가이드**를 선택해 새 창에서 엽니다. Codespaces에서는 5173 포트 미리보기 주소 뒤에 `/guide`를 붙여도 됩니다.

- `src/guide/layouts/`는 가이드 전용 레이아웃과 스타일, `src/guide/shared/`는 목차와 실행 예제, 코드 복사, API 표 등 공통 UI를 관리합니다.
- [Ant Design](http://localhost:5173/guide/antd/overview) 7개 주제, [Components](http://localhost:5173/guide/components/select) 6개, [Native Components](http://localhost:5173/guide/native/input) 5개, [TypeScript](http://localhost:5173/guide/typescript/javascript-vs-typescript) 13개 주제를 제공합니다.
- [Icon](http://localhost:5173/guide/components/icon)에서 커스텀 SVG의 이름, 색상, 크기와 Ant Design 버튼 적용 예제를 확인할 수 있습니다.
- 입력 컴포넌트에서 **Basic**은 `antd` 직접 사용, **Styling**은 토큰과 CSS 변경, **Custom**은 공통 업무 규칙을 구현한 예제입니다. [Checkbox 확장 예제](http://localhost:5173/guide/components/checkbox#custom)에서 부모 코드, 컴포넌트 TSX와 CSS Module을 각각 복사할 수 있습니다.
- `src/guide/native/examples/`에는 React와 HTML, CSS Modules로 만든 학습용 예제가 있습니다. 필요한 TSX와 **스타일 소스**의 `Native.module.css`를 같은 폴더에 복사하세요. [Select](http://localhost:5173/guide/native/select)는 HTML 기본 선택과 커스텀 콤보박스의 TSX를 각각 제공합니다.
- 예제 아래 **소스 코드**를 펼치면 실행 중인 TSX 파일의 원문을 복사할 수 있습니다. TypeScript 가이드에서는 같은 이름의 JSX와 TSX를 나란히 비교합니다. 코드 복사는 HTTPS 또는 localhost와 클립보드 권한이 필요합니다.
- 각 영역의 메뉴는 `src/guide/` 아래 `antd/topics.ts`, `components/topics.ts`, `native/topics.ts`, `typescript/topics.tsx`에서 관리합니다. `catalog.ts`의 통합 목록을 메뉴와 라우터가 함께 사용합니다.
- 컴포넌트 추가 방법은 [공통 컴포넌트 문서](docs/COMPONENTS.md), 단계별 결과와 실기기 확인 범위는 [작업 현황](docs/TODO.md)에 기록했습니다.

가이드에서는 샘플 데이터만 사용합니다. BrowserRouter를 사용하므로 정적 서버에 배포하려면 업무 경로 또는 `/guide/*`로 직접 요청했을 때 앱의 `index.html`을 반환하도록 설정해야 합니다.
