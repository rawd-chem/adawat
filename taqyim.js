/* adawat: تقييم المساعد (بلا اسم) — يُحفظ مع البلاغات بمفتاح key=rating */
(function(){
  var P="chem-labs-3c9de",K="AIzaSyA8feIuu619z53rYQ4soTE15E0wD2x4k1k";
  var URL_="https://firestore.googleapis.com/v1/projects/"+P+"/databases/(default)/documents/adawat_reports?key="+K;
  var PG=(location.pathname.split('/').pop()||'').replace('.html','');
  var MAP={istirjaa:['recall','مساعد الاسترجاع'],khutat:['plans','مساعد الخطط'],muraja:['review','مساعد المراجعة'],qawalib:['templates','مساعد قوالب الاختبارات']};
  var T=MAP[PG]; if(!T) return;
  var LSK='adw_rate_'+T[0];
  function g(k){try{return localStorage.getItem(k);}catch(e){return null;}}
  function s(k,v){try{localStorage.setItem(k,v);}catch(e){}}
  function sv(v){return {stringValue:String(v==null?"":v).slice(0,2000)};}
  var css=".trM{position:fixed;inset:0;background:rgba(20,27,61,.55);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;font-family:inherit}"+
  ".trB{background:#fff;border-radius:22px;max-width:420px;width:100%;padding:22px;box-shadow:0 20px 50px rgba(0,0,0,.25);direction:rtl;text-align:center}"+
  ".trB h3{margin:0 0 6px;font-size:21px;font-weight:800;color:#1b2552}.trB p{margin:0 0 10px;color:#697393;font-weight:700;line-height:1.7}"+
  ".trS{display:flex;justify-content:center;gap:6px;direction:rtl;margin:6px 0 4px}.trS button{border:none;background:none;font-size:40px;line-height:1;cursor:pointer;color:#DDD6C8;padding:2px;transition:transform .15s,color .15s}"+
  ".trS button.on{color:#F5B301}.trS button:hover{transform:scale(1.15)}.trL{min-height:24px;font-weight:800;color:#B7791F;margin-bottom:8px}"+
  ".trB textarea{width:100%;min-height:80px;border:2px solid #E6DCCB;border-radius:14px;padding:10px;font:inherit;font-weight:700;resize:vertical;box-sizing:border-box}"+
  ".trF{display:flex;gap:8px;justify-content:center;margin-top:12px}.trF button{border:none;border-radius:14px;padding:11px 20px;font:inherit;font-weight:800;cursor:pointer}"+
  ".trGo{background:#14B8AA;color:#fff}.trGo:disabled{opacity:.45;cursor:default}.trNo{background:#F3F0EA;color:#1b2552}.trMsg{color:#C2412D;font-weight:800;margin-top:8px;min-height:20px}"+
  ".trT{position:fixed;bottom:16px;left:16px;z-index:9990;background:#1b2552;color:#fff;border-radius:18px;padding:12px 14px;box-shadow:0 12px 30px rgba(0,0,0,.25);display:flex;align-items:center;gap:10px;font-weight:800;direction:rtl;font-family:inherit;max-width:calc(100vw - 32px);animation:trUp .4s}"+
  ".trT button{border:none;border-radius:12px;padding:8px 12px;font:inherit;font-weight:800;cursor:pointer}.trT .y{background:#F5B301;color:#1b2552}.trT .n{background:rgba(255,255,255,.15);color:#fff}"+
  "@keyframes trUp{from{transform:translateY(30px);opacity:0}}";
  function addCss(){if(document.getElementById('trCss'))return;var st=document.createElement('style');st.id='trCss';st.textContent=css;document.head.appendChild(st);}
  var WORDS=['','لم يُفِدني','يحتاج تحسينًا','جيد','ممتاز','رائع جدًا! 🌷'];
  window.adawatRate=function(){
    addCss(); var t=document.querySelector('.trT'); if(t) t.remove();
    var m=document.createElement('div'); m.className='trM'; var st=0;
    m.innerHTML='<div class="trB"><h3>⭐ قيّمي '+T[1]+'</h3><p>رأيكِ يساعد على تطوير المساعد، ولا يُطلب اسمكِ.</p>'+
      '<div class="trS">'+[1,2,3,4,5].map(function(n){return '<button type="button" data-n="'+n+'" aria-label="'+n+'">★</button>';}).join('')+'</div><div class="trL"></div>'+
      '<textarea id="trN" maxlength="1500" placeholder="ملاحظة أو اقتراح (اختياري)"></textarea>'+
      '<div class="trF"><button class="trGo" type="button" disabled>إرسال التقييم</button><button class="trNo" type="button">إغلاق</button></div><div class="trMsg"></div></div>';
    document.body.appendChild(m);
    var close=function(){m.remove();};
    m.querySelector('.trNo').onclick=close; m.onclick=function(e){if(e.target===m)close();};
    var bs=m.querySelectorAll('.trS button');
    var paint=function(n){[].forEach.call(bs,function(b){b.classList.toggle('on',+b.dataset.n<=n);}); m.querySelector('.trL').textContent=WORDS[n]||'';};
    [].forEach.call(bs,function(b){b.onclick=function(){st=+b.dataset.n;paint(st);m.querySelector('.trGo').disabled=false;};
      b.onmouseenter=function(){paint(+b.dataset.n);}; b.onmouseleave=function(){paint(st);};});
    m.querySelector('.trGo').onclick=function(){
      var b=this; if(!st) return; b.disabled=true; b.textContent='جارٍ الإرسال…';
      var jm=''; try{jm=window.ADW_JINS==='m'?'نسخة المعلم':'';}catch(e){}
      var body={fields:{tool:sv(T[0]),subject:sv(T[1]),key:sv('rating'),lesson:sv(jm),q:sv(String(st)),a:sv(''),reason:sv('تقييم '+st+' من 5'),note:sv(m.querySelector('#trN').value.trim()),status:sv('new'),at:{timestampValue:new Date().toISOString()}}};
      fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(x){if(!x.ok)throw 0;
        s(LSK,String(st));
        m.querySelector('.trB').innerHTML='<h3>شكرًا لكِ 🌷</h3><p>وصل تقييمكِ، ويُسعدنا أن يكون المساعد عونًا لكِ.</p><div class="trF"><button class="trNo" type="button">إغلاق</button></div>';
        m.querySelector('.trNo').onclick=close;
      }).catch(function(){b.disabled=false;b.textContent='إرسال التقييم';m.querySelector('.trMsg').textContent='تعذّر الإرسال. تأكدي من الإنترنت ثم أعيدي المحاولة.';});
    };
  };
  function start(){
    addCss();
    // رابط في التذييل
    var lk=document.querySelector('.adw-ft .adw-lk');
    if(lk&&!document.getElementById('trLink')){var a=document.createElement('a');a.href='#';a.id='trLink';a.textContent='⭐ قيّمي المساعد';a.onclick=function(e){e.preventDefault();adawatRate();};lk.insertBefore(a,lk.firstChild);}
    // دعوة لطيفة مرة واحدة: من الزيارة الثانية، بعد دقيقة من الاستخدام
    var n=(+g(LSK+'_v')||0)+1; s(LSK+'_v',String(n));
    var sk=+g(LSK+'_skip')||0;
    if(n>=2&&!g(LSK)&&Date.now()-sk>7*864e5) setTimeout(function(){
      if(document.querySelector('.trM')) return;
      var t=document.createElement('div');t.className='trT';
      t.innerHTML='<span>هل أفادكِ '+T[1]+'؟</span><button class="y" type="button">⭐ قيّميه</button><button class="n" type="button">لاحقًا</button>';
      document.body.appendChild(t);
      t.querySelector('.y').onclick=function(){t.remove();adawatRate();};
      t.querySelector('.n').onclick=function(){t.remove();s(LSK+'_skip',String(Date.now()));};
    },60000);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
})();
