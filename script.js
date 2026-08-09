const toDos = ["project 1", "project 2"]

function renderToDos(){
    document.getElementById("lists").innerHTML = toDos.map((task,i)=>`
                                    <li class="mb-2">
                                       <b>${task}</b>
                                       <button class="btn btn-danger">Delete</button>
                                    </li>




    `).join("")
}

//renderToDos()

function addnewtask(){
    inputTaskElmt = document.getElementById("inputTask")
    newTask = inputTaskElmt.value
    toDos.push(newTask)
    //console.log(toDos)
    renderToDos()
    inputTaskElmt.value = ''
}

function clearAll(){
    toDos = []
    renderToDos()
}

function deleteTask(index){
    toDos.splice(index,1)
    renderToDos()
}

window.addEventListener('load',()=>{
    renderToDos()
})

//2.sort names alphabetically

let namesArray = []
let SortedName = []
function addnewname(){
    inputNmaeElmt = document.getElementById("inputName")
    newName = inputNmaeElmt.value
    namesArray.push(newName)

    document.getElementById("unSortedNames").innerHTML = namesArray.map((name)=>`
         <span>${name}/<span>
    `).join("")
    inputNmaeElmt.value = ''
}

function SortArray(){
    SortedName = namesArray.sort()

    document.getElementById("SortedName").innerHTML = SortedName.map((name)=>`
    <span>${name}</span>  

    `)
}

function clearNames(){
    namesArray = []
    SortedName = []
    document.getElementById("unSortedNames").innerHTML =""
    document.getElementById("SortedName").innerHTML =""

}

let marksArray = []

function addMark(){

    let markElement = document.getElementById("inputMark")

    let mark = Number(markElement.value)

    marksArray.push(mark)

    document.getElementById("marksList").innerHTML =
        marksArray.map((mark) => `
            <span>${mark}</span><br>
        `).join("")

    markElement.value = ""
}


function calculate(){

    let total = 0

    for(let i = 0; i < marksArray.length; i++){
        total = total + marksArray[i]
    }

    let average = total / marksArray.length

    let highest = Math.max(...marksArray)

    let lowest = Math.min(...marksArray)

    document.getElementById("totalMarks").textContent = total

    document.getElementById("averageMark").textContent = average

    document.getElementById("highestMark").textContent = highest

    document.getElementById("lowestMark").textContent = lowest
}

let numbersArray = []


function addNumber(){

    let inputNumberElement = document.getElementById("inputNumber")

    let number = Number(inputNumberElement.value)

    numbersArray.push(number)

    document.getElementById("numbersList").innerHTML =
        numbersArray.map((number) => `
            <span>${number}</span><br>
        `).join("")

    inputNumberElement.value = ""
}


function showEven(){

    let evenNumbers = numbersArray.filter((number) => number % 2 == 0)

    document.getElementById("evenNumbers").innerHTML =
        evenNumbers.map((number) => `
            <span>${number}</span><br>
        `).join("")
}


function showOdd(){

    let oddNumbers = numbersArray.filter((number) => number % 2 != 0)

    document.getElementById("oddNumbers").innerHTML =
        oddNumbers.map((number) => `
            <span>${number}</span><br>
        `).join("")
}


function clearAll(){

    numbersArray.length = 0

    document.getElementById("numbersList").innerHTML = ""

    document.getElementById("evenNumbers").innerHTML = ""

    document.getElementById("oddNumbers").innerHTML = ""
}
