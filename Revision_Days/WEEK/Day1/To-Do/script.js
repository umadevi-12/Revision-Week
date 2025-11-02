const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearCompleted = document.getElementById("clearCompleted");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement("li");
    li.textContent = taskText;

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        toggleClearButton();
    });
    //click button

    const delBtn = document.createElement("button");
    delBtn.textContent = "X";
    delBtn.className = "deleteBtn";
    delBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        toggleClearButton();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);

    taskInput.value = "";
}

clearCompleted.addEventListener("click", () => {
    document.querySelectorAll(".completed").forEach(item => item.remove());
    toggleClearButton();
});

function toggleClearButton() {
    const completedExists = document.querySelectorAll(".completed").length > 0;
    clearCompleted.classList.toggle("hidden", !completedExists);
}

