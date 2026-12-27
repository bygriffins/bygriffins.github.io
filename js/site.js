(() => {
  "use strict";
  const menuButton=document.querySelector(".menu-toggle"),navigation=document.querySelector("#site-nav"),year=document.querySelector("#year");
  if(year)year.textContent=String(new Date().getFullYear());
  if(menuButton&&navigation){
    const closeMenu=()=>{menuButton.setAttribute("aria-expanded","false");navigation.classList.remove("is-open");};
    menuButton.addEventListener("click",()=>{const open=menuButton.getAttribute("aria-expanded")==="true";menuButton.setAttribute("aria-expanded",String(!open));navigation.classList.toggle("is-open",!open);});
    navigation.querySelectorAll("a").forEach(link=>link.addEventListener("click",closeMenu));
    document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeMenu();menuButton.focus();}});
    document.addEventListener("click",event=>{if(!navigation.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
  }
  const links=[...document.querySelectorAll('.site-nav a[href^="#"]')],rooms=links.map(link=>document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if("IntersectionObserver"in window&&rooms.length){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(!entry.isIntersecting)return;links.forEach(link=>link.getAttribute("href")==="#"+entry.target.id?link.setAttribute("aria-current","location"):link.removeAttribute("aria-current"));}),{rootMargin:"-35% 0px -55% 0px"});rooms.forEach(room=>observer.observe(room));}
  const targets=document.querySelectorAll(".room-heading,.observation-layout,.creations-intro,.work-piece,.experiment-layout,.fragments-layout,.human-layout");
  if("IntersectionObserver"in window&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){const reveal=new IntersectionObserver((entries,observer)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target);}}),{threshold:.12});targets.forEach(element=>{element.classList.add("reveal");reveal.observe(element);});}
})();