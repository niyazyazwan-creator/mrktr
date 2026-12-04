// MRKTR Lab: download form, contact tracking and the Talk to Niyaz panel.
// LAB_ENDPOINT is the Google Apps Script web app URL (ends in /exec). Paste it once; every Lab page uses this file.
(()=>{'use strict';
const LAB_ENDPOINT='https://script.google.com/macros/s/AKfycbznTqXAqrhQmcOWYjykE7MHXZHh8O1F76K2xVh5N1q9PEQ4N25kVgaiWLU7YucblYI/exec';
window.dataLayer=window.dataLayer||[];

// Download form
const f=document.getElementById('lab-form');
if(f){
 const status=f.querySelector('.status'),btn=f.querySelector('button[type=submit]'),ready=document.getElementById('lab-ready');
 const pub=f.dataset.publication,title=f.dataset.title,pdf=new URL(f.dataset.pdf,location.href).href;
 function attribution(){ // same first-touch data as the consultation form, only when analytics consent was given
  try{const c=JSON.parse(localStorage.getItem('mrktr_consent_v1'));if(!c||!c.analytics)return {};return JSON.parse(sessionStorage.getItem('mrktr_attribution_v1')||'{}')||{}}catch(e){return {}}}
 function unlock(emailed){
  f.hidden=true;ready.hidden=false;f.closest('.unlock').classList.add('done');
  ready.querySelector('.ready-note').textContent=emailed?'A copy is also on its way to your inbox. Check your spam folder if you don’t see it.':'Download it below. If the email copy doesn’t arrive, this page always works.';
  ready.querySelector('a').focus();
 }
 f.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!f.reportValidity())return;
  if(f.elements.website.value){unlock(false);return} // spam trap
  btn.disabled=true;status.textContent='Preparing your guide…';
  const d=new URLSearchParams();
  d.set('name',f.elements.name.value.trim());d.set('email',f.elements.email.value.trim());
  d.set('phone',f.elements.phone.value.trim());d.set('newsletter',f.elements.newsletter.checked?'yes':'no');
  d.set('publication_id',pub);d.set('publication_title',title);d.set('pdf_url',pdf);d.set('conversion_page',location.pathname);
  const a=attribution();for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','first_landing_page','referrer'])if(a[k])d.set(k,a[k]);
  let emailed=false;
  try{
   if(LAB_ENDPOINT.startsWith('https://')){
    const r=await fetch(LAB_ENDPOINT,{method:'POST',body:d});
    const j=await r.json();if(!j.ok)throw Error(j.error||'failed');emailed=!!j.emailed;
   }
   window.dataLayer.push({event:'resource_unlock',publication_id:pub,publication_type:f.dataset.type});
  }catch(err){window.dataLayer.push({event:'resource_unlock_error',publication_id:pub})}
  btn.disabled=false;status.textContent='';unlock(emailed);
 });
}

// WhatsApp / phone clicks (same events as the service pages)
document.querySelectorAll('a[href^="tel:"],a[href^="https://wa.me/"]').forEach(a=>a.addEventListener('click',()=>window.dataLayer.push({event:a.href.startsWith('tel:')?'phone_click':'whatsapp_click',landing_page:location.pathname})));

// Talk to Niyaz panel
const b=document.getElementById('talk-launch'),p=document.getElementById('talk-panel'),c=document.getElementById('talk-close');
if(b&&p&&c){
 const toggle=(open,focus=true)=>{p.hidden=!open;b.setAttribute('aria-expanded',String(open));if(focus)(open?c:b).focus();if(open)window.dataLayer.push({event:'consultation_widget_open',landing_page:location.pathname})};
 b.addEventListener('click',()=>toggle(p.hidden));c.addEventListener('click',()=>toggle(false));
 p.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
 p.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>toggle(false,false)));
}
})();
