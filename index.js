const inputValue = document.getElementById('userInput');

const addButton = document.getElementById('addButton');
const clearButton = document.getElementById('clearButton');
const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');

const listItems = document.getElementById('listItems');

// Function for adding tasks
function addTask() {
    const taskContainer = document.createElement('div');
    taskContainer.classList.add('task-container');

    const li = document.createElement('li');
    li.textContent = inputValue.value;
    const btn = document.createElement('button');
    btn.textContent = 'REMOVE';
    // adding required class to the button
    btn.classList.add('remove-button');

    taskContainer.appendChild(li);
    taskContainer.appendChild(btn);
    listItems.appendChild(taskContainer);

    // console.log(listItems);
}

// adding task when add button is clicked
addButton.addEventListener('click', addTask);