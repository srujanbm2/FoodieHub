const cartContainer = document.getElementById("cart-items");
const totalElement = document.getElementById("total");
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function displayCart() {
  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty!</p>";
  } else {
    cart.forEach((item, index) => {
      total += item.price;
      const div = document.createElement("div");
      div.classList.add("cart-item");
      div.innerHTML = `
        <span>${item.name}</span>
        <span>₹${item.price}</span>
        <button onclick="removeItem(${index})">❌</button>
      `;
      cartContainer.appendChild(div);
    });
  }

  totalElement.textContent = "Total: ₹" + total;
}

function removeItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

document.getElementById("checkout").onclick = () => {
  alert("Thank you for ordering! (This is a demo)");
  localStorage.removeItem("cart");
  displayCart();
};

displayCart();
