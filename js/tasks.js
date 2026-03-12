function addTask(title){

const task = {
id: Date.now(),
title: title,
status: "todo"
};

tasks.push(task);

saveTasks();
renderBoard();

}

function deleteTask(id){

tasks = tasks.filter(task => task.id !== id);

saveTasks();
renderBoard();

}

function editTask(id){

const task = tasks.find(t => t.id === id);

const newTitle = prompt("Edit task", task.title);

if(!newTitle) return;

task.title = newTitle;

saveTasks();
renderBoard();

}

function moveTask(id){

const task = tasks.find(t => t.id === id);

if(task.status === "todo") task.status = "progress";
else if(task.status === "progress") task.status = "done";
else task.status = "todo";

saveTasks();
renderBoard();

}