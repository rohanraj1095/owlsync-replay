(()=>{
'use strict';
const monthsafe=[
 {id:'seed1',merchant:'Freelance project',amount:2800000,type:'income',category:'Income',method:'Bank',date:'Day 1'},
 {id:'seed2',merchant:'Local groceries',amount:146000,type:'expense',category:'Food',method:'UPI',date:'Day 3'},
 {id:'seed3',merchant:'City metro',amount:32000,type:'expense',category:'Travel',method:'Card',date:'Day 5'},
 {id:'seed4',merchant:'Bookshop',amount:60000,type:'expense',category:'Education',method:'UPI',date:'Day 10'},
 {id:'seed5',merchant:'Internet bill',amount:90000,type:'expense',category:'Bills',method:'UPI',date:'Day 13'}
];
const examples={
 sync:{id:'demo-sync',merchant:'Saturday café',amount:42000,type:'expense',category:'Food',method:'UPI',date:'Day 15',label:'Sample bank transaction alert',sample:'“Your account was debited by INR 420 via UPI at Saturday Café.”',note:'Example only: actual automatic SMS imports need the SMS edition and Android permission.'},
 paste:{id:'demo-paste',merchant:'City metro',amount:25000,type:'expense',category:'Travel',method:'UPI',date:'Day 16',label:'Sample pasted transaction SMS',sample:'“INR 250 debited via UPI to City Metro.”',note:'Example of a reviewed parse; no real SMS is collected or analyzed here.'},
 receipt:{id:'demo-receipt',merchant:'Broadband provider',amount:117500,type:'expense',category:'Bills',method:'UPI',date:'Day 17',label:'Sample receipt text',sample:'Paid successfully · ₹1,175 · Broadband provider · UPI',note:'Illustrates a receipt review. This page does not upload images or run OCR.'},
 ai:{id:'demo-ai',merchant:'Zepto',amount:10000,type:'expense',category:'Food',method:'UPI',date:'Day 18',label:'Sample Owl AI quick-entry phrase',sample:'“₹100 on Zepto by UPI yesterday”',note:'Illustrative draft only. No AI API call; the actual app supports opted-in draft assistance.'}
};
let entries=monthsafe.map(x=>({...x})),current='sync',filter='all',added=[];
const root=document.querySelector('#demo');if(!root)return;
const q=id=>document.getElementById(id),rupees=paise=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2,minimumFractionDigits:0}).format(paise/100);
const colors={Food:'demo-color-food',Travel:'demo-color-travel',Education:'demo-color-education',Bills:'demo-color-bills',Other:'demo-color-other'};
const set=(id,value)=>{q(id).textContent=value;};
const status=message=>set('demo-status',message);
function renderDraft(){
 const e=examples[current];
 set('demo-source-label',e.label);set('demo-source-text',e.sample);set('demo-source-note',e.note);
 set('demo-review-amount',rupees(e.amount));set('demo-review-merchant',e.merchant);set('demo-review-direction','Expense');set('demo-review-category',e.category);set('demo-review-method',e.method);set('demo-review-date',e.date);
 const present=entries.some(x=>x.id===e.id);q('demo-add').disabled=present;
 set('demo-add',present?'Example already added':'Add fictional transaction');set('demo-draft-state',present?'Added to demo only':'Nothing saved yet');
 root.querySelectorAll('[data-demo-method]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demoMethod===current)));
}
function renderLedger(){
 const spending=entries.filter(e=>e.type==='expense').reduce((n,e)=>n+e.amount,0), income=entries.filter(e=>e.type==='income').reduce((n,e)=>n+e.amount,0);
 set('demo-income',rupees(income));set('demo-spend',rupees(spending));set('demo-net',rupees(income-spending));set('demo-budget-label',rupees(spending)+' / ₹8,000');q('demo-budget').value=Math.min(spending,800000);
 const groups={};
 entries.filter(e=>e.type==='expense').forEach(e=>{groups[e.category]=(groups[e.category]||0)+e.amount;});
 const cat=q('demo-categories');cat.replaceChildren();
 Object.entries(groups).sort((a,b)=>b[1]-a[1]).forEach(([label,amount])=>{const row=document.createElement('div');row.className='demo-category-row';
 const info=document.createElement('div');const name=document.createElement('span');name.textContent=label;const value=document.createElement('strong');value.textContent=rupees(amount);info.append(name,value);
 const track=document.createElement('div');track.className='demo-category-track';const fill=document.createElement('span');fill.className=colors[label]||'demo-color-other';fill.style.width=(spending?amount/spending*100:0)+'%';track.append(fill);row.append(info,track);cat.append(row);});
 const list=q('demo-ledger');list.replaceChildren();const visible=entries.filter(e=>filter==='all'||e.type===filter).slice().reverse();
 set('demo-count',visible.length+' visible · '+entries.length+' total example entries');
 visible.forEach(e=>{const li=document.createElement('li');const icon=document.createElement('span');icon.className='demo-ledger-icon '+(e.type==='income'?'demo-in':'demo-out');icon.textContent=e.type==='income'?'↙':'↗';icon.setAttribute('aria-hidden','true');const info=document.createElement('div');const name=document.createElement('strong');name.textContent=e.merchant;const details=document.createElement('small');details.textContent=e.category+' · '+e.method+' · '+e.date;info.append(name,details);const total=document.createElement('b');total.className=e.type==='income'?'demo-positive':'demo-negative';total.textContent=(e.type==='income'?'+':'−')+rupees(e.amount);li.append(icon,info,total);list.append(li);});
 q('demo-undo').disabled=added.length===0;root.querySelectorAll('[data-demo-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demoFilter===filter)));
}
root.querySelectorAll('[data-demo-method]').forEach(b=>b.addEventListener('click',()=>{current=b.dataset.demoMethod;renderDraft();status('Sample selected. Review the fictional details.');}));
root.querySelectorAll('[data-demo-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.demoFilter;renderLedger();}));
q('demo-add').addEventListener('click',()=>{const e=examples[current];if(entries.some(x=>x.id===e.id))return;entries.push({...e});added.push(e.id);renderDraft();renderLedger();status('Fictional transaction added; sample balance and chart updated.');});
q('demo-undo').addEventListener('click',()=>{if(!added.length)return;const id=added.pop();entries=entries.filter(e=>e.id!==id);renderDraft();renderLedger();status('Last added fictional transaction removed.');});
q('demo-reset').addEventListener('click',()=>{entries=monthsafe.map(x=>({...x}));added=[];filter='all';current='sync';renderDraft();renderLedger();status('Demo reset. No real data was affected.');});
renderDraft();renderLedger();
})();
