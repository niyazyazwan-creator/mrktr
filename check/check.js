// The client's page. One link per client, for all their ads. It stands alone: no login, no tracking, nothing saved. The words before ":" are what the audit reads.
(()=>{
 const $=id=>document.getElementById(id),day=/^\d{4}-\d{2}-\d{2}$/,MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],two=n=>String(n).padStart(2,'0');let d;
 // The link: #Sep-Nov26 for whole months, #1Dec-24Dec26 for other dates. Names of unclear conversions can follow after "/". The first links were one long code, and they still work.
 const word=s=>decodeURIComponent(s.replace(/-/g,' ')),read=h=>{const [w,...q]=h.split('/'),m=/^(\d{1,2})?([A-Z][a-z]{2})(\d{2})?(?:-(\d{1,2})?([A-Z][a-z]{2})(\d{2}))?$/.exec(w);if(!m||(!m[3]&&!m[6]))return {};
  const y1=2000+Number(m[3]||m[6]),y2=2000+Number(m[6]||m[3]),a=MON.indexOf(m[2])+1,b=m[5]?MON.indexOf(m[5])+1:a,last=new Date(Date.UTC(y2,b,0)).getUTCDate(),from=m[1]||1,to=m[5]?m[4]||last:m[1]||last;
  return a&&b&&to<=last&&from<=new Date(Date.UTC(y1,a,0)).getUTCDate()?{f:`${y1}-${two(a)}-${two(from)}`,t:`${y2}-${two(b)}-${two(to)}`,q:q.map(word)}:{}};
 try{const h=location.hash.slice(1);d=h.startsWith('eyJ')?JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)))):read(h);if(!day.test(d.f)||!day.test(d.t)||d.f>d.t||Number.isNaN(Date.parse(d.f))||Number.isNaN(Date.parse(d.t)))throw 0}
 catch{$('dates').textContent='This link is not complete. Please ask for a new one.';return}
 const clean=(s,n)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,n),doubts=(Array.isArray(d.q)?d.q:[]).slice(0,3).map(x=>clean(x,60).replace(/"/g,'')).filter(Boolean),nice=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),dates=`${nice(d.f)} to ${nice(d.t)}`,NO='I don’t know';
 const MONEY=['AED','SAR','QAR','KWD','BHD','OMR','INR','PKR','EGP','USD','EUR','GBP'];if(/^[A-Z]{3}$/.test(d.c)&&!MONEY.includes(d.c))MONEY.unshift(d.c);
 const SOURCES=[['Paid ads',['Facebook or Instagram ads','Google Ads','YouTube ads','TikTok ads','Snapchat ads','LinkedIn ads','Other online ads']],['Online, without ads',['Google search (not ads)','Google Maps','Social media posts','Influencers','WhatsApp or SMS messages','Email','ChatGPT or other AI','Listing sites and apps']],['Offline',['Referrals','Returning customers','Walk-in','Events','Flyers and banners','Radio TV or newspaper','Sales calls']]];
 // One card is one question. A card can hold a few small fields. Field: name in the answer, kind, label, then the hint or the choices.
 const CARDS=[
  ['Your business','',[['Name','text','Business name','e.g. Example Gym'],['Website','text','Website or Instagram page','e.g. examplegym.com or @examplegym']]],
  ['What service or product do you offer?','',[['We offer','text','Services or products, and who they are for','e.g. Gym membership and personal training for women'],['Areas','text','Areas you serve','e.g. JLT and Dubai Marina']]],
  ['Which enquiries are a waste of your time?','People who contact you but never become customers.',[['Not useful','text','','e.g. job seekers, people who want it free, other cities']]],
  ['What do you want from your ads?','Choose all that fit.',[['Main goal','many','',['Messages, calls or forms','Bookings','Online sales','Visits to my place','App installs','More people know my brand'],'Something else']]],
  ['How do customers contact you?','Choose all that fit.',[['Contact','many','',['WhatsApp','Phone call','Website form','Form inside the ad','Instagram message','Facebook message','Live chat','Email','Online booking','Online shop','Visit'],'Something else']]],
  ['Where do your enquiries come from now?','Choose all that fit, then about how much comes from each. A good guess is fine.',[['Sources','share','',SOURCES]]],
  [`How many people contacted you from ${dates}?`,'From everywhere, not only from ads. A good guess is fine.',[['New enquiries','number','New enquiries or orders','e.g. 60'],['Became customers','number','How many of them became paying customers','e.g. 12']]],
  ['How fast do you usually answer?','',[['Reply time','one','',['Within 1 hour','The same day','The next day','Later']]]],
  ['About money','Only for this check. Skip what you do not want to share.',[['Ad budget','money','Ad budget per month now, all platforms together','e.g. 5000'],['Customer worth','money','What one customer usually pays you','e.g. 1500'],['Most per enquiry','money','The most you want to pay for one enquiry','e.g. 80']]],
  ...doubts.map(q=>[`“${q}”: when somebody does this, is it a real enquiry or sale for you?`,'',[[`Real result? "${q}"`,'one','',['Yes','No',NO]]]]),
  ['Did anything change in these dates?','',[['Changed','many','',['Nothing','Website','Phone or WhatsApp number','Offer or price'],'Something else']]]];
 const make=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e},all=[],money=[];let n=0,k=0;
 const input=(label,hint,max,digits)=>{const i=make('input');i.type='text';i.placeholder=hint;i.maxLength=max;i.setAttribute('aria-label',label);if(digits){i.inputMode='numeric';i.oninput=()=>{i.value=i.value.replace(/[^\d]/g,'')}}return i};
 const pick=(type,name,v)=>{const l=make('label'),i=make('input');i.type=type;i.name=name;i.value=v;l.append(i,make('span',v));return [l,i]};
 for(const [q,note,fields] of CARDS){const f=make('fieldset');f.append(make('legend',`${++n}. ${q}`));if(note)f.append(make('p',note));
  for(const [key,kind,label,opts,other] of fields){const id='f'+(++k),say=label||q;
   if(label)f.append(make('b',label,'lab'));
   if(kind==='text'||kind==='number'){const i=input(say,opts,kind==='number'?9:200,kind==='number');f.append(i);all.push([key,()=>clean(i.value,200)])}
   else if(kind==='money'){const i=input(say,opts,9,true),s=make('select'),r=make('div','','money');s.setAttribute('aria-label','Currency');for(const m of MONEY){const o=make('option',m);o.value=m;s.append(o)}s.value=MONEY.includes(d.c)?d.c:'AED';s.onchange=()=>{for(const x of money)x.value=s.value};money.push(s);r.append(s,i);f.append(r);all.push([key,()=>i.value?`${s.value} ${i.value}`:''])}
   else if(kind==='share'){const rows=make('div','','shares'),sum=make('p','','sum'),chosen=new Map(),count=()=>{const t=[...chosen.values()].reduce((x,r)=>x+Number(r.s.value),0);sum.textContent=t?`Together: ${t}%${t>100?'. That is more than 100%.':''}`:''};
    for(const [group,list] of opts){f.append(make('b',group,'lab'));const o=make('div','','opts');for(const v of list){const [l,i]=pick('checkbox',id,v);i.onchange=()=>{if(!i.checked){chosen.get(v)?.r.remove();chosen.delete(v)}else{const r=make('div','','share'),s=make('select');s.setAttribute('aria-label',`${v}, how much`);for(const p of ['',5,10,20,30,40,50,60,70,80,90,100]){const x=make('option',p?p+'%':'How much?');x.value=p;s.append(x)}s.onchange=count;r.append(make('span',v),s);rows.append(r);chosen.set(v,{r,s})}count()};o.append(l)}f.append(o)}
    const more=input('Other sources','Another source? (optional)',80);more.className='more';f.append(more,rows,sum);all.push([key,()=>[...[...chosen].map(([v,{s}])=>v+(s.value?` ${s.value}%`:'')),...(clean(more.value,80)?[`Other (${clean(more.value,80)})`]:[])].join(', ')])}
   else{const o=make('div','','opts'),boxes=[];for(const v of opts){const [l,i]=pick(kind==='one'?'radio':'checkbox',id,v);i.onchange=()=>{if(kind==='many'&&i.checked)for(const b of boxes)if(b!==i&&(b.value==='Nothing')!==(v==='Nothing'))b.checked=false};o.append(l);boxes.push(i)}f.append(o);let w=null;if(other){w=input(`${q} ${other}`,key==='Changed'?'What, and when? (optional)':`${other}? (optional)`,80);w.className='more';f.append(w)}
    all.push([key,()=>{const p=boxes.filter(b=>b.checked).map(b=>b.value),t=w?clean(w.value,80):'';if(t&&p[0]!=='Nothing')p.push(`Other (${t})`);return p.join(', ')}])}}
  $('questions').append(f)}
 $('dates').textContent=`${n} questions, about 3 minutes. Skip what you do not know.`;$('form').hidden=false;$('form').oninput=()=>{$('say').textContent=''};
 const text=()=>{const l=all.map(([k,get])=>[k,get()]).filter(([,v])=>v&&v!==NO);if(!l.length){$('say').textContent='Please answer at least one question.';return null}const name=l.find(([k])=>k==='Name')?.[1]||clean(d.n,80)||'-';return [`MRKTR check: ${name}`,`Dates: ${d.f} to ${d.t}`,...l.filter(([k])=>k!=='Name').map(([k,v])=>`${k}: ${v}`)].join('\n')};
 $('form').onsubmit=e=>{e.preventDefault();const t=text();if(t)location.href='https://wa.me/?text='+encodeURIComponent(t)};
 $('copy').onclick=async()=>{const t=text();if(!t)return;try{await navigator.clipboard.writeText(t);$('say').textContent='Copied. Now paste it in our chat.'}catch{$('say').textContent='Copying did not work. Please use the WhatsApp button.'}};
})();
