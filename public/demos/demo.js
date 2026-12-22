'use strict';
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
const spend=document.getElementById('spend'),leads=document.getElementById('leads'),cpl=document.getElementById('cpl');
if(spend&&leads&&cpl){
 const render=()=>{const s=spend.valueAsNumber,l=leads.valueAsNumber;if(!spend.value||!leads.value||!Number.isFinite(s)||!Number.isFinite(l)||s<0||l<=0||!spend.checkValidity()||!leads.checkValidity()){cpl.textContent='Enter valid values';return}cpl.textContent=(s/l).toLocaleString('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2})};
 spend.addEventListener('input',render);leads.addEventListener('input',render);render();
}
