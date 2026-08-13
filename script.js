const products = [
  { id: 1, name: "7up", price: 20, image: "Image/7up.png", stock: 10 },
  { id: 2, name: "Coco Cola", price: 20, image: "Image/CocoCola.png", stock: 10 },
  { id: 3, name: "Fanta", price: 20, image: "Image/Fanta.png", stock: 10 },
  { id: 4, name: "Frooti", price: 20, image: "Image/Frooti.png", stock: 10 },
  { id: 5, name: "Mirinda", price: 20, image: "Image/Mirinda.png", stock: 10 },
  { id: 6, name: "Sprite", price: 20, image: "Image/Sprite.png", stock: 10 },
  { id: 7, name: "Thumps Up", price: 20, image: "Image/ThumpsUp.png", stock: 10 },
  { id: 8, name: "Bingo", price: 20, image: "Image/Bingo.png", stock: 10 },
  { id: 9, name: "Chips", price: 20, image: "Image/Chips.png", stock: 10 },
  { id: 10, name: "Chatpata Cheese", price: 20, image: "Image/KurKureChatpataCheese.png", stock: 10 },
  { id: 11, name: "Chilli Chatka", price: 20, image: "Image/KurKureChilliChatka.png", stock: 10 },
  { id: 12, name: "Hyderbadi", price: 20, image: "Image/KurKureHyderbadiHungama.png", stock: 10 },
  { id: 13, name: "Masala Munch", price: 20, image: "Image/KurKureMasalaMunch.png", stock: 10 },
  { id: 14, name: "Multigrain Chips", price: 20, image: "Image/MultigrainChips.png", stock: 10 },
  { id: 15, name: "Wafers", price: 20, image: "Image/Wafers.png", stock: 10 },
  { id: 16, name: "Pringles", price: 20, image: "Image/Pringles.png", stock: 10 },
  { id: 17, name: "Good Day", price: 20, image: "Image/GoodDay.png", stock: 10 },
  { id: 18, name: "Hide And Seek", price: 20, image: "Image/HideAndSeek.png", stock: 10 },
  { id: 19, name: "Jim Jam", price: 20, image: "Image/JimJam.png", stock: 10 },
  { id: 20, name: "Lotte Choco Pie", price: 20, image: "Image/LotteChocoPie.png", stock: 10 },
  { id: 21, name: "Dark Fantasy", price: 20, image: "Image/DarkFantasy.png", stock: 10 },
  { id: 22, name: "Diary Milk", price: 20, image: "Image/DiaryMilk.png", stock: 10 },
  { id: 23, name: "Gemes", price: 20, image: "Image/Gemes.png", stock: 10 },
  { id: 24, name: "Kit Kat", price: 20, image: "Image/KitKat.png", stock: 10 },
  { id: 25, name: "Munch", price: 20, image: "Image/Munch.png", stock: 10 },
];

let selectedProducts = [];
let totalCost = 0;
let item = 0;
let discountApplied = false;

