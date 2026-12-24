const input =document.querySelector("#task-input");
const addBtn =document.querySelector("#add-task");


let tasks = [
    { text: "read", done: true },
    { text: "write", done: false },
    { text: "eat", done: true }
];
const list = document.querySelector("#todo-list");
function render() {
    list.textContent = "";
    const heading = document.querySelector("#heading");
    const left = tasks.filter((task) => !task.done).length;
    heading.textContent = `Tasks left: ${left}`;

    for (const task of tasks) {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = task.text;

    if (task.done) {                           
    span.classList.add("done");
    }

    span.addEventListener("click", () => {
        task.done = !task.done;                   
        render();
});

li.appendChild(span);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t !== task);
      render();
    });

    li.appendChild(deleteBtn);
        list.appendChild(li);
    }
}
render();
addBtn.addEventListener("click", () =>{
    const text = input.value;
    if (text === "") {
        return;
    }
    tasks.push({ text: text, done: false });
    input.value = "";
    render();

});
