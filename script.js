function handleDelete(event) {
    const li = event.target.parentElement;
    li.remove();
}

function handleSave(event) {
    const saveBtn = event.target;
    const li = saveBtn.parentElement;
    const editInput = li.querySelector('.edit-input');
    const textSpan = document.createElement('span');
    const updatedText = editInput.value.trim();

    if (updatedText === "") {
        alert("Task cannot be empty!");
        return;
    }

    textSpan.textContent = updatedText;

    li.replaceChild(textSpan, editInput);
    saveBtn.textContent = 'Edit';
    saveBtn.onclick = handleEdit;
}

function handleEdit(event) {
    const editBtn = event.target;
    const li = editBtn.parentElement;
    const textSpan = li.querySelector('span');

    const editInput = document.createElement('input');
    editInput.type = 'text';
    editInput.className = 'edit-input';
    editInput.value = textSpan.textContent;

    li.replaceChild(editInput, textSpan);
    editBtn.textContent = 'Save';
    editBtn.onclick = handleSave;
}

function addTask(e) {
    e.preventDefault();

    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();


    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
    const existingTasks = document.querySelectorAll('#taskList .todo-item span');
    for (let task of existingTasks) {
        if (task.textContent === taskText) {
            alert("Task already exists!");
            return;
        }
    }



    const li = document.createElement('li');
    li.className = 'todo-item';


    const textSpan = document.createElement('span');
    textSpan.textContent = taskText;


    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = handleEdit;



    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-button';
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = handleDelete;

    li.appendChild(textSpan);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    document.getElementById('taskList').appendChild(li);
    input.value = "";
}
