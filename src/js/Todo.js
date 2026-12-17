export class Todo {
  #id;

  constructor({
    name,
    description,
    dueDate,
    priority,
    completed = false,
    id = crypto.randomUUID(),
  } = {}) {
    this.name = name;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    this.completed = completed;
    this.#id = id;
  }

  updateDetails({name, description, dueDate, priority}) {
    this.name = name;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
  }

  toggleCompleted() {
    this.completed = !this.completed;
  }

  get id() {
    return this.#id;
  }

  toJSON() {
    const todoData = {
      name: this.name,
      description: this.description,
      dueDate: this.dueDate,
      priority: this.priority,
      completed: this.completed,
      id: this.#id,
    };
    return todoData;
  }
 
  static fromData(todoData) {
    return new Todo(todoData);
  }

}
