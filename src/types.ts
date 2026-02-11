export interface TodoItemData {
  id: string;
  text: string;
  completed: boolean;
}

export interface TodoStore {
  boyTodos: TodoItemData[];
  girlTodos: TodoItemData[];
}
