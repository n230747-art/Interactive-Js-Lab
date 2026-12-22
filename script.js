// Campus Canteen Ordering System - WT Lab Task 03

// MODULE 1: VARIABLES AND SCOPE
const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cart = [];

function exploreVariables() {
  var foodItem = "Veg Fried Rice";
  let quantity = 2;
  const price = 80;
  document.getElementById("variableOutput").textContent =
    `var: ${canteenName}; let quantity: ${quantity}; const price: ₹${price}; food: ${foodItem}. Check the Console (F12) for more examples.`;
  console.log("var foodItem =", foodItem);
  console.log("let quantity =", quantity);
  console.log("const price =", price);
}

function globalScope() {
  document.getElementById("variableOutput").textContent =
    "Global scope: canteenName = " + canteenName;
  console.log("Global variable:", canteenName);
}

function functionScope() {
  function showBill() {
    let total = 500;
    return total;
  }
  document.getElementById("variableOutput").textContent =
    "Function scope: total inside showBill() = ₹" + showBill();
  console.log("Function scope: total =", showBill());
}

function blockScope() {
  if (true) {
    let discount = 50;
    const gst = 5;
    document.getElementById("variableOutput").textContent =
      `Block scope: discount = ${discount}, GST = ${gst}% (declared inside the if block).`;
    console.log(discount, gst);
  }
}

function lexicalScope() {
  function cartDetails() {
    let total = 500;
    function displayTotal() {
      return total;
    }
    return displayTotal();
  }
  document.getElementById("variableOutput").textContent =
    "Lexical scope: inner function can access outer variable total = ₹" + cartDetails();
  console.log("Lexical scope total:", cartDetails());
}

// MODULE 2: FUNCTIONS
function functionDeclaration() {
  function calculateTotal(price, qty) {
    return price * qty;
  }
  document.getElementById("functionOutput").textContent =
    "Function declaration: ₹100 × 2 = ₹" + calculateTotal(100, 2);
}

const calculateGST = function(amount) {
  return amount * gstRate;
};

function functionExpression() {
  document.getElementById("functionOutput").textContent =
    "Function expression: GST on ₹500 = ₹" + calculateGST(500).toFixed(2);
}

const calculateDiscount = amount => amount * 0.10;

function arrowFunction() {
  document.getElementById("functionOutput").textContent =
    "Arrow function: 10% discount on ₹500 = ₹" + calculateDiscount(500).toFixed(2);
}

function runIIFE() {
  (function() {
    document.getElementById("functionOutput").textContent =
      "IIFE: Canteen application initialized immediately.";
    console.log("Canteen Application Initialized");
  })();
}

function parameterFunction() {
  function addToCartExample(item, qty) {
    return item + " × " + qty;
  }
  document.getElementById("functionOutput").textContent =
    "Function with parameters: " + addToCartExample("Biryani", 2);
}

function noParameterFunction() {
  function welcomeStudent() {
    return "Welcome to " + canteenName;
  }
  document.getElementById("functionOutput").textContent = welcomeStudent();
}

function returnFunction() {
  function calculateBill(price, qty) {
    return price * qty;
  }
  document.getElementById("functionOutput").textContent =
    "Function with return value: ₹" + calculateBill(100, 3);
}

function noReturnFunction() {
  function showMessage() {
    document.getElementById("functionOutput").textContent =
      "Function without return value: Order message displayed.";
  }
  showMessage();
}

function welcome() {
  alert("Welcome to Campus Canteen!");
}

// MODULE 3: EVENTS
const mouseBtn = document.getElementById("mouseBtn");
mouseBtn.addEventListener("click", function() {
  document.getElementById("mouseOutput").textContent = "Mouse click event occurred.";
});
mouseBtn.addEventListener("dblclick", function() {
  document.getElementById("mouseOutput").textContent = "Mouse double-click event occurred.";
});
mouseBtn.addEventListener("mouseover", function() {
  this.style.background = "#c47b4d";
  document.getElementById("mouseOutput").textContent = "Mouseover event occurred.";
});
mouseBtn.addEventListener("mouseout", function() {
  this.style.background = "";
  document.getElementById("mouseOutput").textContent = "Mouseout event occurred.";
});

document.getElementById("keyboardInput").addEventListener("keydown", function(event) {
  document.getElementById("keyboardOutput").textContent =
    "Key pressed: " + event.key;
});
document.getElementById("keyboardInput").addEventListener("keyup", function() {
  document.getElementById("keyboardOutput").textContent =
    "Current input: " + this.value;
});

const studentNameInput = document.getElementById("studentName");
studentNameInput.addEventListener("focus", function() {
  this.style.background = "#fff0df";
});
studentNameInput.addEventListener("blur", function() {
  this.style.background = "white";
});
studentNameInput.addEventListener("input", function() {
  document.getElementById("formOutput").textContent =
    "You entered: " + this.value;
});
document.getElementById("testForm").addEventListener("submit", function(event) {
  event.preventDefault();
  document.getElementById("formOutput").textContent =
    "Form submitted. Welcome, " + studentNameInput.value + "!";
});

// MODULE 4: EVENT HANDLING AND TRIGGERS
function inlineEvent() {
  document.getElementById("triggerOutput").textContent =
    "Inline event handler executed.";
}

document.getElementById("domBtn").onclick = function() {
  document.getElementById("triggerOutput").textContent =
    "DOM event property (onclick) executed.";
};

