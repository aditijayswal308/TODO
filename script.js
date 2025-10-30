const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");
const filters = document.querySelectorAll(".filter");
const quoteEl = document.getElementById("quote");

const quotes = [
  "“Discipline is the bridge between goals and accomplishment.”",
  "“Focus on being productive, not busy.”",
  "“Small progress is still progress.”",
  "“Dream big. Start small. Act now.”",
  "“One step at a time is all it takes.”"
];

// Load random motivational quote
quoteEl.textContent = quotes[Math.floor(Math.random() * quotes.length)];

window.addEventListener("load", loadTasks);
addBtn.addEventListener("click", addTask);
themeToggle.addEventListener("click", toggleTheme);
filters.forEach(f => f.addEventListener("click", filterTasks));

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    alert("Please enter a task!");
    return;
  }

  const task = { text, completed: false };
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  renderTasks();
}

function renderTasks(filter = "all") {
  const tasks = getTasks();
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (filter === "active" && task.completed) return;
    if (filter === "completed" && !task.completed) return;

    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.completed) li.classList.add("completed");

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks(filter);
    });

    li.addEventListener("click", () => {
      task.completed = !task.completed;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks(filter);
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}

function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function loadTasks() {
  renderTasks();
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const theme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

function filterTasks(e) {
  filters.forEach(f => f.classList.remove("active"));
  e.target.classList.add("active");
  renderTasks(e.target.dataset.filter);
}
