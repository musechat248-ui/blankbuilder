import{r as N,j as t}from"./react-qswJCrps.js";import{L as n,m as C,n as i,F as R,I as v,G as w,H as h,a as u}from"./index-bftGz4EF.js";import{s as m,B as T,F as I,a as F}from"./sceneStyles-CcAx6C3q.js";async function M(a,r,s){if(!a)throw new Error(n("3D preview is not ready yet — open the preview first.","المعاينة ثلاثية الأبعاد مش جاهزة لسه — افتح المعاينة الأول."));const l=await a.recordTurntable(r,s),o=l.type.includes("mp4")?"mp4":"webm",c=`blankbuilder-turntable-${r}s.${o}`;return C(l,c),c}const W=a=>a.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function H(a,r){const s=W(r||"BlankBuilder garment");return`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${s} — 360° view</title>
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
<h1>${s} · 360°</h1>
<div class="stage" id="stage"><img id="frame" alt="${s} 360 degree view"></div>
<div class="bar">
  <button id="spin" type="button">Pause spin</button>
  <input id="range" type="range" min="0" max="${a.length-1}" value="0" aria-label="Rotation">
  <span id="deg">0°</span>
</div>
<p class="hint">Drag to rotate · Arrow keys work too · Made with BlankBuilder</p>
<script>
  var frames = ${JSON.stringify(a)};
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
<\/script></body></html>`}async function $(a,r){if(!a)throw new Error(n("3D preview is not ready yet — open the preview first.","المعاينة ثلاثية الأبعاد مش جاهزة لسه — افتح المعاينة الأول."));const s=await a.captureSpinFrames(24),l=H(s,r);return C(new Blob([l],{type:"text/html"}),"blankbuilder-360-viewer.html"),`${s.length} frames`}const y={"Studio gradient":"تدرّج استوديو",Wall:"حيطة","Brick wall":"حيطة طوب","Outdoor blur":"خارجي ضبابي",Sunset:"غروب","Neon night":"ليل نيون","Paper texture":"ملمس ورق"},O={"Leaf shadows":"ظل ورق شجر",Window:"شباك",Blinds:"ستاير شرايح",Arch:"قوس",None:"بدون"},D={None:"بدون","Studio sweep":"أرضية استوديو",Concrete:"خرسانة","Wood planks":"ألواح خشب",Marble:"رخام","Checker tile":"بلاط مربعات",Grass:"نجيلة"},_={Wood:"خشب",Metal:"معدن","Matte black":"أسود مطفي",Clear:"شفاف"},z={Front:"قدّام","Three-quarter":"تلات أرباع",Side:"جنب",Back:"ورا","Top-down":"من فوق"},P={"Full garment":"القطعة كاملة","Chest crop":"قصّة صدر","Detail close-up":"تفاصيل قريبة","Wide studio":"استوديو واسع"},d=(a,r)=>n(r,a[r]??r);function j(a){return t.jsx("select",{value:a.value,onChange:r=>a.onChange(r.target.value),className:"w-full px-2.5 py-1.5 text-xs",children:a.options.map(r=>t.jsx("option",{value:r,children:d(a.labels,r)},r))})}const X=["Leaf shadows","Window","Blinds","Arch","None"];function V({editor:a,showToast:r,spinRef:s}){const l=a.doc.scene,o=a.updateScene,c=l.backdropStyle??m.backdropStyle,E=l.floor??m.floor,k=l.focal??m.focal,f=l.turntableSeconds??m.turntableSeconds,[g,p]=N.useState(null),[S,x]=N.useState(null),B=async()=>{x("rec"),p(u("Recording {pct}%","بنصوّر {pct}%",{pct:0}));try{const e=await M(s.current,f,A=>p(u("Recording {pct}%","بنصوّر {pct}%",{pct:A})));r(u("Turntable video downloaded — {name}.","فيديو اللفّة نزل — {name}.",{name:e}))}catch(e){r(e instanceof Error?e.message:n("Turntable export failed.","تصدير فيديو اللفّة فشل."))}finally{p(null),x(null)}},L=async()=>{x("spin"),p(n("Capturing 360°…","بنلتقط 360°…"));try{const e=await $(s.current,a.doc.title);r(u("360° viewer downloaded ({info}) — drag to rotate, works offline.","عارض 360° نزل ({info}) — اسحب عشان تلف، وبيشتغل من غير نت.",{info:e}))}catch(e){r(e instanceof Error?e.message:n("360° export failed.","تصدير 360° فشل."))}finally{p(null),x(null)}},b=e=>`rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all ${e?"bg-accent text-white border-transparent":"border-line text-muted hover-soft"}`;return t.jsxs("div",{className:"fade-in",children:[t.jsxs(i,{title:n("Backdrop","الخلفية"),children:[t.jsx("div",{className:"mb-3 grid grid-cols-4 gap-1.5",children:T.map(e=>t.jsxs("button",{type:"button",title:d(y,e.name),"aria-label":d(y,e.name),onClick:()=>o({backdropStyle:e.name,backdrop:e.base}),className:"group text-left",children:[t.jsx("span",{className:`block h-10 rounded-lg border transition-transform group-hover:scale-[1.04] ${c===e.name?"ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--card)]":"border-line"}`,style:{background:e.preview}}),t.jsx("span",{className:`mt-1 block text-[9px] leading-tight font-semibold ${c===e.name?"text-accent":"text-muted"}`,children:d(y,e.name)})]},e.name))}),t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:n("Base colour","لون الأساس")}),t.jsxs("div",{className:"mb-3 flex flex-wrap gap-1.5",children:[R.map(e=>t.jsx("button",{type:"button",title:e,"aria-label":e,onClick:()=>o({backdrop:e}),className:`h-7 w-7 rounded-full border transition-transform hover:scale-110 ${l.backdrop===e?"ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--card)]":"border-line"}`,style:{background:e}},e)),t.jsxs("label",{title:n("Custom backdrop colour","لون خلفية مخصص"),className:"border-line text-muted hover-soft relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed",children:[t.jsx(v,{name:"plus",size:13}),t.jsx("input",{type:"color",value:l.backdrop,className:"absolute inset-0 cursor-pointer opacity-0",onChange:e=>o({backdrop:e.target.value})})]})]}),t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:n("Light","الإضاءة")}),t.jsx("div",{className:"flex flex-wrap gap-1.5",children:X.map(e=>t.jsx("button",{type:"button",onClick:()=>o({light:e}),className:b(l.light===e),children:d(O,e)},e))}),t.jsxs("div",{className:"mt-3 flex flex-col gap-2.5",children:[t.jsx(w,{label:n("Shadow intensity","قوة الظل"),value:l.shadow,unit:"%",onChange:e=>o({shadow:e})}),t.jsx(w,{label:n("Shadow softness","نعومة الظل"),unit:"%",value:l.shadowSoftness??m.shadowSoftness,onChange:e=>o({shadowSoftness:e})})]})]}),t.jsxs(i,{title:n("Floor","الأرضية"),children:[t.jsx("div",{className:"flex flex-wrap gap-1.5",children:I.map(e=>t.jsx("button",{type:"button",onClick:()=>o({floor:e}),className:b(E===e),children:d(D,e)},e))}),t.jsx("p",{className:"text-muted mt-2 text-[10px] leading-relaxed",children:n("A real floor plane under the garment — pair Wood planks with Wall, Grass with Outdoor blur, or keep the seamless Studio sweep.","أرضية حقيقية تحت القطعة — جرّب ألواح الخشب مع الحيطة، والنجيلة مع الخارجي الضبابي، أو خلّي أرضية الاستوديو الناعمة.")})]}),t.jsxs(i,{title:n("Hanger","الشمّاعة"),children:[t.jsx(h,{label:n("Show hanger","إظهار الشمّاعة"),value:l.hanger,onChange:e=>o({hanger:e})}),t.jsxs("label",{className:"mt-2 block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:n("Style","النوع")}),t.jsx(j,{value:l.hangerStyle,options:["Wood","Metal","Matte black","Clear"],labels:_,onChange:e=>o({hangerStyle:e})})]})]}),t.jsx(i,{title:n("Camera","الكاميرا"),children:t.jsxs("div",{className:"flex flex-col gap-2.5",children:[t.jsxs("label",{className:"block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:n("Angle","الزاوية")}),t.jsx(j,{value:l.camera,labels:z,options:["Front","Three-quarter","Side","Back","Top-down"],onChange:e=>o({camera:e})})]}),t.jsxs("label",{className:"block",children:[t.jsx("span",{className:"micro-label text-muted mb-1 block",children:n("Framing","الكادر")}),t.jsx(j,{value:l.framing,labels:P,options:["Full garment","Chest crop","Detail close-up","Wide studio"],onChange:e=>o({framing:e})})]}),t.jsx(w,{label:n("Focal length","البعد البؤري"),value:k,min:24,max:100,unit:" mm",onChange:e=>o({focal:e})}),t.jsx("div",{className:"flex flex-wrap gap-1.5",children:F.map(e=>t.jsxs("button",{type:"button",onClick:()=>o({focal:e}),className:b(k===e),children:[e,"mm",e===24?n(" wide"," واسعة"):e===85?n(" portrait"," بورتريه"):""]},e))}),t.jsx("p",{className:"text-muted text-[10px] leading-relaxed",children:n("Longer lens = flatter, more product-photo perspective; the camera steps back so the garment keeps its size.","عدسة أطول = منظور مسطّح أكتر زي صور المنتجات؛ والكاميرا بترجع لورا عشان القطعة تفضل بنفس حجمها.")})]})}),t.jsxs(i,{title:n("Turntable & 360°","اللفّة و360°"),children:[t.jsx("span",{className:"micro-label text-muted mb-1.5 block",children:n("Video length","مدة الفيديو")}),t.jsx("div",{className:"mb-2.5 flex flex-wrap gap-1.5",children:[4,6,8].map(e=>t.jsxs("button",{type:"button",onClick:()=>o({turntableSeconds:e}),className:b(f===e),children:[e,"s"]},e))}),t.jsxs("div",{className:"flex flex-col gap-2",children:[t.jsxs("button",{type:"button",disabled:g!==null,onClick:B,className:"bg-accent flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-white transition-opacity disabled:opacity-60",children:[t.jsx(v,{name:"rotate",size:14}),S==="rec"?g:u("Record turntable video ({s}s WebM)","صوّر فيديو لفّة ({s} ثانية WebM)",{s:f})]}),t.jsxs("button",{type:"button",disabled:g!==null,onClick:L,className:"border-line text-main hover-soft flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-bold transition-opacity disabled:opacity-60",children:[t.jsx(v,{name:"download",size:14}),S==="spin"?g:n("Export 360° spin viewer (HTML)","صدّر عارض لفّة 360° (HTML)")]})]}),t.jsx("p",{className:"text-muted mt-2 text-[10px] leading-relaxed",children:n("Square 720px video of one full spin, ready for Reels/Shorts. The 360° viewer is a single offline HTML file your customers can drag to rotate.","فيديو مربع 720 بكسل للفّة كاملة، جاهز للريلز والشورتس. وعارض 360° ملف HTML واحد بيشتغل من غير نت وعملاءك يقدروا يسحبوه ويلفّوه.")})]}),t.jsxs(i,{title:n("Details","التفاصيل"),children:[t.jsx(h,{label:n("Floor shadow","ظل الأرضية"),value:l.floorShadow,onChange:e=>o({floorShadow:e})}),t.jsx(h,{label:n("Vignette","تعتيم الحواف"),value:l.vignette,onChange:e=>o({vignette:e})}),t.jsx(h,{label:n("Film grain","حبيبات فيلم"),value:l.grain,onChange:e=>o({grain:e})})]})]})}export{V as default};
