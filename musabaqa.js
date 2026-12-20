/* مسابقة المراجعة بين المجموعات — تصميم: المعلمة عبير الخماش
   يبني ملف HTML واحدًا يعمل دون إنترنت (الخطوط مضمّنة) */
(function(){
var COLORS=[['#14B8AA','#E9F8F6'],['#FF6B57','#FFF0EC'],['#7B61FF','#F1EEFF'],['#E0A21B','#FFF6E0'],['#2D9CDB','#EAF5FC'],['#E8559A','#FDEBF4']];
var NAMES=['اللؤلؤ','الياقوت','الزمرد','المرجان','الفيروز','العقيق'];

function fontCss(){var out=[];
  try{[].forEach.call(document.styleSheets,function(ss){var rs;try{rs=ss.cssRules;}catch(e){return;}
    [].forEach.call(rs||[],function(r){if(r.type===5&&/TajawalW/.test(r.cssText))out.push(r.cssText);});});}catch(e){}
  return out.join('\n');}

var CSS=`
*{box-sizing:border-box}html,body{margin:0;height:100%}
body{font-family:TajawalW,Tajawal,'Segoe UI',Tahoma,sans-serif;background:#FBF7F0;color:#1F2340;overflow:hidden;-webkit-tap-highlight-color:transparent;user-select:none}
button{font-family:inherit;cursor:pointer}
.scr{position:fixed;inset:0;display:none;flex-direction:column}.scr.on{display:flex}
#bgdots{position:fixed;inset:0;background-image:radial-gradient(#E9DFCF 1.4px,transparent 1.6px);background-size:26px 26px;opacity:.7;pointer-events:none}
/* البداية */
#intro{align-items:center;justify-content:center;gap:2.2vh;text-align:center;padding:3vh 3vw}
.trophy{font-size:min(13vh,10vw);line-height:1;animation:bob 2.4s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-1.2vh) rotate(-4deg)}}
#intro h1{margin:0;font-weight:800;font-size:min(7.5vh,5.4vw);color:#141B3D}
#intro .sub{font-weight:700;font-size:min(3.2vh,2.3vw);color:#5B6180}
.ichips{display:flex;flex-wrap:wrap;gap:1.4vw;justify-content:center;margin:1vh 0}
.ichip{border-radius:2vh;padding:1.4vh 2vw;font-weight:800;font-size:min(3.4vh,2.4vw);color:#fff;box-shadow:0 .6vh 0 rgba(0,0,0,.12);transition:transform .15s,box-shadow .15s}
.ichip.pick{transform:scale(1.15);box-shadow:0 0 0 .7vh #fff,0 0 0 1.3vh #141B3D}
.big{border:none;border-radius:2vh;padding:1.6vh 3vw;font-weight:800;font-size:min(3.4vh,2.4vw);color:#fff;background:#141B3D;box-shadow:0 .6vh 0 rgba(0,0,0,.18)}
.big:active{transform:translateY(.4vh);box-shadow:0 .2vh 0 rgba(0,0,0,.18)}
.big.teal{background:#14B8AA}.big.amber{background:#E0A21B;color:#141B3D}.big.ghost{background:#fff;color:#141B3D;border:.3vh solid #E6DCCB}
.row{display:flex;gap:1.4vw;flex-wrap:wrap;justify-content:center}
.hint{font-weight:700;color:#8A8FA8;font-size:min(2.3vh,1.6vw)}
/* اللوحة */
.top{display:flex;align-items:center;gap:1vw;padding:2.4vh 1.4vw 1.2vh;background:#141B3D;color:#fff;position:relative;z-index:2}
.top .ttl{font-weight:800;font-size:min(3vh,1.9vw);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:16vw;flex:none}
.score{display:flex;gap:.6vw;flex:1;justify-content:center;flex-wrap:nowrap;min-width:0}
.sc{position:relative;border-radius:1.6vh;padding:.6vh .7vw .6vh .5vw;display:flex;align-items:center;gap:.5vw;min-width:0;font-weight:800;background:rgba(255,255,255,.08);border:.35vh solid transparent;transition:transform .2s,border-color .2s}
.sc .dot{width:2.2vh;height:2.2vh;border-radius:50%;flex:none}
.sc .nm{font-size:min(2.5vh,1.6vw);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:11vw}
.sc .pt{font-size:min(3.6vh,2.5vw);min-width:3.4vw;text-align:center;background:#fff;color:#141B3D;border-radius:1.1vh;padding:.1vh .6vw}
.sc.turn{border-color:#FFD34D;transform:translateY(-.3vh);background:rgba(255,211,77,.18)}
.sc.turn::after{content:'دورها';position:absolute;top:-1.7vh;right:50%;transform:translateX(50%);background:#FFD34D;color:#141B3D;font-size:min(1.7vh,1.2vw);padding:.1vh .7vw;border-radius:1vh}
.sc .adj{display:flex;flex-direction:column;gap:.3vh}
.sc .adj button{border:none;background:rgba(255,255,255,.18);color:#fff;border-radius:.6vh;width:2.4vh;height:2vh;font-size:1.5vh;line-height:1;padding:0}
.pop{animation:pop .5s}@keyframes pop{40%{transform:scale(1.35)}}
.tools{display:flex;gap:.6vw;margin-inline-start:auto}
#bd .top{flex-wrap:wrap;row-gap:1.6vh;padding-top:1.4vh}#bd .score{order:3;flex-basis:100%}#bd .sc .nm{max-width:none}
.tb{border:none;background:rgba(255,255,255,.12);color:#fff;border-radius:1.2vh;height:5vh;min-width:5vh;padding:0 .7vw;white-space:nowrap;font-size:min(2.4vh,1.7vw);font-weight:800}
.tb:hover{background:rgba(255,255,255,.22)}
#grid{flex:1;display:grid;gap:1.4vh 1.2vw;padding:2.2vh 2.4vw;align-content:stretch;position:relative;z-index:1}
.tile{border:none;border-radius:2.2vh;background:#fff;box-shadow:0 .7vh 0 var(--lc),0 1vh 2vh rgba(20,27,61,.08);border:.4vh solid var(--lc);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4vh;transition:transform .15s;position:relative;overflow:hidden}
.tile:hover{transform:translateY(-.5vh)}
.tile .n{font-weight:800;font-size:min(6vh,4vw);color:#141B3D;line-height:1}
.tile .p{font-weight:800;font-size:min(2.4vh,1.7vw);color:#fff;background:var(--lc);border-radius:1vh;padding:.2vh .9vw}
.tile.used{cursor:default;transform:none;opacity:.92}
.tile.used .n{color:#fff;font-size:min(3vh,2vw)}
.tile.used .p{background:rgba(255,255,255,.3)}
.tile.none{background:#ECE7DE!important;border-color:#D8D0C2;box-shadow:none}.tile.none .n{color:#9A9AAE}
.foot{display:flex;justify-content:center;gap:2vw;padding:0 0 1.6vh;font-weight:800;color:#5B6180;font-size:min(2.2vh,1.5vw);position:relative;z-index:1}
.foot i{font-style:normal;display:inline-block;width:1.8vh;height:1.8vh;border-radius:.5vh;vertical-align:middle;margin-left:.4vw}
/* السؤال */
#qv{background:#FBF7F0;z-index:5}
#qv .top{justify-content:space-between}
.qwrap{flex:1;display:flex;flex-direction:column;justify-content:center;padding:2.4vh 4vw 1.6vh;gap:2.2vh;position:relative;z-index:1;min-height:0}
.qhead{display:flex;align-items:center;gap:1vw;flex-wrap:wrap}
.badge{font-weight:800;border-radius:1.2vh;padding:.6vh 1.2vw;font-size:min(2.6vh,1.8vw);color:#fff}
.lsn{font-weight:700;color:#5B6180;font-size:min(2.4vh,1.7vw);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gold{background:linear-gradient(90deg,#F7C948,#E0A21B);color:#141B3D}
.qbox{background:#fff;border-radius:3vh;padding:3vh 3vw;box-shadow:0 1vh 3vh rgba(20,27,61,.08);border-right:1.4vh solid var(--lc);font-weight:800;line-height:1.6;color:#141B3D;min-height:0;overflow:auto}
.qbox.s1{font-size:min(6.4vh,4.4vw)}.qbox.s2{font-size:min(5.2vh,3.6vw)}.qbox.s3{font-size:min(4.3vh,3vw)}.qbox.s4{font-size:min(3.6vh,2.5vw)}
.blank{display:inline-block;min-width:8vw;border-bottom:.45vh dashed #8A8FA8;margin:0 .4vw;height:1em;vertical-align:baseline}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:1.8vh 1.6vw}
.op{border-radius:2.4vh;background:#fff;border:.45vh solid var(--oc);display:flex;align-items:center;gap:1.2vw;padding:1.6vh 1.4vw;font-weight:800;color:#141B3D;transition:all .3s;min-height:9vh}
.op .lt{flex:none;width:6.4vh;height:6.4vh;border-radius:1.6vh;background:var(--oc);color:#fff;display:flex;align-items:center;justify-content:center;font-size:min(4vh,2.8vw)}
.op .tx{font-size:min(4vh,2.8vw);line-height:1.4}
.op.s{min-height:7vh}.op.s .tx{font-size:min(3.1vh,2.2vw)}
.op.ok{background:#E6F7EF;border-color:#1FA77A;transform:scale(1.03);box-shadow:0 0 0 .8vh rgba(31,167,122,.25)}
.op.ok .lt{background:#1FA77A}
.op.dim{opacity:.35}
.ans{display:none;background:#E6F7EF;border:.45vh solid #1FA77A;border-radius:2.4vh;padding:2vh 2vw;font-weight:800;color:#14533F;font-size:min(4vh,2.8vw);line-height:1.6;animation:rise .4s}
.ans b{color:#1FA77A}
.ans.on{display:block}
@keyframes rise{from{opacity:0;transform:translateY(2vh)}}
.ctrl{display:flex;align-items:center;justify-content:center;gap:1.2vw;flex-wrap:wrap;padding:0 2vw 2.2vh;position:relative;z-index:1}
.ctrl .lbl{font-weight:800;font-size:min(2.8vh,2vw);color:#141B3D}
.gbtn{border:none;border-radius:1.8vh;padding:1.3vh 1.6vw;font-weight:800;font-size:min(3vh,2.1vw);color:#fff;box-shadow:0 .5vh 0 rgba(0,0,0,.15)}
.gbtn.cur{outline:.5vh solid #FFD34D;outline-offset:.3vh}
.nob{background:#B9B3A8}
.okb{background:#1FA77A}.nob2{background:#E04F3F}
/* المؤقت */
.timer{position:relative;width:8.6vh;height:8.6vh;cursor:pointer;flex:none}
.timer svg{width:100%;height:100%;transform:rotate(-90deg)}
.timer .tn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:3.4vh;color:#fff}
.timer.low .tn{color:#FF8A7A;animation:pulse 1s infinite}
.timer.paused{opacity:.55}
@keyframes pulse{50%{transform:scale(1.18)}}
.flash{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:20}
.flash span{font-weight:800;font-size:min(11vh,8vw);color:#fff;padding:2vh 4vw;border-radius:4vh;box-shadow:0 2vh 5vh rgba(0,0,0,.25);animation:fl 1.5s forwards}
@keyframes fl{0%{transform:scale(.4);opacity:0}15%{transform:scale(1.08);opacity:1}25%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1.05)}}
/* النتائج */
#res{align-items:center;justify-content:center;gap:2vh;padding:3vh 3vw;text-align:center}
#res h1{margin:0;font-size:min(7vh,5vw);font-weight:800}
.podium{display:flex;align-items:flex-end;justify-content:center;gap:1.6vw;margin-top:2vh}
.pd{display:flex;flex-direction:column;align-items:center;gap:1vh;width:min(22vw,30vh)}
.pd .nm{font-weight:800;font-size:min(3.6vh,2.5vw)}
.pd .bl{width:100%;border-radius:2.4vh 2.4vh 0 0;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:1.6vh;color:#fff;font-weight:800;animation:grow .9s ease-out both}
.pd .md{font-size:min(7vh,5vw);line-height:1}
.pd .ps{font-size:min(4.6vh,3.2vw)}
@keyframes grow{from{transform:scaleY(0);transform-origin:bottom}}
.rest{display:flex;gap:1vw;flex-wrap:wrap;justify-content:center}
.rest span{background:#fff;border:.3vh solid #E6DCCB;border-radius:1.4vh;padding:.8vh 1.4vw;font-weight:800;font-size:min(2.8vh,2vw)}
#conf{position:fixed;inset:0;pointer-events:none;z-index:30}
.modal{position:fixed;inset:0;background:rgba(20,27,61,.55);display:none;align-items:center;justify-content:center;z-index:40}
.modal.on{display:flex}
.modal .bx{background:#fff;border-radius:3vh;padding:3.4vh 3vw;text-align:center;max-width:70vw}
.modal .bx p{font-weight:800;font-size:min(3.6vh,2.5vw);margin:0 0 3vh}
`;

/* ======== منطق اللعبة (يُنسخ كما هو داخل الملف) ======== */
function GAME(){
  var D=window.__D, G=D.groups, Q=D.qs, $=function(i){return document.getElementById(i);};
  var LV={'سهل':['#1FA77A','سهل'],'متوسط':['#E0A21B','متوسط'],'متقدم':['#E04F3F','متقدم']};
  var LET=D.en?['A','B','C','D','E','F']:['أ','ب','ج','د','هـ','و'];
  var OC=['#FF6B57','#2D9CDB','#7B61FF','#E0A21B','#14B8AA','#C2412D'];
  var KEYS='mus_'+D.id;
  var S={score:G.map(function(){return 0;}),done:{},turn:0,hist:[],started:false};
  var muted=false; try{muted=localStorage.getItem('mus_mute')==='1';}catch(e){}
  function save(){try{localStorage.setItem(KEYS,JSON.stringify(S));}catch(e){}}
  function load(){try{var v=JSON.parse(localStorage.getItem(KEYS)||'null');if(v&&v.score&&v.score.length===G.length)return v;}catch(e){}return null;}
  function AR(n){n=String(n);return D.en?n:n.replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'[d];});}

  /* ---- الأصوات (مؤثرات فقط، بلا موسيقى) ---- */
  var AC=null; function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
  function tone(f,t0,d,type,vol,f2){var c=ac();if(!c||muted)return;var o=c.createOscillator(),g=c.createGain();o.type=type||'sine';var t=c.currentTime+t0;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||0.25,t+0.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+0.05);}
  function noise(t0,d,vol,mod){var c=ac();if(!c||muted)return;var n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(var i=0;i<n;i++){var env=mod?(0.35+0.65*Math.abs(Math.sin(i/c.sampleRate*mod*Math.PI))*Math.random()):1;x[i]=(Math.random()*2-1)*env*Math.min(1,(n-i)/(c.sampleRate*0.6));}
    var s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();f.type='bandpass';f.frequency.value=2200;f.Q.value=0.6;g.gain.value=vol||0.2;s.buffer=b;s.connect(f);f.connect(g);g.connect(c.destination);s.start(c.currentTime+t0);}
  var SFX={
    tick:function(){tone(1250,0,0.05,'square',0.06);},
    pick:function(){tone(520,0,0.12,'triangle',0.18,780);},
    ok:function(){tone(784,0,0.16,'sine',0.3);tone(1175,0.12,0.32,'sine',0.3);},
    no:function(){tone(180,0,0.4,'sawtooth',0.12,120);},
    up:function(){tone(196,0,0.7,'square',0.09);tone(147,0.05,0.7,'square',0.07);},
    gold:function(){[1568,1976,2349,2637,3136].forEach(function(f,i){tone(f,i*0.06,0.25,'sine',0.12);});},
    bell:function(){tone(880,0,1.6,'sine',0.3);tone(1760,0,1.0,'sine',0.08);tone(2640,0,0.6,'sine',0.04);},
    clap:function(){noise(0.1,2.6,0.25,9);}
  };

  /* ---- أدوات ---- */
  function flash(txt,bg){var f=document.createElement('div');f.className='flash';f.innerHTML='<span style="background:'+bg+'">'+txt+'</span>';document.body.appendChild(f);setTimeout(function(){f.remove();},1600);}
  function confirmBox(msg,yes){var m=$('mdl');m.querySelector('p').textContent=msg;m.classList.add('on');$('mY').onclick=function(){m.classList.remove('on');yes();};$('mN').onclick=function(){m.classList.remove('on');};}
  function cntLeft(){var n=0;for(var i=0;i<Q.length;i++)if(!S.done[i])n++;return n;}

  /* ---- لوحة النقاط ---- */
  function drawScore(target){
    var h='';G.forEach(function(g,i){h+='<div class="sc'+(D.mode==='turn'&&S.started&&i===S.turn&&cntLeft()?' turn':'')+'" id="sc'+i+'"><span class="dot" style="background:'+g.c+'"></span><span class="nm">'+g.n+'</span><span class="pt">'+AR(S.score[i])+'</span>'+
      (target==='b'?'<span class="adj"><button data-a="'+i+'" data-d="10" title="زيادة">+</button><button data-a="'+i+'" data-d="-10" title="نقص">−</button></span>':'')+'</div>';});
    return h;}
  function bump(i){var e=$('sc'+i);if(e){var p=e.querySelector('.pt');p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');}}

  /* ---- اللوحة ---- */
  function board(){
    show('bd'); $('scb').innerHTML=drawScore('b');
    var n=Q.length, cols=n<=12?4:n<=20?5:n<=24?6:n<=30?6:8; var rows=Math.ceil(n/cols);
    var gr=$('grid'); gr.style.gridTemplateColumns='repeat('+cols+',1fr)'; gr.style.gridTemplateRows='repeat('+rows+',1fr)';
    var h='';Q.forEach(function(q,i){var d=S.done[i]; var lc=LV[q.lv][0];
      if(d){var g=d.g>=0?G[d.g]:null; h+='<button class="tile used'+(g?'':' none')+'" style="--lc:'+(g?g.c:'#D8D0C2')+';'+(g?'background:'+g.c+';':'')+'" disabled><span class="n">'+(g?g.n:'—')+'</span><span class="p">'+AR(i+1)+'</span></button>';}
      else h+='<button class="tile" data-q="'+i+'" style="--lc:'+lc+'"><span class="n">'+AR(i+1)+'</span><span class="p">'+AR(q.p)+' نقطة</span></button>';});
    gr.innerHTML=h; $('undo').style.visibility=S.hist.length?'visible':'hidden';
    if(!cntLeft()) setTimeout(function(){confirmBox('انتهت الأسئلة! نعرض النتائج؟',results);},700);
  }
  document.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('[data-q]');if(t){openQ(+t.dataset.q);return;}
    var a=e.target.closest&&e.target.closest('[data-a]');if(a){var i=+a.dataset.a;S.score[i]=Math.max(0,S.score[i]+(+a.dataset.d));S.hist.push({adj:i,d:+a.dataset.d});save();$('scb').innerHTML=drawScore('b');bump(i);$('undo').style.visibility='visible';}});

  /* ---- السؤال ---- */
  var cur=-1, timer=null, left=0, paused=false, phase='', stealing=false;
  function sizeCls(len,base){return len<base?'s1':len<base*2?'s2':len<base*3.4?'s3':'s4';}
  function openQ(i){
    cur=i; var q=Q[i]; stealing=false; SFX.pick(); show('qv');
    var lc=LV[q.lv][0]; var isG=D.gold.indexOf(i)>=0; var pts=q.p*(isG?2:1);
    $('qnum').textContent='السؤال '+AR(i+1);
    $('qhd').innerHTML='<span class="badge" style="background:'+lc+'">'+LV[q.lv][1]+' · '+AR(pts)+' نقطة</span>'+(isG?'<span class="badge gold">⭐ سؤال ذهبي: النقاط مضاعفة</span>':'')+'<span class="lsn">'+q.ls+'</span>';
    var qb=$('qbox'); qb.style.setProperty('--lc',lc); qb.className='qbox '+sizeCls(q.len,(q.o.length?45:70)); qb.innerHTML=q.h; qb.setAttribute('dir','auto');
    var oh=''; var sm=q.o.some(function(o){return o.replace(/<[^>]+>/g,'').length>34;});
    q.o.forEach(function(o,k){oh+='<div class="op'+(sm?' s':'')+'" id="op'+k+'" style="--oc:'+OC[k%6]+'"><span class="lt">'+LET[k]+'</span><span class="tx" dir="'+(/[\u0600-\u06FF]/.test(o.replace(/<[^>]+>/g,''))?'rtl':'ltr')+'">'+o+'</span></div>';});
    $('opts').innerHTML=oh; $('opts').dir=D.en?'ltr':'rtl'; $('opts').style.display=q.o.length?'grid':'none';
    $('ans').className='ans'; $('ans').innerHTML='';
    if(isG){setTimeout(SFX.gold,150);flash('⭐ سؤال ذهبي!','linear-gradient(90deg,#F7C948,#E0A21B)');}
    $('qsc').innerHTML=drawScore('q');
    phase='ask'; ctrl(); startTimer(D.time);
  }
  function ctrl(){var h='';var q=Q[cur];
    if(phase==='ask'){
      if(D.mode==='turn'){var g=G[S.turn];
        if(!stealing) h='<span class="lbl">إجابة '+g.n+':</span><button class="gbtn okb" id="cOk">✔ صحيحة</button><button class="gbtn nob2" id="cNo">✘ خاطئة'+(G.length>1?'، فرصة لغيرها':'')+'</button><button class="big ghost" id="cRv">👁 اكشفي الإجابة</button>';
        else h='<span class="lbl">من أجابت صحيحًا؟</span>'+G.map(function(g,k){return k===S.turn?'':'<button class="gbtn" data-g="'+k+'" style="background:'+g.c+'">'+g.n+'</button>';}).join('')+'<button class="gbtn nob" data-g="-1">لا أحد</button><button class="big ghost" id="cRv">👁 اكشفي الإجابة</button>';
      } else h='<button class="big teal" id="cRv">👁 اكشفي الإجابة</button>';
    } else {
      h='<span class="lbl">النقاط لـ:</span>'+G.map(function(g,k){return '<button class="gbtn'+(D.mode==='turn'&&!stealing&&k===S.turn?' cur':'')+'" data-g="'+k+'" style="background:'+g.c+'">'+g.n+'</button>';}).join('')+'<button class="gbtn nob" data-g="-1">لا أحد</button>';
    }
    h+='<button class="big ghost" id="cBk" title="رجوع دون احتساب">↩ رجوع</button>';
    $('ctrl').innerHTML=h;
    var b;
    if(b=$('cRv')) b.onclick=reveal;
    if(b=$('cOk')) b.onclick=function(){award(S.turn);};
    if(b=$('cNo')) b.onclick=function(){SFX.no(); if(G.length>1){stealing=true;flash('فرصة لبقية المجموعات!','#E04F3F');startTimer(Math.max(10,Math.round(D.time/2)||0));ctrl();} else {reveal();}};
    $('cBk').onclick=function(){stopTimer();board();};
    [].forEach.call($('ctrl').querySelectorAll('[data-g]'),function(x){x.onclick=function(){award(+x.dataset.g);};});
  }
  function reveal(){var q=Q[cur]; stopTimer(); phase='rev';
    if(q.c>=0){for(var k=0;k<q.o.length;k++){var e=$('op'+k);e.classList.add(k===q.c?'ok':'dim');}}
    if(q.c<0||q.x){$('ans').innerHTML='<b>الإجابة:</b> '+q.a;$('ans').className='ans on';$('ans').setAttribute('dir','auto');}
    SFX.pick(); ctrl();}
  function award(g){var q=Q[cur]; stopTimer(); var isG=D.gold.indexOf(cur)>=0; var pts=q.p*(isG?2:1);
    if(g>=0){S.score[g]+=pts; SFX.ok(); flash('+'+AR(pts)+' '+G[g].n,G[g].c);} else {SFX.no();}
    S.done[cur]={g:g,p:g>=0?pts:0}; S.hist.push({q:cur,g:g,p:g>=0?pts:0,t:S.turn});
    if(D.mode==='turn') S.turn=(S.turn+1)%G.length;
    save(); setTimeout(function(){board(); if(g>=0) bump(g);},g>=0?900:400);}
  $('undo').onclick=function(){var h=S.hist.pop(); if(!h) return;
    if(h.adj!==undefined){S.score[h.adj]=Math.max(0,S.score[h.adj]-h.d);} else {if(h.g>=0) S.score[h.g]-=h.p; delete S.done[h.q]; S.turn=h.t;}
    save(); board();};

  /* ---- المؤقت ---- */
  var R=40, C=2*Math.PI*R;
  function drawT(){var t=$('tmr'); if(!D.time){t.style.display='none';return;} t.style.display='';
    var tot=stealing?Math.max(10,Math.round(D.time/2)):D.time; var fr=Math.max(0,left/tot);
    t.querySelector('.fg').setAttribute('stroke-dashoffset',String(C*(1-fr)));
    t.querySelector('.fg').setAttribute('stroke',left<=5?'#FF6B57':'#14B8AA');
    t.querySelector('.tn').textContent=AR(left); t.classList.toggle('low',left<=5&&left>0); t.classList.toggle('paused',paused);}
  function startTimer(s){stopTimer(); if(!D.time){drawT();return;} left=s; paused=false; drawT();
    timer=setInterval(function(){if(paused) return; left--; if(left<=5&&left>0) SFX.tick(); drawT(); if(left<=0){stopTimer(); SFX.up(); flash('انتهى الوقت!','#141B3D');}},1000);}
  function stopTimer(){if(timer){clearInterval(timer);timer=null;}}
  $('tmr').onclick=function(){if(!timer) return; paused=!paused; drawT();};

  /* ---- النتائج ---- */
  function results(){stopTimer(); show('res');
    var ord=G.map(function(g,i){return {g:g,s:S.score[i]};}).sort(function(a,b){return b.s-a.s;});
    var rank=[],r=0;ord.forEach(function(o,k){if(k===0||o.s<ord[k-1].s) r++; rank.push(r);});
    var top=ord.filter(function(o,k){return rank[k]===1;});
    $('rH').textContent=top.length>1?'🏆 تعادل في الصدارة!':'🏆 الفائزة: '+(/^المجموعة/.test(top[0].g.n)?'':'مجموعة ')+top[0].g.n;
    var med=['🥇','🥈','🥉'], hts=['34vh','25vh','18vh'], order=[1,0,2];
    var ph=''; order.forEach(function(k){var o=ord[k]; if(!o) return; var rk=rank[k];
      ph+='<div class="pd"><span class="nm">'+o.g.n+'</span><div class="bl" style="height:'+hts[Math.min(rk,3)-1]+';background:'+o.g.c+';animation-delay:'+(k*0.25)+'s"><span class="md">'+(med[rk-1]||'')+'</span><span class="ps">'+AR(o.s)+'</span></div></div>';});
    $('pod').innerHTML=ph;
    $('rest').innerHTML=ord.slice(3).map(function(o,k){return '<span style="border-color:'+o.g.c+'">'+AR(rank[k+3])+'. '+o.g.n+' · '+AR(o.s)+'</span>';}).join('');
    SFX.bell(); SFX.clap(); confetti(G.map(function(g){return g.c;}));
  }
  function confetti(cols){var cv=$('conf'),x=cv.getContext('2d');cv.width=innerWidth;cv.height=innerHeight;var P=[];
    for(var i=0;i<180;i++)P.push({x:Math.random()*cv.width,y:-Math.random()*cv.height*0.6,w:6+Math.random()*8,h:8+Math.random()*10,vy:2+Math.random()*3.5,vx:-1.5+Math.random()*3,r:Math.random()*6,vr:-.2+Math.random()*.4,c:cols[i%cols.length]});
    var t0=Date.now();(function f(){x.clearRect(0,0,cv.width,cv.height);var on=Date.now()-t0<5200;P.forEach(function(p){p.y+=p.vy;p.x+=p.vx;p.r+=p.vr;if(p.y>cv.height&&on){p.y=-20;p.x=Math.random()*cv.width;}x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore();});
      if(on||P.some(function(p){return p.y<cv.height;}))requestAnimationFrame(f);else x.clearRect(0,0,cv.width,cv.height);})();}

  /* ---- الشاشات ---- */
  function show(id){['intro','bd','qv','res'].forEach(function(s){$(s).classList.toggle('on',s===id);});}
  function intro(){show('intro'); var h='';G.forEach(function(g,i){h+='<span class="ichip" id="ic'+i+'" style="background:'+g.c+'">'+g.n+'</span>';});$('ichips').innerHTML=h;
    var sv=load(); $('resume').style.display=sv&&(sv.hist.length||sv.started)?'':'none';
    $('resume').onclick=function(){S=sv; board();};}
  $('who').onclick=function(){if(G.length<2) return; var k=0, steps=14+Math.floor(Math.random()*G.length), el;
    (function spin(){[].forEach.call(document.querySelectorAll('.ichip'),function(c){c.classList.remove('pick');});
      el=$('ic'+(k%G.length)); el.classList.add('pick'); SFX.tick();
      if(k<steps){k++; setTimeout(spin,70+k*k*1.4);} else {S.turn=k%G.length; SFX.ok(); $('who').textContent='تبدأ: '+G[S.turn].n;}})();};
  $('go').onclick=function(){var sv=load(); var fresh=function(){S={score:G.map(function(){return 0;}),done:{},turn:S.turn||0,hist:[],started:true}; save(); ac(); board();};
    if(sv&&sv.hist.length) confirmBox('توجد مسابقة سابقة محفوظة. نبدأ من جديد؟',fresh); else fresh();};
  $('fin').onclick=function(){confirmBox('إنهاء المسابقة وعرض النتائج؟',results);};
  $('rBack').onclick=function(){board();};
  $('newg').onclick=function(){confirmBox('مسابقة جديدة بالأسئلة نفسها؟ ستُصفَّر النقاط.',function(){S={score:G.map(function(){return 0;}),done:{},turn:0,hist:[],started:true};save();board();});};
  function fs(){try{if(!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen();}catch(e){}}
  [].forEach.call(document.querySelectorAll('.fsb'),function(b){b.onclick=fs;});
  function mut(){[].forEach.call(document.querySelectorAll('.mub'),function(b){b.textContent=muted?'🔇':'🔊';});}
  [].forEach.call(document.querySelectorAll('.mub'),function(b){b.onclick=function(){muted=!muted;try{localStorage.setItem('mus_mute',muted?'1':'0');}catch(e){}mut();};});mut();
  document.addEventListener('keydown',function(e){if($('qv').classList.contains('on')){if(e.key===' '||e.key==='Enter'){e.preventDefault(); if(phase==='ask') reveal();} if(e.key==='Escape'){stopTimer();board();}} if(e.key==='f'||e.key==='F') fs();});
  intro();
}

function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}

function build(D){
  var data=JSON.stringify(D).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  var tm='<div class="timer" id="tmr" title="اضغطي لإيقاف المؤقت مؤقتًا"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="10"/><circle class="fg" cx="50" cy="50" r="40" fill="none" stroke="#14B8AA" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+(2*Math.PI*40)+'" stroke-dashoffset="0"/></svg><span class="tn"></span></div>';
  var tools='<button class="tb mub" title="الصوت">🔊</button><button class="tb fsb" title="ملء الشاشة (F)">⛶</button>';
  return '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+
  '<title>'+esc('مسابقة المراجعة · '+D.subj)+'</title><style>'+fontCss()+CSS+'</style></head><body><div id="bgdots"></div>'+
  '<section class="scr" id="intro"><div class="trophy">🏆</div><h1>'+esc(D.title)+'</h1><div class="sub">'+esc(D.sub)+'</div>'+
  '<div class="ichips" id="ichips"></div><div class="row"><button class="big amber" id="who">🎲 من تبدأ؟</button><button class="big teal" id="go">ابدئي المسابقة ▶</button><button class="big ghost" id="resume">متابعة المسابقة السابقة</button></div>'+
  '<div class="hint">'+esc(D.info)+'</div><div class="row"><button class="big ghost mub">🔊</button><button class="big ghost fsb">⛶ ملء الشاشة</button></div></section>'+
  '<section class="scr" id="bd"><div class="top"><span class="ttl">🏆 '+esc(D.subj)+'</span><div class="score" id="scb"></div><div class="tools"><button class="tb" id="undo" title="تراجع عن آخر خطوة">↩ تراجع</button><button class="tb" id="newg" title="مسابقة جديدة">⟳</button>'+tools+'<button class="tb" id="fin">🏁 النتائج</button></div></div>'+
  '<div id="grid"></div><div class="foot"><span><i style="background:#1FA77A"></i>سهل</span><span><i style="background:#E0A21B"></i>متوسط</span><span><i style="background:#E04F3F"></i>متقدم</span><span>⭐ في اللوحة أسئلة ذهبية مخفية نقاطها مضاعفة</span></div></section>'+
  '<section class="scr" id="qv"><div class="top"><span class="ttl" id="qnum"></span><div class="score" id="qsc"></div>'+tm+'</div>'+
  '<div class="qwrap"><div class="qhead" id="qhd"></div><div class="qbox" id="qbox"></div><div class="opts" id="opts"></div><div class="ans" id="ans"></div></div><div class="ctrl" id="ctrl"></div></section>'+
  '<section class="scr" id="res"><h1 id="rH"></h1><div class="podium" id="pod"></div><div class="rest" id="rest"></div><div class="row" style="margin-top:2vh"><button class="big ghost" id="rBack">↩ العودة للوحة</button></div></section>'+
  '<canvas id="conf"></canvas><div class="modal" id="mdl"><div class="bx"><p></p><div class="row"><button class="big teal" id="mY">نعم</button><button class="big ghost" id="mN">إلغاء</button></div></div></div>'+
  '<script>window.__D='+data+';('+GAME.toString()+')();<\/script></body></html>';
}

window.ADW_COMP={COLORS:COLORS,NAMES:NAMES,build:build};
})();
