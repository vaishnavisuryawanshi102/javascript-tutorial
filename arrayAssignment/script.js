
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


