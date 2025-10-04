let tasks = [];

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const dueDateInput = document.getElementById("dueDate");

  const task = taskInput.value.trim();
  const dueDate = dueDateInput.value;

  if (task === '' || dueDate === '') {
    alert("Please fill in both fields.");
    return;
  }

  tasks.push({ task, dueDate, status: "Pending" });
  taskInput.value = '';
  dueDateInput.value = '';

  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    taskList.innerHTML = `<tr><td colspan="4" class="no-task">No task found</td></tr>`;
    return;
  }

  tasks.forEach((t, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${t.task}</td>
      <td>${t.dueDate}</td>
      <td>${t.status}</td>
      <td>
        <button onclick="markDone(${index})">✔</button>
        <button onclick="deleteTask(${index})">✖</button>
      </td>
    `;

    taskList.appendChild(row);
  });
}

function markDone(index) {
  tasks[index].status = "Completed";
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function deleteAll() {
  if (confirm("Are you sure you want to delete all tasks?")) {
    tasks = [];
    renderTasks();
  }
}

function filterTasks() {
  tasks = tasks.filter(t => t.status !== "Completed");
  renderTasks();
}
