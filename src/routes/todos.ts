import { Router, Request, Response, NextFunction } from "express";
import { loadTodos, saveTodos } from "../storage/json-store";
import { TodoItemData } from "../types";

const router = Router();

type ListParam = "boy" | "girl";

function validateList(req: Request, res: Response, next: NextFunction): void {
  const list = req.params.list;
  if (list !== "boy" && list !== "girl") {
    res.status(400).json({ error: "list must be 'boy' or 'girl'" });
    return;
  }
  next();
}

function getListKey(list: ListParam): "boyTodos" | "girlTodos" {
  return list === "boy" ? "boyTodos" : "girlTodos";
}

// GET /api/todos — 전체 할일 조회
router.get("/", (_req: Request, res: Response) => {
  const store = loadTodos();
  res.json(store);
});

// POST /api/todos/:list — 할일 추가
router.post("/:list", validateList, (req: Request, res: Response) => {
  const list = req.params.list as ListParam;
  const { text } = req.body;

  if (!text || typeof text !== "string" || text.trim().length === 0) {
    res.status(400).json({ error: "text is required" });
    return;
  }

  const store = loadTodos();
  const key = getListKey(list);
  const newTodo: TodoItemData = {
    id: `${list[0]}${Date.now()}`,
    text: text.trim(),
    completed: false,
  };
  store[key].push(newTodo);
  saveTodos(store);
  res.status(201).json(newTodo);
});

// PATCH /api/todos/:list/:id — 완료 상태 토글
router.patch("/:list/:id", validateList, (req: Request, res: Response) => {
  const list = req.params.list as ListParam;
  const { id } = req.params;

  const store = loadTodos();
  const key = getListKey(list);
  const todo = store[key].find((t) => t.id === id);

  if (!todo) {
    res.status(404).json({ error: "todo not found" });
    return;
  }

  todo.completed = !todo.completed;
  saveTodos(store);
  res.json(todo);
});

// DELETE /api/todos/:list/:id — 할일 삭제
router.delete("/:list/:id", validateList, (req: Request, res: Response) => {
  const list = req.params.list as ListParam;
  const { id } = req.params;

  const store = loadTodos();
  const key = getListKey(list);
  const index = store[key].findIndex((t) => t.id === id);

  if (index === -1) {
    res.status(404).json({ error: "todo not found" });
    return;
  }

  const [deleted] = store[key].splice(index, 1);
  saveTodos(store);
  res.json(deleted);
});

export default router;
