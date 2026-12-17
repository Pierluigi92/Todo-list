import { createElement, Trash2, Folder, CalendarClock, Flag } from 'lucide';
import {  isPast, isToday, isTomorrow, parseISO } from 'date-fns';

export const projectsContainer = document.querySelector('.projects-list');

export function renderProjects(projects, activeProjectId, currentView) {
    projectsContainer.innerHTML = "";

    for (const project of projects) {
        const projectItem = document.createElement('li');
        projectItem.classList.add('project-item');
        projectItem.dataset.id = project.id;

        const folderIcon = createElement(Folder); 

        const projectName = document.createElement("button");
        projectName.type = "button";
        projectName.classList.add('project-name');
        
        const projectBtnDelete = document.createElement('button');
        projectBtnDelete.type = 'button';
        projectBtnDelete.classList.add('project-btn-delete');
        projectBtnDelete.setAttribute('aria-label', 'Delete project');

        const trashIcon = createElement(Trash2);

        if (project.id === activeProjectId) {
            if (currentView === "project") {
                projectName.classList.add('is-active');
            }
        }

        projectsContainer.append(projectItem);
        projectItem.append(projectName, projectBtnDelete);
        projectName.append(folderIcon, project.name);
        projectBtnDelete.append(trashIcon);
    }
} 

export const todosContainer = document.querySelector('.todos-list');

export function renderTodos(todos) {
    todosContainer.innerHTML = "";

    for (const todo of todos) {
        const todoItem = document.createElement('li');
        todoItem.classList.add('todo-item');
        todoItem.dataset.id = todo.id;
        
        const todoCompleted = document.createElement('input');
        todoCompleted.type = 'checkbox';
        todoCompleted.name = 'completed';
        todoCompleted.classList.add('todo-btn-completed');
        todoCompleted.checked = todo.completed;
        
        if (todo.completed) {
            todoItem.classList.add('todo-completed');
        }

        const todoName = document.createElement('button');
        todoName.type = "button";
        todoName.textContent = todo.name;
        todoName.classList.add('todo-name');
        
        const todoDueDate = document.createElement('time');
        if (todo.dueDate) {
            todoDueDate.textContent = todo.dueDate;
        } 
        else {
            todoDueDate.textContent = "No expiration date";
        }
        todoDueDate.classList.add('todo-due-date');

        const dueDateStatusClass = getDueDateStatus(todo.dueDate, todo.completed);
        if (dueDateStatusClass) {
            todoDueDate.classList.add(dueDateStatusClass);
        }

        const todoPriority = document.createElement('p');
        todoPriority.classList.add('todo-priority');
        todoPriority.textContent = todo.priority;
        if (!todo.priority) {
            todoPriority.textContent = "No priority";
        } 
        else if (todo.priority === "Low") {
            todoItem.classList.add('todo-priority-low');
        } 
        else if (todo.priority === "Medium") {
            todoItem.classList.add('todo-priority-medium');
        } 
        else if (todo.priority === "High") {
            todoItem.classList.add('todo-priority-high');
        } 
        else {
            todoItem.classList.add('todo-priority');
        }
        
        const todoBtnDelete = document.createElement('button');
        todoBtnDelete.type = 'button';
        todoBtnDelete.classList.add('todo-btn-delete');

        const trashIcon = createElement(Trash2);
        todoBtnDelete.append(trashIcon);

        const dateIcon = createElement(CalendarClock);
        todoDueDate.append(dateIcon);

        const priorityIcon = createElement(Flag);
        todoPriority.append(priorityIcon);

        todoItem.append(
            todoCompleted,
            todoName,
            todoDueDate,
            todoPriority,
            todoBtnDelete
        );
        
        todosContainer.append(todoItem);
    }
}

function getDueDateStatus(dateString, isCompleted) {
    if (isCompleted || !dateString) return '';

    const dueDate = parseISO(dateString);

    if (isTomorrow(dueDate)) {
        return 'due-tomorrow';
    }

    if (isToday(dueDate) || isPast(dueDate)) {
        return 'due-urgent';
    }
    return 'due-future';
}

export const btnNewProject = document.querySelector('.btn-new-project');
export const projectNameInput = document.querySelector('.project-name-input');
const projectForm = document.querySelector('.project-form');

export function showProjectForm() {
    projectForm.hidden = false;
    btnNewProject.hidden = true;
    projectNameInput.required = true;
    projectNameInput.focus();
}

export function hiddenProjectForm() {
    projectForm.hidden = true;
    btnNewProject.hidden = false;
    projectNameInput.required = false;
    projectNameInput.value = "";
}

export const todoForm = document.querySelector('.todo-form');
export const todoNameInput = document.querySelector('.todo-name-input');
const dialog = document.querySelector('dialog');

export function showTodoForm() {
    dialog.showModal();
    todoNameInput.focus();
}

export function hiddenTodoForm() {
    todoForm.reset();
    dialog.close();
}

export function updateViewNavigation(currentView) {
    const buttons = document.querySelectorAll('[data-view]');
    
    const btnNewTodo = document.querySelector('.btn-new-todo');
    if (currentView !== 'project') {
        btnNewTodo.classList.add('hidden-btn-new-todo');
    }
    else {
        btnNewTodo.classList.remove('hidden-btn-new-todo');
    }

    buttons.forEach(button => {
        button.classList.remove('is-active');

        if (button.dataset.view === currentView) {
            button.classList.add('is-active');
        } 
    });
}