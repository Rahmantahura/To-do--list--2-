document.addEventListener('DOMContentLoaded', () => {
     const taskInput = document.querySelector('#task-input');
     const addTaskButton = document.querySelector('#add-task-btn');
     const taskList = document.querySelector('#task-list');
     const clearAllButton = document.querySelector('#clear-all-btn');

     let tasks = [];
     loadTasks();

     function loadTasks() {
        const historyHolder = sessionStorage.getItem('todos');
        if (historyHolder) {
            tasks = JSON.parse(historyHolder);
     }
     renderTasks();
    }

    addTaskButton.addEventListener('click', () => {
        const inputHolder = taskInput.value.trim();
        if (!inputHolder) return; // prevent adding empty tasks
        taskInput.value = ''; // clear the input field after adding a task
        tasks.push(inputHolder);
        saveTasks();
        renderTasks();
    });

    function saveTasks() {
        sessionStorage.setItem('todos', JSON.stringify(tasks));
    }

    function renderTasks(){
        taskList.innerHTML = '';
        tasks.forEach((task) => {
            const taskItem = document.createElement('li');
            taskItem.textContent = task;
            taskList.appendChild(taskItem);
        })
        const count = tasks.length;
            clearAllButton.textContent = (count > 0? `Clear All (${count}) tasks` : `No Tasks to clear`);
    }

    clearAllButton.addEventListener('click', () => {
        sessionStorage.removeItem('todos')
        tasks = [];
        saveTasks();
        renderTasks();
    });
});
function startCountdown(start) {
    let count = start;
    while (count>0)
        console.log(count--);
}