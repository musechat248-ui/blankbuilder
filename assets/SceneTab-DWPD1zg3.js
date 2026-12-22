import{r as C,j as t}from"./react-qswJCrps.js";import{L as a,j as E,S as i,B as R,I as w,D as f,E as m,a as g}from"./index-CV6Kpno-.js";import{s as x,B as T,F as I,a as M}from"./sceneStyles-CcAx6C3q.js";import"./three-yIaHnTMS.js";async function F(l,s,o){if(!l)throw new Error(a("3D preview is not ready yet — open the preview first.","المعاينة ثلاثية الأبعاد مش جاهزة لسه — افتح المعاينة الأول."));const n=await l.recordTurntable(s,o),r=n.type.includes("mp4")?"mp4":"webm",c=`blankbuilder-turntable-${s}s.${r}`;return E(n,c),c}const O=l=>l.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function W(l,s){const o=O(s||"BlankBuilder garment");return`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${o} — 360° view</title>
<style>
  *{box-sizing:border-box} body{margin:0;min-height:100vh;display:flex;flex-direction:column;
    align-items:center;justify-content:center;gap:14px;padding:24px;
    font-family:Inter,system-ui,sans-serif;background:#101010;color:#ededed}
  h1{font-size:15px;letter-spacing:.08em;margin:0;text-align:center}
  .stage{width:min(88vw,640px);aspect-ratio:1;border-radius:20px;overflow:hidden;
    border:1px solid #383838;cursor:grab;touch-action:none;user-select:none;background:#171717}
  .stage:active{cursor:grabbing} .stage img{width:100%;height:100%;object-fit:cover;
    display:block;pointer-events:none}
  .bar{display:flex;align-items:center;gap:12px;width:min(88vw,640px)}
  button{background:#2f5d3a;color:#f4fbf5;border:0;border-radius:999px;
    padding:8px 16px;font-weight:700;cursor:pointer;font-size:13px}
  button:hover{background:#3a7048} input[type=range]{flex:1;accent-color:#8fd0a8}
  .hint{color:#adadad;font-size:12px;margin:0}
</style></head><body>
<h1>${o} · 360°</h1>
<div class="stage" id="stage"><img id="frame" alt="${o} 360 degree view"></div>
<div class="bar">
  <button id="spin" type="button">Pause spin</button>
  <input id="range" type="range" min="0" max="${l.length-1}" value="0" aria-label="Rotation">
  <span id="deg">0°</span>
</div>
<p class="hint">Drag to rotate · Arrow keys work too · Made with BlankBuilder</p>
<script>
  var frames = ${JSON.stringify(l)};
  var img = document.getElementById('frame');
  var range = document.getElementById('range');
  var deg = document.getElementById('deg');
  var stage = document.getElementById('stage');
  var idx = 0, playing = true, timer = null;
  function show(i){
    idx = ((i % frames.length) + frames.length) % frames.length;
    img.src = frames[idx];
    range.value = idx;
    deg.textContent = Math.round(idx / frames.length * 360) + '°';
  }
  function play(){
    stop();
    timer = setInterval(function(){ show(idx + 1); }, 90);
    document.getElementById('spin').textContent = 'Pause spin';
    playing = true;
  }
  function stop(){
    if (timer) clearInterval(timer);
    timer = null;
    document.getElementById('spin').textContent = 'Auto spin';
    playing = false;
  }
  document.getElementById('spin').addEventListener('click', function(){
    if (playing) stop(); else play();
  });
  range.addEventListener('input', function(){ stop(); show(Number(range.value)); });
  var dragX = null, dragIdx = 0;
  stage.addEventListener('pointerdown', function(e){
    dragX = e.clientX; dragIdx = idx; stop();
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', function(e){
    if (dragX === null) return;
    show(dragIdx + Math.round((e.clientX - dragX) / 14));
  });
  stage.addEventListener('pointerup', function(){ dragX = null; });
  stage.addEventListener('pointercancel', function(){ dragX = null; });
  document.addEventListener('keydown', function(e){
    if (e.key === 'ArrowRight') { stop(); show(idx + 1); }
    if (e.key === 'ArrowLeft') { stop(); show(idx - 1); }
  });
  show(0); play();
<\/script></body></html>`}async function D(l,s){if(!l)throw new Error(a("3D preview is not ready yet — open the preview first.","المعاينة ثلاثية الأبعاد مش جاهزة لسه — افتح المعاينة الأول."));const o=await l.captureSpinFrames(24),n=W(o,s);return E(new Blob([n],{type:"text/html"}),"blankbuilder-360-viewer.html"),`${o.length} frames`}const j={"Studio gradient":"تدرّج استوديو",Wall:"حيطة","Brick wall":"حيطة طوب","Outdoor blur":"خارجي ضبابي",Sunset:"غروب","Neon night":"ليل نيون","Paper texture":"ملمس ورق"},$={"Leaf shadows":"ظل ورق شجر",Window:"شباك",Blinds:"ستاير شرايح",Arch:"قوس",None:"بدون"},H={None:"بدون","Studio sweep":"أرضية استوديو",Concrete:"خرسانة","Wood planks":"ألواح خشب",Marble:"رخام","Checker tile":"بلاط مربعات",Grass:"نجيلة"},_={Wood:"خشب",Metal:"معدن","Matte black":"أسود مطفي",Clear:"شفاف"},z={Front:"قدّام","Three-quarter":"تلات أرباع",Side:"جنب",Back:"ورا","Top-down":"من فوق"},P={"Full garment":"القطعة كاملة","Chest crop":"قصّة صدر","Detail close-up":"تفاصيل قريبة","Wide studio":"استوديو واسع"},d=(l,s)=>a(s,l[s]??s);function k(l){return t.jsx("select",{value:l.value,onChange:s=>l.onChange(s.target.value),className:"w-full px-2.5 py-1.5 text-xs",children:l.options.map(s=>t.jsx("option",{value:s,children:d(l.labels,s)},s))})}const X=["Leaf shadows","Window","Blinds","Arch","None"];function J({editor:l,showToast:s,spinRef:o}){const n=l.doc.scene,r=l.updateScene,c=n.backdropStyle??x.backdropStyle,B=n.floor??x.floor,S=n.focal??x.focal,v=n.turntableSeconds??x.turntableSeconds,[h,p]=C.useState(null),[N,b]=C.useState(null),L=async()=>{b("rec"),p(g("Recording {pct}%","بنصوّر {pct}%",{pct:0}));try{const e=await F(o.current,v,y=>p(g("Recording {pct}%","بنصوّر {pct}%",{pct:y})));s(g("Turntable video downloaded — {name}.","فيديو اللفّة نزل — {name}.",{name:e}))}catch(e){s(e instanceof Error?e.message:a("Turntable export failed.","تصدير فيديو اللفّة فشل."))}finally{p(null),b(null)}},A=async()=>{b("spin"),p(a("Capturing 360°…","بنلتقط 360°…"));try{const e=await D(o.current,l.doc.title);s(g("360° viewer downloaded ({info}) — drag to rotate, works offline.","عارض 360° نزل ({info}) — اسحب عشان تلف، وبيشتغل من غير نت.",{info:e}))}catch(e){s(e instanceof Error?e.message:a("360° export failed.","تصدير 360° فشل."))}finally{p(null),b(null)}},u=e=>`rounded-full border px-3 py-1.5 text-[10px] font-semibold transition-all ${e?"bg-accent text-white border-transparent":"border-line text-muted hover-soft"}`;return t.jsxs("div",{className:"fade-in",children:[t.jsxs(i,{title:a("Backdrop","الخلفية"),children:[t.jsx("div",{className:"mb-3 grid grid-cols-4 gap-1.5",children:T.map(e=>t.jsxs("button",{type:"button",title:d(j,e.name),"aria-label":d(j,e.name),onClick:()=>r({backdropStyle:e.name,backdrop:e.base}),className:"group text-left",children:[t.jsx("span",{className:`block h-10 rounded-lg border transition-transform group-hover:scale-[1.04] ${c===e.name?"ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--card)]":"border-line"}`,style:{background:e.preview}}),t.jsx("span",{className:`mt-1 block text-[9px] leading-tight font-semibold ${c===e.name?"text-accent":"text-muted"}`,children:d(j,e.name)})]},e.name))}),t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:a("Base colour","لون الأساس")}),t.jsxs("div",{className:"mb-3 flex flex-wrap gap-1.5",children:[R.map(e=>t.jsx("button",{type:"button",title:e,"aria-label":e,onClick:()=>r({backdrop:e}),className:`h-7 w-7 rounded-full border transition-transform hover:scale-110 ${n.backdrop===e?"ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--card)]":"border-line"}`,style:{background:e}},e)),t.jsxs("label",{title:a("Custom backdrop colour","لون خلفية مخصص"),className:"border-line text-muted hover-soft relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed",children:[t.jsx(w,{name:"plus",size:13}),t.jsx("input",{type:"color",value:n.backdrop,className:"absolute inset-0 cursor-pointer opacity-0",onChange:e=>r({backdrop:e.target.value})})]})]}),t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:a("Light","الإضاءة")}),t.jsx("div",{className:"flex flex-wrap gap-1.5",children:X.map(e=>t.jsx("button",{type:"button",onClick:()=>r({light:e}),className:u(n.light===e),children:d($,e)},e))}),t.jsxs("div",{className:"mt-3 flex flex-col gap-2.5",children:[t.jsx(f,{label:a("Shadow intensity","قوة الظل"),value:n.shadow,unit:"%",onChange:e=>r({shadow:e})}),t.jsx(f,{label:a("Shadow softness","نعومة الظل"),unit:"%",value:n.shadowSoftness??x.shadowSoftness,onChange:e=>r({shadowSoftness:e})})]})]}),t.jsxs(i,{title:a("Floor","الأرضية"),children:[t.jsx("div",{className:"flex flex-wrap gap-1.5",children:I.map(e=>t.jsx("button",{type:"button",onClick:()=>r({floor:e}),className:u(B===e),children:d(H,e)},e))}),t.jsx("p",{className:"text-muted mt-2 text-[9px] leading-relaxed",children:a("A real floor plane under the garment — pair Wood planks with Wall, Grass with Outdoor blur, or keep the seamless Studio sweep.","أرضية حقيقية تحت القطعة — جرّب ألواح الخشب مع الحيطة، والنجيلة مع الخارجي الضبابي، أو خلّي أرضية الاستوديو الناعمة.")})]}),t.jsxs(i,{title:a("Display","طريقة العرض"),children:[t.jsx("div",{className:"flex flex-wrap gap-1.5",children:[["hanger",a("Hanger","شمّاعة")],["flat",a("Flat ghost","مسطّح")]].map(([e,y])=>t.jsx("button",{type:"button",onClick:()=>r({display:e}),className:u((n.display??"hanger")===e),children:y},e))}),(n.display??"hanger")==="hanger"&&t.jsxs("div",{className:"pop-in mt-2.5",children:[t.jsx(m,{label:a("Show hanger","إظهار الشمّاعة"),value:n.hanger,onChange:e=>r({hanger:e})}),t.jsxs("label",{className:"mt-2 block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:a("Style","النوع")}),t.jsx(k,{value:n.hangerStyle,options:["Wood","Metal","Matte black","Clear"],labels:_,onChange:e=>r({hangerStyle:e})})]})]})]}),t.jsx(i,{title:a("Camera","الكاميرا"),children:t.jsxs("div",{className:"flex flex-col gap-2.5",children:[t.jsxs("label",{className:"block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:a("Angle","الزاوية")}),t.jsx(k,{value:n.camera,labels:z,options:["Front","Three-quarter","Side","Back","Top-down"],onChange:e=>r({camera:e})})]}),t.jsxs("label",{className:"block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:a("Framing","الكادر")}),t.jsx(k,{value:n.framing,labels:P,options:["Full garment","Chest crop","Detail close-up","Wide studio"],onChange:e=>r({framing:e})})]}),t.jsx(f,{label:a("Focal length","البعد البؤري"),value:S,min:24,max:100,unit:" mm",onChange:e=>r({focal:e})}),t.jsx("div",{className:"flex flex-wrap gap-1.5",children:M.map(e=>t.jsxs("button",{type:"button",onClick:()=>r({focal:e}),className:u(S===e),children:[e,"mm",e===24?a(" wide"," واسعة"):e===85?a(" portrait"," بورتريه"):""]},e))}),t.jsx("p",{className:"text-muted text-[9px] leading-relaxed",children:a("Longer lens = flatter, more product-photo perspective; the camera steps back so the garment keeps its size.","عدسة أطول = منظور مسطّح أكتر زي صور المنتجات؛ والكاميرا بترجع لورا عشان القطعة تفضل بنفس حجمها.")})]})}),t.jsxs(i,{title:a("Turntable & 360°","اللفّة و360°"),children:[t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:a("Video length","مدة الفيديو")}),t.jsx("div",{className:"mb-2.5 flex flex-wrap gap-1.5",children:[4,6,8].map(e=>t.jsxs("button",{type:"button",onClick:()=>r({turntableSeconds:e}),className:u(v===e),children:[e,"s"]},e))}),t.jsxs("div",{className:"flex flex-col gap-2",children:[t.jsxs("button",{type:"button",disabled:h!==null,onClick:L,className:"bg-accent flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition-opacity disabled:opacity-60",children:[t.jsx(w,{name:"rotate",size:14}),N==="rec"?h:g("Record turntable video ({s}s WebM)","صوّر فيديو لفّة ({s} ثانية WebM)",{s:v})]}),t.jsxs("button",{type:"button",disabled:h!==null,onClick:A,className:"border-line text-main hover-soft flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-opacity disabled:opacity-60",children:[t.jsx(w,{name:"download",size:14}),N==="spin"?h:a("Export 360° spin viewer (HTML)","صدّر عارض لفّة 360° (HTML)")]})]}),t.jsx("p",{className:"text-muted mt-2 text-[9px] leading-relaxed",children:a("Square 720px video of one full spin, ready for Reels/Shorts. The 360° viewer is a single offline HTML file your customers can drag to rotate.","فيديو مربع 720 بكسل للفّة كاملة، جاهز للريلز والشورتس. وعارض 360° ملف HTML واحد بيشتغل من غير نت وعملاءك يقدروا يسحبوه ويلفّوه.")})]}),t.jsxs(i,{title:a("Details","التفاصيل"),children:[t.jsx(m,{label:a("Floor shadow","ظل الأرضية"),value:n.floorShadow,onChange:e=>r({floorShadow:e})}),t.jsx(m,{label:a("Vignette","تعتيم الحواف"),value:n.vignette,onChange:e=>r({vignette:e})}),t.jsx(m,{label:a("Film grain","حبيبات فيلم"),value:n.grain,onChange:e=>r({grain:e})}),t.jsx(m,{label:a("Measurement overlay","إظهار القياسات"),value:!!n.measureOverlay,onChange:e=>r({measureOverlay:e})}),t.jsx("div",{className:"mt-2.5",children:t.jsx(f,{label:a("Auto-rotate speed","سرعة اللف التلقائي"),value:n.autoRotateSpeed??26,min:6,max:80,unit:"°/s",onChange:e=>r({autoRotateSpeed:e})})})]})]})}export{J as default};
