/* ======================
   VARIABLES GLOBALES
====================== */
const cart = [];
const cartCount = document.getElementById('cart-count');
const year = document.getElementById('year');

/* ======================
   AÑO AUTOMÁTICO
====================== */
if (year) {
  year.textContent = new Date().getFullYear();
}

/* ======================
   CARRITO
====================== */
document.querySelectorAll('.add-cart').forEach(btn => {
  btn.addEventListener('click', () => {
    const product = btn.dataset.product;
    cart.push(product);
    cartCount.textContent = cart.length;
  });
});

/* ======================
   TOGGLE INFO PRODUCTO
====================== */
document.querySelectorAll('.toggle-info').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.product-card');
    card.classList.toggle('active');
  });
});

/* ======================
   NAVBAR
====================== */
const toggle = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');
const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdown = document.querySelector('.dropdown');

if (toggle) {
  toggle.addEventListener('click', () => {
    menu.classList.toggle('active');
  });
}

if (dropdownBtn) {
  dropdownBtn.addEventListener('click', () => {
    dropdown.classList.toggle('open');
  });
}

/* ======================
   CARRUSEL
====================== */
const track = document.querySelector('.carousel-track');
let index = 0;

if (track) {
  setInterval(() => {
    index = (index + 1) % track.children.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  }, 3500);
}
