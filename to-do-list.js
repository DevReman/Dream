const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

addBtn.addEventListener('click', function() {
  const taskText = taskInput.value.trim();
  
  if (taskText === '') return;

  // إنشاء عنصر القائمة
  const li = document.createElement('li');
  
  const span = document.createElement('span');
  span.textContent = taskText;
  
  // تحديد المهمة كمكتملة عند الضغط عليها
  span.addEventListener('click', function() {
    li.classList.toggle('completed');
  });

  // زر الحذف
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'حذف';
  deleteBtn.classList.add('delete-btn');
  deleteBtn.addEventListener('click', function() {
    taskList.removeChild(li);
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  // تفريغ الحقل بعد الإضافة
  taskInput.value = '';
});