const ORD_API="http://localhost:5000/api";
const ORD_MONEY=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
const ORD_IMG=p=>p.image||"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=400&q=80";

async function loadOrders(){
 const root=document.getElementById("ordersContent"),token=localStorage.getItem("token")||"";
 let orders=[];
 try{
  const r=await fetch(`${ORD_API}/orders`,{headers:token?{Authorization:`Bearer ${token}`}:{}});const d=await r.json();
  if(r.ok)orders=Array.isArray(d)?d:(d.orders||d.data||[]);
 }catch{}
 const local=JSON.parse(localStorage.getItem("orders")||"[]");
 orders=[...orders,...local];
 if(!orders.length){root.innerHTML=`<div class="no-orders"><i class="fa-solid fa-box-open"></i><h2>No orders yet</h2><p>Your placed orders will appear here.</p><a href="index.html" class="btn-dark">Start shopping</a></div>`;return}
 root.innerHTML=orders.map((o,i)=>`
 <article class="order-card">
  <div class="order-top"><div><div class="order-id">ORDER #${o._id||o.id||("NC"+(i+1))}</div><div class="order-date">${new Date(o.createdAt||Date.now()).toLocaleString("en-IN")}</div></div><span class="status">${o.status||o.orderStatus||"Placed"}</span></div>
  <div class="order-items">${(o.items||[]).map(p=>`<div class="order-item"><img src="${ORD_IMG(p)}"><div><strong>${p.name||p.product?.name||"Product"}</strong><small>Qty: ${p.quantity||1} • ${ORD_MONEY(p.price)}</small></div></div>`).join("")}</div>
  <div class="order-total"><span>Total</span><strong>${ORD_MONEY(o.totalAmount||o.totalPrice||o.total||0)}</strong></div>
 </article>`).join("");
}
document.addEventListener("DOMContentLoaded",()=>{document.getElementById("cartCount")&&(document.getElementById("cartCount").textContent=(JSON.parse(localStorage.getItem("cart")||"[]").reduce((a,x)=>a+Number(x.quantity||0),0)));loadOrders()});
