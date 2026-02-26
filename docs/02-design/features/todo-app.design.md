# Design: Todo App

**Feature ID**: todo-app
**Created**: 2026-02-26
**Updated**: 2026-02-26 (FSD 아키텍처 적용)
**Status**: In Design
**Level**: Dynamic (Next.js 15 + bkend.ai)
**Architecture**: Feature-Sliced Design (FSD)
**Plan Reference**: `docs/01-plan/features/todo-app.plan.md`

---

## 1. FSD Architecture Overview (FSD 아키텍처 개요)

Feature-Sliced Design은 코드를 **레이어(Layer) → 슬라이스(Slice) → 세그먼트(Segment)** 계층으로 구성한다.

### 1.1 레이어 규칙

```
app  →  widgets  →  features  →  entities  →  shared
  (상위 레이어는 하위 레이어만 import 가능, 역방향 불가)
```

| Layer | 역할 | 이 프로젝트에서 |
|-------|------|--------------|
| `app` | Next.js App Router 라우팅, 전역 설정 | 페이지, 레이아웃, 미들웨어 |
| `widgets` | 독립 UI 블록 (여러 feature 조합) | Header, TodoListWidget |
| `features` | 사용자 인터랙션 / 비즈니스 로직 | auth, todo-create, todo-edit, todo-delete, toggle-theme |
| `entities` | 비즈니스 엔티티 | todo, user |
| `shared` | 재사용 유틸 / UI | bkend 클라이언트, 토큰 유틸, 공통 UI |

### 1.2 세그먼트 구조 (각 slice 내부)

```
{slice}/
├── ui/       → UI 컴포넌트
├── model/    → 훅, 상태, 타입
├── api/      → API 호출 함수
└── index.ts  → Public API (외부 노출 명세)
```

---

## 2. Project Structure (FSD 프로젝트 구조)

