// Ambil referensi elemen DOM
const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const todoList = document.getElementById("todoList");
const errorMsg = document.getElementById("errorMsg");
const totalTasksEl = document.getElementById("totalTasks");
const activeTasksEl = document.getElementById("activeTasks");
const completedTasksEl = document.getElementById("completedTasks");

// Array untuk menyimpan data tugas
let tasks = [];

// Event listener untuk form submit
todoForm.addEventListener("submit", function (e) {
  e.preventDefault();
  addTask();
});

// Fungsi untuk menambah tugas
function addTask() {
  const taskText = taskInput.value.trim();

  // Validasi input
  if (taskText === "") {
    showError();
    return;
  }

  hideError();

  // Buat objek tugas baru
  const task = {
    id: Date.now(),
    text: taskText,
    completed: false,
  };

  // Tambahkan ke array
  tasks.push(task);

  // Render ke DOM
  renderTasks();

  // Reset input
  taskInput.value = "";
  taskInput.focus();
}

// Fungsi untuk render semua tugas ke DOM
function renderTasks() {
  // Kosongkan list
  todoList.innerHTML = "";

  // Jika tidak ada tugas, tampilkan empty state
  if (tasks.length === 0) {
    todoList.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">✨</div>
                        <p class="empty-state-text">Belum ada tugas. Mulai tambahkan tugas baru!</p>
                    </div>
                `;
    updateStats();
    return;
  }

  // Render setiap tugas
  tasks.forEach((task) => {
    const li = createTaskElement(task);
    todoList.appendChild(li);
  });

  updateStats();
}

// Fungsi untuk membuat elemen tugas
function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = task.id;

  if (task.completed) {
    li.classList.add("completed");
  }

  // Buat struktur HTML untuk item tugas
  li.innerHTML = `
                <span class="todo-text">${escapeHtml(task.text)}</span>
                <div class="todo-actions">
                    <button class="btn-action btn-complete">${
                      task.completed ? "Batal" : "Selesai"
                    }</button>
                    <button class="btn-action btn-delete">Hapus</button>
                </div>
            `;

  // Event listener untuk tombol selesai
  const completeBtn = li.querySelector(".btn-complete");
  completeBtn.addEventListener("click", function () {
    toggleComplete(task.id, li);
  });

  // Event listener untuk tombol hapus
  const deleteBtn = li.querySelector(".btn-delete");
  deleteBtn.addEventListener("click", function () {
    deleteTask(task.id, li);
  });

  return li;
}

// Fungsi untuk toggle status selesai
function toggleComplete(taskId, listItem) {
  // Cari tugas di array
  const task = tasks.find((t) => t.id === taskId);

  if (task) {
    // Toggle status completed
    task.completed = !task.completed;

    // Update tampilan dengan DOM traversing
    listItem.classList.toggle("completed");

    const completeBtn = listItem.querySelector(".btn-complete");
    completeBtn.textContent = task.completed ? "Batal" : "Selesai";

    updateStats();
  }
}

// Fungsi untuk menghapus tugas
function deleteTask(taskId, listItem) {
  // Hapus dari array
  tasks = tasks.filter((t) => t.id !== taskId);

  // Animasi sebelum menghapus dari DOM
  listItem.style.transform = "translateX(-100%)";
  listItem.style.opacity = "0";

  setTimeout(() => {
    listItem.remove();

    // Jika tidak ada tugas lagi, tampilkan empty state
    if (tasks.length === 0) {
      renderTasks();
    } else {
      updateStats();
    }
  }, 300);
}

// Fungsi untuk update statistik
function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const active = total - completed;

  totalTasksEl.textContent = total;
  activeTasksEl.textContent = active;
  completedTasksEl.textContent = completed;
}

// Fungsi untuk menampilkan error
function showError() {
  errorMsg.classList.add("show");
  taskInput.style.borderColor = "#e74c3c";

  setTimeout(() => {
    hideError();
  }, 3000);
}

// Fungsi untuk menyembunyikan error
function hideError() {
  errorMsg.classList.remove("show");
  taskInput.style.borderColor = "#e0e0e0";
}

// Fungsi untuk escape HTML (mencegah XSS)
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Inisialisasi
renderTasks();
