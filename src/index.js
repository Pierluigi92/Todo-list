import "./styles/main.css";
import { AppController } from "./js/AppController.js"
import { renderProjects,
    renderTodos,
    btnNewProject,
    projectNameInput,
    projectsContainer,
    todosContainer,
    showProjectForm,
    hiddenProjectForm,
    todoForm,
    showTodoForm,
    hiddenTodoForm,
    updateViewNavigation
} from "./js/view.js";
import { Todo } from './js/Todo.js';
import { save, load } from "./js/storage.js";
import { 
  createIcons, 
  Inbox, 
  Sun, 
  Sunrise, 
  CalendarDays, 
  CirclePlus, 
  FolderPlus, 
  Trash2
} from 'lucide';
import { format, addDays } from 'date-fns';
createIcons({
  icons: { Inbox, Sun, Sunrise, CalendarDays, CirclePlus, FolderPlus, Trash2}
});

const savedData = load();
const app = savedData ? AppController.fromData(savedData) : new AppController();

const getDynamicDate = (daysToAdd = 0) => {
    return format(addDays(new Date(), daysToAdd), 'yyyy-MM-dd');
};

if (!savedData) {
    app.addTodoToActiveProject({
        name: 'Review closures and scope',
        description: 'Create small examples using inner functions to understand which variables remain accessible after the outer function has executed.',
        dueDate: getDynamicDate(1),
        priority: 'High'
    });

    app.addTodoToActiveProject({
        name: 'Complete the exercises on ES6 modules',
        description: 'Separate the code into files, use import and export, and verify that the app works via the development server.',
        dueDate: getDynamicDate(5),
        priority: 'Medium'
    });

    app.addTodoToActiveProject({
        name: 'Read the date-fns documentation',
        description: 'Try out `format`, `addDays`, and `isThisWeek` using sample dates for the Todo List.',
        dueDate: getDynamicDate(0),
        priority: 'Low'
    });
}



function updateScreen() {
    let todosView;

    if (app.currentView === "all") {
        todosView = app.getAllTodos();
    }

    else if(app.currentView === "today") {
        todosView = app.getTodayTodos();
    }

    else if(app.currentView === "tomorrow") {
        todosView = app.getTomorrowTodos();
    }

    else if(app.currentView === "week") {
        todosView = app.getWeekTodos();
    }

    else {
        todosView = app.getActiveProject()?.todosList || [];
    }

    updateViewNavigation(app.currentView);
    renderProjects(app.projects, app.activeProjectId, app.currentView);
    renderTodos(todosView);    
}

updateScreen();

projectsContainer.addEventListener('click', (e) => {
    const btnName = e.target.closest('button.project-name');
    const btnDelete = e.target.closest('.project-btn-delete');
  
    if (btnName) {
        const projectItem = btnName.closest('.project-item');
        const projectId = projectItem.dataset.id;
        app.selectProject(projectId);
        save(app);
        updateScreen();
    }
    
    else if (btnDelete) {
        const projectItem = btnDelete.closest('.project-item');
        const projectId = projectItem.dataset.id;
        
        if (app.removeProject(projectId)) {
            save(app);
            updateScreen();
        }
    }
});

todosContainer.addEventListener('change', (e) => {
    const checkbox = e.target.closest('.todo-btn-completed');

    if (!checkbox) {
        return;
    }

    const todoItem =  checkbox.closest('.todo-item');
    const todoId = todoItem.dataset.id;
    const projectActive = app.getActiveProject();
    const todo = projectActive.getTodoById(todoId);

    if(todo) {
        todo.toggleCompleted();
        save(app);
        updateScreen();
    }
});

export let editingTodoId = null;

todosContainer.addEventListener('click', (e) => {
    const todoItem = e.target.closest('.todo-item');
    if (!todoItem || e.target.closest('.todo-btn-completed')) return;

    const todoId = todoItem.dataset.id;
    const project = app.getProjectByTodoId(todoId);

    if (e.target.closest('.todo-btn-delete')) {
        if (project.removeTodo(todoId)) {
            save(app);
            updateScreen();
        }
        return;
    }
    
    if (todoItem.classList.contains('todo-completed')) return;
    
    const todo = project.getTodoById(todoId);
    if (!todo) return;

    editingTodoId = todoId;
        
    document.querySelector('.form-title').textContent = "Edit Task";
    todoForm.elements['todo-name'].value = todo.name;
    todoForm.elements['description'].value = todo.description;
    todoForm.elements.dueDate.value = todo.dueDate;
    todoForm.elements.priority.value = todo.priority;
    
    showTodoForm();
    updateScreen();
});

btnNewProject.addEventListener('click', () => {
    showProjectForm();
});

document.querySelector('.btn-close-project').addEventListener('click', () => {
    hiddenProjectForm();
});

const projectForm = document.querySelector('.project-form');

projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const projectName = projectNameInput.value.trim();

    if (!projectName) {
        return;
    }

    const newProject = app.createProject(projectName);
    app.selectProject(newProject.id);
    save(app);
    projectForm.reset();
    hiddenProjectForm();
    updateScreen();
});

document.querySelector('.btn-new-todo').addEventListener('click', () => {
    editingTodoId = null;

    const h3 = document.querySelector('.form-title');
    
    h3.textContent = "New Task";
    showTodoForm();
});

document.querySelector('.btn-close-todo').addEventListener('click', () => {
    editingTodoId = null;
    hiddenTodoForm();
});

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = todoForm.elements['todo-name'].value.trim();
    const description = todoForm.elements['description'].value.trim();
    const dueDate = todoForm.elements.dueDate.value;
    const priority = todoForm.elements.priority.value;

    if (!name) {
        return;
    }

    const todoData = {
        name,
        description,
        dueDate,
        priority
    };

    if (!editingTodoId) {
        app.addTodoToActiveProject(todoData);
    }

    else {
        const project = app.getProjectByTodoId(editingTodoId);
        const todo = project.getTodoById(editingTodoId);
        todo.updateDetails(todoData);
    }

    editingTodoId = null;
    save(app);
    hiddenTodoForm();
    updateScreen();
});

document.querySelector('.overview-nav').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view]');

    if (!btn) {
        return null;
    }
    
    app.setView(btn.dataset.view);
    save(app);
    updateScreen();
});