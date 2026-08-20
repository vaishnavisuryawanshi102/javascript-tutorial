<<<<<<< HEAD
const NameInputElmt = document.querySelector("#NameInput");
const descriptionInputElmt = document.querySelector("#descriptionInput");
const priceInputElmt = document.querySelector("#priceInput");
const imagePathInputElmt = document.querySelector("#imagePathInput");
const addNewBtnElmt = document.querySelector("#addNewBtn");
const renderProductsElmt = document.querySelector("#renderProducts");
const renderCartElmt = document.querySelector("#renderCart");
const amtDetailsElmt = document.querySelector("#amtDetails");
const priceDisInputElmt = document.querySelector("#priceDisInput");

const products = [];
const cart = [];

// ================= LOCAL STORAGE =================

function getProductsFromLocal() {
    return JSON.parse(localStorage.getItem("Products")) || [];
}

function getCartFromLocal() {
    return JSON.parse(localStorage.getItem("Cart")) || [];
}

function saveToLocalProducts(p = products) {
    localStorage.setItem("Products", JSON.stringify(p));
}

function saveToLocalCart(c = cart) {
    localStorage.setItem("Cart", JSON.stringify(c));
}

// ================= ADD NEW PRODUCT =================

function addNewProduct() {
    const newProduct = {
        id: Date.now(),
        name: NameInputElmt.value,
        description: descriptionInputElmt.value,
        price: Number(priceInputElmt.value),
        discount: 1,
        imgPath: imagePathInputElmt.value,
    };

    const prodFromLocal = getProductsFromLocal();

    prodFromLocal.push(newProduct);

    saveToLocalProducts(prodFromLocal);

    NameInputElmt.value = "";
    descriptionInputElmt.value = "";
    priceInputElmt.value = "";
    imagePathInputElmt.value = "";

    renderProducts();
}

// ================= ADD BUTTON =================

if (addNewBtnElmt) {
    addNewBtnElmt.addEventListener("click", addNewProduct);
}

// ================= RENDER PRODUCTS =================

function renderProducts() {
    if (!renderProductsElmt) {
        return;
    }

    const prodFromLocal = getProductsFromLocal();

    renderProductsElmt.innerHTML = prodFromLocal
        .map(
            (prod, i) => `

        <div class="col-12 col-md-6 col-lg-3">

            <div class="card" style="width: 16rem;">

                <img 
                    src="${prod.imgPath}" 
                    class="card-img-top customImgCard" 
                    alt="..."
                >

                <div class="card-body">

                    <h5 class="card-title">
                        ${prod.name}
                    </h5>

                    <p class="card-text">
                        ${prod.description}
                    </p>

                    <button 
                        class="btn btn-primary" 
                        onclick="addToCart(${prod.id})"
                    >
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>

    `).join("");
}

// ================= ADD TO CART =================

// ================= ADD TO CART =================

function addToCart(ID) {
    const prodFromLocal = getProductsFromLocal();
    const cartFromLocal = getCartFromLocal();

    const index = prodFromLocal.findIndex((p) => p.id == ID);

    if (index == -1) {
        alert("Product not available");
        return;
    }

    const existingProdInCartIndex = cartFromLocal.findIndex(
        (p) => p.prodID == ID,
    );

    if (existingProdInCartIndex != -1) {
        cartFromLocal[existingProdInCartIndex].quantity += 1;
    } else {
        const prodForCart = prodFromLocal[index];

        const prod = {
            id: prodForCart.id,

            prodID: prodForCart.id,

            name: prodForCart.name,

            price: prodForCart.price,

            discount: prodForCart.discount,

            quantity: 1,
        };

        cartFromLocal.push(prod);
    }

    saveToLocalCart(cartFromLocal);

    const cartLength = document.querySelector("#cartLength");

    if (cartLength) {
        cartLength.textContent = cartFromLocal.length;
    }

    renderCart();
}

// ================= RENDER CART =================

