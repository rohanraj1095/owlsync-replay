const nav=document.querySelector('#nav-toggle'), links=document.querySelector('#nav-links');
nav.addEventListener('click',()=>{let open=nav.getAttribute('aria-expanded')!=='true';nav.setAttribute('aria-expanded',String(open));links.classList.toggle('open',open);});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.setAttribute('aria-expanded','false');links.classList.remove('open')}));
const amounts=[320,800,1240,1540,2380,3840,4360,5160,7400,9480,12480], dates=[1,3,5,7,8,12,14,16,19,23,29], increments=amounts.map((x,i)=>x-(amounts[i-1]||0));
let pos=3, timer=null; const amount=document.querySelector('#replay-amount'),date=document.querySelector('#replay-date'),bars=document.querySelector('#replay-bars'),play=document.querySelector('#replay-play');
for(const v of increments){let b=document.createElement('span');b.style.height=(12+v/Math.max(...increments)*83)+'%';bars.appendChild(b);}
function render(){amount.textContent='₹'+amounts[pos].toLocaleString('en-IN');date.textContent=dates[pos]+' DEC';[...bars.children].forEach((b,i)=>b.classList.toggle('active',i<=pos));}
function stop(){clearInterval(timer);timer=null;play.textContent='▶';play.setAttribute('aria-label','Play spending replay');}
document.querySelector('#replay-prev').onclick=()=>{stop();pos=Math.max(0,pos-1);render()};
document.querySelector('#replay-next').onclick=()=>{stop();pos=Math.min(amounts.length-1,pos+1);render()};
play.onclick=()=>{if(timer){stop();return;}if(pos===amounts.length-1)pos=0;render();play.textContent='Ⅱ';play.setAttribute('aria-label','Pause spending replay');timer=setInterval(()=>{if(pos===amounts.length-1){stop();return;}pos++;render();},700);};
render();
