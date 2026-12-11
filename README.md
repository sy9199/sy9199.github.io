# 작업 보드

React와 TypeScript로 UI를 개발하는 시작 프로젝트입니다. 첫 화면에서 샘플 작업을 조회하고 작업 이름의 입력 검증과 항목 추가를 확인할 수 있습니다. 추가한 항목은 브라우저를 새로고침하면 초기화됩니다.

## 실행

Node.js 24와 npm이 필요합니다.

```sh
npm ci
npm run dev
```

로컬에서는 http://localhost:5173 을 엽니다. GitHub Codespaces에서는 개발 컨테이너가 `npm ci`를 실행합니다. 개발 서버를 실행한 뒤 **포트** 탭에서 5173 포트의 미리보기를 열 수 있습니다.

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
- `src/pages/`에 라우트에서 표시하는 페이지를 둡니다.
- `src/styles/`에 공통 CSS를 둡니다.
- `src/main.tsx`에서 라우터, Ant Design 테마와 한국어 설정, React Query를 구성합니다. `@/`는 `src/`를 가리킵니다.

샘플 데이터는 React Query 캐시에서 관리합니다. Axios는 의존성으로 설치되어 있으며, 샘플 화면은 브라우저 내부 데이터만 사용합니다.
