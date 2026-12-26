/* بصير — صفحة الاشتراك (landing.html / landing-en.html). ملف خارجي التزاماً بسياسة CSP. */
(function () {
"use strict";
const $=i=>document.getElementById(i),fmt=n=>Math.round(n).toLocaleString('en-US'),PRICE=2000;const en=document.documentElement.lang==='en';const T=(a,e)=>en?e:a;
const cnt=e=>Math.min(200,Math.max(1,parseInt(e.value,10)||1));
// tower: bilinear cells on the logo's own parallelogram, plus a side face
const F=12,cells=[],P=(q,u,v)=>{const[a,b,c,d]=q,m=(p,r,t)=>[p[0]+(r[0]-p[0])*t,p[1]+(r[1]-p[1])*t];return m(m(a,b,u),m(d,c,u),v).map(x=>x.toFixed(1)).join(' ')};
const front=[[248,332],[358,291],[358,93],[248,153]],side=[[212,316],[248,332],[248,153],[212,138]];
const cell=(q,c,n,f,k)=>`<path class="u ${k}" d="M${P(q,c/n,f/F)}L${P(q,(c+1)/n,f/F)}L${P(q,(c+1)/n,(f+1)/F)}L${P(q,c/n,(f+1)/F)}Z"/>`;
for(let f=0;f<F;f++){for(let c=0;c<2;c++)cells.push(cell(side,c,2,f,'s'));for(let c=0;c<6;c++)cells.push(cell(front,c,6,f,''))}
$('tower').innerHTML=cells.join('');const U=[...$('tower').children];
const S=w=>{const t=Math.min(1,Math.max(0,w/48));return 3*t*t-2*t**3},lag=w=>w<16||w>42?0:w<28?(w-16)/3:(42-w)*4/14;
const draw=()=>{const w=+$('week').value,d=lag(w),a=S(w-d),n=Math.round(a*U.length),late=Math.round(d);
U.forEach((u,i)=>{u.classList.toggle('on',i<n);u.classList.toggle('now',w>0&&i>=n&&i<n+4)});$('tower').classList.toggle('full',a===1);
$('wk').textContent=T(`الأسبوع ${w} من 48`,`Week ${w} of 48`);$('act').textContent=Math.round(a*100)+'%';$('plan').textContent=Math.round(S(w)*100)+'%';
$('hl').textContent=late?T('متأخر '+(late===1?'أسبوعاً':late===2?'أسبوعين':late+' أسابيع'),`${late} week${late>1?'s':''} late`):w==48?T('مكتمل','Complete'):T('ضمن الخطة','On schedule');$('hl').className=late?'late':''};
$('week').oninput=draw;
document.querySelectorAll('#steps svg').forEach(s=>{const k=+s.dataset.k,q=[[0,240],[110,199],[110,0],[0,60]];s.innerHTML=[0,1,2,3].map(f=>`<path class="${f<=k?'b':'a'}" d="M${P(q,0,f/4)}L${P(q,1,f/4)}L${P(q,1,(f+.94)/4)}L${P(q,0,(f+.94)/4)}Z"/>`).join('')});
const roi=()=>{const v=Number($('roi-value').value.replace(/\D/g,''))||0,n=cnt($('roi-count')),t=v*.05*n,c=n*PRICE*12,cur=T(' ر.س',' SAR'),top=Math.max(v*.03*n,c);
$('bars').innerHTML=[[T('منع تجاوز الميزانية (3%)','Preventing overruns (3%)'),v*.03*n],[T('تقليل الهدر وإعادة العمل (1.5%)','Less waste and rework (1.5%)'),v*.015*n],[T('تسريع الاعتماد والتحصيل (0.5%)','Faster approval and collection (0.5%)'),v*.005*n],[T('تكلفة اشتراك بصير سنوياً','Bassir annual subscription'),c,1]].map(b=>`<div class="bar${b[2]?' c':''}"><p><span>${b[0]}</span><b class="n">${fmt(b[1])}${cur}</b></p><i style="width:${b[1]/top*100}%"></i></div>`).join('');
$('roi-total').textContent=fmt(t)+cur;$('roi-x').textContent=T(`نحو ${fmt(t/c)} ريال مقابل كل ريال اشتراك`,`About ${fmt(t/c)} riyals for every riyal of subscription`)};
$('roi-value').oninput=e=>{const x=e.target.value.replace(/\D/g,'').slice(0,12);e.target.value=x?(+x).toLocaleString('en-US'):'';roi()};
const total=()=>{$('f-total').textContent=fmt(cnt($('f-proj'))*PRICE)};
$('roi-count').oninput=roi;$('f-proj').oninput=total;
for(const i of['roi-count','f-proj'])$(i).onchange=e=>{e.target.value=cnt(e.target)};
document.querySelectorAll('.step button').forEach(b=>b.onclick=()=>{const i=b.parentNode.querySelector('input');i.value=Math.min(200,Math.max(1,cnt(i)+ +b.dataset.d));i.dispatchEvent(new Event('input',{bubbles:true}))});
// ====== اتصال الخادم ======
const api=async(path,body)=>{let r;try{r=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})}catch(e){throw new Error(T('تعذّر الاتصال بالخادم. حاول مرة أخرى.','Could not reach the server. Please try again.'))}
const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||T('تعذّر إتمام العملية.','Could not complete the operation.'));return d};
// ====== الاشتراك: بيانات المنشأة ثم الدفع ======
const digits=e=>e.value.replace(/\D/g,''),fail=(m,e)=>{$('err').textContent=m;if(e)e.focus();return false};
$('c-num').oninput=e=>{e.target.value=digits(e.target).slice(0,16).replace(/(.{4})(?=.)/g,'$1 ')};
$('c-exp').oninput=e=>{const d=digits(e.target).slice(0,4);e.target.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d};
const valid=()=>{$('err').textContent='';const m=$('f-email');
if(!$('f-company').value.trim())return fail(T('أدخل اسم المنشأة.','Enter the company name.'),$('f-company'));
if(!m.value.trim()||!m.checkValidity())return fail(T('أدخل بريداً إلكترونياً صحيحاً.','Enter a valid email.'),m);return true};
$('sub-form').onsubmit=async e=>{e.preventDefault();if(!valid())return;
if($('pay').hidden){$('pay').hidden=false;$('next-btn').hidden=true;$('c-num').focus();return}
const num=digits($('c-num'));if(num.length<12)return fail(T('أدخل رقم بطاقة صحيحاً.','Enter a valid card number.'),$('c-num'));
const b=$('pay-btn'),l=b.firstElementChild,old=l.textContent;b.disabled=true;l.textContent=T('جارٍ الدفع والتفعيل…','Processing payment…');
try{const n=cnt($('f-proj')),res=await api('/api/platform/subscribe',{companyName:$('f-company').value.trim(),contactName:$('f-contact').value.trim(),email:$('f-email').value.trim(),phone:$('f-phone').value.trim(),projectCount:n,planId:'standard',card:{number:num,name:$('c-name').value.trim(),exp:$('c-exp').value,cvc:$('c-cvc').value.trim()}});
const a=fmt(res.amount||n*PRICE);$('done-t').textContent=T(`أهلاً بك في بصير، ${res.tenant.companyName}. اشتراكك ${a} ر.س شهرياً، وصدرت فاتورتك.`,`Welcome to Bassir, ${res.tenant.companyName}. Your subscription is ${a} SAR per month and your invoice has been issued.`);
e.target.reset();$('pay').hidden=true;$('next-btn').hidden=false;total();$('done').showModal()}
catch(x){fail(x.message)}finally{b.disabled=false;l.textContent=old}};
$('done-x').onclick=()=>$('done').close();
draw();roi();total();
// سجّل زيارة (قمع التحويل في لوحة مالك المنصّة)
api('/api/platform/visit',{}).catch(()=>{});
})();
