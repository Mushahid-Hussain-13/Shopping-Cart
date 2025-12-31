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


/**-------------------------
 * Add To Cart
---------------------------*/

const productContainer = document.querySelector("#product .container");

let basket = JSON.parse(localStorage.getItem("data")) || [];

function generateProducts(data) {
  productContainer.innerHTML = data.map((item) => {
    let { id, img, title, desc, price } = item;
    let search = basket.find((x) => x.id === id) || [];
    return `
      <div id="product-${id}" class="item">
            <div class="banner">
              <img src="${img}" alt="${title}">
            </div>
            <h3 class="title">${title}</h3>
            <p class="desc">${desc}</p>

            <div class="price-wrapper">
              <h4>Price: $${price}</h4>
              <div class="price-child">
                <button class="decrease" onclick="decrement(${id})">
                  <ion-icon name="remove-outline"></ion-icon>
                </button>
                <p id="${id}" class="quantity">${search.item ? search.item : 0}</p>
                <button class="increase" onclick="increament(${id})">
                  <ion-icon name="add-outline"></ion-icon>
                </button>
              </div>
            </div>
          </div>
    `
  }).join("");
}
generateProducts(productItemData);


function increament(productID) {
  const search = basket.find((x) => x.id === productID);

  if (search === undefined) {
    basket.push({
      id: productID,
      item: 1,
    })
  } else {
    search.item += 1;
  }

  update(productID);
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
  localStorage.setItem("data", JSON.stringify(basket));
}

function update(productID) {
  let search = basket.find((x) => x.id === productID);
  document.getElementById(productID).innerHTML = search.item;
  calculation();
}

function calculation() {
  const cartAmount = document.getElementById("cartAmount");
  const numbers = basket.map((x) => x.item).reduce((x, y) => x + y, 0);
  cartAmount.innerHTML = numbers;
}
calculation();
