const restaurants = [
  {
    id: "r1",
    name: "Masala Magic",
    cuisine: "Indian",
    rating: 4.7,
    eta: "30 min",
    img: "https://b.zmtcdn.com/data/pictures/chains/6/20985926/bddc64b7aa805f8f3c0ba55d323f0b43.png",
    menu: [
      { id: "m1", 
        name: "Butter Chicken", 
        price: 279,
        img: "https://b.zmtcdn.com/data/pictures/chains/6/20985926/bddc64b7aa805f8f3c0ba55d323f0b43.png"
       },
      { id: "m2", name: "Paneer Tikka", price: 229 },
    ]
  },
  {
    id: "r2",
    name: "Sushi Sky",
    cuisine: "Japanese",
    rating: 4.6,
    eta: "35 min",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTo6DikygU_Uuikzuc4tWAOpjOlMO7fklhirA&s",
    menu: [
      { id: "m3", name: "California Roll", price: 299 },
      { id: "m4", name: "Miso Soup", price: 99 },
    ]
  }
];

let cart = JSON.parse(localStorage.getItem("swiftbite_cart")) || [];

function saveCart() {
  localStorage.setItem("swiftbite_cart", JSON.stringify(cart));
  updateCartCount();
}
function updateCartCount() {
  const el = document.getElementById("cartCount");
  if (el) el.textContent = cart.length;
}
function addToCart(item) {
  cart.push(item);
  saveCart();
  alert(item.name + " added to cart!");
}

function renderRestaurantsPage() {
  const list = document.getElementById("restaurantList");
  if (!list) return;
  list.innerHTML = restaurants
    .map(
      (r) => `
      <div class="card">
        <img src="${r.img}" />
        <div class="card-body">
          <h3>${r.name}</h3>
          <p>${r.cuisine}</p>
          <p>⭐ ${r.rating} • ⏱️ ${r.eta}</p>
          <a href="menu.html?id=${r.id}" class="btn">View Menu</a>
        </div>
      </div>
    `
    )
    .join("");
}

function renderMenuPage() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const res = restaurants.find((r) => r.id === id);
  if (!res) return;
  document.getElementById("restaurantName").textContent = res.name;
  document.getElementById("menuList").innerHTML = res.menu
    .map(
      (m) => `
      <div class="card">
        <div class="card-body">
          <h3>${m.name}</h3>
          <p>₹${m.price}</p>
          <button class="btn" onclick='addToCart(${JSON.stringify(m)})'>Add to Cart</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderCartPage() {
  const table = document.getElementById("cartTable");
  if (!table) return;
  if (cart.length === 0) {
    table.innerHTML = "<tr><td>Your cart is empty.</td></tr>";
    return;
  }
  let rows = cart
    .map((i, index) => `
      <tr>
        <td>${i.name}</td>
        <td>₹${i.price}</td>
        <td><button class="btn" onclick="removeItem(${index})">Remove</button></td>
      </tr>
    `)
    .join("");
  let total = cart.reduce((sum, i) => sum + i.price, 0);
  rows += `<tr><td><b>Total</b></td><td colspan="2">₹${total}</td></tr>`;
  table.innerHTML = rows;
}
function removeItem(index) {
  cart.splice(index, 1);
  saveCart();
  renderCartPage();
}

function renderCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Order placed successfully!");
    cart = [];
    saveCart();
    window.location.href = "index.html";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  updateCartCount();
  renderRestaurantsPage();
  renderMenuPage();
  renderCartPage();
  renderCheckout();

  const featured = document.getElementById("featured");
  if (featured)
    featured.innerHTML = restaurants
      .map(
        (r) => `
        <div class="card">
          <img src="${r.img}" />
          <div class="card-body">
            <h3>${r.name}</h3>
            <p>${r.cuisine}</p>
            <p>⭐ ${r.rating} • ⏱️ ${r.eta}</p>
            <a href="menu.html?id=${r.id}" class="btn">View Menu</a>
          </div>
        </div>`
      )
      .join("");
});
