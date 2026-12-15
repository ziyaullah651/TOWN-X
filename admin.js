// DEMO ONLY. This password is visible in public source code and is NOT secure.
const DEMO_PASSWORD="townx2027";
const KEY="townx_products_v1";
const starter=[
{id:"tx001",name:"Essential Oversized Tee",category:"T-Shirts",price:799,sizes:["S","M","L","XL"],color:"Black",description:"A relaxed everyday essential.",image:"",active:true},
{id:"tx002",name:"Everyday Classic Shirt",category:"Shirts",price:1199,sizes:["S","M","L","XL"],color:"White",description:"A clean, versatile wardrobe staple.",image:"",active:true},
{id:"tx003",name:"Relaxed Fit Denim",category:"Jeans",price:1699,sizes:["30","32","34","36"],color:"Blue",description:"Relaxed comfort with an easy fit.",image:"",active:true},
{id:"tx004",name:"Baggy Fit Denim",category:"Jeans",price:1799,sizes:["30","32","34","36"],color:"Washed Blue",description:"A bold streetwear-inspired silhouette.",image:"",active:true}
];
const $=id=>document.getElementById(id);const get=()=>{try{return JSON.parse(localStorage.getItem(KEY))||starter}catch{return starter}};const save=p=>localStorage.setItem(KEY,JSON.stringify(p));
$("login").onclick=()=>{if($("password").value===DEMO_PASSWORD){$("loginPanel").classList.add("admin-hidden");$("dashboard").classList.remove("admin-hidden");$("logout").classList.remove("admin-hidden");render()}else $("loginError").textContent="Incorrect password."};
$("logout").onclick=()=>{ $("dashboard").classList.add("admin-hidden");$("loginPanel").classList.remove("admin-hidden");$("logout").classList.add("admin-hidden");$("password").value=""};
function render(){$("productRows").innerHTML=get().map(p=>`<tr><td>${esc(p.name)}</td><td>${esc(p.category)}</td><td>₹${Number(p.price).toLocaleString("en-IN")}</td><td><button data-edit="${p.id}">Edit</button> <button data-delete="${p.id}">Delete</button></td></tr>`).join("")}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
let imageData="";
$("image").onchange=e=>{const f=e.target.files[0];if(!f)return;if(f.size>1200000){alert("Please use an image smaller than 1.2 MB.");e.target.value="";return}const r=new FileReader();r.onload=()=>imageData=r.result;r.readAsDataURL(f)};
$("productForm").onsubmit=e=>{e.preventDefault();const products=get(),id=$("productId").value||"tx"+Date.now(),old=products.find(p=>p.id===id);const p={id,name:$("name").value.trim(),category:$("category").value,price:Number($("price").value),sizes:$("sizes").value.split(",").map(x=>x.trim()).filter(Boolean),color:$("color").value.trim(),description:$("description").value.trim(),image:imageData||old?.image||"",active:true};const i=products.findIndex(x=>x.id===id);i>=0?products[i]=p:products.unshift(p);save(products);reset();render();alert("Product saved in this browser.")};
$("productRows").onclick=e=>{const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(del){if(confirm("Delete this product?")){save(get().filter(p=>p.id!==del));render()}}if(edit){const p=get().find(x=>x.id===edit);$("productId").value=p.id;$("name").value=p.name;$("category").value=p.category;$("price").value=p.price;$("sizes").value=(p.sizes||[]).join(", ");$("color").value=p.color||"";$("description").value=p.description||"";imageData=p.image||"";$("formTitle").textContent="Edit product";window.scrollTo({top:0,behavior:"smooth"})}};
function reset(){$("productForm").reset();$("productId").value="";imageData="";$("formTitle").textContent="Add a product"}
$("resetForm").onclick=reset;
