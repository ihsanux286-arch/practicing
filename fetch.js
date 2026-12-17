async function loadTodos() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=5");
    const todos = await response.json();

    const list = document.querySelector("#todos");

    for (const todo of todos) {
      const li = document.createElement("li");
      li.textContent = `${todo.title} (done: ${todo.completed})`;
      list.appendChild(li);
    }
  } catch (error) {
    console.log("Something went wrong:", error);
  }
}
btn.addEventListener("click", () => {
    loadTodos();
})
