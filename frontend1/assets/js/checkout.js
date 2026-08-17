const O_API="http://localhost:5000/api";
const O_MONEY=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
const O_CART=()=>{try{return JSON.parse(localStorage.getItem("cart"))||[]}catch{return[]}};
const O_IMG=p=>p.image||"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=600&q=80";

function renderCheckout(){
 const c=O_CART(),root=document.getElementById("checkoutSummary");
 if(!c.length){location.href="cart.html";return}
 const sub=c.reduce((a,x)=>a+(Number(x.price)||0)*Number(x.quantity||0),0),delivery=sub>=999?0:79,total=sub+delivery;
 root.innerHTML=`<h2>Order summary</h2>${c.map(p=>`<div class="mini-item"><img src="${O_IMG(p)}"><div><strong>${p.name}</strong><small>${p.quantity} × ${O_MONEY(p.price)}</small></div><strong>${O_MONEY(p.price*p.quantity)}</strong></div>`).join("")}<div class="summary-line" style="margin-top:15px"><span>Subtotal</span><strong>${O_MONEY(sub)}</strong></div><div class="summary-line"><span>Delivery</span><strong>${delivery?"₹79":"FREE"}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${O_MONEY(total)}</strong></div>`;
}

async function placeOrder(e){
 e.preventDefault();
 const c=O_CART();if(!c.length)return;
 const msg=document.getElementById("checkoutMessage");msg.textContent="Processing order...";msg.className="auth-message success";
 const user=JSON.parse(localStorage.getItem("user")||"null"),token=localStorage.getItem("token")||"";
 const sub=c.reduce((a,x)=>a+(Number(x.price)||0)*Number(x.quantity||0),0);
 const delivery=sub>=999?0:79,total=sub+delivery;
 const order={
  items:c.map(x=>({product:x._id||x.id,name:x.name,quantity:x.quantity,price:x.price,image:x.image})),
  totalAmount:total,totalPrice:total,
  shippingAddress:{
   fullName:document.getElementById("fullName").value,
   phone:document.getElementById("phone").value,
   address:document.getElementById("address").value,
   city:document.getElementById("city").value,
   state:document.getElementById("state").value,
   pincode:document.getElementById("pincode").value
  },
  paymentMethod:document.querySelector("input[name=payment]:checked").value
 };
 try{
  const r=await fetch(`${O_API}/orders`,{method:"POST",headers:{"Content-Type":"application/json",...(token?{Authorization:`Bearer ${token}`}:{})},body:JSON.stringify(order)});
  const d=await r.json();
  if(!r.ok)throw Error(d.message||"Order API failed");
  localStorage.setItem("lastOrder",JSON.stringify(d.order||d));
 }catch(err){
  // Demo fallback: keep the order locally so the complete frontend flow works.
  const localOrders=JSON.parse(localStorage.getItem("orders")||"[]");
  localOrders.unshift({...order,_id:"NC"+Date.now(),status:"Placed",createdAt:new Date().toISOString()});
  localStorage.setItem("orders",JSON.stringify(localOrders));
 }
 localStorage.removeItem("cart");
 msg.textContent="Order placed successfully!";msg.className="auth-message success";
 setTimeout(()=>location.href="orders.html",700);
}
document.addEventListener("DOMContentLoaded",()=>{renderCheckout();document.getElementById("checkoutForm")?.addEventListener("submit",placeOrder)});
