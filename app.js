
///
const hearts = document.querySelectorAll(".fa-heart");
const cards = document.querySelectorAll(".card");
const searchInput = document.querySelector(".search input");
const cartIcon = document.querySelector(".fa-cart-shopping");
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");
const themeBtn = document.querySelector(".theme-btn");

// let cartCount = 0;

//
hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("fa-solid");
    heart.classList.toggle("active");

    if (heart.classList.contains("active")) {
      heart.style.color = "#ff3055";

      showToast("Added to Favorites ❤️");
    } else {
      heart.style.color = "#bfbfbf";

      showToast("Removed from Favorites");
    }
  });
});



//////////////
let API = "https://fakestoreapi.com/products";
const wrapper = document.querySelector(".product-list");
const searchInp = document.querySelector(".search input");

const getProducts = async (inpValue = "") => {
  try {
    const request = await fetch(API);
    const products = await request.json();
    console.log(products);

    // Search uchun filterlab olish ma'lumotlarni
    const filteredProducts = products.filter((product) => {
      return product.title.toLowerCase().includes(inpValue.toLowerCase());
    });

    wrapper.innerHTML = "";

    filteredProducts.forEach((item) => {
      let newTitle =
        item.title.length > 30 ? item.title.slice(0, 30) + "..." : item.title;

      let newDescription =
        item.description.length > 50
          ? item.description.slice(0, 50) + "..."
          : item.description;

      wrapper.innerHTML += `
        <div class='card'>
            <img src='${item.image}' width='300' />
            <h3>${newTitle}</h3>
            <h4><mark>${item.price} $</mark></h4>
            <button class='buyNowBtn' onclick="addToCart(${item.id})">Buy Now</button>
            <i class="fa-regular fa-heart"></i>
      
        </div>`;
    });
  } catch (error) {
    console.log(error);
  }
};

getProducts();

searchInp.addEventListener("input", (e) => {
  getProducts(e.target.value);
});

// Header elements
const headerBtn = document.getElementById("headerBtn");
const cartCount = document.getElementById("cartCount");

// Card element
const cardBtn = document.getElementById("cardBtn");

// Cart elements
const cart = document.getElementById("cart");
const cartClose = document.getElementById("cartClose");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const cartItems = document.getElementById("cartItems");
const clearCarts=document.getElementById('clearCarts')

///////////////////////// 1.Cart ochish va yopish ////////////////////////
headerBtn.addEventListener("click", () => {
  cart.style.display = "block";
});
cartClose.addEventListener("click", () => {
  cart.style.display = "none";
});

let count = 0;
let total = 0;

/////////////////// 2.Savatchaga tovar qo'shish /////////////////////////////
const addToCart = (imgId, titleId, priceId) => {
  const img = document.getElementById(imgId).src;
  const title = document.getElementById(titleId).textContent;
  const price = +document.getElementById(priceId).textContent;
  
  cartItems.innerHTML += `

    <div class='cartItem'>
        <img src='${img}' alt='${title}'/>
        <div>
            <h3>${title}</h3>
            <p>${price}$</p>
            <button onclick=addToCart'(${produckt.id})'>Add to Cart</button>
        </div>
    </div>
    `;

  // Sanoqlar va Narxlar kopayishi
  count++;
  total += price;

  // Sanoqlar va Narxlar ni korsatish
  cartCount.textContent = count;
  totalItems.textContent = count;
  totalPrice.textContent = total;
};
/////////////////////// Savatchani tozalash////////////////
clearCarts.addEventListener("click",()=>{
    cartItems.innerHTML=''
    
    cartCount.textContent=0
    totalItems.textContent=0
    totalPrice.textContent=0
})