function triggerMessage() {
  document.getElementById("triggerOutput").textContent =
    "addEventListener() executed.";
}
const triggerButton = document.getElementById("triggerBtn");
triggerButton.addEventListener("click", triggerMessage);

function removeEvent() {
  triggerButton.removeEventListener("click", triggerMessage);
  document.getElementById("triggerOutput").textContent =
    "The click event listener has been removed. Refresh the page to add it again.";
}

document.getElementById("actualCartBtn").addEventListener("click", function() {
  addToCart("Test Item", 10);
  document.getElementById("triggerOutput").textContent =
    "Test item added using a click event.";
});

function autoAdd() {
  document.getElementById("actualCartBtn").click();
}

document.getElementById("cart").addEventListener("cartUpdated", function() {
  document.getElementById("triggerOutput").textContent =
    "Custom cartUpdated event received: cart has changed.";
});

function dispatchCartEvent() {
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

document.addEventListener("orderPlaced", function(event) {
  document.getElementById("triggerOutput").textContent =
    `Custom event received. Order ${event.detail.orderId}: ${event.detail.status}`;
});

function customEvent() {
  const orderEvent = new CustomEvent("orderPlaced", {
    detail: { orderId: 101, status: "Success" }
  });
  document.dispatchEvent(orderEvent);
}

// MODULE 5: POPUP BOXES
function alertBox() {
  alert("Welcome to Campus Canteen!");
}

function confirmBox() {
  const result = confirm("Do you want to place a sample order?");
  document.getElementById("popupOutput").textContent =
    result ? "Order Confirmed." : "Order Cancelled.";
}

function promptBox() {
  const customerName = prompt("Please enter your name:");
  if (customerName !== null && customerName.trim() !== "") {
    document.getElementById("popupOutput").textContent =
      "Welcome, " + customerName.trim() + "!";
  } else {
    document.getElementById("popupOutput").textContent =
      "No customer name entered.";
  }
}

// MINI APPLICATION: FOOD MENU AND SHOPPING CART
function addToCart(name, price) {
  const existingItem = cart.find(item => item.name === name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ name: name, price: price, quantity: 1 });
  }
  renderCart();
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function changeQuantity(name, amount) {
  const item = cart.find(food => food.name === name);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(food => food.name !== name);
  }
  renderCart();
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function removeItem(name) {
  cart = cart.filter(item => item.name !== name);
  renderCart();
  document.getElementById("cart").dispatchEvent(new Event("cartUpdated"));
}

function renderCart() {
  const cartElement = document.getElementById("cart");
  cartElement.innerHTML = "";

  if (cart.length === 0) {
    cartElement.innerHTML = "<p>Your cart is empty.</p>";
  } else {
    cart.forEach(item => {
      const row = document.createElement("div");
      row.className = "cart-item";

      const details = document.createElement("span");
      details.textContent =
        `${item.name} — ₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}`;

      const controls = document.createElement("div");
      controls.className = "cart-controls";

      const minus = document.createElement("button");
      minus.textContent = "−";
      minus.setAttribute("aria-label", "Decrease " + item.name);
      minus.addEventListener("click", () => changeQuantity(item.name, -1));

      const quantity = document.createElement("span");
      quantity.textContent = item.quantity;

      const plus = document.createElement("button");
      plus.textContent = "+";
      plus.setAttribute("aria-label", "Increase " + item.name);
      plus.addEventListener("click", () => changeQuantity(item.name, 1));

      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.className = "secondary";
      remove.addEventListener("click", () => removeItem(item.name));

      controls.append(minus, quantity, plus, remove);
      row.append(details, controls);
      cartElement.appendChild(row);
    });
  }

  updateBill();
}

function updateBill() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const gst = subtotal * gstRate;
  const discount = calculateDiscount(subtotal);
  const finalTotal = subtotal + gst - discount;

  document.getElementById("subtotal").textContent = subtotal.toFixed(2);
  document.getElementById("gst").textContent = gst.toFixed(2);
  document.getElementById("discount").textContent = discount.toFixed(2);
  document.getElementById("finalTotal").textContent = finalTotal.toFixed(2);
}

function clearCart() {
  cart = [];
  renderCart();
}

function placeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add food items first.");
    return;
  }

  const customerName = prompt("Please enter your name:");
  if (customerName === null || customerName.trim() === "") {
    alert("Order cancelled. Customer name is required.");
    return;
  }

  const total = document.getElementById("finalTotal").textContent;
  const confirmed = confirm(
    `Hello ${customerName.trim()}, your total is ₹${total}. Do you want to place the order?`
  );

  if (confirmed) {
    const orderEvent = new CustomEvent("orderPlaced", {
      detail: { orderId: Date.now(), status: "Success" }
    });
    document.dispatchEvent(orderEvent);
    alert("Thank you, " + customerName.trim() + "! Your order was placed successfully.");
    cart = [];
    renderCart();
  } else {
    alert("Your order was not placed.");
  }
}

// Search food items using the input event
document.getElementById("searchFood").addEventListener("input", function() {
  const searchText = this.value.toLowerCase();
  document.querySelectorAll(".food-card").forEach(card => {
    const foodName = card.dataset.name.toLowerCase();
    card.style.display = foodName.includes(searchText) ? "" : "none";
  });
});

// Anonymous function used as an event callback
document.getElementById("anonymousBtn").addEventListener("click", function() {
  document.getElementById("functionOutput").textContent =
    "Anonymous function executed when the button was clicked.";
});

// IIFE: runs immediately when this script is loaded
(function() {
  console.log("Canteen Application Initialized");
  renderCart();
})();
