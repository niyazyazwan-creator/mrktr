// MRKTR enquiry: saved to the MRKTR Google Sheet (Apps Script), preserving existing UI.
(()=>{'use strict';
 const form=document.getElementById('mrktr-enquiry-form');if(!form)return;
 const select=document.getElementById('lead-code');
 const extra=document.getElementById('lead-other-code');
 const status=document.getElementById('v48-form-status');
 const btn=form.querySelector('button[type=submit]');
 const btnText=btn?.querySelector('span:first-child');
 const endpoint='https://script.google.com/macros/s/AKfycbznTqXAqrhQmcOWYjykE7MHXZHh8O1F76K2xVh5N1q9PEQ4N25kVgaiWLU7YucblYI/exec';
 function toggleOther(){const show=select.value==='other';extra.hidden=!show;extra.disabled=!show;extra.required=show;if(!show)extra.value='';}
 select.addEventListener('change',toggleOther);toggleOther();
 function resetButton(){btn.disabled=false;if(btnText)btnText.textContent='Send enquiry';}
 form.addEventListener('submit',async event=>{
  event.preventDefault();status.textContent='';
  if(!form.checkValidity()){form.reportValidity();return;}
  if(form.elements.website?.value)return;
  const payload=new FormData(form);
  payload.delete('form-name');
  payload.delete('website');
  if(payload.get('calling_code')==='other')payload.set('calling_code',payload.get('other_calling_code')||'');
  payload.delete('other_calling_code');
  if(!String(payload.get('phone')||'').trim()){payload.delete('calling_code');payload.delete('phone');}
  payload.set('form_type','consultation');payload.set('landing_page','Homepage');payload.set('conversion_page',location.pathname);
  btn.disabled=true;if(btnText)btnText.textContent='SENDING…';
  try{
   const response=await fetch(endpoint,{method:'POST',body:new URLSearchParams(payload)});
   const result=await response.json();
   if(!result.ok)throw new Error('Enquiry not saved');
   form.reset();toggleOther();
   status.textContent='Thank you! Your enquiry has been submitted successfully. I will be in touch.';
   // A successful response is required before firing lead measurement.
   window.dataLayer=window.dataLayer||[];
   window.dataLayer.push({event:'generate_lead',form_id:'mrktr-enquiry-form',form_provider:'google_sheets'});
   window.location.assign(new URL('thank-you.html', window.location.href).href);
  }catch(error){
   status.textContent='Sorry, your enquiry could not be submitted. Please try again, or contact me using WhatsApp or email.';
  }finally{resetButton();}
 });
 const note=form.querySelector('.v48-form-disclaimer');
 if(note)note.textContent='I reply personally within 1 working day, usually with a few questions or a time for a short call.';
})();
