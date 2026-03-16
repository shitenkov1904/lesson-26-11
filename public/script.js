
 const taskForm = document.getElementById('taskForm');
 const taskList = document.getElementById('taskList');

 // Функция для получения задач
 const fetchTasks = async () => {
 try {
 const response = await fetch('/tasks');
 const tasks = await response.json();
 taskList.innerHTML = ''; // Очистить текущий список
 tasks.forEach(task => {
 const li = document.createElement('li');
 li.textContent = `${task.title} - ${task.completed ? 'Завершено' : 'Не завершено'}`;
 taskList.appendChild(li);
 });
 } catch (error) {
 console.error('Ошибка при получении задач:', error);
 }
 };
 
 taskForm.addEventListener('submit', async (event) => {
 event.preventDefault();
 const title = document.getElementById('title').value;
 const description = document.getElementById('description').value;
 const completed = document.getElementById('completed').checked;

 const newTask = { title, description, completed };

 try {
 const response = await fetch('/tasks', {
 method: 'POST',
 headers: {
 'Content-Type': 'application/json',
 },
 body: JSON.stringify(newTask),
 });

 if (response.ok) {
 taskForm.reset(); // Сбросить форму
 fetchTasks(); // Обновить список задач
 } else {
 const errorData = await response.json();
 alert(errorData.error);
 }
 } catch (error) {
 console.error('Ошибка при добавлении задачи:', error);
 }
 });
 fetchTasks();
 