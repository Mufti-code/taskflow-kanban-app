function saveTasks(){

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

const data = localStorage.getItem("tasks");

if(data){
tasks = JSON.parse(data);
}

}