let tasks = [];

document.getElementById("addTaskBtn")
.addEventListener("click", ()=>{

const title = prompt("Task title");

if(!title) return;

addTask(title);

});