const date=document.querySelector('.text-secondary')
const options={
    weekday:'long',
    year:'numeric',
    month:'long',
    day:'numeric'
}
const todayDate=new Date()

const formatingDate=todayDate.toLocaleDateString('en-US', options)
date.innerHTML=formatingDate

const taskName=document.querySelector('.custom-input')
const addBtn=document.querySelector('.btn-add')
const tasksContainer = document.querySelector('#tasks-container');
 const emptyState=document.querySelector('.empty-state')
const searchInput = document.querySelector('.search-input');
let tasksArray=JSON.parse(localStorage.getItem('tasks'))||[]
const taskDateInput = document.querySelector('.date-input');
function createTask(taskObj){
    const emoji = taskObj.isDone ? '❤️' : '😡';
    const textDecoration = taskObj.isDone ? 'line-through' : 'none';
const starClass = taskObj.isStarred ? 'fas text-warning' : 'far text-muted';
    const doneClass = taskObj.isDone ? 'is-done' : '';
const taskTemplate = `
    <div class="task-item ${doneClass} d-flex justify-content-between align-items-center p-3 mb-2 rounded-3" 
         data-id="${taskObj.id}" 
         style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08);">
        
        <div class="task-icons d-flex align-items-center">
            <i class="fas fa-trash-alt delete text-danger me-3" style="cursor: pointer; font-size: 1.2rem;"></i>
            <i class="fas fa-edit edit text-warning me-3" style="cursor: pointer; font-size: 1.2rem;"></i>
            <span class="status-emoji completed" style="cursor: pointer; font-size: 1.5rem;">${emoji}</span>
        </div>

        <div class="task-content d-flex align-items-center">
            <div class="text-info-wrapper text-end me-3">
                <div class="task-text text-white fw-bold" style="text-decoration: ${textDecoration}; font-size: 1.1rem;">
                    ${taskObj.title}
                </div>
                <div class="task-date-display mt-1" style="color: #ff5e5e; font-size: 0.85rem;">
                    ${taskObj.date ? taskObj.date : 'لا يوجد تاريخ'} <i class="far fa-calendar-check ms-1"></i>
                </div>
            </div>
            <i class="${starClass} fa-star star" style="cursor: pointer; font-size: 1.1rem;"></i>
        </div>
        
    </div>`;
tasksContainer.insertAdjacentHTML('beforeend', taskTemplate);
updateCounters()
}
addBtn.addEventListener('click',()=>{
     const userInput=taskName.value
     const userDate = taskDateInput.value;
     if(userInput.trim()!==''){
        const newTask = {
            id: Date.now(), 
            title: userInput,
            date: userDate || "No Date",
            isDone: false,
            isStarred: false
        };
        tasksArray.push(newTask);
        localStorage.setItem('tasks', JSON.stringify(tasksArray))
         createTask(newTask)
   taskName.value = "";
emptyState.style.display='none'
updateCounters();

     }
 })
tasksArray.forEach(taskObj => {
    createTask(taskObj);
    emptyState.style.display = 'none';
});

