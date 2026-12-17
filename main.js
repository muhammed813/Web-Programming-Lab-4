import { fetchTasks } from "./api.js";
import { Task, TaskManager } from "./taskManager.js";

const loadTasksBtn = document.getElementById("loadTasksBtn");
const statusMessage = document.getElementById("statusMessage");
const taskList = document.getElementById("taskList");

const manager = new TaskManager();

function renderTasks() {
  taskList.innerHTML = "";

  manager.tasks.forEach(task => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    if (task.completed) {
      taskDiv.classList.add("completed");
    }

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager.removeTask(task.id);
      renderTasks();
    });

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);
    taskList.appendChild(taskDiv);
  });
}

loadTasksBtn.addEventListener("click", async () => {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawTasks = await fetchTasks();
    const jsonText = JSON.stringify(rawTasks);
    const parsedTasks = JSON.parse(jsonText);

    const taskObjects = parsedTasks.map(
      item => new Task(item.id, item.title, item.completed)
    );

    manager.setTasks(taskObjects);
    renderTasks();
    statusMessage.textContent = "";
  } catch (err) {
    statusMessage.textContent = "Failed to load tasks.";
  }
});