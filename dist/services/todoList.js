"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoList = void 0;
const logAddition_1 = require("../decorators/logAddition");
class TodoList {
    constructor() {
        this.items = new Map();
    }
    addItem(item) {
        this.items.set(item.id, item);
    }
    deleteItem(id) {
        return this.items.delete(id);
    }
    listItems() {
        return Array.from(this.items.values());
    }
    filterByCategory(category) {
        return this.listItems().filter(item => item.category === category);
    }
}
exports.TodoList = TodoList;
__decorate([
    logAddition_1.LogAddition
], TodoList.prototype, "addItem", null);
