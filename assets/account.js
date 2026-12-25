const API='https://licensing.muhamedhussein89.workers.dev';
async function post(path,body,token){const r=await fetch(API+path,{method:'POST',headers:{'content-type':'application/json',...(token?{authorization:'Bearer '+token}:{})},body:JSON.stringify(body||{})});const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'error');return d;}
const DOWNLOAD_URL='https://github.com/msharaf221/clinic-desktop-releases/releases/latest/download/Luvoriq-Setup.exe';
const SUPPORT_WA='201210032386';
const accNode=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;};
const accBtn=(text,cls)=>{const b=accNode('button','btn '+(cls||''),text);b.type='button';return b;};
const accDay=val=>{const s=String(val==null?'':val).slice(0,10);return /^\d{4}-\d{2}-\d{2}$/.test(s)?s:String(val||'');};
function accStatus(status){
 const s=String(status||'').toLowerCase();
 if(s==='active')return{key:'active',label:'مفعل',cls:'is-active',line:'حساب العيادة مفعل وشغال، وتقدر تكمل على الترخيص وتنزيل البرنامج.'};
 if(['suspended','blocked','disabled','stopped','paused'].includes(s))return{key:'suspended',label:'موقوف',cls:'is-suspended',line:'الحساب موقوف دلوقتي، فمش هتقدر تفعّل أو تجدد لحد ما نرجّعه. كلّمنا على واتساب ونشوف السبب.'};
 return{key:'pending',label:'قيد التفعيل',cls:'is-pending',line:'الحساب اتسجل بس لسه محتاج تفعيل مننا قبل ما تقدر تستخدم الترخيص.'};
}
function accLicStatus(status){
 const s=String(status||'').toLowerCase();
 const map={active:'ساري',valid:'ساري',expired:'منتهي',revoked:'ملغي',canceled:'ملغي',suspended:'موقوف',pending:'قيد التفعيل'};
 return map[s]||String(status||'');
}
function accSync(status){
 const s=String(status||'').toLowerCase();
 if(['on','enabled','active','connected','ok','configured','synced','running'].includes(s))return{label:'مهيأة حسب الحساب',line:'المزامنة الأونلاين اختيارية ومهيأة حسب الحساب، لكن البرنامج بيشتغل أوفلاين بالكامل داخل العيادة من غيرها. تأكد من التهيئة داخل البرنامج والخطة المتفق عليها قبل الاعتماد على المزامنة.'};
 if(['off','disabled','none','not_configured','unconfigured','inactive','stopped'].includes(s))return{label:'غير مفعلة',line:'المزامنة الأونلاين اختيارية وغير مفعلة للحساب ده، والبرنامج شغال أوفلاين بالكامل داخل العيادة. تفعيلها يخضع للتهيئة والخطة المتفق عليها.'};
 if(!s)return{label:'مش ظاهرة',line:'السيرفر مرجّعش حالة المزامنة للحساب ده، جرّب تحديث الحالة أو كلّمنا على واتساب.'};
 return{label:String(status),line:'دي الحالة اللي السيرفر بيرجعها للحساب، ولو محتاج توضيح كلّمنا على واتساب.'};
}
function accPlan(account){
 if(account.plan==='semiannual')return 'نصف سنوي (6 شهور)';
 if(account.plan==='annual')return 'سنوي (12 شهر)';
 if(account.plan==='custom')return 'مخصصة ('+account.months+' شهر)';
 return '—';
}
function accWaLink(account,state,lic){
 const clinic=(account&&account.clinic_name)||'عيادة';
 const contact=(account&&account.contact_name)||'';
 const email=(account&&account.email)||'';
 const purpose=state==='pending'?'حسابي لسه قيد التفعيل وعايز أفعّله.':lic==='active'?'عندي سؤال عن الترخيص والتفعيل.':lic==='inactive'?'عايز أجدّد الترخيص.':'عايز أفعّل ترخيص البرنامج.';
 const lines=['أهلاً، أنا '+(contact?contact+' من ':'')+clinic+'.','حساب العيادة على luvoriq-dental.tech بالبريد '+email+'.',purpose];
 return 'https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent(lines.join('\n'));
}
function accSteps(state,lic){
 const steps=[];
 if(state==='pending'){
  steps.push({t:'تأكد من بريدك',d:'اضغط رابط التفعيل اللي وصلك على بريدك. مش لاقيه؟ ابعت واحد جديد من تحت.',s:'now'});
  steps.push({t:'كلّمنا على واتساب',d:'بعد ما تتأكد من البريد، ابعتلنا وهنفعّل حساب العيادة ونكمّل الترخيص.',s:'next'});
  return steps;
 }
 if(state==='suspended'){
  steps.push({t:'كلّمنا على واتساب',d:'ابعتلنا وهنشوف سبب الإيقاف ونرجّع الحساب، وبعدها الترخيص يرجع زي ما كان.',s:'now'});
  return steps;
 }
 steps.push({t:'الحساب اتفعل',d:'بريدك اتأكد وحساب العيادة مفتوح.',s:'done'});
 if(lic==='active'){
  steps.push({t:'الترخيص مربوط بالحساب',d:'الترخيص ظاهر تحت في قسم الترخيص.',s:'done'});
  steps.push({t:'نزّل البرنامج وثبته',d:'نزّل آخر إصدار على جهاز العيادة وشغّل ملف التثبيت، وبعد كده التحديثات بتوصل لوحدها. البرنامج بيشتغل أوفلاين بالكامل داخل العيادة، والمزامنة الأونلاين اختيارية.',s:'now'});
  steps.push({t:'تطبيق الموبايل (أندرويد)',d:'رابط تحميل ملف APK بيظهر في قسم تطبيق الموبايل في حسابك هنا بعد تفعيل الترخيص، وكل جهاز موبايل لازم موافقة الأدمن قبل الربط بالعيادة. نسخة iOS لاحقاً، وتحديثات التطبيق للمشتركين.',s:'next'});
 }else if(lic==='inactive'){
  steps.push({t:'الترخيص مربوط بالحساب',d:'الترخيص ظاهر تحت في قسم الترخيص، بس مش ساري دلوقتي.',s:'done'});
  steps.push({t:'جدّد الترخيص على واتساب',d:'ابعتلنا اسم العيادة على واتساب وهنجدد الترخيص، والبرنامج هيرجع يشتغل على النسخة اللي عندك.',s:'now'});
 }else{
  steps.push({t:'فعّل الترخيص على واتساب',d:'ابعتلنا اسم العيادة على واتساب، وهنبعتلك مفتاح الترخيص وطريقة تفعيله.',s:'now'});
 }
 return steps;
}
function accBackToAuth(openForgot){
 location.href=openForgot?'/login/?forgot=1':'/login/';
}
function accRenderExpired(p){
 p.replaceChildren();
 const box=accNode('div','acc-error');
 box.append(accNode('h4',null,'انتهت صلاحية الدخول'));
 box.append(accNode('p',null,'الجلسة انتهت، سجّل دخولك تاني عشان تشوف حالة الحساب.'));
 const row=accNode('div','acc-actions');
 const login=accBtn('تسجيل الدخول');login.onclick=()=>accBackToAuth(false);
 row.append(login);box.append(row);
 p.append(box);
}
function accRenderLoadError(p,token){
 p.replaceChildren();
 const box=accNode('div','acc-error');
 box.append(accNode('h4',null,'مش قادرين نجيب حالة الحساب'));
 box.append(accNode('p',null,'يمكن النت قطع أو السيرفر مش متاح، جرّب تحديث الحالة بعد شوية.'));
 const row=accNode('div','acc-actions');
 const retry=accBtn('تحديث الحالة');retry.onclick=()=>showPortal(token);
 const out=accBtn('تسجيل خروج','ghost');out.onclick=()=>{localStorage.removeItem('luvoriq_token');location.href='/login/';};
 row.append(retry,out);box.append(row);
 p.append(box);
}

