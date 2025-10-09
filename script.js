const apiUrl = 'https://fakestoreapi.com/products';

const productsContainer = document.getElementById('products-container');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsList = document.getElementById('cart-items');

const cart = [];

const displayProducts = (products) => {
  productsContainer.innerHTML = ''; 

  products.forEach((product) => {
    const productElement = document.createElement('div');
    productElement.classList.add('product');
    productElement.innerHTML = `
        <img src="${product.image}" alt="${product.title}">
        <h3 class="title">${product.title}</h3>
        <p class="price">$${product.price}</p>
        <button onclick="addToCart(${product.id}, '${product.title}', '${product.image}', ${product.price})">Add to Cart</button>
      `;
    productsContainer.appendChild(productElement);
  });
};


async function fetchProducts() {
  try {
    const response = await fetch(apiUrl);
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    console.error('Error fetching products:', error);
  }
}


const addToCart = (id, title, image, price) => {
  const existingProductIndex = cart.findIndex((item) => item.id === id);

  if (existingProductIndex === -1) {
    cart.push({
      id,
      title,
      image,
      price,
      quantity: 1,
    });
  } else {
    cart[existingProductIndex].quantity += 1;
  }

  console.log(cart); 
  alert(`${title} added to cart!`);
};


closeCartBtn.addEventListener('click', () => {
  cartModal.style.display = 'none';
});


const displayCart = () => {
  cartItemsList.innerHTML = ''; 

  cart.forEach((item) => {
    const cartItem = document.createElement('li');
    cartItem.innerHTML = `
      <span>${item.title} (x${item.quantity})</span>
      <span>$${item.price * item.quantity}</span>
    `;
    cartItemsList.appendChild(cartItem);
  });
};


cartBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    alert('Your cart is empty.');
  } else {
    displayCart();
    cartModal.style.display = 'flex';
  }
});

fetchProducts();
