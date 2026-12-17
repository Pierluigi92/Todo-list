import { Todo } from "./Todo.js";
import { Project } from "./Project.js";
import { format, addDays, isThisWeek, parseISO, isValid } from "date-fns";

export class AppController {
  #projects = [];
  activeProjectId;

  constructor({projects, activeProjectId, currentView = "project"} = {}) {
    this.currentView = currentView;

    if (projects) {
      this.#projects = projects;
      this.activeProjectId = activeProjectId;
    }

    else {
      this.createProject("Study");
    }
  }
    
  createProject(name) {
    const project = new Project({name});
    this.#projects.push(project);

    if (this.#projects.length === 1) {
      this.activeProjectId = project.id;
    }
    return project;
  }

  selectProject(id) {
    const selectedProject = this.#projects.find(project => id === project.id);

    if (selectedProject) {
      this.activeProjectId = selectedProject.id;
      this.currentView = "project";
      return true;
    } 
    
    else {
      return false;
    }
  }

  removeProject(id) {
    const index = this.#projects.findIndex((project) => project.id === id);

    if(index === -1) {
      return false;
    } 
    
    else {
      this.#projects.splice(index, 1);
    } 

    this.activeProjectId = null;

    if (id === this.activeProjectId) {
      this.activeProjectId = this.#projects[0].id;
    }
    return true;
  }

  getActiveProject() {
    return this.#projects.find(project => project.id === this.activeProjectId);
  }

  getProjectByTodoId(todoId) {
    return this.#projects.find(project => project.getTodoById(todoId));
  }

  setView(view) {
    this.currentView = view;
  }

  getAllTodos() {
    return this.#projects.flatMap(project => project.todosList);
  }

  getTodayTodos() {
    const allTodos = this.getAllTodos();
    const today = format(new Date(), "yyyy-MM-dd");

    return allTodos.filter(todo => todo.dueDate === today);
  }

  getTomorrowTodos() {
    const allTodos = this.getAllTodos();
    const tomorrow = format(addDays(new Date(), 1), "yyyy-MM-dd");

    return allTodos.filter(todo => todo.dueDate === tomorrow)
  }

  getWeekTodos() {
    const allTodos = this.getAllTodos();

    return allTodos.filter(todo => {
      if (!todo.dueDate) {
        return false;
      }

      const dueDate = parseISO(todo.dueDate);

      if (!isValid(dueDate)) {
        return false;
      }

      return isThisWeek(dueDate, {weekStartsOn: 1});
    });
  }

  addTodoToActiveProject(todoData) {
    const activeProject = this.getActiveProject();

    if (!activeProject) {
      return false;
    } 
    
    const {
      name,
      description,
      dueDate,
      priority,
      completed 
    } = todoData;

    const todo = new Todo({
      name,
      description,
      dueDate,
      priority,
      completed
    });

    activeProject.addTodo(todo);
    return todo;      
  }

  get projects() {
    return [...this.#projects];
  }

  toJSON() {
    const appData = {
      projects: [...this.#projects],
      activeProjectId: this.activeProjectId,
      currentView: this.currentView,
    };
    return appData;
  }

  static fromData(appData) {
    const restoredProjects = appData.projects.map((project) => {
      return Project.fromData(project);
    });

    return new AppController({
      projects: restoredProjects,
      activeProjectId: appData.activeProjectId,
      currentView: appData.currentView,
    });
  }

}