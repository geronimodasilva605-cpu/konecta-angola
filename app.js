const products = [
  {name:"Smartphone Android", price:"125.000 Kz", location:"Luanda", cat:"Telemóveis", icon:"📱"},
  {name:"Computador portátil", price:"280.000 Kz", location:"Benguela", cat:"Computadores", icon:"💻"},
  {name:"Conjunto de roupas", price:"25.000 Kz", location:"Luanda", cat:"Roupas", icon:"👕"},
  {name:"Mesa para escritório", price:"45.000 Kz", location:"Huambo", cat:"Casa", icon:"🪑"},
  {name:"Sementes agrícolas", price:"15.000 Kz", location:"Huíla", cat:"Agricultura", icon:"🌱"},
  {name:"Telemóvel usado", price:"80.000 Kz", location:"Luanda", cat:"Telemóveis", icon:"📲"},
  {name:"Monitor LED", price:"75.000 Kz", location:"Benguela", cat:"Computadores", icon:"🖥️"},
  {name:"Kit ferramentas", price:"35.000 Kz", location:"Namibe", cat:"Casa", icon:"🧰"}
];

function renderProducts(category="Todos", query=""){
  const grid=document.getElementById("productGrid");
  const q=query.toLowerCase().trim();
  const list=products.filter(p=>(category==="Todos"||p.cat===category)&&(!q||`${p.name} ${p.cat} ${p.location}`.toLowerCase().includes(q)));
  grid.innerHTML=list.length ? list.map(p=>`
    <article class="product">
      <div class="product-img">${p.icon}</div>
      <div class="product-body">
        <h3>${p.name}</h3>
        <div class="price">${p.price}</div>
        <div class="meta">📍 ${p.location} · ${p.cat}</div>
        <button class="btn btn-primary" style="margin-top:12px;width:100%" onclick="showToast('Demonstração: em breve será possível contactar o vendedor.')">Ver anúncio</button>
      </div>
    </article>`).join("") : `<div class="card" style="grid-column:1/-1"><h3>Nenhum resultado encontrado.</h3><p>Tente outra pesquisa ou categoria.</p></div>`;
}

function searchSite(){
  const q=document.getElementById("globalSearch").value;
  const loc=document.getElementById("location").value;
  renderProducts("Todos", q);
  document.getElementById("marketplace").scrollIntoView({behavior:"smooth"});
  if(loc) showToast(`Pesquisa filtrada para ${loc}.`);
}

document.querySelectorAll(".filter").forEach(btn=>{
  btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    renderProducts(btn.dataset.category, document.getElementById("globalSearch").value);
  });
});

function openModal(id){document.getElementById(id).classList.add("open")}
function closeModal(id){document.getElementById(id).classList.remove("open")}
document.querySelectorAll(".modal").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.classList.remove("open")}));

function showToast(message){
  const t=document.getElementById("toast");
  t.textContent=message;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),3000);
}
function demoLogin(e){e.preventDefault();closeModal("loginModal");showToast("Demonstração: login pronto para ligar a uma base de dados.")}
function demoSignup(e){e.preventDefault();closeModal("signupModal");showToast("Conta de demonstração criada. Próximo passo: ligar ao servidor.")}
function demoPost(e){e.preventDefault();closeModal("postModal");showToast("Publicação recebida na demonstração.")}
function filterDemo(label){showToast(`A área de ${label} está preparada para receber dados reais.`)}

document.getElementById("menuBtn").addEventListener("click",()=>document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("open")));
renderProducts();
