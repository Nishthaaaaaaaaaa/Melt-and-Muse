const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$$('.fr').forEach((fr,i)=>{const im=[...fr.querySelectorAll('img')];let k=0;setInterval(()=>{im[k].classList.remove('on');k=(k+1)%im.length;im[k].classList.add('on')},4200+i*1100)});
const tr=$('#tr');let f=0;const vis=()=>innerWidth<820?1:3;function fs(i){const n=tr.children.length,v=vis();f=Math.max(0,Math.min(i,n-v));tr.style.setProperty('--v',v);tr.style.transform='translateX(-'+f*100/v+'%)'}
$('#pv').onclick=()=>fs(f-1);$('#nx').onclick=()=>fs(f+1);setInterval(()=>{const n=tr.children.length;fs(f>=n-vis()?0:f+1)},4800);addEventListener('resize',()=>fs(f));
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.classList.toggle('on',x==c));$$('.card[data-c]').forEach(k=>k.hidden=c.dataset.c!='all'&&k.dataset.c!=c.dataset.c)});
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
function obs(){$$('.rv:not(.in)').forEach(e=>io.observe(e))}obs();
let cur=null;function route(){const shop=location.hash=='#shop';const ap=()=>{$('#home').hidden=shop;$('#shopv').hidden=!shop;const e=!shop&&location.hash&&document.getElementById(location.hash.slice(1));e?e.scrollIntoView():scrollTo(0,0);obs()};
if(cur===null||cur===shop){cur=shop;ap()}else{cur=shop;const w=$('#wipe');w.className='on';setTimeout(ap,450);setTimeout(()=>w.className='',950)}}
addEventListener('hashchange',route);route();
