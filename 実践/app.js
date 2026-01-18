const input = document.getElementById("todo-text");
const addBtn = document.getElementById("todo-btn");
const list = document.getElementById("todo-list");

addBtn.addEventListener('click', () => {
    const text = input.value;

    if (text === "") return; 

    const li = document.createElement("li");
    li.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent= "削除";

   deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
    input.value = "";

})