// Mobile app (Android now, iOS later). The APK link is never public and is
// never hardcoded here: it is rendered only when the account is active, a
// licence is active, AND the server returned a download URL for this
// account (mobile_app.apk_url / downloads.android_apk_url / android_apk_url).
// Until the server sends that field, entitled customers see an honest
// "will appear here" note instead of a fake or public link.
function accMobileApkUrl(d){
 const candidates=[d&&d.mobile_app&&d.mobile_app.apk_url,d&&d.mobile&&d.mobile.apk_url,d&&d.downloads&&d.downloads.android_apk_url,d&&d.android_apk_url];
 for(const c of candidates){
  if(typeof c!=='string'||!c.trim())continue;
  try{const u=new URL(c.trim());if(u.protocol==='https:')return u.href;}catch(e){/* ignore invalid */}
 }
 return '';
}
function accMobileVersion(d){
 const v=(d&&d.mobile_app&&d.mobile_app.version)||(d&&d.mobile&&d.mobile.version)||'';
 return typeof v==='string'?v.trim():'';
}
function accRenderMobile(d,st,licState){
 const entitled=st.key==='active'&&licState==='active';
 const apkUrl=entitled?accMobileApkUrl(d):'';
 const version=entitled?accMobileVersion(d):'';
 const box=accNode('section','acc-block');
 box.append(accNode('h4',null,'تطبيق الموبايل'));
 const rows=accNode('div','acc-rows');
 const rrow=accNode('div','acc-row acc-row-inline');
 rrow.append(accNode('span',null,'المتاح حالياً'));rrow.append(accNode('b',null,'أندرويد · iOS لاحقاً'));
 rows.append(rrow);box.append(rows);
 if(apkUrl){
  const empty=accNode('div','acc-empty');
  empty.append(accNode('span',null,'ترخيصك ساري، فتقدر تنزّل تطبيق أندرويد من هنا'+(version?' (إصدار '+version+')':'')+'. الرابط ده ظاهر في حسابك بس ومش رابط عام.'));
  const dl=accNode('a','btn','نزّل تطبيق أندرويد (APK)');
  dl.href=apkUrl;dl.target='_blank';dl.rel='noopener';dl.setAttribute('download','');
  empty.append(dl);
  box.append(empty);
 }else if(entitled){
  const empty=accNode('div','acc-empty');
  empty.append(accNode('span',null,'ترخيصك ساري. رابط تحميل تطبيق أندرويد (APK) هيظهر هنا في حسابك أول ما يبقى متاح لحسابك، ومش منشور كرابط عام. لو محتاجه دلوقتي كلّمنا على واتساب.'));
  box.append(empty);
 }else{
  const empty=accNode('div','acc-empty');
  empty.append(accNode('span',null,'رابط تحميل تطبيق أندرويد (APK) مش رابط عام؛ بيظهر هنا داخل حسابك بس بعد الشراء وتفعيل الترخيص وربطه بالحساب.'));
  const plans=accNode('a','btn ghost','شوف الباقات');
  plans.href='/plans/';
  empty.append(plans);
  box.append(empty);
 }
 box.append(accNode('p','acc-line','بعد التثبيت، كل جهاز موبايل لازم موافقة الأدمن من برنامج الديسكتوب قبل ما يرتبط بالعيادة. تحديثات التطبيق للمشتركين، ونسخة iOS لاحقاً.'));
 return box;
}
function accRenderAccount(p,d,token){
 const account=d&&d.account;
 if(!account){accRenderLoadError(p,token);return;}
 const licenses=Array.isArray(d.licenses)?d.licenses:[];
 const hasLic=licenses.length>0;
 const licValid=(l,forMobile)=>{if(!['active','valid'].includes(String(l.status||'').toLowerCase()))return false;if(forMobile&&String(l.plan_type||'').toLowerCase()==='trial')return false;if(!l.expires_at)return true;const t=Date.parse(l.expires_at);return Number.isFinite(t)&&t>Date.now();};
 const licState=!hasLic?'none':(licenses.some(licValid)?'active':'inactive');
 const st=accStatus(account.status);
 p.replaceChildren();
 const wrap=accNode('div','acc');
 // header
 const head=accNode('div','acc-head');
 const left=accNode('div');
 left.append(accNode('p','acc-eyebrow','حساب العيادة'));
 left.append(accNode('h3','acc-title',account.clinic_name||'عيادة'));
 const sub=[account.contact_name,account.email].filter(Boolean).join(' · ');
 if(sub)left.append(accNode('p','acc-sub',sub));
 head.append(left);
 head.append(accNode('span','acc-pill '+st.cls,st.label));
 wrap.append(head);
 wrap.append(accNode('p','acc-meaning',st.line));
 const cols=accNode('div','acc-cols');
 const main=accNode('div','acc-main');
 const side=accNode('div','acc-side');
 cols.append(main,side);
 wrap.append(cols);
 // next step
 const nextBox=accNode('section','acc-next');
 nextBox.append(accNode('h4',null,'الخطوة اللي بعدها'));
 const ol=accNode('ol','acc-steps');
 accSteps(st.key,licState).forEach(s=>{
  const li=accNode('li',s.s==='now'?'is-now':s.s==='done'?'is-done':'');
  const body=accNode('div');
  body.append(accNode('b',null,s.t));
  body.append(accNode('span',null,s.d));
  li.append(body);
  ol.append(li);
 });
 nextBox.append(ol);
 main.append(nextBox);
 // actions
 const actions=accNode('div','acc-actions');
 const dl=accNode('a','btn acc-wide','نزّل آخر إصدار');
 dl.href=DOWNLOAD_URL;dl.target='_blank';dl.rel='noopener';
 const wa=accNode('a','btn wa acc-wide','كلّمنا على واتساب');
 wa.href=accWaLink(account,st.key,licState);wa.target='_blank';wa.rel='noopener';
 const refresh=accBtn('تحديث الحالة','ghost');
 refresh.onclick=()=>showPortal(token);
 const out=accBtn('تسجيل خروج','ghost');
 out.onclick=async()=>{await post('/v1/logout',{},token).catch(()=>{});localStorage.removeItem('luvoriq_token');location.href='/login/';};
 actions.append(dl,wa,refresh,out);
 main.append(actions);
 // secondary links
 const links=accNode('div','acc-links');
 const resend=accNode('button','acc-link','ابعت رابط التفعيل تاني');
 resend.type='button';
 const note=accNode('p','acc-note','');
 resend.onclick=async()=>{
  resend.disabled=true;note.className='acc-note';note.textContent='جاري الإرسال…';
  try{const r=await post('/v1/resend-verification',{email:account.email});
   note.textContent=r.email_sent?'بعتنا رابط تفعيل جديد على بريدك.':'إرسال البريد لسه مش متفعل عندنا، كلّمنا على واتساب.';
  }catch(e){note.className='acc-note is-error';note.textContent='مش قادرين نبعت الرابط دلوقتي، جرّب تاني أو كلّمنا على واتساب.';}
  resend.disabled=false;
 };
 const forgot=accNode('button','acc-link','نسيت كلمة المرور');
 forgot.type='button';
 forgot.onclick=()=>accBackToAuth(true);
 links.append(resend,forgot);
 main.append(links);
 main.append(note);
 // licence
 const lic=accNode('section','acc-block');
 lic.append(accNode('h4',null,'الترخيص'));
 if(hasLic){
  const rows=accNode('div','acc-rows');
  licenses.forEach((l,i)=>{
   const group=accNode('div','acc-lic');
   const product=String(l.product_code||'').toLowerCase();
   const name=(product==='luvoriq'||product==='basma')?'Luvoriq':(l.product_code||'—');
   const add=(k,v)=>{const r=accNode('div','acc-row');r.append(accNode('span',null,k));r.append(accNode('b',null,v));group.append(r);};
   add('المنتج',name);
   add('الحالة',accLicStatus(l.status)||'—');
   const day=accDay(l.expires_at);
   if(day)add('ينتهي في',day);
   rows.append(group);
  });
  lic.append(rows);
  lic.append(accNode('p','acc-line','لما الترخيص ينتهي بيبقى مش ساري، وتجديده هو اللي بيرجّعه. بياناتك على جهازك مش بتتأثر.'));
 }else{
  const empty=accNode('div','acc-empty');
  empty.append(accNode('span',null,st.key==='active'?'لسه مفيش ترخيص مربوط بالحساب. ابعتلنا على واتساب وهنبعتلك مفتاح الترخيص.':'لسه مفيش ترخيص مربوط بالحساب. الترخيص بيتفعّل على واتساب بعد ما الحساب يتأكد.'));
  lic.append(empty);
 }
 side.append(lic);
 // sync
 const sync=accNode('section','acc-block');
 sync.append(accNode('h4',null,'المزامنة'));
 const sy=accSync(d.sync&&d.sync.status);
 const srows=accNode('div','acc-rows');
 const srow=accNode('div','acc-row acc-row-inline');
 srow.append(accNode('span',null,'الحالة'));srow.append(accNode('b',null,sy.label));
 srows.append(srow);sync.append(srows);
 sync.append(accNode('p','acc-line',sy.line));
 side.append(sync);
 // mobile app (APK link gated on account + licence + server URL)
 side.append(accRenderMobile(d,st,licenses.some(l=>licValid(l,true))?'active':'inactive'));
 // account details
 const info=accNode('section','acc-block');
 info.append(accNode('h4',null,'بيانات الحساب'));
 const irows=accNode('div','acc-rows');
 const iadd=(k,v)=>{const r=accNode('div','acc-row');r.append(accNode('span',null,k));r.append(accNode('b',null,v||'—'));irows.append(r);};
 iadd('البريد',account.email);
 iadd('المسؤول',account.contact_name);
 iadd('واتساب',account.phone);
 iadd('المدة المطلوبة',accPlan(account));
 info.append(irows);
 side.append(info);
 const stamp=accNode('p','acc-note','آخر تحديث '+new Date().toTimeString().slice(0,5));
 wrap.append(stamp);
 p.append(wrap);
}
async function showPortal(token){
 const p=document.getElementById('portal');
 const nl=document.getElementById('navLogin');if(nl){nl.textContent='حسابي';nl.href='/account/';}
 p.replaceChildren(accNode('p','acc-note','جاري تحميل حالة الحساب…'));
 let r;
 try{r=await fetch(API+'/v1/me',{headers:{authorization:'Bearer '+token}});}
 catch(e){accRenderLoadError(p,token);return;}
 if(r.status===401||r.status===403){localStorage.removeItem('luvoriq_token');accRenderExpired(p);return;}
 if(!r.ok){accRenderLoadError(p,token);return;}
 let d;
 try{d=await r.json();}catch(e){accRenderLoadError(p,token);return;}
 accRenderAccount(p,d,token);
}