```
todo-app/
├── app/                                  # [App Layer] Next.js 라우팅
│   ├── layout.tsx                        # Root layout (Providers 감싸기)
│   ├── page.tsx                          # 랜딩 페이지 (/)
│   ├── auth/
│   │   ├── login/page.tsx                # 로그인 페이지 (/auth/login)
│   │   └── signup/page.tsx               # 회원가입 페이지 (/auth/signup)
│   └── todos/
│       └── page.tsx                      # Todo 메인 페이지 (/todos)
│
├── widgets/                              # [Widget Layer] 독립 UI 블록
│   ├── header/
│   │   ├── ui/Header.tsx                 # 헤더 (ThemeToggle + 로그아웃)
│   │   └── index.ts
│   └── todo-list/
│       ├── ui/TodoListWidget.tsx          # TodoAddForm + TodoList 조합
│       └── index.ts
│
├── features/                             # [Feature Layer] 사용자 인터랙션
│   ├── auth/
│   │   ├── ui/
│   │   │   ├── LoginForm.tsx             # 로그인 폼
│   │   │   └── SignupForm.tsx            # 회원가입 폼
│   │   ├── model/
│   │   │   └── useAuth.ts                # 인증 상태 + 로그인/로그아웃 로직
│   │   ├── api/
│   │   │   └── auth.api.ts               # POST /auth/login, /signup, /logout
│   │   └── index.ts
│   ├── todo-create/
│   │   ├── ui/
│   │   │   └── TodoAddForm.tsx           # 새 Todo 입력 폼
│   │   ├── model/
│   │   │   └── useTodoCreate.ts          # useMutation (POST /todos)
│   │   └── index.ts
│   ├── todo-edit/
│   │   ├── ui/
│   │   │   └── TodoEditForm.tsx          # 인라인 수정 폼
│   │   ├── model/
│   │   │   └── useTodoEdit.ts            # useMutation (PATCH /todos/:id)
│   │   └── index.ts
│   ├── todo-delete/
│   │   ├── model/
│   │   │   └── useTodoDelete.ts          # useMutation (DELETE /todos/:id)
│   │   └── index.ts
│   └── toggle-theme/
│       ├── ui/
│       │   └── ThemeToggle.tsx           # 라이트/다크 전환 버튼
│       └── index.ts
│
├── entities/                             # [Entity Layer] 비즈니스 엔티티
│   ├── todo/
│   │   ├── ui/
│   │   │   └── TodoItem.tsx              # 개별 Todo 아이템 표시
│   │   ├── model/
│   │   │   ├── todo.types.ts             # Todo, CreateTodoInput 타입
│   │   │   └── useTodoList.ts            # useQuery (GET /todos)
│   │   ├── api/
│   │   │   └── todo.api.ts               # Todo API 호출 함수
│   │   └── index.ts
│   └── user/
│       ├── model/
│       │   └── user.types.ts             # User, AuthResponse 타입
│       └── index.ts
│
├── shared/                               # [Shared Layer] 공통 재사용
│   ├── api/
│   │   └── bkend.ts                      # bkend.ai 클라이언트 초기화
│   ├── auth/
│   │   └── token.ts                      # 토큰 set/get/remove 유틸
│   ├── lib/
│   │   └── queryClient.ts                # TanStack Query 클라이언트
│   ├── providers/
│   │   └── Providers.tsx                 # QueryClientProvider + ThemeProvider
│   └── ui/
│       └── Button.tsx                    # 공통 버튼 컴포넌트
│
├── middleware.ts                          # 인증 미들웨어 (Next.js)
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 2. DB Schema (bkend.ai 테이블 설계)

### 2.1 todos 테이블

```sql
Table: todos
─────────────────────────────────────────────────
id           UUID         PK, auto-generated
user_id      UUID         FK → users.id, NOT NULL
title        VARCHAR(255) NOT NULL
is_completed BOOLEAN      NOT NULL, DEFAULT false
created_at   TIMESTAMP    NOT NULL, DEFAULT now()
updated_at   TIMESTAMP    NOT NULL, DEFAULT now()
```

**제약 조건**:
- `title`: 빈 문자열 불가 (최소 1자)
- `user_id`: Row Level Security — 본인 데이터만 CRUD 가능

### 2.2 Row Level Security (RLS) 정책

```
SELECT: user_id = auth.uid()
INSERT: user_id = auth.uid()
UPDATE: user_id = auth.uid()
DELETE: user_id = auth.uid()
```

---

## 3. API Design (bkend.ai REST API)

### 3.1 인증 API

| Method | Endpoint | Description | Body |
|--------|----------|-------------|------|
| POST | `/auth/signup` | 회원가입 | `{ email, password }` |
| POST | `/auth/login` | 로그인 | `{ email, password }` |
| POST | `/auth/logout` | 로그아웃 | (header: Authorization) |

**로그인 응답 예시:**
```json
{
  "access_token": "eyJ...",
  "token_type": "Bearer",
  "user": { "id": "uuid", "email": "user@example.com" }
}
```

### 3.2 Todo API

> 모든 요청에 `Authorization: Bearer {access_token}` 헤더 필요

| Method | Endpoint | Description | Body / Params |
|--------|----------|-------------|---------------|
| GET | `/todos` | 내 Todo 목록 조회 | `?order=created_at.desc` |
| POST | `/todos` | Todo 생성 | `{ title }` |
| PATCH | `/todos/{id}` | Todo 수정 | `{ title?, is_completed? }` |
| DELETE | `/todos/{id}` | Todo 삭제 | - |

**Todo 목록 응답 예시:**
```json
[
  {
    "id": "uuid",
    "user_id": "uuid",
    "title": "할 일 1",
    "is_completed": false,
    "created_at": "2026-02-26T00:00:00Z",
    "updated_at": "2026-02-26T00:00:00Z"
  }
]
```

---

## 4. TypeScript Types (타입 정의 — FSD 위치)

```typescript
// entities/todo/model/todo.types.ts
export interface Todo {
  id: string;
  user_id: string;
  title: string;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTodoInput {
  title: string;
}

export interface UpdateTodoInput {
  title?: string;
  is_completed?: boolean;
}

// entities/user/model/user.types.ts
export interface User {
  id: string;
  email: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  user: User;
}
```

---

## 5. Component Architecture (컴포넌트 아키텍처 — FSD 레이어별)

### 5.1 레이어별 컴포넌트 구성

```
[app] todos/page.tsx
  └── [widget] <Header />                  ← widgets/header
      ├── [feature] <ThemeToggle />         ← features/toggle-theme
      └── [feature] useAuth().logout()      ← features/auth
  └── [widget] <TodoListWidget />           ← widgets/todo-list
      ├── [feature] <TodoAddForm />         ← features/todo-create
      │     └── useTodoCreate().createTodo()
      └── [entity] <TodoItem /> × N        ← entities/todo
            ├── 완료 체크박스   → useTodoEdit().toggleTodo()
            ├── [feature] <TodoEditForm />  ← features/todo-edit
            │     └── useTodoEdit().updateTodo()
            └── [feature] useTodoDelete().deleteTodo() ← features/todo-delete
```

### 5.2 Import 방향 규칙

```
app/todos/page.tsx
  import { TodoListWidget } from '@/widgets/todo-list'   ✅
  import { Header }         from '@/widgets/header'       ✅

widgets/todo-list/ui/TodoListWidget.tsx
  import { TodoAddForm }    from '@/features/todo-create' ✅
  import { TodoItem }       from '@/entities/todo'        ✅
  import { useTodoList }    from '@/entities/todo'        ✅

features/todo-create/model/useTodoCreate.ts
  import { todoApi }        from '@/entities/todo'        ✅
  import { getToken }       from '@/shared/auth/token'    ✅

entities/todo/api/todo.api.ts
  import { bkendClient }    from '@/shared/api/bkend'     ✅

# 역방향 import 금지 예시
shared → entities  ❌
entities → features ❌
features → widgets  ❌
```

### 5.3 주요 컴포넌트 Props

```typescript
// entities/todo/ui/TodoItem.tsx
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, currentState: boolean) => void;
  onDelete: (id: string) => void;
}

