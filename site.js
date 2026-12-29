'use strict';
const $=s=>document.querySelector(s),main=$('#main'),demo=!API;
const samples=[
 {id:'boonprompt',title:'บุญพร้อม 2.3 Full',desc:'โปรแกรมบันทึกยอดผ้าป่า',category:'โปรแกรม',cover:'lotus',info:'Windows 64-bit • EXE และคู่มือ PDF'},
 {id:'python',title:'ใบงาน Python',desc:'วิทยาการคำนวณ ม.3',category:'สื่อการสอน',cover:'python',info:'ใบงานสำหรับนักเรียน'},
 {id:'newsletter',title:'เทมเพลตจดหมายข่าว',desc:'แก้ไขได้ใน Word',category:'เทมเพลต',cover:'news',info:'เอกสาร Word'}
];
function esc(t){return String(t??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")}
const paths={search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',share:'M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0M9 11l6-5M9 13l6 5',arrow:'M3 12h18m-7-7 7 7-7 7',down:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',check:'M5 12l5 5L20 6'};
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
let items=[],category='ทั้งหมด',query='',timer;
function say(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3500)}
function popup(title,content){$('#box section').innerHTML='<h2>'+title+'</h2><p>'+content+'</p>';$('#box').showModal()}
$('#contact').onclick=()=>popup('ติดต่อ KruSun NEXT.',CONTACT?esc(CONTACT):'ติดต่อผ่านช่องทางที่ครูซันแชร์ผลงานนี้');
function share(id){return '<button class="share" data-id="'+esc(id)+'" aria-label="คัดลอกลิงก์ผลงาน" title="คัดลอกลิงก์">'+icon('share')+'</button>'}
document.addEventListener('click',async e=>{
 const btn=e.target.closest('.share');if(!btn)return;
 const url=new URL(btn.dataset.id==='boonprompt'?'boonprompt.html':'./#work/'+btn.dataset.id,location.href).href;
 try{if(location.protocol==='file:')throw Error();await navigator.clipboard.writeText(url);say('คัดลอกลิงก์หน้าลงทะเบียนแล้ว')}
 catch{popup('แชร์ผลงาน',location.protocol==='file:'?'เมื่อเผยแพร่บน GitHub Pages ลิงก์จะลงท้ายด้วย #work/'+esc(btn.dataset.id):'<input readonly aria-label="ลิงก์" value="'+esc(url)+'">');$('#box input')?.select()}
});
document.addEventListener('error',e=>{if(e.target.matches?.('img.workPic'))e.target.remove()},true);
function cover(x){
 if(/^https:\/\/[^\s]+$/i.test(x.cover)){
 return '<div class="cover" style="position:relative;overflow:hidden"><img class="workPic" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#eff3ff" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="'+esc(x.cover)+'"></div>'
 }
 let style=['python','news'].includes(x.cover)?x.cover:'lotus';return '<div class="cover '+style+'"></div>'}
function catalog(){
 let cats=['ทั้งหมด',...new Set(items.map(x=>x.category))];
 main.innerHTML=`<section class="hero"><p class="blue">&lt;/&gt; ครูคอมพิวเตอร์ • แบ่งปันฟรี</p><h1>คลังสื่อ<strong>ครูซัน</strong></h1><p>โปรแกรม สื่อการสอน และเทมเพลตสำหรับครู</p><form class="search"><input type="search" aria-label="ค้นหาผลงาน" placeholder="ค้นหาผลงาน..." value="${esc(query)}"><button class="primary" aria-label="ค้นหา">${icon('search')}</button></form></section>
 <div class="line"><h2 id="results">ผลงานแนะนำ</h2><div class="filters">${cats.map(c=>'<button>'+esc(c)+'</button>').join('')}</div></div><div class="grid"></div><div id="pager" class="buttons" style="justify-content:center;margin-top:22px"></div>`;
 let timer;
 function filter(){loadList(++seq)}
 function show(data){
 items=data.items;let shown=items;
 $('.filters').innerHTML=['ทั้งหมด',...data.cats].map(c=>'<button>'+esc(c)+'</button>').join('');
 document.querySelectorAll('.filters button').forEach(b=>{b.classList.toggle('on',b.textContent===category);b.setAttribute('aria-pressed',b.textContent===category);b.onclick=()=>{clearTimeout(timer);category=b.textContent;page=0;filter()}});
 $('#results').textContent=query||category!=='ทั้งหมด'?'พบ '+data.total+' ผลงาน':'ผลงานแนะนำ';
 $('.grid').innerHTML=shown.map(x=>`<article class="card"><a href="#work/${esc(x.id)}" aria-label="${esc(x.title)}">${cover(x)}</a><h3>${esc(x.title)}</h3><p class="desc">${esc(x.desc)}</p><div class="buttons"><a class="btn primary" href="#work/${esc(x.id)}">ดูรายละเอียด ${icon('arrow')}</a>${share(x.id)}</div></article>`).join('')||(items.length?'ไม่พบผลงาน ลองใช้คำค้นอื่น':'ยังไม่มีผลงานที่เผยแพร่');
 $('#pager').innerHTML=(page?'<button id="prev">← ก่อนหน้า</button>':'')+(data.total>12?' หน้า '+(page+1)+' / '+Math.ceil(data.total/12):'')+((page+1)*12<data.total?'<button id="next">ถัดไป →</button>':'');
 for(let [key,step] of [['#prev',-1],['#next',1]])if($(key))$(key).onclick=()=>{page+=step;filter();$('#results').scrollIntoView()};
 }
 async function loadList(ticket){
 const term=query.trim().toLowerCase(),cat=category==='ทั้งหมด'?'':category;
 $('#results').textContent='กำลังค้นหาผลงาน…';$('.grid').innerHTML='';$('#pager').innerHTML='';
 try{
 const matches=demo?samples.filter(x=>(!cat||x.category===cat)&&[x.title,x.desc,x.info,x.category].join(' ').toLowerCase().includes(term)):[];
 const data=demo?{items:matches,total:matches.length,cats:[...new Set(samples.map(x=>x.category))]}:await lookup({page,q:term,cat});
 if(seq===ticket)show(data)
 }catch{if(ticket===seq){$('#results').textContent='เชื่อมต่อไม่ได้';$('.grid').innerHTML='<button>ลองอีกครั้ง</button>';$('.grid button').onclick=filter}}
 }
 $('.search input').oninput=e=>{query=e.target.value;page=0;clearTimeout(timer);seq++;timer=setTimeout(()=>{if(main.contains(e.target))filter()},350)};
 $('.search input').maxLength=100;
 $('.search').onsubmit=e=>{e.preventDefault();clearTimeout(timer);filter();$('#results').scrollIntoView()};filter()
}
let seq=0,page=0;const memo=new Map();
async function lookup(params){
 const key=new URLSearchParams(params).toString(),old=memo.get(key);
 if(old&&old.exp>Date.now())return old.data;
 const res=await fetch(API+'?'+key,{credentials:'omit',signal:AbortSignal.timeout(25000),cache:'no-store'});
 const data=await res.json();if(!data.ok)throw Error();
 if(memo.size>=16)memo.delete(memo.keys().next().value);
 memo.set(key,{data,exp:Date.now()+60000});return data
}
async function request(data){
 let response=await fetch(API,data?{method:'POST',body:JSON.stringify(data),credentials:'omit',signal:AbortSignal.timeout(30000)}:{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(25000)});
 let result=await response.json();if(!result.ok)throw Error();return result
}
function detail(x){
 if(!x){main.innerHTML='<h2>ไม่พบผลงานหรือปิดการเผยแพร่แล้ว</h2><a class="btn" href="#">กลับหน้าหลัก</a>';return}
 document.title=x.title+' • KruSun NEXT.';
 main.innerHTML=`<div class="back"><a href="#library" class="blue">← คลังผลงาน</a>　/　${esc(x.title)}</div><div class="detail"><section>${cover(x)}<h1>${esc(x.title)}</h1><p class="desc">${esc(x.desc)}</p><div class="row"><span class="muted">${esc(x.info)}</span>${share(x.id)}</div></section>
 <section class="panel"><h2>ลงทะเบียนรับไฟล์</h2><p class="muted">ใช้เป็นหลักฐานการเผยแพร่ผลงาน</p><form id="reg"><label for="person">ชื่อ–นามสกุล <b>*</b></label><input required minlength="2" maxlength="100" id="person" autocomplete="name" placeholder="${demo?'ใช้ชื่อสมมติ':'กรอกชื่อและนามสกุล'}"><label for="org">โรงเรียน / หน่วยงาน <b>*</b></label><input required minlength="2" maxlength="150" id="org" autocomplete="organization" placeholder="ชื่อโรงเรียนหรือหน่วยงาน"><button class="primary" type="submit">ยืนยันและรับลิงก์ ${icon('arrow')}</button><p class="error" role="alert"></p><small>${demo?'โหมดทดลอง ใช้ข้อมูลสมมติเท่านั้น ไม่มีการส่งข้อมูล':'KruSun NEXT. เก็บชื่อ หน่วยงาน ชื่อผลงาน วันเวลา และประวัติการกดรับไฟล์เพื่อสรุปการเผยแพร่ ข้อมูลไม่แสดงต่อสาธารณะ ขอแก้ไขหรือลบได้ที่ปุ่มติดต่อ'}</small></form></section></div>`;
 const form=$('#reg'),button=form.querySelector('button');let pending=false;
 form.onsubmit=async e=>{
 e.preventDefault();if(pending)return;
 const name=$('#person').value.trim(),org=$('#org').value.trim(),err=form.querySelector('.error');
 if(name.length<2||org.length<2){err.textContent='กรุณากรอกข้อมูลทั้งสองช่องให้ครบ';return}
 pending=true;button.disabled=true;button.textContent='กำลังตรวจสอบ…';err.textContent='';
 try{
 let result=demo?{files:[{label:x.id==='boonprompt'?'ดาวน์โหลดโปรแกรม':'ดาวน์โหลดไฟล์'},...(x.id==='boonprompt'?[{label:'คู่มือ PDF'}]:[])]}:await request({action:'register',id:x.id,name,org});
 if(!result.files.length)throw Error();
 let done=document.createElement('div');done.className='success';done.innerHTML='<h3>✓ '+(demo?'ทดลองลงทะเบียนสำเร็จ':'บันทึกข้อมูลแล้ว')+'</h3><p>'+(demo?'ตัวอย่างปุ่มรับไฟล์ ไม่มีการบันทึกข้อมูลจริง':'ขอบคุณที่สนใจผลงานของครูซัน')+'</p>';
 result.files.forEach((f,i)=>{
 let a=document.createElement('a');a.className='btn primary';a.innerHTML=icon('down')+esc(f.label);
 if(demo){a.href='#';a.onclick=e=>{e.preventDefault();say('ปุ่มตัวอย่าง ยังไม่ได้เชื่อมไฟล์จริง')}}
 else{let u=new URL(f.url);if(u.protocol!=='https:')throw Error();a.href=u.href;a.rel='noopener noreferrer';a.target='_blank';a.onclick=()=>navigator.sendBeacon(API,JSON.stringify({action:'click',token:result.token,row:result.row,index:i}))}
 done.append(a)
 });form.replaceWith(done)
 }catch{pending=false;button.disabled=false;button.textContent='ลองอีกครั้ง';err.textContent='ยังรับลิงก์ไม่ได้ กรุณาตรวจเครือข่าย หรือติดต่อผู้เผยแพร่'}
 }
}
async function render(){
 const ticket=++seq;
 let hash=location.hash;document.title='คลังสื่อครูซัน • KruSun NEXT.';
 $('#home').classList.toggle('on',!hash);$('#library').classList.toggle('on',hash==='#library'||hash.startsWith('#work/'));
 if(hash.startsWith('#work/')){
 const id=hash.slice(6);let w=items.find(x=>x.id===id);
 if(!w&&!demo){
 main.textContent='กำลังเปิดผลงาน…';
 try{w=(await lookup({id})).items[0]}catch{if(ticket===seq)main.innerHTML='<a href="#">โหลดไม่ได้ • กลับหน้าหลัก</a>';return}
 }
 if(ticket===seq)detail(w);return
 }
 else if(hash==='#about')main.innerHTML='<section class="panel"><h2>เกี่ยวกับครูซัน</h2><p>ครูคอมพิวเตอร์ผู้แบ่งปันโปรแกรม สื่อการสอน และเทมเพลตให้เพื่อนครูนำไปใช้ได้ฟรี</p><br><a href="#library" class="btn primary">ดูคลังผลงาน</a></section>';
 else{if(!hash){category='ทั้งหมด';query='';page=0}catalog()}
 if(hash==='#library')$('#results').scrollIntoView();else window.scrollTo(0,0)
}
async function start(){
 if(demo){$('#notice').hidden=false;$('#notice').textContent='ตัวอย่างเว็บไซต์ • ใช้ข้อมูลสมมติเท่านั้น ยังไม่บันทึกข้อมูลหรือแจกไฟล์จริง';items=samples}
 if(!demo){if(ADMIN_URL)$('#admin').href=ADMIN_URL;else $('#admin').hidden=true}
 window.onhashchange=render;render()
}
start();
