let tasks=[];

function addTask(){

let text=document.getElementById("taskInput").value;
let date=document.getElementById("dueDate").value;
let priority=document.getElementById("priority").value;

if(text==""){
alert("Enter a task");
return;
}

tasks.push({
text:text,
date:date,
priority:priority,
done:false
});

document.getElementById("taskInput").value="";
document.getElementById("dueDate").value="";

showTasks();

}

function showTasks(){

let list=document.getElementById("taskList");

list.innerHTML="";

let completed=0;

tasks.forEach((task,index)=>{

if(task.done) completed++;

list.innerHTML+=`
<li class="${task.priority.toLowerCase()} ${task.done?"completed":""}">

<div>

<b>${task.text}</b><br>

📅 ${task.date}<br>

Priority : ${task.priority}

</div>

<div class="action">

<button onclick="completeTask(${index})">✅</button>

<button onclick="deleteTask(${index})">🗑</button>

</div>

</li>
`;

});

document.getElementById("total").innerHTML=tasks.length;

document.getElementById("completed").innerHTML=completed;

document.getElementById("pending").innerHTML=tasks.length-completed;

}

function completeTask(index){

tasks[index].done=!tasks[index].done;

showTasks();

}

function deleteTask(index){

tasks.splice(index,1);

showTasks();
function deleteTask(index){

    tasks.splice(index,1);

    showTasks();

}

// Dark Mode
function darkMode(){
    document.body.classList.toggle("dark");
}

// Live Clock
function updateClock(){
    document.getElementById("clock").innerHTML =
    "🕒 " + new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock,1000);

}