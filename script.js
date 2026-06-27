// ==========================
// TaskFlow To-Do App
// ==========================

const taskInput = document.getElementById("taskInput");

const taskDate = document.getElementById("taskDate");
const taskTime = document.getElementById("taskTime");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const progressCircle = document.getElementById("progressCircle");

const emptyState = document.getElementById("emptyState");

const searchTask = document.getElementById("searchTask");
const toast = document.getElementById("toast");
const themeIcon = document.getElementById("themeIcon");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ==========================
// Toast Notification
// ==========================

function showToast(message){

    toast.innerText = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2500);

}

// ==========================
// Save Local Storage
// ==========================

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

// ==========================
// Dashboard
// ==========================

function updateDashboard(){

    const total = tasks.length;

    const completed = tasks.filter(task=>task.completed).length;

    const pending = total-completed;

    totalTasks.innerText = total;

    completedTasks.innerText = completed;

    pendingTasks.innerText = pending;

    const progress = total===0 ? 0 :

    Math.round((completed/total)*100);

    progressFill.style.width = progress+"%";

    progressText.innerText = progress+"%";

    if(total===0){

        emptyState.style.display="block";

    }

    else{

        emptyState.style.display="none";

    }

}

// ==========================
// Add Task
// ==========================

addBtn.addEventListener("click",()=>{

    if(taskInput.value.trim()===""){

        showToast("Please enter a task!");

        return;

    }

    const task = {

        id:Date.now(),

        title:taskInput.value,

        date:taskDate.value,

        time:taskTime.value,

        category:category.value,

        priority:priority.value,

        completed:false

    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    updateDashboard();

    showToast("Task Added Successfully!");

    taskInput.value="";
    taskDate.value="";
    taskTime.value="";

});

// ==========================
// Render Tasks
// ==========================

function renderTasks(){

    taskList.innerHTML="";

    tasks.forEach(task=>{

        const li=document.createElement("li");

        li.className="task";

        if(task.completed){

            li.classList.add("completed");

        }

        li.innerHTML=`

        <h3>${task.title}</h3>

        <small>📂 ${task.category}</small>

        <small>📅 ${task.date}</small>

        <small>⏰ ${task.time}</small>

        <small>🔥 ${task.priority}</small>

        <div class="taskButtons">

        <button class="complete"
        onclick="toggleTask(${task.id})">

        ${task.completed ? "Undo":"Complete"}

        </button>

        <button class="edit"
        onclick="editTask(${task.id})">

        Edit

        </button>

        <button class="delete"
        onclick="deleteTask(${task.id})">

        Delete

        </button>

        </div>

        `;

        taskList.appendChild(li);

    });

}
// ==========================
// Complete / Undo Task
// ==========================

function toggleTask(id){

    tasks = tasks.map(task=>{

        if(task.id===id){

            task.completed=!task.completed;

        }

        return task;

    });

    saveTasks();

    renderTasks();

    updateDashboard();

    showToast("Task Updated!");

}

// ==========================
// Delete Task
// ==========================

function deleteTask(id){

    tasks = tasks.filter(task=>task.id!==id);

    saveTasks();

    renderTasks();

    updateDashboard();

    showToast("Task Deleted!");

}

// ==========================
// Edit Task
// ==========================

function editTask(id){

    const task = tasks.find(task=>task.id===id);

    if(!task) return;

    taskInput.value = task.title;

    taskDate.value = task.date;

    taskTime.value = task.time;

    category.value = task.category;

    priority.value = task.priority;

    // Remove old task
    tasks = tasks.filter(t=>t.id!==id);

    saveTasks();

    renderTasks();

    updateDashboard();

    showToast("Edit the task and click Add Task");

}

// ==========================
// Search Tasks
// ==========================

searchTask.addEventListener("keyup",()=>{

    const value = searchTask.value.toLowerCase();

    const cards = document.querySelectorAll(".task");

    cards.forEach(card=>{

        const text = card.innerText.toLowerCase();

        if(text.includes(value)){

            card.style.display="block";

        }

        else{

            card.style.display="none";

        }

    });

});

// ==========================
// Filters
// ==========================

const filterButtons = document.querySelectorAll(".filter");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        const cards = document.querySelectorAll(".task");

        cards.forEach((card,index)=>{

            if(filter==="all"){

                card.style.display="block";

            }

            else if(filter==="completed"){

                if(tasks[index].completed){

                    card.style.display="block";

                }

                else{

                    card.style.display="none";

                }

            }

            else{

                if(!tasks[index].completed){

                    card.style.display="block";

                }

                else{

                    card.style.display="none";

                }

            }

        });

    });

});

// ==========================
// Initial Load
// ==========================

renderTasks();

updateDashboard();
// ==========================
// Theme Toggle
// ==========================

// Load saved theme
if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light");

    themeIcon.className = "fa-solid fa-sun";

}

// Toggle theme

themeIcon.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        localStorage.setItem("theme","light");

        themeIcon.className="fa-solid fa-sun";

    }

    else{

        localStorage.setItem("theme","dark");

        themeIcon.className="fa-solid fa-moon";

    }

});