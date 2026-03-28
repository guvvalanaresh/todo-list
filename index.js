const inputValue = document.getElementById('userInput');

const addButton = document.getElementById('addButton');
const clearButton = document.getElementById('clearButton');
const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');

const listItems = document.getElementById('listItems');

// Function for adding tasks
function createTaskElement(text) {

    const taskContainer = document.createElement('div');
    taskContainer.classList.add('task-container');

    const li = document.createElement('li');
    li.textContent = text;
    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'REMOVE';
    // adding required class to the button
    removeBtn.classList.add('remove-button');

    // here i am adding created HTML elements to the parent element
    taskContainer.appendChild(li);
    taskContainer.appendChild(removeBtn);
    listItems.appendChild(taskContainer);

    // console.log(listItems);

    // clearing the input field after adding the task
    inputValue.value = '';

    // Function to remove the task
    function removeTask() {
        taskContainer.remove();
    }

    // here it removes the task when the user clicks on the remove button
    removeBtn.addEventListener('click', removeTask);
}

function addTask() {
    const taskText = inputValue.value.trim();
    if (taskText !== '') {
        createTaskElement(taskText);
    }
    inputValue.value = '';
}

// Function for clearing all tasks
function clearAllTasks() {
    listItems.innerHTML = '';
}

// Function for saving tasks to local storage
const saveTodos = () => {
    const tasks = [];
    const taskContainers = document.querySelectorAll('.task-container');
    console.log(taskContainers);
    taskContainers.forEach(container => {
        const taskText = container.querySelector('li').textContent;
        tasks.push(taskText);
    });
    localStorage.setItem('todos', JSON.stringify(tasks));
}

// Function for loading tasks from local storage
const loadTodos = () => {
    const tasks = JSON.parse(localStorage.getItem('todos')) || [];

    // clearing existing tasks before loading
    listItems.innerHTML = '';

    tasks.forEach(task => {
        createTaskElement(task);
    });
}

// adding task Event Listener
// TODO: Checking if the input field is empty or not, if it is empty then the add button will be disabled otherwise it will be enabled

// adding task when add button is clicked
addButton.addEventListener('click', addTask);

// clearing all tasks when clear button is clicked
clearButton.addEventListener('click', clearAllTasks);

// saving tasks to local storage
saveButton.addEventListener('click', saveTodos);

// loading tasks from local storage
loadButton.addEventListener('click', loadTodos);

// Load the tasks automatically when the page finishes loading
window.addEventListener('DOMContentLoaded', loadTodos);