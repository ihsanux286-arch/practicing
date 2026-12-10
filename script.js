

const tasks = ["read", "write", "spell"];
const list = document.querySelector("#list");
const title = document.querySelector("#title");
title.textContent = `Tasks: ${tasks.length}`;
for (const task of tasks) {
    const li = document.createElement("li");
  li.textContent = task;
  list.appendChild(li);
}
const btn = document.querySelector("#btn");
btn.addEventListener("click", () => {
    const li = document.createElement("li");
    li.textContent = "New Task";
    list.appendChild(li);
    ;
})