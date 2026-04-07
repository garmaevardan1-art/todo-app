function addTask() {
    const input = document.getElementById('newTaskInput');
    if(input.value.trim()) {
        const taskList = document.getElementById('taskList');
        const newItem = document.createElement('li');
        
        const taskText = document.createElement('span');
        taskText.textContent = input.value;
        
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Редактировать';
        editBtn.onclick = function() {
            const newText = prompt('Введите новую задачу:', taskText.textContent);
            if(newText && newText.trim()) {
                taskText.textContent = newText;
            }
        };
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Удалить';
        deleteBtn.onclick = function() {
            taskList.removeChild(newItem);
        };
        
        newItem.appendChild(taskText);
        newItem.appendChild(editBtn);
        newItem.appendChild(deleteBtn);
        taskList.appendChild(newItem);
        input.value = '';
    }
}