// features/todo-create/ui/TodoAddForm.tsx
interface TodoAddFormProps {
  onAdd: (input: CreateTodoInput) => void;
  isLoading?: boolean;
}

// features/todo-edit/ui/TodoEditForm.tsx
interface TodoEditFormProps {
  todo: Todo;
  onSave: (id: string, input: UpdateTodoInput) => void;
  onCancel: () => void;
}
```

---

## 6. Hooks Design (훅 설계 — FSD model 세그먼트)

### 6.1 entities/todo/model/useTodoList.ts

```typescript
// Todo 목록 조회 전용 (useQuery)
export function useTodoList() {
  return {
    todos: Todo[],
    isLoading: boolean,
    isError: boolean,
  }
}
// 쿼리 키: ['todos', userId]
```

### 6.2 features/todo-create/model/useTodoCreate.ts

```typescript
// Todo 생성 (useMutation)
export function useTodoCreate() {
  return {
    createTodo: (input: CreateTodoInput) => void,
    isCreating: boolean,
  }
  // 성공 시: ['todos', userId] invalidate
}
```

### 6.3 features/todo-edit/model/useTodoEdit.ts

```typescript
// Todo 수정 + 완료 토글 (useMutation)
export function useTodoEdit() {
  return {
    updateTodo: (id: string, input: UpdateTodoInput) => void,
    toggleTodo: (id: string, currentState: boolean) => void,
    isUpdating: boolean,
  }
  // 성공 시: ['todos', userId] invalidate
}
```

### 6.4 features/todo-delete/model/useTodoDelete.ts

```typescript
// Todo 삭제 (useMutation)
export function useTodoDelete() {
  return {
    deleteTodo: (id: string) => void,
    isDeleting: boolean,
  }
  // 성공 시: ['todos', userId] invalidate
}
```

### 6.5 features/auth/model/useAuth.ts

```typescript
// 인증 상태 + 로그인/로그아웃 (useMutation)
export function useAuth() {
  return {
    user: User | null,
    isAuthenticated: boolean,
    login: (email: string, password: string) => Promise<void>,
    signup: (email: string, password: string) => Promise<void>,
    logout: () => void,
  }
}
```

---

## 7. Authentication Flow (인증 플로우)

### 7.1 로그인 플로우

```
사용자 → /auth/login
  → LoginForm 폼 입력
  → POST /auth/login
  → 성공: access_token을 localStorage에 저장
  → /todos 로 리다이렉트

