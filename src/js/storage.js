const TODO_APP_STATE = "todo-project-list";

export function save(data) {
    const savedData = JSON.stringify(data);
    localStorage.setItem(TODO_APP_STATE, savedData);
}

export function load() {
    const dataSave = localStorage.getItem(TODO_APP_STATE);

    if (!dataSave) {
        return null;
    }

    try {
        return JSON.parse(dataSave);
    } catch(error) {
        console.error("Error parsing data:", error);
        return null;
    }

}