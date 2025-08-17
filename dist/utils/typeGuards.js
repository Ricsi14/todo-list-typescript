"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isTextTodo = isTextTodo;
exports.isDatedTodo = isDatedTodo;
function isTextTodo(content) {
    return typeof content === "string";
}
function isDatedTodo(content) {
    return typeof content === "object" && content !== null && 'dueDate' in content;
}
