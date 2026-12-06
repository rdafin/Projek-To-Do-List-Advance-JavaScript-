const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const completedCounter = document.getElementById("completed-counter");
const uncompletedCounter = document.getElementById("uncompleted-counter");

// 1. Muat data yang tersimpan saat halaman pertama kali dibuka
function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");
  if (savedTasks) {
    listContainer.innerHTML = savedTasks;
    attachEventListenersToAllTasks();
  }
  updateCounters();
}

// 2. Fungsi untuk menyimpan isi listContainer ke localStorage
function saveData() {
  localStorage.setItem("tasks", listContainer.innerHTML);
}

function addTask() {
  const task = inputBox.value.trim();
  if (!task) {
    alert("Please write down a task");
    return;
  }

  const li = document.createElement("li");
  li.innerHTML = `
    <label>
      <input type="checkbox">
      <span>${task}</span>
    </label>
    <span class="edit-btn">Edit</span>
    <span class="delete-btn">Delete</span>
  `;
  listContainer.appendChild(li);
  inputBox.value = "";

  // Pasang event listener ke elemen baru
  attachEventListeners(li);
  
  updateCounters();
  saveData(); // Simpan perubahan
}

// Fungsi untuk memasang event listener pada elemen tugas
function attachEventListeners(li) {
  const checkbox = li.querySelector("input");
  const editBtn = li.querySelector(".edit-btn");
  const taskSpan = li.querySelector("span");
  const deleteBtn = li.querySelector(".delete-btn");

  checkbox.addEventListener("click", function () {
    li.classList.toggle("completed", checkbox.checked);
    updateCounters();
    saveData(); // Simpan perubahan
  });

  editBtn.addEventListener("click", function () {
    const update = prompt("Edit task:", taskSpan.textContent);
    if (update !== null) {
      taskSpan.textContent = update;
      li.classList.remove("completed");
      checkbox.checked = false;
      updateCounters();
      saveData(); // Simpan perubahan
    }
  });

  deleteBtn.addEventListener("click", function () {
    if (confirm("Are you sure you want to delete this task?")) {
      li.remove();
      updateCounters();
      saveData(); // Simpan perubahan
    }
  });
}

// Fungsi untuk memasang ulang event listener saat data dimuat dari localStorage
function attachEventListenersToAllTasks() {
  const allLi = listContainer.querySelectorAll("li");
  allLi.forEach(li => {
    const checkbox = li.querySelector("input");
    checkbox.checked = li.classList.contains("completed");
    
    attachEventListeners(li);
  });
}

function updateCounters() {
  const completedTasks = document.querySelectorAll(".completed").length;
  const uncompletedTasks = document.querySelectorAll("li:not(.completed)").length;
  completedCounter.textContent = completedTasks;
  uncompletedCounter.textContent = uncompletedTasks;
}

// Panggil fungsi loadTasks saat halaman dimuat
loadTasks();