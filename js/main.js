function saveRestaurant(name) {
  localStorage.setItem("selectedRestaurant", name);
}

// Updated realistic menu data with real images
const menus = {
  "Spice Villa": [
    { name: "Paneer Butter Masala", price: 220, img: "images/food1.jpg" },
    { name: "Garlic Naan", price: 50, img: "images/food2.jpg" },
    { name: "Chicken Biryani", price: 280, img: "images/food3.jpg" },
    { name: "Tandoori Chicken", price: 300, img: "images/food4.jpg" },
    { name: "Masala Dosa", price: 150, img: "images/food5.jpg" },
    { name: "Butter Chicken", price: 270, img: "images/food4.jpg" },
    { name: "Veg Fried Rice", price: 180, img: "images/food3.jpg" },
  ],
  "Pasta Paradise": [
    { name: "Alfredo Pasta", price: 180, img: "images/food6.jpg" },
    { name: "Margherita Pizza", price: 250, img: "images/food7.jpg" },
    { name: "Garlic Bread", price: 70, img: "images/food8.jpg" },
    { name: "Veg Lasagna", price: 200, img: "images/food9.jpg" },
    { name: "Bruschetta", price: 120, img: "images/food10.jpg" },
    { name: "Cheese Burst Pizza", price: 300, img: "images/food7.jpg" },
    { name: "Penne Arrabiata", price: 190, img: "images/food6.jpg" },
  ]
};

// Dynamically load restaurant menu
if (document.getElementById("restaurant-name")) {
  const restaurant = localStorage.getItem("selectedRestaurant");
  document.getElementById("restaurant-name").textContent = `${restaurant} Menu 🍴`;

  const menuItems = menus[restaurant];
  const container = document.getElementById("menu-items");

  if (!menuItems) {
    container.innerHTML = "<p>No menu found for this restaurant!</p>";
  } else {
    menuItems.forEach(item => {
      const div = document.createElement("div");
      div.classList.add("menu-item");
      div.innerHTML = `
        <img src="${item.img}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>₹${item.price}</p>
        <button onclick="addToCart('${item.name}', ${item.price})">Add to Cart</button>
      `;
      container.appendChild(div);
    });
  }
}

// Cart functionality
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`✅ ${name} added to cart!`);
}
