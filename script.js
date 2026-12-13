const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('.menu-panel');
menuButton.addEventListener('click',()=>{
 const open=menu.classList.toggle('open');
 menuButton.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-hidden',String(!open));
 menuButton.innerHTML=open?'CLOSE <span>×</span>':'MENU <span>＋</span>';
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
 menu.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menu.setAttribute('aria-hidden','true');menuButton.innerHTML='MENU <span>＋</span>';
}));
const progress=document.querySelector('.progress');
function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+'%'}
addEventListener('scroll',updateProgress,{passive:true});updateProgress();
document.getElementById('year').textContent=new Date().getFullYear();
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const cursor=document.createElement('div');cursor.className='cursor-cross';document.body.appendChild(cursor);
 addEventListener('mousemove',e=>{cursor.style.left=e.clientX+'px';cursor.style.top=e.clientY+'px'});
 document.querySelectorAll('a,button').forEach(el=>{el.addEventListener('mouseenter',()=>cursor.classList.add('large'));el.addEventListener('mouseleave',()=>cursor.classList.remove('large'))});
}
document.getElementById('contactForm').addEventListener('submit',e=>{
 e.preventDefault();const d=new FormData(e.currentTarget);
 const subject=encodeURIComponent('ZERO LABS enquiry — '+d.get('service'));
 const body=encodeURIComponent(`Name: ${d.get('name')}\nEmail: ${d.get('email')}\nInterest: ${d.get('service')}\n\nDetails:\n${d.get('details')}`);
 document.querySelector('.feedback').textContent='Preparing your email…';
 location.href=`mailto:myousaf4qwer@gmail.com?subject=${subject}&body=${body}`;
});