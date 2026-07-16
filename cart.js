let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");

let subtotal = 0;

cart.forEach(product => {
    subtotal += product.price;

    cartItems.innerHTML += `
        <div class="cart-item">
            <img src="${product.image}" width="100">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
        </div>
    `;
});

let gst = subtotal * 0.18;
let total = subtotal + gst;

document.getElementById("subtotal").innerText = `${subtotal}`;
document.getElementById("gst").innerText = `${gst.toFixed(2)}`;
document.getElementById("total").innerText = `${total.toFixed(2)}`;