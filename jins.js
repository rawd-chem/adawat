/* jins.js — مذكر / مؤنث لمساعدات المعلمة عبير الخماش
   يحوّل صيغة المؤنث إلى المذكر في الواجهة والأوراق المطبوعة وملفات Word عند اختيار «معلم». */
(function(){
  var KEY='adawat_jins';
  var J; try{J=localStorage.getItem(KEY)||'f';}catch(e){J='f';}
  var UJ=(location.search+location.hash).match(/[?&#]j=([mf])\b/); if(UJ) J=UJ[1];
  window.ADW_JINS=J;
  var M={
  // أوامر
  'ارسمي':'ارسم','اكشفي':'اكشف','قيمي':'قيّم','قيميه':'قيّمه','عللي':'علل','فسري':'فسر','أكملي':'أكمل','اكملي':'أكمل','اختاري':'اختر','احسبي':'احسب','حددي':'حدد','قارني':'قارن','اذكري':'اذكر',
  'بيني':'بيّن','وضحي':'وضح','اكتبي':'اكتب','استنتجي':'استنتج','استخرجي':'استخرج','استنبطي':'استنبط','صنفي':'صنف','اربطي':'اربط','أوجدي':'أوجد','اوجدي':'أوجد',
  'فرقي':'فرق','استدلي':'استدل','حللي':'حلل','قدري':'قدر','رتبي':'رتب','حلي':'حل','اقترحي':'اقترح','ميزي':'ميز','وازني':'وازن','قربي':'قرب','ناقشي':'ناقش',
  'بسطي':'بسط','صوغي':'صغ','صممي':'صمم','اعربي':'أعرب','أعربي':'أعرب','افتحي':'افتح','نزلي':'نزّل','أعيدي':'أعد','اعيدي':'أعد','اضغطي':'اضغط','تأكدي':'تأكد',
  'وثقي':'وثّق','ابدئي':'ابدأ','جهزي':'جهّز','راجعي':'راجع','صلي':'صل','انسخي':'انسخ','أجيبي':'أجب','اجيبي':'أجب','أنشئي':'أنشئ','انتظري':'انتظر','املئي':'املأ',
  'ارجعي':'ارجع','أضيفي':'أضف','اضيفي':'أضف','اطبعي':'اطبع','استخدمي':'استخدم','احفظي':'احفظ','اطلبي':'اطلب','جربي':'جرب','سلمي':'سلم','تابعي':'تابع',
  'صححي':'صحح','بدلي':'بدل','اقرئي':'اقرأ','اقرأي':'اقرأ','أرسلي':'أرسل','ارسلي':'أرسل','ضعي':'ضع','ادخلي':'ادخل','أدخلي':'أدخل','اخلطي':'اخلط','حملي':'حمل',
  'تجنبي':'تجنب','عرفي':'عرف','ابحثي':'ابحث','امسحي':'امسح','اسألي':'اسأل','اشرحي':'اشرح','زيدي':'زد','حاولي':'حاول','اختبري':'اختبر','اتركي':'اترك',
  'وافقي':'وافق','انتقلي':'انتقل','عودي':'عد','ارفعي':'ارفع','الصقي':'الصق','ألصقي':'ألصق','اعرضي':'اعرض','فكري':'فكر','أظهري':'أظهر','اظهري':'أظهر',
  'أخبري':'أخبر','اخبري':'أخبر','افحصي':'افحص','لاحظي':'لاحظ','اختصري':'اختصر','شاركي':'شارك','انقري':'انقر','تأملي':'تأمل','استمعي':'استمع','شاهدي':'شاهد',
  'طبقي':'طبق','اكتشفي':'اكتشف','تعرفي':'تعرف','أعطي':'أعط','اعطي':'أعط','قيسي':'قس','ظللي':'ظلل',
  'ضعيها':'ضعها','اكتبيها':'اكتبها','احفظيها':'احفظها','انسخيه':'انسخه','افتحيه':'افتحه','اطبعيها':'اطبعها','جربيها':'جربها','جربيه':'جربه','شاركيها':'شاركها',
  'أرسليه':'أرسله','أرسليها':'أرسلها','استخدميه':'استخدمه','استخدميها':'استخدمها','نزليه':'نزله','نزليها':'نزلها','اختاريه':'اختره','اختاريها':'اخترها',
  'احصلي':'احصل','أرفقيها':'أرفقها','ارفقيها':'أرفقها','أرفقي':'أرفق','أضيفيه':'أضفه','أضيفيها':'أضفها','حوليه':'حوّله','حوليها':'حوّلها','ترسليه':'ترسله','اتركيها':'اتركها','لتكتبيها':'لتكتبها','فتصححين':'فتصحح','تصححين':'تصحح','افصلي':'افصل','اطويها':'اطوها','اطوي':'اطو','تتذكرينه':'تتذكره','تتذكرينها':'تتذكرها','لتحليها':'لتحلها','تحليها':'تحلها','تتذكرين':'تتذكر',
  // مضارع
  'تحتاجين':'تحتاج','تفتحين':'تفتح','تكشفين':'تكشف','تراجعين':'تراجع','تطلعين':'تطلع','تغلقين':'تغلق','تريدين':'تريد','تستطيعين':'تستطيع','تختارين':'تختار',
  'تجدين':'تجد','ستجدين':'ستجد','تكتبين':'تكتب','ترغبين':'ترغب','تطبعين':'تطبع','تستخدمين':'تستخدم','تضغطين':'تضغط','تحصلين':'تحصل','ستحصلين':'ستحصل',
  'تنتقلين':'تنتقل','تعرفين':'تعرف','تملكين':'تملك','تنسخين':'تنسخ','تشاركين':'تشارك','تضيفين':'تضيف','تعدلين':'تعدل','تحفظين':'تحفظ','ترسلين':'ترسل',
  'لتتذكري':'لتتذكر','تتذكري':'تتذكر','تكملي':'تكمل','تفتحي':'تفتح','تصححي':'تصحح','تجيبي':'تجيب','تغيري':'تغير','تنسي':'تنس','تختاري':'تختار','تحتاجي':'تحتاج',
  'تكتبي':'تكتب','تطبعي':'تطبع','تستخدمي':'تستخدم','تضغطي':'تضغط','ترسلي':'ترسل','تنسخي':'تنسخ','تحفظي':'تحفظ',
  // أسماء
  'الطالبات':'الطلاب','طالبات':'طلاب','للطالبات':'للطلاب','الطالبة':'الطالب','طالبة':'طالب','للطالبة':'للطالب','طالبتك':'طالبك','طالباتك':'طلابك','طالباتي':'طلابي',
  'طالبتي':'طالبي','طالباتها':'طلابه','زميلاتها':'زملائه','زميلتها':'زميله','المعلمة':'المعلم','معلمة':'معلم','للمعلمة':'للمعلم','المعلمات':'المعلمين',
  'معلمات':'معلمين','للمعلمات':'للمعلمين','معلمتي':'معلمي','معلمتك':'معلمك','زميلتي':'زميلي','لزميلتي':'لزميلي','زميلاتي':'زملائي','زميلتك':'زميلك','لزميلتك':'لزميلك',
  'زميلاتك':'زملاءك','المصححة':'المصحح','المدققة':'المدقق','المصححات':'المصححين','المدققات':'المدققين','عزيزتي':'عزيزي','العزيزات':'الأعزاء','المبدعة':'المبدع','مبدعة':'مبدع','المتميزة':'المتميز','متميزة':'متميز','مستعدة':'مستعد'
  };
  var AR=/[ء-ي٠-٩ً-ْٰـ]+/g, DIA=/[ً-ْٰـ]/g;
  function word(tok){
    var base=tok.replace(DIA,'');
    if(M[base]) return M[base];
    var m=base.match(/^([وف]?)(.+)$/);
    if(m&&m[1]&&M[m[2]]) return m[1]+M[m[2]];
    // كِ ← كَ ، أنتِ ← أنتَ (عند وجود الكسرة فقط)
    if(/كِ$/.test(tok)||/^[وف]?أنتِ$/.test(tok)) return tok.replace(/ِ$/,'َ');
    return tok;
  }
  function conv(s){ if(!s||typeof s!=='string'||!/[ء-ي]/.test(s)) return s; return s.replace(AR,word); }
  window.adwJ=function(s){ return window.ADW_JINS==='m'?conv(s):s; };
  function setJ(v){ try{localStorage.setItem(KEY,v);}catch(e){} location.reload(); }
  // زر التبديل
  function addBtn(){
    var hb=document.querySelector('.adw-hb'); if(!hb||document.getElementById('adwJins')) return;
    var b=document.createElement('a'); b.href='#'; b.setAttribute('role','button'); b.id='adwJins'; b.setAttribute('data-nojins','1');
    b.textContent=J==='m'?'⇄ نسخة المعلمة':'⇄ نسخة المعلم';
    
    b.title=J==='m'?'التحويل إلى صيغة المؤنث (معلمة وطالبات)':'التحويل إلى صيغة المذكر (معلم وطلاب)';
    b.onclick=function(e){ e.preventDefault(); setJ(J==='m'?'f':'m'); };
    hb.appendChild(b);
    var st=document.createElement('style'); st.textContent='@media (max-width:520px){header .adw-hb #adwJins{grid-column:span 3}}'; document.head.appendChild(st);
  }
  if(J!=='m'){ document.addEventListener('DOMContentLoaded',addBtn); return; }
  // ===== وضع المذكر =====
  var SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,NOSCRIPT:1,CODE:1,PRE:0};
  function skip(el){
    for(var e=el;e&&e.nodeType===1;e=e.parentNode){
      if(SKIP[e.tagName]||e.isContentEditable) return true;
      if(e.hasAttribute&&e.hasAttribute('data-nojins')) return true;
      var c=e.className; if(typeof c==='string'&&/(^|\s)(adw-nm)(\s|$)/.test(c)) return true;
    }
    return false;
  }
  var ATTRS=['placeholder','title','aria-label','alt'];
  function fixEl(el){
    if(el.nodeType!==1||el.hasAttribute('data-nojins')||el.isContentEditable||(el.parentNode&&el.parentNode.nodeType===1&&skip(el.parentNode))) return;
    ATTRS.forEach(function(a){ var v=el.getAttribute(a); if(v){ var n=conv(v); if(n!==v) el.setAttribute(a,n);} });
    if(el.tagName==='INPUT'&&/^(button|submit|reset)$/i.test(el.type)&&el.value){ var nv=conv(el.value); if(nv!==el.value) el.value=nv; }
  }
  function walk(root){
    if(!root) return;
    if(root.nodeType===3){ if(!skip(root.parentNode)){ var n=conv(root.nodeValue); if(n!==root.nodeValue) root.nodeValue=n; } return; }
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11) return;
    if(root.nodeType===1){ fixEl(root); if(skip(root)) return; }
    var tw=document.createTreeWalker(root,5,null), x;
    while((x=tw.nextNode())){
      if(x.nodeType===1){ fixEl(x); continue; }
      if(skip(x.parentNode)) continue;
      var v=conv(x.nodeValue); if(v!==x.nodeValue) x.nodeValue=v;
    }
  }
  var busy=false;
  var mo=new MutationObserver(function(list){
    if(busy) return; busy=true;
    try{ list.forEach(function(m){
      if(m.type==='childList') m.addedNodes.forEach(walk);
      else if(m.type==='characterData') walk(m.target);
      else if(m.type==='attributes') fixEl(m.target);
    }); } finally{ busy=false; }
  });
  function start(){
    if(document.documentElement) document.title=conv(document.title);
    walk(document.body); addBtn();
    mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
  // ملفات Word/HTML المنزّلة
  var OB=window.Blob;
  function NB(parts,opts){
    var t=(opts&&opts.type)||'';
    if(Array.isArray(parts)&&/html|msword|text|xml|rtf/i.test(t)) parts=parts.map(function(p){return typeof p==='string'?conv(p):p;});
    return new OB(parts,opts);
  }
  NB.prototype=OB.prototype; window.Blob=NB;
  // نوافذ الطباعة
  var OW=window.open;
  window.open=function(){
    var w=OW.apply(window,arguments);
    try{ if(w&&w.document){ var d=w.document, ow=d.write.bind(d), owl=d.writeln.bind(d);
      d.write=function(){ return ow.apply(null,[].map.call(arguments,conv)); };
      d.writeln=function(){ return owl.apply(null,[].map.call(arguments,conv)); }; } }catch(e){}
    return w;
  };
  // التنبيهات
  ['alert','confirm','prompt'].forEach(function(n){ var o=window[n]; if(o) window[n]=function(m){ var a=[].slice.call(arguments); a[0]=conv(String(m==null?'':m)); return o.apply(window,a); }; });
  // النسخ
  try{ if(navigator.clipboard&&navigator.clipboard.writeText){ var cw=navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText=function(s){ return cw(conv(s)); }; } }catch(e){}
  // مكتبة docx (قوالب الاختبارات)
  function cv(o){ if(typeof o==='string') return conv(o); if(o&&typeof o==='object'&&typeof o.text==='string') return Object.assign({},o,{text:conv(o.text)}); return o; }
  function wrapC(C){ var W=function(o){ var a=[].slice.call(arguments); a[0]=cv(o); return new (Function.prototype.bind.apply(C,[null].concat(a)))(); }; W.prototype=C.prototype; return W; }
  function patchDocx(){
    var D=window.docx; if(!D) return false; if(D.__jins) return true;
    var TR=wrapC(D.TextRun), PA=D.Paragraph?wrapC(D.Paragraph):null;
    try{ window.docx=new Proxy(D,{get:function(t,k){ if(k==='TextRun') return TR; if(k==='Paragraph'&&PA) return PA; if(k==='__jins') return 1; return t[k]; }}); }catch(e){}
    return true;
  }
  // ملفات Word التي تبنيها الصفحات بنفسها (zip)
  function patchZip(){
    var z=window.zip; if(typeof z!=='function'||z.__jins) return;
    var W=function(files){ return z.call(this,(files||[]).map(function(f){ return (Array.isArray(f)&&typeof f[1]==='string'&&/\.xml$/i.test(f[0]))?[f[0],conv(f[1])].concat(f.slice(2)):f; })); };
    W.__jins=1; window.zip=W;
  }
  window.addEventListener('load',patchZip); document.addEventListener('DOMContentLoaded',patchZip);
  var tries=0, iv=setInterval(function(){ patchZip(); if(patchDocx()||++tries>120) clearInterval(iv); },500);
})();
