document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addTaskBtn = document.getElementById("addTaskBtn");
    const taskList = document.getElementById("taskList");

    // Function to create a task item
    function createTask(text) {
        const li = document.createElement("li");

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("task-checkbox");

        // Task text
        const taskText = document.createElement("span");
        taskText.textContent = text;
        taskText.classList.add("task-text");

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️";
        deleteBtn.classList.add("delete-btn");

        // Append all elements
        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);

        // Checkbox event
        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                taskText.style.textDecoration = "line-through";
                taskText.style.textDecorationColor = "green";
                taskText.style.color = "green";
            } else {
                taskText.style.textDecoration = "none";
                taskText.style.color = "";
            }
        });

        // Delete event
        deleteBtn.addEventListener("click", () => {
            li.remove();
        });

        // Double click to edit
        taskText.addEventListener("dblclick", () => {
            const newText = prompt("Edit your task:", taskText.textContent);
            if (newText !== null && newText.trim() !== "") {
                taskText.textContent = newText;
            }
        });
    }

    // Add task button click
    addTaskBtn.addEventListener("click", () => {
        const taskValue = taskInput.value.trim();
        if (taskValue !== "") {
            createTask(taskValue);
            taskInput.value = "";
        }
    });

    // Enter key to add task
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            addTaskBtn.click();
        }
    });
});
