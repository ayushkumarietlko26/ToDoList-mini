function addTask() {
    let input = document.getElementById("taskInput").value;

    if (input) {
        console.log("I have received a valid input");
        let taskli = document.createElement("li");
        taskli.innerText = input;

        let listofTasks = document.getElementById("taskList");

        listofTasks.appendChild(taskli);
        input.value = "";

        let deleteBtn = document.createElement("button");
        console.log(deleteBtn);
        deleteBtn.innerText = "Delete";
        taskli.appendChild(deleteBtn);


        deleteBtn.onclick = function(){
            listofTasks.removeChild(taskli);
        }

        let markBtn = document.createElement("button");
        console.log(markBtn);
        markBtn.innerText = "Mark as Done";
        taskli.appendChild(markBtn);

        markBtn.onclick = function(){
            let h = document.getElementById("heading");
            taskli.classList.toggle("markdone");
        }

        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";
        taskli.appendChild(editBtn);

        
    }
    else {
        alert("Please enter a task before adding.");
    }

}

function saveTasks() {
    let tasks = [];
    let items = document.querySelectorAll("#taskList li");
    for (let i = 0; i < items.length; i++) {
        tasks.push({
            text: items[i].childNodes[0].textContent,
            done: items[i].classList.contains("markdone")
        });
    }
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
    for (let i = 0; i < tasks.length; i++) {
        document.getElementById("taskInput").value = tasks[i].text;
        addTask();
        if (tasks[i].done) {
            let items = document.querySelectorAll("#taskList li");
            items[items.length - 1].classList.add("markdone");
        }
    }
    document.getElementById("taskInput").value = "";
}

let loading = false;
let observer = new MutationObserver(function () {
    if (!loading) {
        saveTasks();
    }
});

observer.observe(document.getElementById("taskList"), {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["class"]
});

loading = true;
loadTasks();
loading = false;