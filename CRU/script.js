// Select DOM elements
const form = document.querySelector("#form");
const input = document.querySelector("#input");
const taskList = document.querySelector("#task-list");

// Global tasks array
let tasks = JSON.parse(localStorage.getItem("todo-list")) || [];

// Save tasks to localStorage
function saveData() {
    localStorage.setItem("todo-list", JSON.stringify(tasks));
}

// Render tasks to the DOM
function renderTasks() {
    taskList.innerHTML = ""; // Clear list
    tasks.forEach(function(task, index) { // Added 'index' parameter here
        let li = document.createElement("li");
        li.textContent = task;

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = function() {
            deleteTask(index);
        };

        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveData();
    renderTasks();
}

// Handle form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();
    let taskText = input.value.trim();
    if (taskText === "") return; // Ignore empty input
    tasks.push(taskText);        // Add new task
    saveData();                  // Save to storage
    renderTasks();               // Update UI
    input.value = "";            // Clear input
});

// Initial render
renderTasks();