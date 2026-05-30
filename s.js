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
            h.classList.toggle("markdone")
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