const fonts = [
  {name:'أميري',family:'Amiri',kind:'classic',tag:'نسخي كلاسيكي'},
  {name:'نسخ نوتو',family:'Noto Naskh Arabic',kind:'classic',tag:'نسخي'},
  {name:'رقعة عارف',family:'Aref Ruqaa',kind:'decorative',tag:'رقعة'},
  {name:'لطيف',family:'Lateef',kind:'decorative',tag:'انسيابي'},
  {name:'شهرزاد الجديدة',family:'Scheherazade New',kind:'classic',tag:'تراثي'},
  {name:'كوفي نوتو',family:'Noto Kufi Arabic',kind:'modern',tag:'كوفي'},
  {name:'القاهرة',family:'Cairo',kind:'modern',tag:'حديث'},
  {name:'تجوال',family:'Tajawal',kind:'modern',tag:'واضح'},
  {name:'المرّي',family:'El Messiri',kind:'decorative',tag:'أنيق'},
  {name:'ريم كوفي',family:'Reem Kufi',kind:'decorative',tag:'كوفي ناعم'},
  {name:'شانغا',family:'Changa',kind:'modern',tag:'هندسي'},
  {name:'مدى',family:'Mada',kind:'modern',tag:'بسيط'},
  {name:'المراعي',family:'Almarai',kind:'modern',tag:'عملي'},
  {name:'آي بي إم Plex',family:'IBM Plex Sans Arabic',kind:'modern',tag:'معاصر'},
  {name:'روبيك',family:'Rubik',kind:'modern',tag:'عصري'}
];
const grid=document.getElementById('fontGrid');
const textInput=document.getElementById('customText');
const search=document.getElementById('fontSearch');
let activeFilter='all';
function render(){
  const q=search.value.trim().toLowerCase();
  const shown=fonts.filter(f=>(activeFilter==='all'||f.kind===activeFilter)&&(`${f.name} ${f.family} ${f.tag}`).toLowerCase().includes(q));
  document.getElementById('fontCount').textContent=`${shown.length} خطًا`;
  grid.innerHTML=shown.length?shown.map(f=>`<article class="font-card"><div class="font-card-top"><span class="font-name">${f.name}</span><span class="font-tag">${f.tag}</span></div><div class="font-sample" style="font-family:'${f.family}'">${escapeHtml(textInput.value||'السَّلَامُ عَلَيْكُمْ')}</div><div class="font-card-bottom"><small>${f.family}</small><button class="copy-btn" data-font-copy="${f.family}">نسخ النص ↗</button></div></article>`).join(''):'<div class="empty-state">ما لقينا خطًا بهذا الاسم.</div>';
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function toast(){const t=document.getElementById('toast');t.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove('show'),1900)}
async function copyText(value){try{await navigator.clipboard.writeText(value);toast()}catch(e){const el=document.createElement('textarea');el.value=value;document.body.appendChild(el);el.select();document.execCommand('copy');el.remove();toast()}}
textInput.addEventListener('input',render);search.addEventListener('input',render);
document.getElementById('filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));render()});
document.querySelectorAll('.quick').forEach(b=>b.addEventListener('click',()=>{textInput.value=b.dataset.text;document.querySelectorAll('.quick').forEach(x=>x.classList.toggle('active',x===b));render()}));
document.getElementById('clearText').addEventListener('click',()=>{textInput.value='';render();textInput.focus()});
grid.addEventListener('click',e=>{const b=e.target.closest('[data-font-copy]');if(b)copyText(textInput.value)});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText(b.dataset.copy)));
document.getElementById('copyGreeting').addEventListener('click',()=>copyText('السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ'));
document.getElementById('themeToggle').addEventListener('click',()=>document.body.classList.toggle('dark'));
render();