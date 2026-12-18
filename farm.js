'use strict';
const $=s=>document.querySelector(s), gallery=$('#gallery'), draft=$('#draft');
const album={moss:'A soft spot under the trees',
  '2':'The crew on a stone wall','23':'A game of peekaboo',porch:'The welcoming committee',daffodils:'A truckload of daffodils',woodwork:'Smoothing out the rough spots','5':'A good day on the porch','8':'Look who’s in the leaves',climb:'An afternoon at the climbing wall','4':'Up the ladder','12':'A visit to the nursery','6':'Out in the woods',garden:'Along the garden path',town:'A day in town','11':'Getting ready to climb'
};
const photos=[...document.querySelectorAll('[data-photo]')];
let keys=[...new Set([...photos.map(p=>p.dataset.photo),'2','23','porch','daffodils','woodwork','5','8','climb','4','12','6','garden','town','11','moss'])];
let index=0;
function show(n){
 index=(n+keys.length)%keys.length;
 const k=keys[index]; $('#large').src=k+'.webp';$('#large').alt=album[k];
 $('.viewer span').textContent=album[k];
}
photos.forEach(b=>b.onclick=()=>{show(keys.indexOf(b.dataset.photo));gallery.showModal()});
$('#next').onclick=()=>show(index+1);$('#prev').onclick=()=>show(index-1);
gallery.onkeydown=e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)};
let start;
gallery.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0].clientX:null},{passive:true});
gallery.addEventListener('touchend',e=>{if(start==null)return;let dx=e.changedTouches[0].clientX-start;if(Math.abs(dx)>65)show(index+(dx<0?1:-1));start=null},{passive:true});
for(const d of [draft,gallery]){
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}}
}
function menu(open){$('#nav').classList.toggle('show',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.querySelectorAll('[data-list]').forEach(a=>a.onclick=e=>{
 e.preventDefault();if(a.dataset.list)document.getElementById(a.dataset.list).checked=true;
 $('#feedback').textContent='';$('#fallback').hidden=true;draft.showModal();
});
const form=$('#draft form'),feedback=$('#feedback');
form.oninput=()=>{feedback.textContent='';$('#fallback').hidden=true};
function listText(){
 const jobs=Array.from(form.querySelectorAll('input:checked'),e=>e.value), note=form.elements.notes.value.trim(),town=form.elements.town.value.trim();
 if(!jobs.length&&!note){feedback.textContent='Choose a job or jot down a note first.';return ''}
 return ['Hi TLC,','Could I get a free estimate'+(town?' in '+town:'')+'?',jobs.map(j=>'• '+j).join('\n'),note,'Thanks!'].filter(Boolean).join('\n\n');
}
form.onsubmit=e=>{
 e.preventDefault();const body=listText();if(!body)return;
 feedback.textContent='If your email app didn’t open, copy your list and send it to Corbyn.';
 location.href='mailto:corbyn@tlcetcetera.com?subject=Free%20estimate%20from%20TLC%20Etcetera&body='+encodeURIComponent(body)
};
$('#copy').onclick=async()=>{
 const body=listText();if(!body)return;
 try{await navigator.clipboard.writeText(body);feedback.textContent='Copied. Send your list to corbyn@tlcetcetera.com.'}
 catch{const f=$('#fallback');f.hidden=false;f.value=body;f.select();feedback.textContent='Your list is ready to copy below.'}
};
document.querySelectorAll('a:not([data-pf-action]),button[data-photo]').forEach(a=>{
 let url=a.getAttribute('href')||'';
 a.dataset.pfAction=a.dataset.photo?'album':url.startsWith('tel:')?'call':url.startsWith('mailto:')?'email':url.includes('zeffy.com')?'donate':url.startsWith('http')?'external':'navigate'
});
