(function () {
  "use strict";

  const STORAGE_KEY = "cse122_ex16_todos";
  const DEFAULT_TODOS = [
    { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, text: "Làm bài tập CSS Grid", done: false },
    { id: 3, text: "Quay video OBS nộp bài", done: false }
  ];

  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const listEl = document.getElementById("todo-list");
  const counterEl = document.getElementById("todo-counter");

  let todos = loadTodos();

  function loadTodos() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_err) {
      // Ignore storage errors
    }
    return DEFAULT_TODOS.slice();
  }

  function saveTodos() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function updateCounter() {
    const remaining = todos.filter(function (item) {
      return !item.done;
    }).length;
    counterEl.textContent = "Còn " + remaining + " việc chưa hoàn thành";
  }

  function renderTodos() {
    listEl.innerHTML = "";

    todos.forEach(function (item) {
      const li = document.createElement("li");
      li.className = "todo-item" + (item.done ? " completed" : "");
      li.dataset.id = String(item.id);

      const label = document.createElement("label");
      label.className = "todo-label";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "todo-checkbox";
      checkbox.checked = item.done;
      checkbox.addEventListener("change", function () {
        item.done = checkbox.checked;
        saveTodos();
        renderTodos();
      });

      const span = document.createElement("span");
      span.className = "todo-text";
      span.textContent = item.text;

      label.appendChild(checkbox);
      label.appendChild(span);

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-delete";
      deleteBtn.textContent = "Xoá";
      deleteBtn.setAttribute("aria-label", "Xoá việc: " + item.text);
      deleteBtn.addEventListener("click", function () {
        todos = todos.filter(function (t) {
          return t.id !== item.id;
        });
        saveTodos();
        renderTodos();
      });

      li.appendChild(label);
      li.appendChild(deleteBtn);
      listEl.appendChild(li);
    });

    updateCounter();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    todos.push({
      id: Date.now(),
      text: text,
      done: false
    });

    input.value = "";
    saveTodos();
    renderTodos();
  });

  renderTodos();
})();