사용자 → /todos (비인증)
  → middleware.ts에서 토큰 확인
  → 토큰 없음 → /auth/login 리다이렉트
```

### 7.2 토큰 관리

```typescript
// shared/auth/token.ts  ← FSD: shared layer
const TOKEN_KEY = 'todo_access_token';

export const setToken = (token: string) =>
  localStorage.setItem(TOKEN_KEY, token);

export const getToken = () =>
  localStorage.getItem(TOKEN_KEY);

export const removeToken = () =>
  localStorage.removeItem(TOKEN_KEY);
```

### 7.3 미들웨어 보호 경로

```typescript
// middleware.ts  ← Next.js 루트 (app layer)
// 보호 경로: /todos/**
// 비인증 시: /auth/login 으로 리다이렉트
// 인증 시 /auth/* 접근: /todos 로 리다이렉트
export const config = {
  matcher: ['/todos/:path*', '/auth/:path*'],
};
```

---

## 8. Theme Design (테마 설계)

### 8.1 next-themes 설정

```typescript
// shared/providers/Providers.tsx  ← FSD: shared layer
import { ThemeProvider } from 'next-themes';

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </ThemeProvider>
  );
}
```

### 8.2 Tailwind 다크모드

- `tailwind.config.ts`: `darkMode: 'class'`
- 사용 패턴: `className="bg-white dark:bg-gray-900 text-black dark:text-white"`

### 8.3 ThemeToggle 컴포넌트

```typescript
// features/toggle-theme/ui/ThemeToggle.tsx  ← FSD: feature layer
// useTheme()로 현재 테마 읽기
// 버튼 클릭 시 light ↔ dark 토글
// 아이콘: 라이트 = ☀️, 다크 = 🌙
```

---

## 9. Error Handling (에러 처리)

| 상황 | 처리 방법 |
|------|---------|
| 로그인 실패 (잘못된 비밀번호) | 폼 아래 에러 메시지 표시 |
| 회원가입 실패 (이메일 중복) | 폼 아래 에러 메시지 표시 |
| Todo 생성 실패 | toast 알림 또는 인라인 에러 |
| 네트워크 오류 | React Query onError 콜백으로 토스트 표시 |
| 토큰 만료 | 자동 로그아웃 후 /auth/login 리다이렉트 |

---

## 10. Implementation Order (FSD 기반 구현 순서)

> FSD 원칙: **하위 레이어 → 상위 레이어** 순으로 구현

```
Step 1. 프로젝트 초기화
   npx create-next-app@latest todo-app --typescript --tailwind --app
   npm install @tanstack/react-query next-themes
   # tsconfig.json paths 설정: @/shared/*, @/entities/*, @/features/*, @/widgets/*

Step 2. bkend.ai 설정
   - 프로젝트 생성
   - todos 테이블 생성 (스키마 적용)
   - RLS 정책 설정

Step 3. [Shared Layer] 공통 기반
   - shared/api/bkend.ts         (bkend.ai 클라이언트)
   - shared/auth/token.ts        (토큰 set/get/remove)
   - shared/lib/queryClient.ts   (TanStack Query)
   - shared/providers/Providers.tsx (ThemeProvider + QueryClientProvider)
   - shared/ui/Button.tsx        (공통 버튼)
   - tailwind.config.ts          (darkMode: 'class')

Step 4. [Entity Layer] 비즈니스 엔티티
   - entities/user/model/user.types.ts
   - entities/todo/model/todo.types.ts
   - entities/todo/api/todo.api.ts
   - entities/todo/model/useTodoList.ts
   - entities/todo/ui/TodoItem.tsx
   - entities/todo/index.ts

