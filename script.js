const taskForm = document.getElementById("taskForm");
const taskContainer = document.getElementById("taskContainer");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const reminderList = document.getElementById("reminderList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskContainer.innerHTML = "";
  reminderList.innerHTML = "";

  let completed = 0;
  const today = new Date();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <span>${task.title} - ${task.priority} - ${task.date}</span>
      <div class="task-actions">
        <button onclick="toggleComplete(${index})"><i class="fa-solid fa-check"></i></button>
        <button onclick="deleteTask(${index})"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;

    taskContainer.appendChild(li);

    if (task.completed) completed++;

    const dueDate = new Date(task.date);
    const diffDays = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    if (diffDays > 0 && diffDays <= 3 && !task.completed) {
      const reminder = document.createElement("li");
      reminder.textContent = `${task.title} is due in ${diffDays} day(s)!`;
      reminderList.appendChild(reminder);
    }
  });

  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${progress}% completed`;
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const date = document.getElementById("taskDate").value;
  const priority = document.getElementById("taskPriority").value;

  if (!title || !date) return;

  tasks.push({ title, date, priority, completed: false });
  saveTasks();
  renderTasks();
  taskForm.reset();
});

renderTasks();
