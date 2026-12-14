const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");
const emptyMessage = document.getElementById("empty-message");


function addTask() {
    const taskText = inputBox.value.trim();

    
    if (taskText === "") {
        alert("Debes escribir algo antes de agregar una tarea.");
        inputBox.value = "";
        return;
    }


    const li = document.createElement("li");
    li.innerHTML = `
        <span class="task-text">${escapeHTML(taskText)}</span>
        <div class="btn-group">
            <button class="btn-action toggle-btn">Check</button>
            <button class="btn-action delete-btn">Delete</button>
        </div>
    `;

    listContainer.appendChild(li);
    inputBox.value = ""; 

    saveData();
    showMessage();
}

listContainer.addEventListener("click", function (e) {
    const li = e.target.closest("li");
    if (!li) return;

   
    if (e.target.classList.contains("toggle-btn") || e.target.classList.contains("task-text")) {
        li.classList.toggle("checked");
        const toggleBtn = li.querySelector(".toggle-btn");
        
      
        if (li.classList.contains("checked")) {
            toggleBtn.textContent = "Undo";
        } else {
            toggleBtn.textContent = "Check";
        }

        saveData();
    } 
   
    else if (e.target.classList.contains("delete-btn")) {
        li.remove();
        saveData();
        showMessage();
    }
});


function showMessage() {
    if (listContainer.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

function saveData() {
    localStorage.setItem("todoData_P13", listContainer.innerHTML);
}

function showTasks() {
    const savedData = localStorage.getItem("todoData_P13");
    if (savedData) {
        listContainer.innerHTML = savedData;
    }
    showMessage();
}

function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

addBtn.addEventListener("click", addTask);

inputBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

showTasks();