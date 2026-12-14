
"use strict";
var $=function(id){return document.getElementById(id)};
// name, category, price, was, rating, hue, shape
var PRODUCTS=[
["Wireless Headphones","Audio",2499,3999,4.6,18,"circle"],["Bluetooth Speaker","Audio",1799,2999,4.4,32,"rect"],
["Mechanical Keyboard","Computing",3499,4999,4.8,210,"rect"],["Wireless Mouse","Computing",999,1599,4.5,150,"circle"],
["USB-C Hub 7-in-1","Computing",1899,2799,4.3,260,"rect"],["Laptop Stand","Computing",1299,1999,4.6,200,"tri"],
["Ceramic Mug Set","Home",699,1099,4.7,8,"rect"],["Desk Lamp","Home",1199,1899,4.5,45,"tri"],
["Cotton Bedsheet","Home",899,1499,4.4,330,"rect"],["Water Bottle 1L","Fitness",499,799,4.6,190,"rect"],
["Yoga Mat","Fitness",799,1299,4.5,120,"rect"],["Dumbbell Pair 5kg","Fitness",1499,2199,4.7,0,"circle"],
["Backpack 25L","Travel",1599,2499,4.6,240,"tri"],["Travel Organizer","Travel",599,999,4.3,280,"rect"],
["Sunglasses","Fashion",899,1799,4.2,50,"circle"],["Cotton T-Shirt","Fashion",549,999,4.4,160,"tri"]
].map(function(p,i){return{id:i+1,name:p[0],cat:p[1],price:p[2],was:p[3],rating:p[4],hue:p[5],shape:p[6]};});
var cats=[];PRODUCTS.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat);});
$("cat").innerHTML='<option value="">All categories</option>'+cats.map(function(c){return "<option>"+c+"</option>"}).join("");
function inr(n){return "₹"+n.toLocaleString("en-IN");}
function art(p){
 var c="hsl("+p.hue+",65%,45%)",bg="hsl("+p.hue+",80%,90%)",shape="";
 if(p.shape==="circle")shape='<circle cx="50" cy="45" r="26" fill="'+c+'"/><circle cx="50" cy="45" r="12" fill="#fff" opacity=".55"/>';
 else if(p.shape==="tri")shape='<path d="M50 16 L82 74 H18 Z" fill="'+c+'"/><circle cx="50" cy="54" r="9" fill="#fff" opacity=".55"/>';
 else shape='<rect x="24" y="20" width="52" height="50" rx="9" fill="'+c+'"/><rect x="36" y="32" width="28" height="10" rx="5" fill="#fff" opacity=".55"/>';
 return '<div class="art" style="background:'+bg+'"><svg width="100" height="90" viewBox="0 0 100 90">'+shape+"</svg></div>";
}
function renderGrid(){
 var q=$("q").value.trim().toLowerCase(),cat=$("cat").value,sort=$("sort").value;
 var list=PRODUCTS.filter(function(p){return(!q||p.name.toLowerCase().indexOf(q)>-1)&&(!cat||p.cat===cat);});
 list.sort(function(a,b){return sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:
  sort==="name"?a.name.localeCompare(b.name):b.rating-a.rating;});
 $("grid").innerHTML=list.length?list.map(function(p){
  return '<div class="card">'+art(p)+"<h3>"+p.name+"</h3><div>"+p.cat+" · <svg width='13' height='13' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true' style='vertical-align:-1px'><path d='M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z'/></svg> "+p.rating+
  '</div><div class="price">'+inr(p.price)+' <span class="was">'+inr(p.was)+"</span></div>"+
  '<button data-add="'+p.id+'" style="margin-top:10px">Add to cart</button></div>';}).join("")
  :"<p>No products match your search.</p>";
 Array.prototype.forEach.call($("grid").querySelectorAll("[data-add]"),function(b){
  b.onclick=function(){addToCart(+b.dataset.add);};});
}
["q","cat","sort"].forEach(function(id){$(id).addEventListener("input",renderGrid);$(id).addEventListener("change",renderGrid);});
// cart: {id:qty}
function load(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
var cart=load("p130-cart",{}),orders=load("p130-orders",[]);
function saveCart(){try{localStorage.setItem("p130-cart",JSON.stringify(cart))}catch(e){}}
function cartTotal(){return Object.keys(cart).reduce(function(s,id){
 var p=PRODUCTS.filter(function(x){return x.id===+id})[0];return s+(p?p.price*cart[id]:0);},0);}
function addToCart(id){cart[id]=(cart[id]||0)+1;saveCart();renderCart();}
function renderCart(){
 var ids=Object.keys(cart);
 if(!ids.length){$("cart").innerHTML="<p>Your cart is empty. Add something from the catalogue.</p>";return;}
 var sub=cartTotal(),ship=sub>=999?0:79;
 $("cart").innerHTML="<table><tr><th>Product</th><th>Qty</th><th>Line total</th><th></th></tr>"+
 ids.map(function(id){var p=PRODUCTS.filter(function(x){return x.id===+id})[0];
  return "<tr><td>"+p.name+'</td><td><button class="small ghost" data-dec="'+id+'">−</button> '+cart[id]+
  ' <button class="small ghost" data-inc="'+id+'">+</button></td><td>'+inr(p.price*cart[id])+
  '</td><td><button class="small ghost" data-rem="'+id+'">Remove</button></td></tr>';}).join("")+
 "</table><p>Subtotal: <b>"+inr(sub)+"</b> · Shipping: <b>"+(ship?inr(ship):"FREE")+
 "</b> (free over ₹999) · Total: <b>"+inr(sub+ship)+"</b></p>";
 Array.prototype.forEach.call($("cart").querySelectorAll("[data-inc]"),function(b){b.onclick=function(){cart[b.dataset.inc]++;saveCart();renderCart();};});
 Array.prototype.forEach.call($("cart").querySelectorAll("[data-dec]"),function(b){b.onclick=function(){
  cart[b.dataset.dec]--;if(cart[b.dataset.dec]<=0)delete cart[b.dataset.dec];saveCart();renderCart();};});
 Array.prototype.forEach.call($("cart").querySelectorAll("[data-rem]"),function(b){b.onclick=function(){
  delete cart[b.dataset.rem];saveCart();renderCart();};});
}
function renderOrders(){
 $("orders").innerHTML=orders.length?orders.map(function(o){
  return '<div class="card" style="margin:10px 0"><b>Order '+o.id+"</b> · "+o.date+" · "+o.items+
  " item(s) · <b>"+inr(o.total)+"</b><br>"+o.name+" · "+o.pay+" · Status: <b>Placed (demo)</b></div>";}).join("")
  :"<p>No orders yet.</p>";
}
$("checkout").addEventListener("submit",function(e){e.preventDefault();
 var name=$("cName").value.trim(),email=$("cEmail").value.trim(),
 addr=$("cAddr").value.trim(),pay=$("cPay").value;
 $("cErr").textContent="";$("cOk").textContent="";
 if(!Object.keys(cart).length){$("cErr").textContent="Your cart is empty — add a product first.";return;}
 if(name.length<2){$("cErr").textContent="Enter your full name.";return;}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){$("cErr").textContent="Enter a valid email.";return;}
 if(addr.length<10){$("cErr").textContent="Enter a fuller delivery address (10+ characters).";return;}
 if(!pay){$("cErr").textContent="Choose a payment method.";return;}
 var sub=cartTotal(),total=sub+(sub>=999?0:79);
 var items=Object.keys(cart).reduce(function(s,id){return s+cart[id]},0);
 var order={id:"ORD-"+Date.now().toString(36).toUpperCase(),date:new Date().toISOString().slice(0,10),
  items:items,total:total,name:name,pay:pay};
 orders.unshift(order);try{localStorage.setItem("p130-orders",JSON.stringify(orders))}catch(e){}
 cart={};saveCart();renderCart();renderOrders();
 $("cOk").textContent="Order "+order.id+" placed (demo). Total "+inr(total)+". No payment was taken.";
});
renderGrid();renderCart();renderOrders();