tasksContainer.addEventListener('click',(e)=>{
    console.log(e.target);
    if(e.target.classList.contains('delete')){
        const taskItem = e.target.closest('.task-item');
const id = Number(taskItem.dataset.id);
tasksArray = tasksArray.filter(task => task.id !== id);
localStorage.setItem('tasks', JSON.stringify(tasksArray));
taskItem.remove();        
if (tasksArray.length === 0) {
        emptyState.style.display = 'block';
    }

    updateCounters();
    }
    else if(e.target.classList.contains('completed')){
        const emojiElement = e.target;
    const taskItem = emojiElement.closest('.task-item');
        const id = taskItem.dataset.id; 
        tasksArray.forEach(task=>{
            if(task.id==id)task.isDone=!task.isDone
        })
localStorage.setItem('tasks', JSON.stringify(tasksArray));
    const taskTextElement = taskItem.querySelector('.task-text');
if(emojiElement.innerHTML==='😡'){
    emojiElement.innerText = '❤️';
    taskTextElement.style.textDecoration='line-through'
    taskItem.classList.add('is-done');
}else{
    emojiElement.innerText = '😡';
        taskTextElement.style.textDecoration = 'none';
        taskItem.classList.remove('is-done')
}
}
else if(e.target.classList.contains('edit')){
    const taskItem = e.target.closest('.task-item'); 
    const id = taskItem.dataset.id; 
    const taskTextElement = taskItem.querySelector('.task-text');

    taskTextElement.contentEditable = true;
    taskTextElement.focus();
    taskTextElement.style.background = "rgba(255, 255, 255, 0.1)";
    taskTextElement.style.padding = "2px 8px";
    taskTextElement.style.borderRadius = "5px";

    taskTextElement.addEventListener('blur', () => {
        taskTextElement.contentEditable = false;
        taskTextElement.style.background = "none";
        
        const newText = taskTextElement.innerText.trim(); 

        tasksArray.forEach(task => {
            if (task.id == id) {
                task.title = newText; 
            }
        });
        localStorage.setItem('tasks', JSON.stringify(tasksArray));
    }, { once: true });
}
else if (e.target.classList.contains('star')) {
    const starIcon = e.target;
    const taskItem = starIcon.closest('.task-item'); 
    const id = taskItem.dataset.id; 

    tasksArray.forEach(task => {
        if (task.id === id) task.isStarred = !task.isStarred;
    });
    localStorage.setItem('tasks', JSON.stringify(tasksArray));
    starIcon.classList.toggle('fas'); 
    starIcon.classList.toggle('far'); 
starIcon.classList.toggle('text-muted'); 
    starIcon.classList.toggle('text-warning');
    if(starIcon.classList.contains('fas')){
    tasksContainer.prepend(taskItem);
    taskItem.style.transition = "0.5s";
        taskItem.style.backgroundColor = "rgba(255, 193, 7, 0.1)";
}else{
tasksContainer.append(taskItem);
        taskItem.style.backgroundColor = "rgba(255, 255, 255, 0.03)";
}
}
updateCounters(); 

})
function updateCounters(){
    const all=document.querySelectorAll('.task-item').length;
    const completed = document.querySelectorAll('.is-done').length; 
    const remaining = all - completed;
    document.querySelector('.text-purple').innerText = all;
    document.querySelector('.text-green').innerText = completed;
    document.querySelector('.text-pink').innerText = remaining;
    const percentage = all === 0 ? 0 : (completed / all) * 100;
    const progressBar = document.querySelector('.progress-bar');
    const percentages=document.querySelector('.percentage')
    percentages.textContent=Math.trunc(percentage)+'%'
    if(progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
}
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase().trim();
    const tasks = document.querySelectorAll('.task-item');

    tasks.forEach(task => {
        const taskText = task.querySelector('.task-text').textContent.toLowerCase().trim();

        if (taskText.includes(term)) {
            task.classList.remove('d-none');
            task.classList.add('d-flex');
        } else {
            task.classList.remove('d-flex');
            task.classList.add('d-none');
        }
    });
});
const clearCompleted=document.querySelector('.clear')
clearCompleted.addEventListener('click',()=>{
tasksArray=tasksArray.filter(task=>task.isDone===false)
localStorage.setItem('tasks', JSON.stringify(tasksArray));
tasksContainer.innerHTML = '';
tasksArray.forEach(task => {
        createTask(task);
    });
    if (tasksArray.length === 0) {
        emptyState.style.display = 'block';
    }
    updateCounters(); 
})
const allBtn = document.querySelector('.all-tasks');
const activeBtn = document.querySelector('.active-tasks');
const completedBtn = document.querySelector('.completed-tasks');
allBtn.addEventListener('click', () => {
    [allBtn, activeBtn, completedBtn].forEach(btn => btn.classList.remove('active'));
    allBtn.classList.add('active');

    document.querySelectorAll('.task-item').forEach(task => {
        task.classList.replace('d-none', 'd-flex');
    });
});;

activeBtn.addEventListener('click', () => {
[allBtn, activeBtn, completedBtn].forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.task-item').forEach(task => {
        if (task.classList.contains('is-done')) {
            task.classList.replace('d-flex', 'd-none'); 
            activeBtn.classList.add('active')
        } else {
            task.classList.replace('d-none', 'd-flex'); 
        }
    });
});

completedBtn.addEventListener('click', () => {
    [allBtn, activeBtn, completedBtn].forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.task-item').forEach(task => {
        if (task.classList.contains('is-done')) {
            task.classList.replace('d-none', 'd-flex'); 
completedBtn.classList.add('active')

        } else {
            task.classList.replace('d-flex', 'd-none'); 
        }
    });
});

const themeBtn = document.querySelector('.theme-toggle'); 

themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    const icon = themeBtn.querySelector('i');
    
    if (document.body.classList.contains('light-theme')) {
        icon.classList.replace('fa-sun', 'fa-moon');
    } else {
        icon.classList.replace('fa-moon', 'fa-sun');
    }
});