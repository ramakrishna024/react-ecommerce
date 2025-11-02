// Get cart from localStorage
export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

// Save cart to localStorage
export const saveCart = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// Add product to cart
export const addToCart = (product) => {
  let cart = getCart();
  const index = cart.findIndex(item => item.id === product.id);
  if (index >= 0) {
    cart[index].quantity += 1; // Increase quantity if already in cart
  } else {
    cart.push({ ...product, quantity: 1 });
  }
  saveCart(cart);
};

// Remove product from cart
export const removeFromCart = (id) => {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
};

// Update quantity
export const updateQuantity = (id, qty) => {
  let cart = getCart();
  cart = cart.map(item => item.id === id ? { ...item, quantity: qty } : item);
  saveCart(cart);
};
