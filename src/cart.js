"use strict";

const header = document.querySelector("[data-header]");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    header.classList.add("active");
  } else {
    header.classList.remove("active");
  }
});

function addEventOnElements(elements, eventType, callback) {
  for (let i = 0; i < elements.length; i++) {
    elements[i].addEventListener(eventType, callback);
  }
}

const navTogglers = document.querySelectorAll("[data-nav-toggler]");
const navbar = document.querySelector("[data-navbar]");
const overlay = document.querySelector("[data-overlay]");

function handleNavbar() {
  navbar.classList.toggle("active");
  overlay.classList.toggle("active");
  document.body.classList.toggle("active");
}

addEventOnElements(navTogglers, "click", handleNavbar);

/**-------------------------------
 * CART PAGE
 ---------------------------------*/

const cartWrapper = document.getElementById("cart-wrapper");
let basket = JSON.parse(localStorage.getItem("data")) || [];

function calculation() {
  const cartAmount = document.getElementById("cartAmount");
  const numbers = basket.map((x) => x.item).reduce((x, y) => x + y, 0);
  cartAmount.innerHTML = numbers;
}
calculation();

function generateProducts() {
  if (basket.length !== 0) {
    cartWrapper.innerHTML = basket.map((x) => {
      let {id, item} = x;
      let search = productItemData.find((y) => y.id === id) || [];
      return `
      <div class="cart-item">
          <div class="left">
            <img src="${search.img}" alt="">
          </div>
          <div class="right">
            <h3 class="title">${search.title}</h3>
            <h4 class="pri">$${search.price}</h4>
            <button class="remove-cart" onclick="removeItem(${id})">
              <ion-icon name="close-outline" aria-hidden="true"></ion-icon>
            </button>
            <div class="price-wrapper">
              <div class="price-child">
                <button class="decrease" onclick="decrement(${search.id})">
                  <ion-icon name="remove-outline"></ion-icon>
                </button>
                <p id="${search.id}" class="quantity">${item}</p>
                <button class="increase" onclick="increament(${search.id})">
                  <ion-icon name="add-outline"></ion-icon>
                </button>
              </div>
            </div>
            <h4>$${item * search.price}</h4>

          </div>
        </div>
    `;
    }).join("");
  } else {
    cartWrapper.innerHTML = `
      <h2>Cart is empty</h2>
      <a href="index.html">
        <button class="empty-btn">Go to home</button>
      </a>
    `;
  }
}
generateProducts();


function increament(productID) {
  const search = basket.find((x) => x.id === productID);

  if (search === undefined) {
    basket.push({
      id: productID,
      item: 1,
    });
  } else {
    search.item += 1;
  }

  update(productID);
  generateProducts();
  totalAmount();
  localStorage.setItem("data", JSON.stringify(basket));
}

function decrement(productID) {
  let search = basket.find((x) => x.id === productID);

  if (search === undefined) return;
  else if (search.item === 0) return;
  else {
    search.item -= 1;
  }

  update(productID);
  basket = basket.filter((x) => x.item !== 0);
  generateProducts();
  totalAmount();
  localStorage.setItem("data", JSON.stringify(basket));
}

function update(productID) {
  let search = basket.find((x) => x.id === productID);
  document.getElementById(productID).innerHTML = search.item;
  calculation();
}

function removeItem(productID) {
  basket = basket.filter((x) => x.id !== productID);
  generateProducts();
  totalAmount();
  calculation();
  localStorage.setItem("data", JSON.stringify(basket));
}

function totalAmount() {
  if (basket.length !== 0) {
    let amount = basket.map((x) => {
      let { id, item } = x;
      let search = productItemData.find((y) => y.id === id) || [];
      return item * search.price;
    }).reduce((x,y) => x + y, 0);
    document.getElementById('totalBill').innerHTML = 'Total Bill: $' + amount;
  } else {
    document.getElementById('totalBill').innerHTML = 'Total Bill: $' + 0;
  };
}

totalAmount();
