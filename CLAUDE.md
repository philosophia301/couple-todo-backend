# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

LoveTodo 백엔드 — 커플을 위한 할일 관리 & 배틀 앱의 REST API 서버. Express.js, TypeScript, npm 기반.

프론트엔드 레포: `philosophia301/couple-todo-frontend`

## Commands

```bash
npm install         # 의존성 설치
npm run dev         # 개발 서버 (localhost:3001, tsx watch 핫리로드)
npm run build       # TypeScript 컴파일
npm start           # 프로덕션 서버 시작
```

테스트 프레임워크는 아직 설정되지 않음.

## Architecture

### API 엔드포인트

```
Express (port 3001)
├── GET    /api/health          — 헬스체크
├── GET    /api/todos           — 전체 할일 조회 (boy + girl)
├── POST   /api/todos/:list     — 할일 추가 (list: boy/girl)
├── PATCH  /api/todos/:list/:id — 완료 상태 토글
└── DELETE /api/todos/:list/:id — 할일 삭제
```

### 디렉토리 구조

```
src/
├── index.ts                — Express 앱 엔트리포인트 (CORS, JSON 파싱, 포트 3001)
├── types.ts                — TodoItemData, TodoStore 타입 정의
├── routes/todos.ts         — REST API 라우트 핸들러 + list 파라미터 검증
└── storage/json-store.ts   — JSON 파일 기반 영속 저장소 (data/todos.json)
```

### 핵심 타입

```typescript
interface TodoItemData { id: string; text: string; completed: boolean }
interface TodoStore { boyTodos: TodoItemData[]; girlTodos: TodoItemData[] }
```

### 데이터 저장

`data/todos.json` 파일에 영속 저장. `data/` 디렉토리는 존재하되 `todos.json`은 gitignore 처리.

### Docker

`Dockerfile` 포함. 프로덕션 빌드 후 `dist/index.js`로 실행.
