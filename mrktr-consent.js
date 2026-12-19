(()=>{const key='mrktr_consent_v1';let pref=null;try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p.analytics==='boolean'&&typeof p.ads==='boolean'&&Date.now()-p.time<15552000000)pref=p}catch(e){}window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}const state=p=>({analytics_storage:p?.analytics?'granted':'denied',ad_storage:p?.ads?'granted':'denied',ad_user_data:p?.ads?'granted':'denied',ad_personalization:p?.ads?'granted':'denied'});gtag('consent','default',state(null));let loaded=false;function apply(p){gtag('consent','update',state(p));if(p.analytics&&!loaded){loaded=true;for(let i=dataLayer.length-1;i>=0;i--){if(dataLayer[i]?.event==='generate_lead')dataLayer.splice(i,1)}dataLayer.push({'gtm.start':Date.now(),event:'gtm.js'});const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=GTM-5DSC3DJB';document.head.append(s)}}if(pref)apply(pref);window.addEventListener('storage',e=>{if(e.key===key||e.key===null){let next=null;try{next=JSON.parse(localStorage.getItem(key))}catch(e){}if(!next?.analytics)clearAnalytics();location.reload()}});function clearAnalytics(){for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();if(/^(_ga(?:_|$)|_gid$|_gat)/.test(n)){for(const d of ['', ';domain='+location.hostname])document.cookie=n+'=;Max-Age=0;path=/'+d}}}document.addEventListener('DOMContentLoaded',()=>{const base=document.currentScript;const b=document.createElement('section');b.id='mrktr-consent';b.setAttribute('aria-label','Cookie preferences');b.innerHTML=`<strong>Cookies</strong><p><span class="mc-long">Optional analytics help me improve this site. Advertising cookies stay off unless you allow them.</span><span class="mc-short">Optional analytics cookies?</span></p><div class="mc-options" hidden><label><input type="checkbox" id="mc-analytics"> Analytics</label><label><input type="checkbox" id="mc-ads"> Advertising</label></div><div class="mc-actions"><button data-choice="all">Accept<span class="mc-long"> all</span></button><button data-choice="none">Reject<span class="mc-long"> optional</span></button><button data-choice="manage">Manage</button><button data-choice="save" hidden>Save preferences</button></div>`;document.body.append(b);const a=b.querySelector('#mc-analytics'),m=b.querySelector('#mc-ads'),opts=b.querySelector('.mc-options'),save=b.querySelector('[data-choice=save]');function open(){a.checked=!!pref?.analytics;m.checked=!!pref?.ads;opts.hidden=true;save.hidden=true;b.hidden=false}b.hidden=!!pref;document.querySelectorAll('[data-cookie-settings]').forEach(x=>x.addEventListener('click',open));b.addEventListener('click',e=>{const c=e.target.dataset.choice;if(!c)return;if(c==='manage'){opts.hidden=false;save.hidden=false;return}const next={analytics:c==='all'||(c==='save'&&a.checked),ads:c==='all'||(c==='save'&&m.checked),time:Date.now()};const reload=loaded&&(!next.analytics|| (pref?.ads&&!next.ads));pref=next;try{localStorage.setItem(key,JSON.stringify(next))}catch(e){}apply(next);window.dispatchEvent(new Event('mrktr-consent-change'));if(!next.analytics)clearAnalytics();b.hidden=true;if(reload)location.reload()})})})();
// MRKTR: consent-aware, first-touch attribution within a browser tab.
(()=>{'use strict';
 const key='mrktr_attribution_v1', utms=['utm_source','utm_medium','utm_campaign','utm_content','utm_term'], ids=['gclid','fbclid'];
 const params=new URLSearchParams(location.search);
 const clean=v=>String(v||'').slice(0,250);
 const path=location.pathname;
 let ref='';try{const r=new URL(document.referrer);if(r.origin!==location.origin)ref=r.hostname}catch(e){}
 function consent(){try{const p=JSON.parse(localStorage.getItem('mrktr_consent_v1'));return p&&Date.now()-p.time<15552000000?p:{}}catch(e){return {}}}
 function sync(){const p=consent();try{
 if(!p.analytics){sessionStorage.removeItem(key);return {}}
 let a=JSON.parse(sessionStorage.getItem(key)||'null');
 if(!a){a={first_landing_page:path};if(ref)a.referrer=ref;for(const k of utms)if(params.has(k))a[k]=clean(params.get(k));}
 if(p.ads){for(const k of ids)if(!a[k]&&params.has(k))a[k]=clean(params.get(k));}else for(const k of ids)delete a[k];
 sessionStorage.setItem(key,JSON.stringify(a));return a;
 }catch(e){return {}}}
 sync();
 window.addEventListener('mrktr-consent-change',sync);
 window.addEventListener('storage',e=>{if(e.key==='mrktr_consent_v1')sync()});
 document.addEventListener('formdata',e=>{const f=e.target;if(!(f instanceof HTMLFormElement)||!['https://formspree.io/f/mnpdovnz','https://script.google.com/macros/s/AKfycbznTqXAqrhQmcOWYjykE7MHXZHh8O1F76K2xVh5N1q9PEQ4N25kVgaiWLU7YucblYI/exec'].includes(f.action))return;
 const a=sync(), p=consent();for(const k of [...utms,...ids,'first_landing_page','conversion_page','referrer'])e.formData.delete(k);
 if(!p.analytics)return;for(const [k,v] of Object.entries(a))if(v)e.formData.set(k,v);e.formData.set('conversion_page',path);
 },true);
})();
// P0 2026-12-18: on phones, floating contact buttons step aside for the first screen (hero buttons), forms, the footer and the cookie banner,
// and the fixed homepage header gets a solid backing once the page scrolls.
(()=>{'use strict';
 const root=document.documentElement,mq=matchMedia('(max-width:767px)'),seen=new Set();let typing=false;
 function update(){
  const c=document.getElementById('mrktr-consent'),open=!!(c&&!c.hidden);
  root.classList.toggle('mc-open',open);root.style.setProperty('--mc-h',open?c.offsetHeight+'px':'0px');root.style.setProperty('--mc-h',open?c.offsetHeight+'px':'0px');
  root.classList.toggle('mrktr-float-hide',mq.matches&&(typing||open||seen.size>0||scrollY<innerHeight*.5));
 }
 document.addEventListener('focusin',e=>{if(e.target.matches&&e.target.matches('input,textarea,select')){typing=true;update()}});
 document.addEventListener('focusout',()=>{typing=false;setTimeout(update,60)});
 function init(){
  if('IntersectionObserver' in window){
   const io=new IntersectionObserver(list=>{for(const x of list)x.isIntersecting?seen.add(x.target):seen.delete(x.target);update()},{rootMargin:'0px 0px -12% 0px'});
   document.querySelectorAll('form,footer').forEach(el=>io.observe(el));
  }
  const c=document.getElementById('mrktr-consent');
  if(c)new MutationObserver(update).observe(c,{attributes:true,attributeFilter:['hidden']});
  if(document.querySelector('.v52-home-shortcut')){
   const f=document.createElement('div');f.className='mrktr-topfade';f.setAttribute('aria-hidden','true');document.body.append(f);
   const s=()=>root.classList.toggle('mrktr-scrolled',scrollY>40);addEventListener('scroll',s,{passive:true});s();
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
  if(mq.addEventListener)mq.addEventListener('change',update);
  update();
 }
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
// P1 2026-12-19: links like /#contact land exactly on the section, even when images above it finish loading after the jump.
(()=>{let moved=false;const stop=()=>{moved=true};['wheel','touchstart','keydown'].forEach(t=>addEventListener(t,stop,{passive:true,once:true}));
 addEventListener('load',()=>{const id=decodeURIComponent(location.hash.slice(1));if(!id)return;
  [300,1200].forEach(ms=>setTimeout(()=>{const t=document.getElementById(id);if(moved||!t)return;const top=t.getBoundingClientRect().top;if(Math.abs(top)>24)scrollTo({top:scrollY+top,behavior:'instant'})},ms))})})();
