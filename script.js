// DOM элементы
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');

// Загрузка задач из localStorage при загрузке страницы
document.addEventListener('DOMContentLoaded', loadTasks);

// Добавление новой задачи
addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

function addTask() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') {
        alert('Пожалуйста, введите текст задачи');
        return;
    }
    
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    createTaskElement(task);
    saveTask(task);
    
    taskInput.value = '';
    taskInput.focus();
    updateTaskCount();
}

// Создание элемента задачи в DOM
function createTaskElement(task) {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;
    li.dataset.id = task.id;
    
    li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
        <span class="task-text">${escapeHtml(task.text)}</span>
        <button class="delete-btn">Удалить</button>
    `;
    
    // Обработчик чекбокса (отметка выполнения)
    const checkbox = li.querySelector('.task-checkbox');
    checkbox.addEventListener('change', () => {
        li.classList.toggle('completed');
        toggleTaskStatus(task.id);
        updateTaskCount();
    });
    
    // Обработчик кнопки удаления
    const deleteBtn = li.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        li.remove();
        removeTask(task.id);
        updateTaskCount();
    });
    
    taskList.appendChild(li);
}

// Экранирование HTML для безопасности
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Сохранение задачи в localStorage
function saveTask(task) {
    const tasks = getTasksFromStorage();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Получение всех задач из localStorage
function getTasksFromStorage() {
    const tasks = localStorage.getItem('tasks');
    return tasks ? JSON.parse(tasks) : [];
}

// Переключение статуса задачи в localStorage
function toggleTaskStatus(id) {
    const tasks = getTasksFromStorage();
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }
}

// Удаление задачи из localStorage
function removeTask(id) {
    let tasks = getTasksFromStorage();
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Загрузка всех задач из localStorage
function loadTasks() {
    const tasks = getTasksFromStorage();
    tasks.forEach(task => createTaskElement(task));
    updateTaskCount();
}

// Обновление счетчика задач
function updateTaskCount() {
    const tasks = getTasksFromStorage();
    const count = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    
    if (count === 0) {
        taskCount.textContent = 'Нет задач';
    } else if (completed === count) {
        taskCount.textContent = `Все ${count} задач выполнены`;
    } else {
        taskCount.textContent = `${count} задач, выполнено: ${completed}`;
    }
}
