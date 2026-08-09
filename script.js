const tasks = [
  {
    id: 101,
    title: "Study basic of programming",
    description: "Watch shorts or reset on programming",
    status: "pending",
  },
  {
    id: 102,
    title: "Study Advanced CSS",
    description: "For interview preperation",
    status: "Completed",
  },
];

const titleElmt = document.getElementById("taskTitleInput");
const descriptionElmt = document.getElementById("taskDescriptionInput");

function renderToDos() {
  document.getElementById("renderTasks").innerHTML = tasks
    .map(
      (task, i) => `
                           <tr>
                               <td>${i + 1}</td>
                               <td>${task.title}</td>
                               <td>${task.description}</td>
                               <td>${task.status}</td>
                               <td>
                                  <button class="btn btn-success" title="Edit task" onclick="EditTask(${task.id})">
                                  <i class="fa-solid fa-pen-to-square"></i>
                                  </button>
                                  <button class="btn btn-danger" title="Delete task" onclick="deleteTask(${task.id})">
                                  <i class="fa-solid fa-trash-can"></i>
                                 </button>
                               </td>
                           </tr>
    
    
    
    `,
    )
    .join("");
}

function addNewTask() {
  titleInput = titleElmt.value;
  descriptionInput = descriptionElmt.value;

  const newTask = {
    id: Date.now(),
    title: titleInput,
    description: descriptionInput,
    status: "pending",
  };

  tasks.push(newTask);
  renderToDos();

  titleElmt.value = ''
  descriptionElmt.value = ''
}

function deleteTask(ID) {
  console.log("Delete ID:", ID);
  const index = tasks.findIndex((t) => t.id == ID);
  console.log("Index:", index);
  if (index == -1) {
    alert("Task not found");
  } else {
    tasks.splice(index, 1);
    renderToDos();
  }
}

function EditTask(ID) {
  const index = tasks.findIndex((t) => t.id == ID);

  if (index == -1) {
    alert("Task not found");
  } else {
    if (tasks[index].status == "Pending") {
      tasks[0].status = "Completed";
    } else {
      tasks[index].status = "Pending";
    }
  }
  renderToDos();
}

renderToDos();

window.addEventListener("load", () => {});
