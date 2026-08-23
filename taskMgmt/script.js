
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

const inputElement = document.getElementById("inputPara")
const resultElement = document.getElementById("result")

function convertToUpperCase(){
    const inputValue = inputElement.value
    outputText = inputValue.toUpperCase()
    resultElement.textContent = outputText
}

function convertToLowercase(){
    const inputValue = inputElement.value
    outputText = inputValue.toLowerCase()
    resultElement.textContent = outputText
}

function checkPalindrome(){
    const inputValue = inputElement.value

    reverseSTR = ''
    for(let i=inputValue.length-1; i>=0; i--){
        reverseSTR = reverseSTR + inputValue[i]
    }
    if(inputValue == reverseSTR){
        outputText = "It Is Palindrome"
    }else{
        outputText = "It Is Not Palindrome"
    }
    resultElement.textContent = outputText
}

function checkVowels(){
     const inputValue = inputElement.value
     count = 0

     Vowels = 'aeiouAEIOU'

     //'Hello world'
     //count = 3

     len =inputValue.length;

     for(i=0; i<len; i++){
        inputValue[i] //inputValue.chatAt(i)

        if (Vowels.includes(inputValue[i])){
            count++;
        }


     }
    resultElement.textContent = "Vowels count :"+ count
}

function countConsonconst (){
    const inputValue = inputElement.value;


    let count = 0;
    const vowels = "aeiouAEIOU"

    for (let i = 0; i < inputValue.length; i++) {

        if (
            inputValue[i].match(/[a-zA-Z]/) &&
            !vowels.includes(inputValue[i])
        ) {
            count++;
        }
    }

    resultElement.textContent = "Consonents count : " + count
}

function convertToCamelCase() {
    const inputValue = inputElement.value;

    const words = inputValue.toLowerCase().split(" ")
    let outputText = ""

    for (let i = 0; i < words.length; i++) {
        if (words[i] !== "") {
            outputText += words[i][0].toUpperCase() + words[i].slice(1) + " "
        }
    }

    resultElement.textContent = outputText.trim()
}

function extractFirstWord() {
    const inputValue = inputElement.value

    const firstWord = inputValue.trim().split(" ")[0]

    resultElement.textContent = firstWord
}

function countLines() {
    const inputValue = inputElement.value

    const lines = inputValue.split("\n")

    resultElement.textContent = "Number of Lines : " + lines.length


}

function extractSpecialCharacters() {
    const inputValue = inputElement.value

    let specialCharacters = ""

    for (let i = 0; i < inputValue.length; i++) {

        if (!inputValue[i].match(/[a-zA-Z0-9\s]/)) {
            specialCharacters += inputValue[i]
        }
    }

    resultElement.textContent = specialCharacters
}

function checkSpaces() {
    const inputValue = inputElement.value

    let count = 0

    for (let i = 0; i < inputValue.length; i++) {

        if (inputValue[i] === " ") {
            count++;
        }
    }

    resultElement.textContent = "Spaces count : " + count
}


function replaceSpacesWithHyphens() {
    const inputValue = inputElement.value

    const outputText = inputValue.replaceAll(" ", "-")

    resultElement.textContent = outputText
}


function sortWords() {
    const inputValue = inputElement.value

    const words = inputValue.trim().split(/\s+/)

    words.sort()

    resultElement.textContent = words.join(" ")
}

