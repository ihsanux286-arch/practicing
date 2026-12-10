

const tasks = ["read", "write", "spell"];
const list = document.querySelector("#list");
const title = document.querySelector("#title");
title.textContent = `Tasks: ${tasks.length}`;
const btn = document.querySelector("#btn");
for (const task of tasks) {
    const li = document.createElement("li");
  li.textContent = task;
  list.appendChild(li);
}

btn.addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = "New Task";
    list.appendChild(li);

    tasks.push("New Task");
    title.textContent = `Tasks: ${tasks.length}`;
    
});