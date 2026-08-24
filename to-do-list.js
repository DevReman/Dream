document.addEventListener('DOMContentLoaded', function() {
  const taskInput = document.getElementById('task-input');
  const addBtn = document.getElementById('add-task-btn');
  const taskList = document.getElementById('task-list');

  if (!addBtn) {
    console.error("زر الإضافة غير موجود!");
    return;
  }

  addBtn.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    
    if (taskText === '') return;

    const li = document.createElement('li');
    
    const span = document.createElement('span');
    span.textContent = taskText;
    
    span.addEventListener('click', function() {
      li.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'حذف';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', function() {
      taskList.removeChild(li);
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = '';
  });
});