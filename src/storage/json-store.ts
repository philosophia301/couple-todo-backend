import fs from "fs";
import path from "path";
import { TodoStore } from "../types";

const DATA_DIR = path.join(__dirname, "../../data");
const DATA_FILE = path.join(DATA_DIR, "todos.json");

const SEED_DATA: TodoStore = {
  boyTodos: [
    { id: "b1", text: "아침 운동하기", completed: true },
    { id: "b2", text: "장보기", completed: false },
    { id: "b3", text: "설거지하기", completed: false },
    { id: "b4", text: "이력서 수정하기", completed: true },
  ],
  girlTodos: [
    { id: "g1", text: "빨래 돌리기", completed: true },
    { id: "g2", text: "요가 수업 참석", completed: true },
    { id: "g3", text: "저녁 메뉴 정하기", completed: true },
    { id: "g4", text: "책 30분 읽기", completed: false },
    { id: "g5", text: "친구 생일 선물 사기", completed: false },
  ],
};

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

export function loadTodos(): TodoStore {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    saveTodos(SEED_DATA);
    return SEED_DATA;
  }
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw) as TodoStore;
}

export function saveTodos(store: TodoStore): void {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
}
