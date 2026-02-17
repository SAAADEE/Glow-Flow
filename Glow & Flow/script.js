let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount(){
    let count = document.getElementById("cart-count");
    if(count){
        count.innerText = cart.length;
    }
}

function addToCart(name, price){
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Product added to cart 🛍️");
}

function displayCart(){
    let cartItems = document.getElementById("cart-items");
    let totalElement = document.getElementById("total");

    if(!cartItems || !totalElement) return;

    let total = 0;
    cartItems.innerHTML = "";

    if(cart.length === 0){
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.innerText = "0";
        return;
    }

    cart.forEach((item,index)=>{
        cartItems.innerHTML += `
        <p>
        ${item.name} - ${item.price} SAR
        <button onclick="removeItem(${index})">Remove</button>
        </p>`;
        total += item.price;
    });

    totalElement.innerText = total;
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCount();
}

function completePayment(){
    localStorage.removeItem("cart");
    cart = [];
    displayCart();
    updateCartCount();

    let success = document.getElementById("successMessage");
    if(success){
        success.style.display="block";
    }
}

window.addEventListener("load",()=>{
    let products = document.querySelectorAll(".product");
    products.forEach((product,i)=>{
        setTimeout(()=>{
            product.classList.add("show");
        }, i*150);
    });

    updateCartCount();
    displayCart();
});

window.onscroll = function(){
    let btn = document.getElementById("topBtn");
    if(!btn) return;

    if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){
        btn.style.display="block";
    }else{
        btn.style.display="none";
    }
}

function topFunction(){
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}
