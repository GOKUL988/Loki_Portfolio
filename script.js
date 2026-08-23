const menuToggle=document.getElementById("menuToggle");
const navLinks=document.getElementById("navLinks");
const themeToggle=document.getElementById("themeToggle");
const year=document.getElementById("year");

menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

if(localStorage.getItem("logeshwaran-theme")==="light"){document.body.classList.add("light");themeToggle.textContent="☀";}
themeToggle.addEventListener("click",()=>{
document.body.classList.toggle("light");
const light=document.body.classList.contains("light");
themeToggle.textContent=light?"☀":"☾";
localStorage.setItem("logeshwaran-theme",light?"light":"dark");
});

year.textContent=new Date().getFullYear();

const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const sections=document.querySelectorAll("section[id]");
const links=document.querySelectorAll(".nav-links a");
window.addEventListener("scroll",()=>{
let current="";
sections.forEach(section=>{if(window.scrollY>=section.offsetTop-140)current=section.id;});
links.forEach(link=>link.classList.toggle("active",link.getAttribute("href")===`#${current}`));
});