function renderCart() {
    let cartFromLocal = getCartFromLocal();
    const renderCartElmt = document.getElementById("renderCart")
    if(!renderCartElmt)return;

    const isallAvailableProds = cartFromLocal.every((p) => p.quantity > 0);

    if (!isallAvailableProds) {
        cartFromLocal = cartFromLocal.filter((p) => p.quantity > 0);

        saveToLocalCart(cartFromLocal);
    }

    renderCartElmt.innerHTML = cartFromLocal.map((p, i) => `

        <tr>
         <th scope="row">${i + 1}</th>
          <td>${p.name}</td>
         <td>Original Price <del>₹${Number(p.price).toFixed(2)}</del>
               <span>₹${(Number(p.price) - (Number(p.price) * Number(p.discount || 0)) / 100).toFixed(2)}</span>
         </td>

          <td>
             <button class="btn btn-secondary"onclick="decreamentProdQuantity(${p.id})"> - </button>
              <span>${p.quantity}</span>
              <button class="btn btn-secondary"onclick="increamentProdQuantity(${p.id})"> + </button>

            </td>

        </tr>

    ` ).join("");

    // ================= TOTAL AMOUNT =================

    const TotalAmount = cartFromLocal.reduce((tAmt, p, i) => {
        return (tAmt +=
            (Number(p.price) - Number(p.price * Number(p.discount / 100))) *
            Number(p.quantity));
    }, 0);

    let deliveryCharges = 30;

    let handlingCharges = 50;

    let cartAMT = 0;

    if (cartFromLocal.length > 0) {
        if (TotalAmount < 1000) {
            cartAMT = TotalAmount + deliveryCharges + handlingCharges;
        } else {
            deliveryCharges = 100;

            handlingCharges = 50;

            cartAMT = TotalAmount + deliveryCharges + handlingCharges;
        }

        amtDetailsElmt.innerHTML = `

            <p>TotalAmount &#8377; <i>${TotalAmount.toFixed(2)}</i></p>
            <p>Delivery Charges &#8377;<i>${deliveryCharges}</i></p>
            <p>Handling Charges &#8377;<i>${handlingCharges}</i></p>
            <p>Cart Amount &#8377;<i>${cartAMT.toFixed(2)}</i></p>

        `;
    } else {
        amtDetailsElmt.innerHTML = ` <h1>Your Cart is EMPTY</h1> `;
    }
}

// ================= DECREASE QUANTITY =================

function decreamentProdQuantity(ID) {
    console.log(ID);

    const cartFromLocal = getCartFromLocal();

    const index = cartFromLocal.findIndex((p) => p.id == ID);

    if (index == -1) {
        return;
    }

    if (cartFromLocal[index].quantity > 1) {
        cartFromLocal[index].quantity--;

        saveToLocalCart(cartFromLocal);

        renderCart();
    } else {
        cartFromLocal.splice(index, 1);

        saveToLocalCart(cartFromLocal);

        renderCart();
    }
}

// ================= INCREASE QUANTITY =================

function increamentProdQuantity(ID) {
    const cartFromLocal = getCartFromLocal();

    const index = cartFromLocal.findIndex((p) => p.id == ID);

    if (index == -1) {
        return;
    }

    cartFromLocal[index].quantity++;

    saveToLocalCart(cartFromLocal);

    renderCart();
}

// ================= PAGE LOAD =================

window.addEventListener("load", () => {
    const prodFromLocal = getProductsFromLocal();

    const cartFromLocal = getCartFromLocal();

    console.log(prodFromLocal, cartFromLocal);

    // LocalStorage madhe data nasel tar empty array save hoil

    saveToLocalProducts(prodFromLocal);

    saveToLocalCart(cartFromLocal);

    const cartLength = document.querySelector("#cartLength");

    if (cartLength) {
        cartLength.textContent = cartFromLocal.length;
    }

    // IMPORTANT:
    // Page load zalyavar products render karayche

    if (renderProductsElmt) {
        renderProducts();
    }

    if (renderCartElmt) {
        renderCart();
    }
});
=======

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

>>>>>>> 4c2a1090bb359a75e4e44c27fb24f5fc8fb3daac
