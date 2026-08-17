const API_BASE_PRODUCT="http://localhost:5000/api";
const P_FALLBACK="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1000&q=85";
const pMoney=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(Number(n)||0);
const pId=p=>String(p?._id??p?.id??"");
const pImage=p=>p?.image||p?.imageUrl||p?.images?.[0]||P_FALLBACK;
const pEsc=s=>String(s??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;");

function pCart(){try{return JSON.parse(localStorage.getItem("cart"))||[]}catch{return[]}}
function pSave(c){localStorage.setItem("cart",JSON.stringify(c));document.getElementById("cartCount").textContent=c.reduce((a,x)=>a+Number(x.quantity||0),0)}
function pToast(x){const t=document.getElementById("toast");t.textContent=x;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}

async function loadProduct(){
 const id=new URLSearchParams(location.search).get("id");
 if(!id){document.getElementById("productDetails").innerHTML="<div class='product-loading'><h2>Product not selected</h2><p>Go back and choose a product.</p></div>";return}
 try{
  const r=await fetch(`${API_BASE_PRODUCT}/products/${encodeURIComponent(id)}`);
  if(!r.ok)throw Error();
  const p=await r.json();
  renderProduct(p);
 }catch{
  try{
   const r=await fetch(`${API_BASE_PRODUCT}/products`);const data=await r.json();
   const list=Array.isArray(data)?data:(data.products||data.data||[]);
   const p=list.find(x=>pId(x)===String(id));
   if(!p)throw Error();renderProduct(p);
  }catch{document.getElementById("productDetails").innerHTML="<div class='product-loading'><h2>Product not found</h2><p>Check the product link or backend API.</p></div>"}
 }
}

function renderProduct(p){
 const price=Number(p.price)||0;
 document.title=`${p.name||"Product"} | NovaCart`;
 document.getElementById("crumbName").textContent=p.name||"Product";
 document.getElementById("productDetails").innerHTML=`
  <div class="product-gallery"><img src="${pEsc(pImage(p))}" alt="${pEsc(p.name)}" onerror="this.src='${P_FALLBACK}'"></div>
  <div>
   <div class="detail-brand">${pEsc(p.brand||"NovaCart")}</div>
   <h1 class="detail-title">${pEsc(p.name||"Product")}</h1>
   <div class="detail-rating"><span class="stars">★★★★★</span><span>4.6 • 128 ratings</span><span>•</span><span>Best seller</span></div>
   <div class="detail-price">${pMoney(price)} <span class="detail-old">${pMoney(price*1.15)}</span><span class="discount">15% OFF</span></div>
   <p class="detail-description">${pEsc(p.description||"A quality product selected for NovaCart customers. Designed to deliver great value and a reliable everyday shopping experience.")}</p>
   <div class="delivery-box"><strong><i class="fa-solid fa-truck-fast"></i> FREE Delivery</strong> Enter your PIN at checkout to confirm delivery availability.</div>
   <div class="detail-actions">
    <div class="quantity"><button onclick="changeQty(-1)">−</button><input id="detailQty" value="1" readonly><button onclick="changeQty(1)">+</button></div>
    <button class="add-detail" onclick="detailAdd(${JSON.stringify(p).replaceAll("'","&#039;")})"><i class="fa-solid fa-cart-plus"></i> Add to Cart</button>
    <button class="buy-now" onclick="buyNow(${JSON.stringify(p).replaceAll("'","&#039;")})">Buy Now</button>
   </div>
   <div class="hero-points" style="margin-top:20px"><span><i class="fa-solid fa-shield-halved"></i> Secure payment</span><span><i class="fa-solid fa-rotate-left"></i> Easy returns</span></div>
  </div>`;
 document.getElementById("descriptionSection").innerHTML=`<h2>About this product</h2><p>${pEsc(p.description||"Product details will be displayed here.")}</p>`;
 pSave(pCart());
}

function changeQty(n){const x=document.getElementById("detailQty");x.value=Math.max(1,Number(x.value)+n)}
function detailAdd(p){
 const q=Number(document.getElementById("detailQty").value)||1,c=pCart(),id=pId(p),old=c.find(x=>pId(x)===id);
 if(old)old.quantity+=q;else c.push({_id:p._id||p.id,name:p.name,brand:p.brand,price:p.price,image:pImage(p),quantity:q});
 pSave(c);pToast("Added to cart");document.getElementById("cartCount").textContent=c.reduce((a,x)=>a+Number(x.quantity||0),0);
}
function buyNow(p){detailAdd(p);location.href="checkout.html"}

document.addEventListener("DOMContentLoaded",()=>{loadProduct();document.getElementById("cartCount").textContent=pCart().reduce((a,x)=>a+Number(x.quantity||0),0);document.getElementById("productSearch")?.addEventListener("submit",e=>{e.preventDefault();location.href="index.html?search="+encodeURIComponent(document.getElementById("searchInput").value)})});
