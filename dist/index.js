"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const todoList_1 = require("./services/todoList");
const todoItem_1 = require("./models/todoItem");
const typeGuards_1 = require("./utils/typeGuards");
const todoList = new todoList_1.TodoList();
// Szöveges feladat
todoList.addItem(new todoItem_1.TodoItem(1, "Kávét venni", "bevásárlás"));
// Dátummal ellátott feladat
todoList.addItem(new todoItem_1.TodoItem(2, { message: "Vizsgára tanulás", dueDate: new Date("2025-08-20") }, "tanulás"));
// Listázás típusellenőrzéssel
for (const item of todoList.listItems()) {
    if ((0, typeGuards_1.isTextTodo)(item.content)) {
        console.log(`Szöveges feladat: ${item.content}`);
    }
    else if ((0, typeGuards_1.isDatedTodo)(item.content)) {
        console.log(`Határidős feladat: ${item.content.message}, határidő: ${item.content.dueDate}`);
    }
}
// Kategória szűrés
console.log("Tanulás kategória:", todoList.filterByCategory("tanulás"));