const pageName = document.body.dataset.page;
const valueOf = id => document.getElementById(id)?.value.trim() || '';
const rawValueOf = id => document.getElementById(id)?.value || '';
function setMessage(id, text, kind = '') {
  const node = document.getElementById(id);
  if (!node) return;
  node.textContent = text;
  node.classList.remove('is-error', 'is-success');
  if (kind) node.classList.add(kind === 'error' ? 'is-error' : 'is-success');
}
function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function track(eventName) {
  const detail = {event: eventName, page: pageName || '', path: location.pathname};
  window.dispatchEvent(new CustomEvent('luvoriq:analytics', {detail}));
  if (Array.isArray(window.dataLayer)) window.dataLayer.push(detail);
}

if (pageName === 'register') {
  const planSel = document.getElementById('plan');
  planSel.addEventListener('change', () => {
    document.getElementById('monthsWrap').hidden = planSel.value !== 'custom';
  });
  document.getElementById('regForm').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const submit = form.querySelector('[type="submit"]');
    const plan = planSel.value;
    const months = plan === 'semiannual' ? 6 : plan === 'annual' ? 12 : parseInt(valueOf('months'), 10);
    if (!valueOf('clinic') || !valueOf('doctor') || !valueOf('phone')) {
      setMessage('regMsg', 'اكتب اسم العيادة واسم المسؤول ورقم واتساب الأول.', 'error');
      return;
    }
    if (!validEmail(valueOf('email'))) {
      setMessage('regMsg', 'البريد الإلكتروني مش مكتوب صح، راجعه وحاول تاني.', 'error');
      document.getElementById('email').focus();
      return;
    }
    if (rawValueOf('password').length < 8) {
      setMessage('regMsg', 'كلمة المرور لازم تكون 8 أحرف على الأقل.', 'error');
      document.getElementById('password').focus();
      return;
    }
    if (plan === 'custom' && (!Number.isInteger(months) || months < 6 || months > 120)) {
      setMessage('regMsg', 'المدة المخصصة من 6 إلى 120 شهراً.', 'error');
      document.getElementById('months').focus();
      return;
    }
    if (rawValueOf('password') !== rawValueOf('password2')) {
      setMessage('regMsg', 'كلمتين المرور مش زي بعض، راجعهم.', 'error');
      document.getElementById('password2').focus();
      return;
    }
    submit.disabled = true;
    setMessage('regMsg', 'جاري إنشاء الحساب…');
    try {
      const data = await post('/v1/register', {
        clinic_name: valueOf('clinic'),
        contact_name: valueOf('doctor'),
        phone: valueOf('phone'),
        email: valueOf('email'),
        password: rawValueOf('password'),
        password_confirm: rawValueOf('password2'),
        plan,
        months
      });
      track('register_complete');
      setMessage('regMsg', data.email_sent
        ? 'تم إنشاء حسابك. بعتنا رابط التفعيل لبريدك، اضغطه وبعدين سجل دخولك. التفعيل مستقل عن الشراء.'
        : 'تم إنشاء حسابك، لكن إرسال بريد التفعيل لسه مش متفعل عندنا. كلمنا واتساب ونفعّلهولك.', 'success');
    } catch (err) {
      setMessage('regMsg', err.message === 'email_exists'
        ? 'البريد ده مسجل قبل كده، سجل دخولك أو اطلب رابط تفعيل جديد.'
        : err.message === 'password_mismatch'
          ? 'كلمتين المرور مش زي بعض، راجعهم.'
          : err.message === 'invalid_months'
            ? 'المدة المخصصة 6 شهور على الأقل.'
            : 'حصلت مشكلة، راجع البيانات أو كلمنا واتساب.', 'error');
    } finally {
      submit.disabled = false;
    }
  });
}

