function renderBoard(){

document.querySelectorAll(".task-list")
.forEach(list=>list.innerHTML="");

tasks.forEach(task=>{

const card = document.createElement("div");
card.className="task-card";

const title = document.createElement("div");
title.className="task-title";
title.textContent=task.title;

const controls = document.createElement("div");
controls.className="task-controls";

const moveBtn = document.createElement("button");
moveBtn.textContent="Move";
moveBtn.className="move-btn";
moveBtn.onclick=()=>moveTask(task.id);

const editBtn = document.createElement("button");
editBtn.textContent="Edit";
editBtn.className="edit-btn";
editBtn.onclick=()=>editTask(task.id);

const deleteBtn = document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.className="delete-btn";
deleteBtn.onclick=()=>deleteTask(task.id);

controls.appendChild(moveBtn);
controls.appendChild(editBtn);
controls.appendChild(deleteBtn);

card.appendChild(title);
card.appendChild(controls);

const column = document.querySelector("#"+task.status+" .task-list");

column.appendChild(card);

});

}

loadTasks();
renderBoard();