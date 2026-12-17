import { Todo } from "./Todo.js";

export class Project {
  #id;
  #todosList = [];

  constructor({name, todos = [], id = crypto.randomUUID()} = {}) {
    this.name = name;
    this.#todosList = todos;
    this.#id = id;
  }

  addTodo(todo) {
    this.#todosList.push(todo);
    return true;
  }

  removeTodo(id) {
    const index = this.#todosList.findIndex((todo) => todo.id === id);
    
    if (index === -1) {
      return false;
    } else {
      this.#todosList.splice(index, 1);
      return true;
    }
  }

  getTodoById(id) {
    const todo = this.#todosList.find((todo) => todo.id === id);
    return todo;
  }

  get id() {
    return this.#id;
  }

  get todosList() {
    return [...this.#todosList];
  }

  toJSON() {
    const toData = {
      name: this.name,
      id: this.#id,
      todos: [...this.#todosList],
    };
    return toData;
  }

  static fromData(projectData) {
    const restoredTodos = projectData.todos.map((todo) => {
      return Todo.fromData(todo);
    });

    return new Project({
      name: projectData.name,
      id: projectData.id,
      todos: restoredTodos,
    });
  }

}