if (pageName === 'login') {
  const forgotBox = document.getElementById('forgotBox');
  const forgotLink = document.getElementById('forgotLink');
  const openForgot = () => {
    document.getElementById('femail').value = valueOf('lemail');
    forgotBox.hidden = false;
    forgotLink.setAttribute('aria-expanded', 'true');
  };
  forgotLink.addEventListener('click', openForgot);
  if (new URLSearchParams(location.search).get('forgot') === '1') openForgot();

  document.getElementById('loginForm').addEventListener('submit', async event => {
    event.preventDefault();
    const submit = event.currentTarget.querySelector('[type="submit"]');
    if (!validEmail(valueOf('lemail'))) {
      setMessage('loginMsg', 'البريد الإلكتروني مش مكتوب صح، راجعه وحاول تاني.', 'error');
      document.getElementById('lemail').focus();
      return;
    }
    if (!rawValueOf('lpass')) {
      setMessage('loginMsg', 'اكتب كلمة المرور الأول.', 'error');
      document.getElementById('lpass').focus();
      return;
    }
    submit.disabled = true;
    setMessage('loginMsg', 'جاري الدخول…');
    try {
      const data = await post('/v1/login', {email: valueOf('lemail'), password: rawValueOf('lpass')});
      localStorage.setItem('luvoriq_token', data.token);
      track('login_complete');
      location.href = '/account/';
    } catch (err) {
      if (err.message === 'email_not_verified') {
        setMessage('loginMsg', 'حسابك لسه ما اتفعلش. اضغط رابط التفعيل اللي وصلك على بريدك، أو اطلب رابط جديد.', 'error');
        document.getElementById('resendBtn').hidden = false;
      } else {
        setMessage('loginMsg', 'البريد أو كلمة المرور غلط.', 'error');
      }
      submit.disabled = false;
    }
  });

  document.getElementById('resendBtn').addEventListener('click', async event => {
    const button = event.currentTarget;
    if (!validEmail(valueOf('lemail'))) {
      setMessage('loginMsg', 'اكتب بريد الحساب صح الأول.', 'error');
      document.getElementById('lemail').focus();
      return;
    }
    button.disabled = true;
    setMessage('loginMsg', 'جاري إرسال رابط التفعيل…');
    try {
      const data = await post('/v1/resend-verification', {email: valueOf('lemail')});
      setMessage('loginMsg', data.email_sent ? 'بعتنا رابط تفعيل جديد لبريدك.' : 'إرسال بريد التفعيل لسه مش متفعل عندنا، كلمنا واتساب.', data.email_sent ? 'success' : 'error');
    } catch (err) {
      setMessage('loginMsg', 'حصلت مشكلة، حاول تاني.', 'error');
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById('forgotBtn').addEventListener('click', async event => {
    const button = event.currentTarget;
    const email = valueOf('femail');
    if (!email) {
      setMessage('forgotMsg', 'اكتب بريد الحساب الأول.', 'error');
      document.getElementById('femail').focus();
      return;
    }
    if (!validEmail(email)) {
      setMessage('forgotMsg', 'البريد الإلكتروني مش مكتوب صح، راجعه وحاول تاني.', 'error');
      document.getElementById('femail').focus();
      return;
    }
    button.disabled = true;
    setMessage('forgotMsg', 'جاري الإرسال…');
    try {
      const data = await post('/v1/forgot-password', {email});
      setMessage('forgotMsg', data.message || 'لو البريد مسجل عندنا، هيوصلك رابط إعادة التعيين.', 'success');
    } catch (err) {
      setMessage('forgotMsg', 'حصلت مشكلة، حاول تاني.', 'error');
    } finally {
      button.disabled = false;
    }
  });

  const verifyToken = new URLSearchParams(location.search).get('verify');
  if (verifyToken) {
    setMessage('loginMsg', 'جاري تفعيل حسابك…');
    post('/v1/verify-email', {token: verifyToken}).then(() => {
      history.replaceState({}, '', location.pathname);
      setMessage('loginMsg', 'تم تفعيل حسابك. سجل دخولك دلوقتي.', 'success');
    }).catch(() => {
      history.replaceState({}, '', location.pathname);
      setMessage('loginMsg', 'رابط التفعيل غير صالح أو منتهي، اطلب رابط جديد.', 'error');
      document.getElementById('resendBtn').hidden = false;
    });
  }
}

if (pageName === 'reset') {
  const resetToken = new URLSearchParams(location.search).get('reset');
  if (!resetToken) {
    setMessage('resetMsg', 'رابط الاستعادة ناقص أو غير صالح. اطلب رابطاً جديداً من صفحة تسجيل الدخول.', 'error');
  }
  document.getElementById('resetForm').addEventListener('submit', async event => {
    event.preventDefault();
    const submit = event.currentTarget.querySelector('[type="submit"]');
    if (!resetToken) {
      setMessage('resetMsg', 'رابط الاستعادة ناقص أو غير صالح. اطلب رابطاً جديداً من صفحة تسجيل الدخول.', 'error');
      return;
    }
    if (rawValueOf('rpass').length < 8) {
      setMessage('resetMsg', 'كلمة المرور لازم تكون 8 أحرف على الأقل.', 'error');
      document.getElementById('rpass').focus();
      return;
    }
    if (rawValueOf('rpass') !== rawValueOf('rpass2')) {
      setMessage('resetMsg', 'كلمتين المرور مش زي بعض.', 'error');
      document.getElementById('rpass2').focus();
      return;
    }
    submit.disabled = true;
    setMessage('resetMsg', 'جاري حفظ كلمة المرور…');
    try {
      const data = await post('/v1/reset-password', {
        token: resetToken,
        password: rawValueOf('rpass'),
        password_confirm: rawValueOf('rpass2')
      });
      localStorage.setItem('luvoriq_token', data.token);
      history.replaceState({}, '', location.pathname);
      location.href = '/account/';
    } catch (err) {
      setMessage('resetMsg', err.message === 'invalid_or_expired_token'
        ? 'الرابط منتهي، اطلب رابط جديد.'
        : 'حصلت مشكلة، راجع كلمة المرور.', 'error');
      submit.disabled = false;
    }
  });
}

if (pageName === 'account') {
  const token = localStorage.getItem('luvoriq_token');
  if (token) {
    showPortal(token).catch(() => localStorage.removeItem('luvoriq_token'));
  } else {
    const portal = document.getElementById('portal');
    portal.replaceChildren();
    const box = accNode('div', 'acc-error');
    box.append(accNode('h4', null, 'سجّل دخولك الأول'));
    box.append(accNode('p', null, 'صفحة حسابي بتعرض حالة حساب العيادة والترخيص بعد تسجيل الدخول.'));
    const row = accNode('div', 'acc-actions');
    const login = accNode('a', 'btn', 'تسجيل الدخول');
    login.href = '/login/';
    const register = accNode('a', 'btn ghost', 'إنشاء حساب');
    register.href = '/register/';
    row.append(login, register);
    box.append(row);
    portal.append(box);
  }
}
