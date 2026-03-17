let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = JSON.parse(localStorage.getItem("total")) || 0;

function addToCart(item, price){
cart.push({item, price});
total += price;

localStorage.setItem("cart", JSON.stringify(cart));
localStorage.setItem("total", total);

updateNavCart();
alert(item + " added");
}

function displayCart(){
let list = document.getElementById("cartItems");
if(!list) return;

list.innerHTML="";

cart.forEach((c,index)=>{
let li=document.createElement("li");

li.innerHTML = `${c.item} - ₹${c.price}
<button onclick="removeItem(${index})">❌</button>`;

list.appendChild(li);
});

document.getElementById("total").innerText = total;
document.getElementById("cartCount").innerText = cart.length;
}

function removeItem(index){
total -= cart[index].price;
cart.splice(index,1);

localStorage.setItem("cart", JSON.stringify(cart));
localStorage.setItem("total", total);

displayCart();
updateNavCart();
}

function showTotal(){
document.getElementById("payTotal").innerText = total;
}

function checkout(){
let status=document.getElementById("status");

status.innerText="Order Placed ✅";

setTimeout(()=>{status.innerText="Preparing 🍳"},3000);
setTimeout(()=>{status.innerText="Out for Delivery 🚚"},6000);
setTimeout(()=>{
status.innerText="Delivered 🎉";
cart=[];
total=0;
localStorage.clear();
updateNavCart();
},10000);
}

function updateNavCart(){
let nav=document.getElementById("navCartCount");
if(nav){
nav.innerText = cart.length;
}
}