function displayProducts() {
  const productList = document.getElementById("productList");
  productList.innerHTML = "";
  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
        <img src="${product.image}" alt="${product.name} width="100px" height="150px">
        <p>${product.name}</p>
        <p>₹${product.price}</p>
        <p>Stock: ${product.stock}</p>
        <input type="number" id="quantity-${product.id}" min="1" max="${product.stock}" value="1">
        <button onclick="addToCart(${product.id})">Add to Cart</button>
      `;
    productList.appendChild(productDiv);
  });
}

function updateSelectedProduct(productId) {
  const quantity = document.getElementById(`quantity-${productId}`).value;
  const product = products.find((p) => p.id === productId);
  const existingProduct = selectedProducts.find((p) => p.id === productId);
  
  if (existingProduct) {
    existingProduct.quantity = quantity;
  } else {
    selectedProducts.push({
      id: productId,
      name: product.name,
      price: product.price,
      quantity: quantity,
    });
    item++;
    document.getElementById("itemdisplay1").innerText = item;
    document.getElementById("itemdisplay2").innerText = item;
    
    alert(`${product.name} has been added to the cart! Quantity: ${quantity}, Rate: ₹${product.price * quantity}`);
  }
  
  const numberOfItemSelected = document.getElementById("numberOfItemSelected");
  numberOfItemSelected.innerHTML = selectedProducts.map(product => 
    `<li>${product.name} - Quantity: ${product.quantity}, Rate: ₹${product.price * product.quantity}</li>`
  ).join('');
  
  calculateTotalCost();
}

function calculateTotalCost() {
  totalCost = selectedProducts.reduce(
    (total, product) => total + product.price * product.quantity,0
  );
  if (discountApplied) {
    totalCost *= 0.7; // Apply 30% discount
  }
  document.getElementById("totalCost").innerText = totalCost.toFixed(2);
}

function applyDiscount() {
  const discountCode = document.getElementById("discountCode").value;
  if (discountCode === "30%") {
    discountApplied = true;
    calculateTotalCost();
    alert("Discount applied!");
  } else {
    alert("Invalid discount code");
  }
}

function pay() {
  if (totalCost === 0) {
    alert("Please select products to purchase.");
    return;
  }
  document.getElementsByClassName('overLay')[0].style.display = "flex";
}

function processPayment(method) {
  let paymentSuccess = false;
  if (method === "cash" || method === "gpay") {
    paymentSuccess = Math.random() > 0.1; // 90% chance of successful payment
  }
  
  if (method === "gpay") {
    document.getElementsByClassName('overLay')[0].style.display = "none";
    document.getElementById("qrCode").style.display = "flex";
    setTimeout(() => {
      document.getElementById("qrCode").style.display = "none";
      document.getElementsByClassName('overLay')[0].style.display = "flex";
      finalizePayment(paymentSuccess);  
    }, 3000);
  } else {
    finalizePayment(paymentSuccess);
  }
}

function finalizePayment(paymentSuccess) {
  if (paymentSuccess) {
    selectedProducts.forEach((product) => {
      const item = products.find((p) => p.id === product.id);
      item.stock -= product.quantity;
    });
    const numberOfItemSelected = document.getElementById("numberOfItemSelected");
    numberOfItemSelected.innerHTML = "";
    displayProducts(); // Call displayProducts to update the product list
    document.getElementById("dispatchMessage").innerHTML = `
        <div class="message">
          Payment successful! Your products are being dispatched.
          <button onclick="exitPayment()" id="exit">Exit</button>
        </div>
      `;
    selectedProducts = [];// Reset selectedProducts
    calculateTotalCost();// Reset total cost display
    document.getElementById("discountCode").value = ""; // Reset discount code
    discountApplied = false;// Reset discount status
    item=0;// Reset item
    document.getElementById("itemdisplay1").innerText = item;
    document.getElementById("itemdisplay2").innerText = item;
  }else {
    document.getElementById("dispatchMessage").innerHTML = `
        <div class="message" style="color: red;">
          Payment failed. Please try again.
          <button onclick="exitPayment()" id="exit">Exit</button>
        </div>
      `;
  }
}

function exitPayment() {
  document.getElementsByClassName('overLay')[0].style.display = "none"; // Hide payment display
  document.getElementById("dispatchMessage").innerHTML = ""; // Clear the dispatch message
}

function addToCart(productId) {
  const quantity = document.getElementById(`quantity-${productId}`).value;
  if (0<quantity && quantity<=products.find(item => item.id === productId).stock) {
    updateSelectedProduct(productId);
  } else {
    alert("Please select a valid quantity.");
  }
}

function clearAll() {
  const numberOfItemSelected = document.getElementById("numberOfItemSelected");
  numberOfItemSelected.innerHTML = "";
  document.getElementsByClassName('overLay')[0].style.display = "none"; // Hide payment display
  selectedProducts = []; // Clear selected products
  calculateTotalCost(); // Reset total cost display
  document.getElementById("discountCode").value = ""; // Reset discount code
  discountApplied = false; // Reset discount status
  item=0;
  document.getElementById("itemdisplay1").innerText = item;
  document.getElementById("itemdisplay2").innerText = item;
  displayProducts();
}

displayProducts();