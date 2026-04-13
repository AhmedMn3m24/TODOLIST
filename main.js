
let editingElement = null;

function addTodo() {
  const input = document.getElementById('todoInput');
  const value = input.value.trim();

  if (!value) return;

  // لو في تعديل
  if (editingElement) {
    editingElement.querySelector('span').textContent = value;
    editingElement = null;
    input.value = '';
    return;
  }

  const li = document.createElement('li');
  li.className = "flex justify-between items-center bg-gray-50 p-3 rounded-lg";

  li.innerHTML = `
    <span onclick="toggleDone(this)" class="cursor-pointer">${value}</span>
    <div class="flex gap-2">
      <button onclick="startEdit(this)" class="text-blue-700 text-xl">Edit</button>
      <button onclick="deleteTodo(this)" class="text-red-600 text-xl">X</button>
    </div>
  `;

  document.getElementById('todoList').appendChild(li);
  input.value = '';
}

function deleteTodo(btn) {
  btn.parentElement.parentElement.remove();
}

function toggleDone(el) {
  el.classList.toggle('line-through');
  el.classList.toggle('text-gray-400');
}

function startEdit(btn) {
  const li = btn.parentElement.parentElement;
  const text = li.querySelector('span').textContent;

  document.getElementById('todoInput').value = text;
  editingElement = li;
}
