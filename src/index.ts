import { TodoList } from "./services/todoList";
import { TodoItem } from "./models/todoItem";
import { TodoContent, isTextTodo, isDatedTodo } from "./utils/typeGuards";

const todoList = new TodoList<TodoContent>();

// Szöveges feladat
todoList.addItem(new TodoItem(1, "Kávét venni", "bevásárlás"));

// Dátummal ellátott feladat
todoList.addItem(
  new TodoItem(2, { message: "Vizsgára tanulás", dueDate: new Date("2025-08-20") }, "tanulás")
);

// Listázás típusellenőrzéssel
for (const item of todoList.listItems()) {
  if (isTextTodo(item.content)) {
    console.log(`Szöveges feladat: ${item.content}`);
  } else if (isDatedTodo(item.content)) {
    console.log(`Határidős feladat: ${item.content.message}, határidő: ${item.content.dueDate}`);
  }
}

// Kategória szűrés
console.log("Tanulás kategória:", todoList.filterByCategory("tanulás"));
