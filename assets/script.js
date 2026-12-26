const menu=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const year=document.getElementById('year'); if(year) year.textContent=new Date().getFullYear();

const form=document.getElementById('enquiry');
form?.addEventListener('submit',e=>{
 e.preventDefault();
 const f=new FormData(e.currentTarget);
 const subject=encodeURIComponent('Industrial project enquiry - '+f.get('service'));
 const body=encodeURIComponent(`Name: ${f.get('name')}\nPhone: ${f.get('phone')}\nService: ${f.get('service')}\nLocation: ${f.get('location')}\nDetails: ${f.get('details')}`);
 location.href=`mailto:YOUR-EMAIL@example.com?subject=${subject}&body=${body}`;
});

// Scroll progress, subtle ambient background movement and section-aware navigation.
const progress=document.querySelector('.scroll-progress span');
let ticking=false;
function updateScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 const pct=max>0?window.scrollY/max:0;
 if(progress) progress.style.transform=`scaleX(${pct})`;
 document.body.style.setProperty('--scroll-shift',String(window.scrollY));
 ticking=false;
}
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});
updateScroll();

const revealTargets=document.querySelectorAll('.service,.visual-card,.steps article,.pipeline-module,.pipeline-visual,.section-head');
revealTargets.forEach(el=>el.classList.add('reveal-ready'));
if('IntersectionObserver' in window){
 const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
  });
 },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
 revealTargets.forEach(el=>revealObserver.observe(el));
}else revealTargets.forEach(el=>el.classList.add('is-visible'));

const sections=[...document.querySelectorAll('main section[id]')];
const navLinks=[...document.querySelectorAll('.header nav a[href^="#"]')];
if('IntersectionObserver' in window){
 const sectionObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    navLinks.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
   }
  });
 },{rootMargin:'-35% 0px -55% 0px'});
 sections.forEach(section=>sectionObserver.observe(section));
}