Step 5. [Feature Layer] 인증
   - features/auth/api/auth.api.ts
   - features/auth/model/useAuth.ts
   - features/auth/ui/LoginForm.tsx
   - features/auth/ui/SignupForm.tsx
   - features/auth/index.ts

Step 6. [App Layer] 미들웨어 + 인증 페이지
   - middleware.ts
   - app/auth/login/page.tsx
   - app/auth/signup/page.tsx

Step 7. [Feature Layer] Todo 뮤테이션 + 테마
   - features/todo-create/model/useTodoCreate.ts
   - features/todo-create/ui/TodoAddForm.tsx
   - features/todo-edit/model/useTodoEdit.ts
   - features/todo-edit/ui/TodoEditForm.tsx
   - features/todo-delete/model/useTodoDelete.ts
   - features/toggle-theme/ui/ThemeToggle.tsx

Step 8. [Widget Layer] UI 블록 조합
   - widgets/header/ui/Header.tsx
   - widgets/todo-list/ui/TodoListWidget.tsx

Step 9. [App Layer] 페이지 조립
   - app/layout.tsx
   - app/todos/page.tsx
   - app/page.tsx (랜딩)

Step 10. 마무리
   - 반응형 UI 점검
   - 에러 상태 처리
   - 로딩 스켈레톤
```

---

## 11. Checklist (FSD 레이어별 체크리스트)

### [Shared] 공통 기반
- [ ] shared/api/bkend.ts — bkend.ai 클라이언트
- [ ] shared/auth/token.ts — 토큰 유틸
- [ ] shared/lib/queryClient.ts
- [ ] shared/providers/Providers.tsx
- [ ] tsconfig.json path alias 설정

### [Entities] 엔티티
- [ ] entities/todo/model/todo.types.ts
- [ ] entities/user/model/user.types.ts
- [ ] entities/todo/api/todo.api.ts
- [ ] entities/todo/model/useTodoList.ts
- [ ] entities/todo/ui/TodoItem.tsx
- [ ] 각 slice index.ts public API 정의

### [Features] 인증
- [ ] features/auth/api/auth.api.ts
- [ ] features/auth/model/useAuth.ts
- [ ] features/auth/ui/LoginForm.tsx
- [ ] features/auth/ui/SignupForm.tsx

### [Features] Todo 뮤테이션
- [ ] features/todo-create/model/useTodoCreate.ts
- [ ] features/todo-create/ui/TodoAddForm.tsx
- [ ] features/todo-edit/model/useTodoEdit.ts (수정 + 완료 토글)
- [ ] features/todo-edit/ui/TodoEditForm.tsx
- [ ] features/todo-delete/model/useTodoDelete.ts

### [Features] 테마
- [ ] features/toggle-theme/ui/ThemeToggle.tsx
- [ ] Tailwind dark: 클래스 전체 적용
- [ ] localStorage 유지 확인

### [Widgets] UI 블록
- [ ] widgets/header/ui/Header.tsx
- [ ] widgets/todo-list/ui/TodoListWidget.tsx

### [App] 페이지 + 미들웨어
- [ ] middleware.ts (인증 보호)
- [ ] app/auth/login/page.tsx
- [ ] app/auth/signup/page.tsx
- [ ] app/todos/page.tsx
- [ ] app/page.tsx (랜딩)

### UX
- [ ] 모바일 레이아웃 (< 640px)
- [ ] 로딩 스피너 / 스켈레톤
- [ ] 에러 메시지 표시

---

---

## 12. tsconfig.json Path Aliases

```json
{
  "compilerOptions": {
    "paths": {
      "@/shared/*": ["./shared/*"],
      "@/entities/*": ["./entities/*"],
      "@/features/*": ["./features/*"],
      "@/widgets/*": ["./widgets/*"],
      "@/app/*": ["./app/*"]
    }
  }
}
```

---

*Next Step: `/pdca do todo-app` — 구현 시작 가이드*
