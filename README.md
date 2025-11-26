# Sialog - Velog 스타일 개인 블로그 프로젝트

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

**Sialog**는 Next.js, TypeScript, Tailwind CSS를 사용하여 개발 중인 Velog 스타일의 개인 기술 블로그입니다. 깔끔한 UI와 마크다운 에디터를 통해 개발자들이 자신의 지식과 경험을 기록하고 공유하는 데 최적화된 환경을 제공하는 것을 목표로 합니다.

## 🚀 주요 기능

- **글 목록**: 작성된 포스트들을 카드 형태로 보여주는 메인 페이지
- **글 상세**: 마크다운으로 작성된 글을 HTML로 렌더링하여 보여주는 상세 페이지
- **글 작성/수정**: 실시간 미리보기를 지원하는 마크다운 에디터 페이지
- **관리자**: 포스트를 숨기거나 복구하는 등 콘텐츠를 관리할 수 있는 페이지
- **반응형 디자인**: 데스크톱, 태블릿, 모바일 등 다양한 디바이스 지원

## 🛠️ 기술 스택

### 프론트엔드
- **Framework**: Next.js (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Markdown**: `@uiw/react-md-editor`, `react-markdown`
- **State Management**: React Hooks (useState, useEffect)

### 백엔드 (예정)
- **Framework**: Django
- **Database**: MariaDB

## 🏁 시작하기

프로젝트를 로컬 환경에서 실행하려면 다음 단계를 따르세요.

1.  **저장소 복제**
    ```bash
    git clone https://github.com/pudhy070/Sialog.git
    cd sialog
    ```

2.  **의존성 설치**
    ```bash
    npm install
    ```

3.  **개발 서버 실행**
    ```bash
    npm run dev
    ```

4.  브라우저에서 `http://localhost:3000`으로 접속하여 확인합니다.

---

## 📝 개발 계획서

### Phase 1: 프론트엔드 기반 구축 (완료)
- [x] Next.js, TypeScript, Tailwind CSS 프로젝트 생성
- [x] App Router 기반의 페이지 라우팅 구조 설계 (`/`, `/posts/[slug]`, `/write`, `/admin`)
- [x] 기본 폴더 구조 스캐폴딩 (`components`, `lib`, `types`)
- [x] 핵심 컴포넌트 생성 (Header, PostCard, MarkdownEditor)
- [x] 더미 데이터를 활용한 API 모듈(`lib/api.ts`) 구현
- [x] 페이지별 기본 UI 및 기능 구현 완료

### Phase 2: UI/UX 고도화 (진행 중)
- [x] Velog 스타일 테마 적용 (색상, 폰트, 레이아웃)
- [ ] 글 상세 페이지 UI/UX 개선 (목차, 태그, 프로필 영역 추가)
- [ ] 글 작성 페이지 기능 보강 (제목 입력, 태그 입력, 발행 옵션)
- [ ] 반응형 디자인 디테일 개선
- [ ] 다크 모드 기능 추가

### Phase 3: 백엔드 개발 및 API 연동
- [ ] Django를 사용한 백엔드 프로젝트 구성
- [ ] 데이터베이스 모델링 (User, Post, Tag, Series, Comment)
- [ ] RESTful API 엔드포인트 구현 (글 CRUD, 인증, 태그/시리즈 등)
- [ ] 프론트엔드의 더미 API를 실제 백엔드 API로 교체
- [ ] 사용자 인증(로그인/회원가입) 기능 구현

### Phase 4: 핵심 기능 완성
- [ ] 글 작성/수정 기능 완성 (백엔드 연동)
- [ ] 관리자 페이지 기능 완성 (글 숨김/복구 API 연동)
- [ ] 태그 및 시리즈별 포스트 필터링 기능 구현
- [ ] 댓글(Comment) 기능 구현
- [ ] 검색 기능 구현

### Phase 5: 배포 및 유지보수
- [ ] 프론트엔드(Vercel), 백엔드(클라우드 서비스) 배포
- [ ] CI/CD 파이프라인 구축
- [ ] 사용자 피드백 반영 및 버그 수정
