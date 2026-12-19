/* TOWN-X storefront. Update the settings below before publishing. */
const CONFIG = {
  whatsappNumber: "919035486957", // Replace with your WhatsApp number, including country code; digits only.
  instagramUrl: "https://www.instagram.com/town_xwear?fqnt=cnd5MDZwYTgwMWV0", // Replace with your Instagram profile.
  adminPage: "admin.html"
};
const KEY="townx_products_v1", CART="townx_cart_v1";
const starter=[
 {id:"tx001",name:"Essential Oversized Tee",category:"T-Shirts",price:799,sizes:["S","M","L","XL"],color:"Black",description:"A relaxed everyday essential.",image:"",active:true},
 {id:"tx002",name:"Everyday Classic Shirt",category:"Shirts",price:1199,sizes:["S","M","L","XL"],color:"White",description:"A clean, versatile wardrobe staple.",image:"",active:true},
 {id:"tx003",name:"Relaxed Fit Denim",category:"Jeans",price:1699,sizes:["30","32","34","36"],color:"Blue",description:"Relaxed comfort with an easy fit.",image:"",active:true},
 {id:"tx004",name:"Baggy Fit Denim",category:"Jeans",price:1799,sizes:["30","32","34","36"],color:"Washed Blue",description:"A bold streetwear-inspired silhouette.",image:"",active:true}
];
function getProducts(){try{return JSON.parse(localStorage.getItem(KEY))||starter}catch{return starter}}
function money(n){return "₹"+Number(n||0).toLocaleString("en-IN")}
function toast(msg){const el=document.getElementById("toast");if(!el)return;el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2300)}
function wa(message){if(CONFIG.whatsappNumber.includes("X")){toast("Set your WhatsApp number in app.js first.");return}window.open("https://wa.me/"+CONFIG.whatsappNumber+"?text="+encodeURIComponent(message),"_blank")}
let category="All",query="",cart=JSON.parse(localStorage.getItem(CART)||"[]"),combo=new Set();
function productCard(p){return `<article class="product-card"><div class="product-image">${p.image?`<img src="${p.image}" alt="${p.name}">`:`<span class="product-placeholder">T-X</span>`}</div><div class="product-info"><h3>${escapeHtml(p.name)}</h3><div class="product-meta"><span>${escapeHtml(p.category)}</span><b>${money(p.price)}</b></div><button data-add="${p.id}">ADD TO BAG</button></div></article>`}
function escapeHtml(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderProducts(){const products=getProducts().filter(p=>p.active!==false&& (category==="All"||p.category===category)&&(`${p.name} ${p.category} ${p.description}`.toLowerCase().includes(query)));document.getElementById("productGrid").innerHTML=products.map(productCard).join("");document.getElementById("emptyState").classList.toggle("hidden",products.length>0)}
function renderCombo(){const products=getProducts().filter(p=>p.active!==false);document.getElementById("comboChoices").innerHTML=products.map(p=>`<label class="combo-choice"><input type="checkbox" value="${p.id}" ${combo.has(p.id)?"checked":""}><span>${escapeHtml(p.name)}<br><b>${money(p.price)}</b></span></label>`).join("");document.getElementById("comboSummary").textContent=combo.size+" items selected"}
function renderCart(){document.getElementById("cartCount").textContent=cart.reduce((a,b)=>a+b.qty,0);document.getElementById("cartItems").innerHTML=cart.length?cart.map(item=>`<div class="cart-row"><div><b>${escapeHtml(item.name)}</b><small>${money(item.price)} × ${item.qty}</small></div><div><b>${money(item.price*item.qty)}</b><br><button data-remove="${item.id}">Remove</button></div></div>`).join(""):"<p>Your bag is empty.</p>";document.getElementById("cartTotal").textContent="Total: "+money(cart.reduce((a,b)=>a+b.price*b.qty,0));localStorage.setItem(CART,JSON.stringify(cart))}
function addToCart(id){const p=getProducts().find(x=>x.id===id);if(!p)return;const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id:p.id,name:p.name,price:Number(p.price),qty:1});renderCart();toast("Added to your bag")}
document.addEventListener("click",e=>{const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);const remove=e.target.closest("[data-remove]");if(remove){cart=cart.filter(x=>x.id!==remove.dataset.remove);renderCart()}});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;category=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();renderProducts()});
document.getElementById("comboChoices").addEventListener("change",e=>{const id=e.target.value;e.target.checked?combo.add(id):combo.delete(id);document.getElementById("comboSummary").textContent=combo.size+" items selected"});
document.getElementById("comboOrder").onclick=()=>{if(combo.size<2){toast("Choose at least two products.");return}const ps=getProducts().filter(p=>combo.has(p.id));wa("Hi TOWN-X! I'd like to enquire about this Mix & Match combo:\n"+ps.map(p=>p.name+" - "+money(p.price)).join("\n")+"\nPlease confirm availability and combo pricing.")};
const drawer=document.getElementById("cartDrawer"),backdrop=document.getElementById("drawerBackdrop");function openCart(){drawer.classList.add("open");backdrop.classList.add("show")}function closeCart(){drawer.classList.remove("open");backdrop.classList.remove("show")}
document.getElementById("cartToggle").onclick=openCart;document.getElementById("closeCart").onclick=closeCart;backdrop.onclick=closeCart;
document.getElementById("checkout").onclick=()=>{if(!cart.length){toast("Your bag is empty.");return}wa("Hi TOWN-X! I'd like to place an order:\n"+cart.map(x=>`${x.name} × ${x.qty} — ${money(x.price*x.qty)}`).join("\n")+"\nTotal: "+money(cart.reduce((a,b)=>a+b.price*b.qty,0))+"\nPlease confirm sizes, colours, availability and delivery details.")};
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("show");
document.getElementById("searchToggle").onclick=()=>{document.getElementById("searchInput").focus();document.getElementById("shop").scrollIntoView()};
["instagramLink","footerInstagram"].forEach(id=>document.getElementById(id).href=CONFIG.instagramUrl);
document.getElementById("contactWhatsApp").onclick=e=>{e.preventDefault();wa("Hi TOWN-X! I'd like to know more about your collection.")};
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCombo();renderCart();
