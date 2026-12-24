// The client's page. It stands alone: no login, no tracking, nothing saved. The words before ":" are what the audit reads.
(()=>{
 const $=id=>document.getElementById(id),day=/^\d{4}-\d{2}-\d{2}$/;let d;
 const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],word=s=>decodeURIComponent(s.replace(/-/g,' ')),full=s=>{const m=/^(\d{1,2})([A-Z][a-z]{2})(\d{2})$/.exec(s||''),k=m?MON.indexOf(m[2])+1:0;return k?`20${m[3]}-${String(k).padStart(2,'0')}-${m[1].padStart(2,'0')}`:''};
 // Today's links can be read: #Example-Gym/1Sep26/30Nov26. The first links were one long code, and they still work.
 const read=h=>{const [n,f,t,...more]=h.split('/');return {n:word(n),f:full(f),t:full(t),c:more.find(x=>/^[A-Z]{3}$/.test(x)),g:more.includes('g'),q:more.filter(x=>x.startsWith('q-')).map(x=>word(x.slice(2)))}};
 try{const h=location.hash.slice(1);d=h.includes('/')?read(h):JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(h.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(!day.test(d.f)||!day.test(d.t)||Number.isNaN(Date.parse(d.f))||Number.isNaN(Date.parse(d.t)))throw 0}
 catch{$('dates').textContent='This link is not complete. Please ask for a new one.';return}
 const clean=(s,n)=>String(s||'').replace(/\s+/g,' ').trim().slice(0,n),name=clean(d.n,80),cur=/^[A-Z]{3}$/.test(d.c)?d.c:'',doubts=(Array.isArray(d.q)?d.q:[]).slice(0,3).map(x=>clean(x,60).replace(/"/g,'')).filter(Boolean),nice=s=>new Date(s).toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),dates=`${nice(d.f)} to ${nice(d.t)}`,NO='I don’t know';
 // kind: text, number, one (choose one), many (choose all that fit)
 const PARTS=[
  ['Your business',[
   ['We sell','What do you sell, and to whom?','text','e.g. Villa and sofa cleaning for homes'],
   ['Areas','Which areas do you serve?','text','e.g. Dubai and Sharjah only'],
   ['Not offered','What do people ask for that you do NOT offer?','text','e.g. free visits, office cleaning, jobs'],
   ...(d.g?[['Brand names','How do people write your brand name?','text','All spellings, with commas']]:[]),
   ['Main goal','What do you want most from your ads?','one',['Messages, calls or forms','Online sales','Bookings','Visits to my place','App installs','To be known']]]],
  ['Your enquiries',[
   ['Contact','How do customers contact you?','many',['Website form','WhatsApp','Phone call','Online shop','Visit']],
   ['New enquiries','About how many new enquiries or orders did you get?','number','e.g. 60',`From ${dates}. From everywhere, not only from ads.`],
   ['Became customers','How many of them became paying customers?','number','e.g. 12','The same dates. A good estimate is fine.'],
   ['Reply time','How fast do you usually answer?','one',['Within 1 hour','The same day','The next day','Later']],
   ['Saved in','Where do you save them?','one',['Excel or Google Sheet','CRM','Only in WhatsApp or email','Nowhere']],
   ...doubts.map(q=>[`Real result? "${q}"`,`“${q}”: when somebody does this, is it a real enquiry or sale for you?`,'one',['Yes','No',NO]])]],
  ['Money and changes',[
   ['Customer worth',`What does one customer usually pay you${cur?`, in ${cur}`:''}?`,'number','e.g. 1200','The average is enough.'],
   ['Most per enquiry',`What is the most you want to pay for one enquiry or order${cur?`, in ${cur}`:''}?`,'number','e.g. 80'],
   ['Changed','Did anything change in these dates?','many',['Website','Phone or WhatsApp number','Offer or price','Nothing'],'','When? (optional)']]]];
 const make=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e},all=[];let n=0;
 for(const [title,list] of PARTS){$('questions').append(make('h2',title));for(const [key,q,kind,hint,note,when] of list){
  const f=make('fieldset'),id='q'+(++n);f.append(make('legend',`${n}. ${q}`));if(note||kind==='many')f.append(make('p',note||'Choose all that fit.'));
  if(kind==='text'||kind==='number'){const i=make('input');i.type='text';i.id=id;i.placeholder=hint;i.maxLength=kind==='number'?9:200;i.setAttribute('aria-label',q);if(kind==='number'){i.inputMode='numeric';i.oninput=()=>{i.value=i.value.replace(/[^\d]/g,'')}}f.append(i);all.push([key,()=>clean(i.value,200)&&(kind==='number'&&cur&&/worth|Most/.test(key)?cur+' ':'')+clean(i.value,200),f])}
  else{const o=make('div','','opts'),boxes=[];for(const v of hint){const l=make('label'),i=make('input');i.type=kind==='one'?'radio':'checkbox';i.name=id;i.value=v;i.onchange=()=>{if(kind==='many'&&i.checked)for(const b of boxes)if(b!==i&&(b.value==='Nothing')!==(v==='Nothing'))b.checked=false};l.append(i,make('span',v));o.append(l);boxes.push(i)}f.append(o);let w=null;if(when){w=make('input','','more');w.type='text';w.maxLength=80;w.placeholder=when;w.setAttribute('aria-label','When did it change?');f.append(w)}
   all.push([key,()=>{const p=boxes.filter(b=>b.checked).map(b=>b.value),t=w?clean(w.value,80):'';return p.length?p.join(', ')+(t&&p[0]!=='Nothing'?` (${t})`:''):''},f])}
  $('questions').append(f)}}
 $('title').textContent=name?`${name}: a few quick questions`:'A few quick questions';$('dates').textContent=`About ${dates}. ${n} questions, about 3 minutes. Skip what you do not know.`;$('form').hidden=false;$('form').oninput=()=>{$('say').textContent=''};
 const text=()=>{const l=all.map(([k,get])=>[k,get()]).filter(([,v])=>v&&v!==NO);if(!l.length){$('say').textContent='Please answer at least one question.';return null}return [`MRKTR check: ${name||'-'}`,`Dates: ${d.f} to ${d.t}`,...l.map(([k,v])=>`${k}: ${v}`)].join('\n')};
 $('form').onsubmit=e=>{e.preventDefault();const t=text();if(t)location.href='https://wa.me/?text='+encodeURIComponent(t)};
 $('copy').onclick=async()=>{const t=text();if(!t)return;try{await navigator.clipboard.writeText(t);$('say').textContent='Copied. Now paste it in our chat.'}catch{$('say').textContent='Copying did not work. Please use the WhatsApp button.'}};
})();
