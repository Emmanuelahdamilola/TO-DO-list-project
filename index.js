// select elements
const newTask = document.getElementById("new-task");
const addButton = document.getElementById("add-button");
const taskList = document.getElementById("todo-list");

addButton.addEventListener('click', () => {
    const taskText = newTask.value;

    const taskItem = document.createElement('li');
    taskItem.textContent = taskText;

    taskList.appendChild(taskItem);

    newTask.value = "";
});

// Mark as completed
taskList.addEventListener('click', (event) => {
    if(event.target.tagName === "LI"){
        event.target.classList.toggle("completed")
    }
})

taskList.addEventListener('click', (event) => {
    if(event.target.tagName === "LI"){
        event.target.style.textDecoration = "line-through"
    }
})