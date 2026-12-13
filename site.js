{
const LANGS=[["tr","Türkçe","Turkish"],["en","English","English"],["az","Azərbaycan dili","Azerbaijani"],["de","Deutsch","German"]];
const UI={
tr:{guide:"Oyun rehberi",support:"Destek",terms:"Kullanım Koşulları",privacy:"Gizlilik",del:"Hesap silme",menu:"Menü",pick:"Dil seç",pickSub:"Sitenin tamamı seçtiğin dilde gösterilir.",close:"Kapat",dev:"Geliştirici",contact:"İletişim",tr:"Bu sayfanın hukuken geçerli metinleri Türkçe ve İngilizce sürümleridir."},
en:{guide:"Game guide",support:"Support",terms:"Terms of Use",privacy:"Privacy",del:"Delete account",menu:"Menu",pick:"Choose language",pickSub:"The whole site is shown in the language you pick.",close:"Close",dev:"Developer",contact:"Contact",tr:"The legally binding versions of this page are the Turkish and English texts."},
az:{guide:"Oyun bələdçisi",support:"Dəstək",terms:"İstifadə şərtləri",privacy:"Məxfilik",del:"Hesabı silmək",menu:"Menyu",pick:"Dili seçin",pickSub:"Bütün sayt seçdiyiniz dildə göstərilir.",close:"Bağla",dev:"Tərtibatçı",contact:"Əlaqə",tr:"Bu tərcümə məlumat üçündür. Hüquqi qüvvəyə malik mətnlər türk və ingilis dillərindəki versiyalardır."},
de:{guide:"Spielanleitung",support:"Support",terms:"Nutzungsbedingungen",privacy:"Datenschutz",del:"Konto löschen",menu:"Menü",pick:"Sprache wählen",pickSub:"Die gesamte Website wird in der gewählten Sprache angezeigt.",close:"Schließen",dev:"Entwickler",contact:"Kontakt",tr:"Diese Übersetzung dient der Information. Rechtlich verbindlich sind die türkische und die englische Fassung."}};
const MAIL="tradeholdgame@gmail.com";
const page=document.body.dataset.page||"";
const globe='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/></svg>';
const bars='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const links=[["index.html","guide","guide"],["support.html","support","support"],["terms.html","terms","terms"],["privacy.html","privacy","privacy"],["delete-account.html","del","del"]];
const top=document.createElement("header");top.className="top";
top.innerHTML='<div class="in"><a class="brand" href="index.html"><img src="logo.png" alt="" width="38" height="38">Tradehold</a><button class="menubtn" id="menubtn" aria-expanded="false">'+bars+'<span data-ui="menu"></span></button><nav class="nav" id="nav">'+links.map(([h,k,p])=>'<a href="'+h+'" data-ui="'+k+'"'+(page===p?' aria-current="page"':'')+'></a>').join("")+'</nav><button class="langbtn" id="langbtn" aria-haspopup="dialog">'+globe+'<span id="langname"></span></button></div>';
document.body.prepend(top);
const modal=document.createElement("div");modal.className="modal";modal.id="langmodal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");
modal.innerHTML='<div class="box"><h2 data-ui="pick"></h2><p data-ui="pickSub"></p><div class="langs">'+LANGS.map(([c,n,e])=>'<button data-set="'+c+'"><span>'+n+'</span><small>'+e+'</small></button>').join("")+'</div><button class="close" data-ui="close"></button></div>';
document.body.append(modal);
const foot=document.createElement("footer");foot.className="foot";
foot.innerHTML='<div class="in"><b>Tradehold</b><span><span data-ui="dev"></span>: Metin Akanay</span><span><span data-ui="contact"></span>: <a href="mailto:'+MAIL+'">'+MAIL+'</a></span>'+links.slice(1).map(([h,k])=>'<a href="'+h+'" data-ui="'+k+'"></a>').join("")+'</div>';
document.body.append(foot);
const ok=c=>LANGS.some(l=>l[0]===c);
let saved=null;try{saved=localStorage.getItem("th-lang")}catch(e){}
const q=new URLSearchParams(location.search).get("lang");
const nav=(navigator.language||"en").slice(0,2).toLowerCase();
let cur=ok(q)?q:ok(saved)?saved:ok(nav)?nav:"en";
function set(c){cur=c;document.documentElement.lang=c;const u=UI[c];
for(const el of document.querySelectorAll("[data-ui]"))el.textContent=u[el.dataset.ui]||"";
for(const n of document.querySelectorAll(".trnote"))n.textContent=u.tr;
document.getElementById("langname").textContent=LANGS.find(l=>l[0]===c)[1];
for(const b of modal.querySelectorAll(".langs button"))b.setAttribute("aria-pressed",b.dataset.set===c);
for(const a of document.querySelectorAll('a[href$=".html"],a[href*=".html#"]')){const url=new URL(a.getAttribute("href"),location.href);if(url.origin===location.origin){url.searchParams.set("lang",c);a.href=url.pathname.split("/").pop()+url.search+url.hash}}
try{localStorage.setItem("th-lang",c)}catch(e){}
const u2=new URL(location.href);u2.searchParams.set("lang",c);history.replaceState(null,"",u2);
if(window.renderPage)window.renderPage(c)}
document.getElementById("langbtn").addEventListener("click",()=>{modal.classList.add("open");modal.querySelector('[aria-pressed="true"]')?.focus()});
modal.addEventListener("click",e=>{const b=e.target.closest("[data-set]");if(b){set(b.dataset.set);modal.classList.remove("open")}else if(e.target===modal||e.target.classList.contains("close"))modal.classList.remove("open")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")modal.classList.remove("open")});
const mb=document.getElementById("menubtn"),nv=document.getElementById("nav");
mb.addEventListener("click",()=>{const o=nv.classList.toggle("open");mb.setAttribute("aria-expanded",o)});
window.thLang=()=>cur;
set(cur);
const jump=()=>{const h=location.hash.slice(1);if(!h)return;const el=document.getElementById(h+"-"+cur);if(el)el.scrollIntoView()};
if(page!=="guide"){jump();addEventListener("hashchange",jump)}
}
