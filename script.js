const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
const progress=document.getElementById("progress");
const updateProgress=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;progress.style.width=(max>0?(window.scrollY/max)*100:0)+"%";};
window.addEventListener("scroll",updateProgress,{passive:true});updateProgress();
const revealTargets=document.querySelectorAll(".section-label,.about-grid,.skill-card,.project-card,.timeline-item,.contact-panel");
revealTargets.forEach(el=>el.classList.add("reveal"));
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el));}else{revealTargets.forEach(el=>el.classList.add("visible"));}

const filters=document.querySelectorAll(".filters button");
filters.forEach(button=>button.addEventListener("click",()=>{filters.forEach(b=>b.setAttribute("aria-pressed",String(b===button)));document.querySelectorAll(".project-card").forEach(card=>{card.hidden=button.dataset.f!=="all"&&card.dataset.c!==button.dataset.f;});}));
