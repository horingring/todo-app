# Plan: Todo App

**Feature ID**: todo-app
**Created**: 2026-02-26
**Status**: In Planning
**Level**: Dynamic (Next.js + bkend.ai)

---

## 1. Overview (개요)

이메일/비밀번호 인증을 통해 개인화된 Todo를 관리하는 풀스택 웹 앱.
라이트/다크모드를 지원하며, bkend.ai를 백엔드로 사용해 DB에 데이터를 저장하고 Vercel에 배포한다.

---

## 2. Goals (목표)

### 2.1 Primary Goals
- [ ] 사용자 인증 (회원가입 / 로그인 / 로그아웃)
- [ ] Todo CRUD (생성 / 조회 / 수정 / 삭제)
- [ ] Todo 완료 상태 토글
- [ ] 라이트/다크모드 전환

### 2.2 Out of Scope
- 카테고리/태그 분류
- 마감일/우선순위
- 팀 공유 / 실시간 협업
- 알림/푸시 기능

---

## 3. User Stories (사용자 스토리)

### 인증
- **US-01**: 사용자로서 이메일과 비밀번호로 회원가입할 수 있다
- **US-02**: 사용자로서 이메일과 비밀번호로 로그인할 수 있다
- **US-03**: 사용자로서 로그아웃할 수 있다
- **US-04**: 로그인하지 않은 사용자는 Todo 페이지에 접근할 수 없다

### Todo 관리
- **US-05**: 로그인한 사용자로서 새 Todo를 생성할 수 있다
- **US-06**: 로그인한 사용자로서 내 Todo 목록을 볼 수 있다
- **US-07**: 로그인한 사용자로서 Todo 내용을 수정할 수 있다
- **US-08**: 로그인한 사용자로서 Todo를 완료/미완료로 토글할 수 있다
- **US-09**: 로그인한 사용자로서 Todo를 삭제할 수 있다

### 테마
- **US-10**: 사용자로서 라이트모드와 다크모드를 전환할 수 있다
- **US-11**: 선택한 테마는 새로고침 후에도 유지된다

---

## 4. Requirements (요구사항)

### 4.1 Functional Requirements

| ID | 요구사항 | 우선순위 |
|----|---------|---------|
| FR-01 | 이메일/비밀번호 회원가입 | High |
| FR-02 | 이메일/비밀번호 로그인 | High |
| FR-03 | 로그아웃 | High |
| FR-04 | 인증되지 않은 접근 차단 (리다이렉트) | High |
| FR-05 | Todo 생성 (제목 필수) | High |
| FR-06 | Todo 목록 조회 (본인 것만) | High |
| FR-07 | Todo 내용 수정 | High |
| FR-08 | Todo 완료 상태 토글 | High |
| FR-09 | Todo 삭제 | High |
| FR-10 | 라이트/다크모드 전환 버튼 | Medium |
| FR-11 | 테마 설정 localStorage 유지 | Medium |

### 4.2 Non-Functional Requirements

| ID | 요구사항 | 기준 |
|----|---------|------|
| NFR-01 | 페이지 로딩 속도 | LCP < 2.5s |
| NFR-02 | API 응답 시간 | < 500ms |
| NFR-03 | 보안 | JWT 인증, HTTPS, XSS 방지 |
| NFR-04 | 반응형 UI | 모바일/데스크톱 대응 |

---

## 5. Tech Stack (기술 스택)

| Layer | Technology | Reason |
|-------|-----------|--------|
| Frontend | Next.js 15 (App Router) | SSR + 최신 React, Vercel 최적화 |
| Language | TypeScript | 타입 안전성 |
| Styling | Tailwind CSS v4 | 빠른 개발, 다크모드 지원 (`dark:` 클래스) |
| Backend/DB | bkend.ai | 인증·DB·API 통합, 별도 서버 불필요 |
| State | React Query (TanStack Query v5) | 서버 상태 캐싱 및 동기화 |
| Theme | next-themes | SSR-safe 다크모드 |
| Deployment | Vercel | Next.js 최적화 배포 |

---

## 6. Data Model (데이터 모델 초안)

### Users (bkend.ai 기본 제공)
`id`, `email`, `password_hash`, `created_at`

### Todos
| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Primary key |
| user_id | UUID | FK → Users (Row Level Security) |
| title | String (255) | 할 일 제목 (필수) |
| is_completed | Boolean | 완료 여부 (default: false) |
| created_at | DateTime | 생성 시각 |
| updated_at | DateTime | 수정 시각 |

---

## 7. Page Structure (페이지 구조)

```
/                   → 랜딩 (로그인/회원가입 버튼)
/auth/login         → 로그인 폼
/auth/signup        → 회원가입 폼
/todos              → Todo 메인 (인증 필요)
```

---

## 8. UI 스케치

```
┌─────────────────────────────────────┐
│  Todo App              [☀/🌙] [로그아웃] │
├─────────────────────────────────────┤
│  [새 할 일 입력...        ] [추가]    │
├─────────────────────────────────────┤
│  [ ] 할 일 1              [수정][삭제] │
│  [x] 할 일 2 (완료)       [수정][삭제] │
│  [ ] 할 일 3              [수정][삭제] │
└─────────────────────────────────────┘
```

---

## 9. Implementation Phases (구현 단계)

### Phase 1 — 기반 구축
1. Next.js 15 + TypeScript + Tailwind 프로젝트 초기화
2. bkend.ai 프로젝트 생성 및 DB 스키마 설정
3. next-themes 다크모드 설정

### Phase 2 — 인증
4. 회원가입 폼 + API 연동
5. 로그인 폼 + JWT 처리
6. 로그아웃 + 인증 미들웨어

### Phase 3 — Todo Core
7. Todo 목록 조회 (React Query)
8. Todo 생성
9. Todo 수정 (인라인 편집)
10. Todo 완료 토글
11. Todo 삭제

### Phase 4 — 마무리
12. 반응형 UI 완성
13. 에러 핸들링 및 로딩 상태
14. Vercel 배포

---

## 10. Success Criteria (완료 기준)

- [ ] 모든 User Story (US-01 ~ US-11) 구현 완료
- [ ] Gap Analysis Match Rate >= 90%
- [ ] 인증 미들웨어 정상 동작 (비인증 접근 차단)
- [ ] 다크모드 전환 및 새로고침 후 유지 확인
- [ ] Vercel 배포 완료

---

*Next Step: `/pdca design todo-app` — 상세 설계 문서 작성*
