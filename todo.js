const input =document.querySelector("#task-input");
const addBtn =document.querySelector("#add-task");
const tasks = [
    { text: "read", done: true },
    { text: "write", done: false },
    { text: "eat", done: true }
];
const list = document.querySelector("#todo-list");
function render() {
    list.textContent = "";
    for (const task of tasks) {
        const li = document.createElement("li");
        li.textContent = task.text;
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