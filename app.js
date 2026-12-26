"use strict";
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const STORE="meme-portugues-study-v1";
  const SOURCE_STORE="meme-portugues-materials-v1";
  const html=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const tidy=s=>String(s||"").normalize("NFC").toLocaleLowerCase("pt").trim().replace(/[.!?¿¡,;:]+$/g,"").replace(/\s+/g," ").replace(/[’‘]/g,"'");
  const mix=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
  const get=(k,fb)=>{try{return JSON.parse(localStorage.getItem(k))??fb;}catch{return fb;}};
  const store=(k,obj)=>{try{localStorage.setItem(k,JSON.stringify(obj));}catch(e){console.warn("Sin acceso al almacenamiento local",e);notify("El navegador no ha permitido guardar los cambios.");}};
  const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(36);};
  function validBank(b){
    if(!b || !Array.isArray(b.topics) || !Array.isArray(b.cards) || !b.cards.length)throw Error("Faltan temas o tarjetas.");
    if(b.cards.length>3000)throw Error("El archivo tiene demasiadas tarjetas (máximo 3000).");
    const tid=new Set(b.topics.map(t=>t.id)),id=new Set();
    if(!tid.size)throw Error("No se han identificado temas.");
    for(const v of b.cards){
      if(!v || !v.id || !v.topic || !v.pt || !v.es || !tid.has(v.topic))throw Error("Hay una tarjeta incompleta o un tema desconocido.");
      if(id.has(v.id))throw Error("Hay identificadores de tarjetas duplicados.");id.add(v.id);
      if(String(v.pt).length>600 || String(v.es).length>600)throw Error("Una tarjeta supera los 600 caracteres.");
      v.alternates=Array.isArray(v.alternates)?v.alternates.filter(x=>typeof x==="string"): [];
      v.note=String(v.note||"");
    }
    return b;
  }
  const bank=()=>custom||CONTENT;
  let custom=get(SOURCE_STORE,null);
  try{if(custom)validBank(custom);}catch{custom=null;}
  const st={...{stats:{},favorites:[],exams:[],scale:0,dark:false,accent:"pt-PT",exam:null},...get(STORE,{})};
  st.stats=st.stats&&typeof st.stats==="object"?st.stats:{};
  st.favorites=Array.isArray(st.favorites)?st.favorites:[];
  st.exams=Array.isArray(st.exams)?st.exams:[];
  let page="inicio",deck="all",cards=[],cardIndex=0,turned=false,roundGrades=0,cardRetries={};
  let exercises=[],exerciseIndex=0,attempted=false,goodCount=0,badCount=0,hintUsed=false;
  let examSize=10,examTopic="all",lastExam=null,activeTopic=null,toastTimer;
  const key=()=>custom?"user-"+hash(JSON.stringify(custom.cards)):"course-a1-v1";
  const ident=v=>key()+"/"+v.id;
  const progress=v=>st.stats[ident(v)]||{good:0,bad:0,streak:0,due:0};
  const favorite=v=>st.favorites.includes(ident(v));
  const mastered=v=>progress(v).streak>=3;
  const mistaken=v=>{const s=progress(v);return s.bad>0 && s.streak<2;};
  const due=v=>{const s=progress(v);return (s.good+s.bad)>0 && s.due<=Date.now();};
  const seen=v=>{const s=progress(v);return s.good+s.bad>0;};
  const all=()=>bank().cards;
  const topics=()=>bank().topics;
  const titleOf=id=>topics().find(t=>t.id===id)?.title||id;
  const inTopic=(id="all")=>id==="all"?all():all().filter(v=>v.topic===id);
  function save(){store(STORE,st);}
  function notify(s){const t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2800);}
  function record(v,good,assisted=false) {
    const s={...progress(v)};
    s.good=(s.good||0)+(good?1:0);s.bad=(s.bad||0)+(good?0:1);
    // Una pista permite aprender; no es un fallo y tampoco se considera dominio autónomo.
    s.streak=good?(assisted?s.streak:Math.min(50,s.streak+1)):0;
    s.due=good?Date.now()+[0,24,72,168,336][Math.min(4,s.streak)]*3600000:Date.now();
    s.last=Date.now();
    st.stats[ident(v)]=s;save();dashboard();
  }
  function clockHtml(time){
    if(!/^\d{2}:\d{2}$/.test(time||""))return "";
    const [hour,minute]=time.split(":").map(Number);
    const hm=(hour%12+minute/60)*30,mm=minute*6;
    const marks=Array.from({length:12},(_,i)=>{
      const a=i*Math.PI/6, x=60+45*Math.sin(a),y=60-45*Math.cos(a);
      return `<text x="${x.toFixed(1)}" y="${(y+3.4).toFixed(1)}" font-size="8" text-anchor="middle" fill="currentColor">${i||12}</text>`;
    }).join("");
    return `<svg class="study-clock" role="img" aria-label="Reloj analógico: ${html(time)}" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="55" fill="var(--surface)" stroke="var(--accent)" stroke-width="5"/>${marks}<g stroke="var(--green)" stroke-linecap="round"><line x1="60" y1="60" x2="60" y2="34" stroke-width="5" transform="rotate(${hm} 60 60)"/><line x1="60" y1="60" x2="60" y2="19" stroke-width="2.7" transform="rotate(${mm} 60 60)"/></g><circle cx="60" cy="60" r="3" fill="var(--green)"/></svg>`;
  }
  function speak(v){
    if(!("speechSynthesis" in window)){notify("El navegador no ofrece pronunciación por voz.");return;}
    window.speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(v.pt);
    u.lang=st.accent;u.rate=.83;
    const voices=speechSynthesis.getVoices();
    const match=voices.find(x=>x.lang.toLowerCase()===st.accent.toLowerCase())||voices.find(x=>x.lang.toLowerCase().startsWith("pt"));
    if(match)u.voice=match;
    speechSynthesis.speak(u);
  }
  function nav(next) {
    if(!["inicio","temas","tarjetas","practica","examen","biblioteca","materiales"].includes(next))next="inicio";
    page=next;
    $$(".page").forEach(el=>el.classList.toggle("active",el.id==="page-"+next));
    $$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.nav===next));
    if(location.hash!=="#"+next)history.replaceState(null,"","#"+next);
    if(next==="inicio")dashboard();
    if(next==="temas")renderTopics();
    if(next==="tarjetas"){if(!cards.length)startCards();else renderCards();}
    if(next==="practica"){if(!exercises.length)newExercises();else renderExercises();}
    if(next==="examen")renderExam();
    if(next==="biblioteca")renderLibrary();
    if(next==="materiales")renderMaterials();
    window.scrollTo({top:0,behavior:"instant"});
  }
  function dashboard(){
    const total=all().length,known=all().filter(seen).length,solid=all().filter(mastered).length,need=all().filter(mistaken).length;
    $("#home-stats").innerHTML=[
      ["📚",topics().length,"Temas disponibles"],
      ["👀",known,"Tarjetas practicadas"],
      ["🌿",solid,"Con 3 aciertos"],
      ["🔁",need,"Para reforzar"]
    ].map(([icon,n,t])=>`<div class="stat"><span class="stat-icon">${icon}</span><span><strong>${n}</strong><small>${t}</small></span></div>`).join("");
    $("#topic-progress").innerHTML=topics().map(t=>{
      const a=inTopic(t.id),n=a.filter(mastered).length;
      return `<div class="progress-line"><span>${html(t.title)}</span><div class="mini-meter"><span style="width:${a.length?100*n/a.length:0}%"></span></div><small>${n}/${a.length}</small></div>`;
    }).join("");
  }
  function renderTopics(){
    $("#topic-cards").innerHTML=topics().map(t=>{
      const a=inTopic(t.id),n=a.filter(mastered).length;
      return `<button class="topic-tile" data-show-topic="${html(t.id)}"><span class="emoji">${html(t.icon||"📚")}</span><strong>${html(t.title)}</strong><small>${html(t.subtitle||"")}</small><span class="tile-bottom">Ver tema · ${n}/${a.length} dominadas →</span></button>`;
    }).join("");
    if(activeTopic && topics().some(t=>t.id===activeTopic))showTopic(activeTopic,false);
    else $("#topic-detail").hidden=true;
  }
  function showTopic(id,scroll=true) {
    const t=topics().find(x=>x.id===id);if(!t)return;
    activeTopic=id;const a=inTopic(id),root=$("#topic-detail");root.hidden=false;
    root.innerHTML=`<div class="topic-detail-top"><div><span class="eyebrow">${html(t.subtitle||"TEMA")}</span><h2>${html(t.icon||"📘")} ${html(t.title)}</h2></div><button class="icon-btn" id="close-topic" aria-label="Cerrar tema">✕</button></div>
    <p>Lee las explicaciones, escucha las formas en portugués y practica este tema cuando estés preparada.</p>
    ${t.source?`<p class="tiny">Documento del curso: ${html(t.source)}</p>`:""}
    ${Array.isArray(t.guide)&&t.guide.length?`<div class="lesson-guide"><h3>Lo esencial de este tema</h3><ul>${t.guide.map(x=>`<li>${html(x)}</li>`).join("")}</ul></div>`:""}
    <div class="lesson-list">${a.map(v=>`<div class="lesson-item"><div><div class="lesson-pt">${html(v.pt)}</div><div class="lesson-es">${html(v.es)}</div>${v.note?`<small>💡 ${html(v.note)}</small>`:""}</div><button class="icon-btn" data-voice="${html(v.id)}" title="Escuchar portugués" aria-label="Escuchar ${html(v.pt)}">🔊</button></div>`).join("")}</div>
    <button class="btn btn-primary" data-study-topic="${html(id)}">Repasar este tema con tarjetas →</button>`;
    if(scroll)root.scrollIntoView({behavior:"smooth",block:"start"});
  }
  function filteredCards(){
    const id=$("#cards-topic").value;
    const pool=inTopic(id);
    return deck==="due"?pool.filter(due):deck==="errors"?pool.filter(mistaken):pool;
  }
  function startCards(random=true){
    cards=filteredCards();if(random)cards=mix(cards);
    cardIndex=0;turned=false;roundGrades=0;cardRetries={};renderCards();
  }
  function renderCards(){
    $$(".switch button").forEach(b=>b.classList.toggle("selected",b.dataset.deck===deck));
    const total=cards.length,loc=Math.min(cardIndex+1,total),space=$("#cards-space");
    $("#cards-bar").style.width=(total?Math.min(100,cardIndex/total*100):0)+"%";
    $("#cards-count").textContent=total?`Tarjeta ${loc} de ${total}`:"No hay tarjetas en este filtro.";
    $("#cards-summary").innerHTML=`<div class="inline-stat"><span>En esta ronda</span><strong>${total}</strong></div><div class="inline-stat"><span>Ya evaluadas</span><strong>${roundGrades}</strong></div>`;
    if(!total){
      space.innerHTML=`<div class="empty">🌷<strong>Nada pendiente aquí</strong>Puede ser que no haya errores o tarjetas para repasar.</div>`;
      $("#cards-actions").innerHTML='<button class="btn btn-primary" data-deck="all">Ver todas las tarjetas</button>';return;
    }
    if(cardIndex>=total){
      space.innerHTML=`<div class="empty">🎉<strong>¡Ronda completada!</strong>Has llegado hasta el final. Muy buen trabajo.</div>`;
      $("#cards-actions").innerHTML='<button class="btn btn-primary" id="restart-cards">Otra ronda ↻</button>';$("#cards-bar").style.width="100%";return;
    }
    const v=cards[cardIndex];
    const challenge=!!v.prompt;
    space.innerHTML=`<div id="flip-card" class="flip ${turned?"revealed":""}" tabindex="0" role="button" aria-label="Voltear tarjeta"><span class="label">${turned?"RESPUESTA":"TARJETA · "+html(titleOf(v.topic))}</span>${!turned&&v.time?clockHtml(v.time):""}<span class="phrase">${html(turned?v.pt:(challenge?v.prompt:v.pt))}</span>${turned?`<span class="trans">${html(v.es)}</span><span class="note">${html(v.note)}</span>`:`<span class="note">Piensa antes de descubrir la respuesta ↻</span>`}</div>`;
    const buttons=turned?`<button class="btn btn-again" data-grade="again">↻ Necesito repasarla</button><button class="btn btn-good" data-grade="yes">✓ La recordaba</button>`:`<button class="btn btn-primary" id="reveal">Mostrar traducción</button>`;
    $("#cards-actions").innerHTML=buttons+`<button class="icon-btn ${favorite(v)?"saved":""}" data-fave="${html(v.id)}" title="Favorito">${favorite(v)?"★":"☆"}</button><button class="icon-btn" data-voice="${html(v.id)}" title="Escuchar en portugués">🔊</button>`;
  }
  function flip(){if(cardIndex>=cards.length)return;turned=!turned;renderCards();}
  function grade(yes){
    if(!turned)return;
    const v=cards[cardIndex];record(v,yes);roundGrades++;
    if(!yes&&!cards.slice(cardIndex+1).some(x=>x.id===v.id)&&(cardRetries[v.id]||0)<1){cards.push(v);cardRetries[v.id]=(cardRetries[v.id]||0)+1;}
    cardIndex++;turned=false;renderCards();
    notify(yes?"¡Muy bien! 🌿":"Volverá a aparecer; así se aprende. 💛");
  }
  function newExercises(){
    let a=inTopic($("#practice-topic").value);
    if($("#practice-errors").checked && a.some(mistaken))a=a.filter(mistaken);
    exercises=mix(a).slice(0,Math.min(10,a.length));exerciseIndex=0;attempted=false;goodCount=0;badCount=0;hintUsed=false;renderExercises();
  }
  function answerMatches(input,v){
    const val=tidy(input);if(!val)return false;
    return [v.pt,...(v.alternates||[])].some(x=>tidy(x)===val);
  }
  function renderExercises(){
    const total=exercises.length,space=$("#practice-space");
    $("#practice-bar").style.width=(total?100*exerciseIndex/total:0)+"%";
    $("#practice-count").textContent=`Pregunta ${Math.min(exerciseIndex+1,total)} de ${total}`;
    $("#practice-stats").innerHTML=`<div class="inline-stat"><span>Acertadas</span><strong>${goodCount}</strong></div><div class="inline-stat"><span>Por repasar</span><strong>${badCount}</strong></div>`;
    if(!total){space.innerHTML='<div class="empty">No hay tarjetas en este tema.</div>';return;}
    if(exerciseIndex>=total){
      $("#practice-bar").style.width="100%";
      space.innerHTML=`<div class="empty">🌟<strong>¡Estupenda sesión!</strong>Acertadas: ${goodCount}. Para repasar: ${badCount}.<br><button class="btn btn-primary" id="restart-practice">Hacer otra ronda →</button></div>`;return;
    }
    const v=exercises[exerciseIndex];
    space.innerHTML=`<div class="question">RESPONDE EN PORTUGUÉS</div>${v.time?clockHtml(v.time):""}<h2 class="prompt">${html(v.prompt||v.es)}</h2><p class="tiny">Tema: ${html(titleOf(v.topic))}</p>
      <form id="answer-form"><label class="input-label" for="answer">Tu respuesta</label><input id="answer" class="answer-input" type="text" autocomplete="off" spellcheck="false" autocapitalize="off" placeholder="Escribe aquí tu respuesta…" ${attempted?"disabled":""} required><div class="button-row" id="answer-buttons"><button type="submit" class="btn btn-primary">Comprobar respuesta →</button><button type="button" class="btn btn-secondary" id="hint" ${hintUsed?"disabled":""}>Ver una pista</button></div></form><div id="hint-place"></div><div id="feedback-place" aria-live="polite"></div>`;
    $("#answer").focus({preventScroll:true});
  }
  function hint(){
    const v=exercises[exerciseIndex];if(!v||attempted)return;
    hintUsed=true;$("#hint-place").innerHTML=`<div class="hint-box">💡 Empieza por: <b>${html([...v.pt].slice(0,Math.min(3,v.pt.length)).join(""))}…</b></div>`;
    $("#hint").disabled=true;
  }
  function checkAnswer(e){
    e.preventDefault();if(attempted)return;
    const v=exercises[exerciseIndex],answer=$("#answer").value,good=answerMatches(answer,v);
    attempted=true;
    // Una respuesta acertada con pista se puede celebrar, pero no aumenta la racha de dominio.
    record(v,good,hintUsed);
    good?goodCount++:badCount++;
    if(!good && exercises.length<35 && !exercises.slice(exerciseIndex+1).some(x=>x.id===v.id))exercises.push(v);
    $("#answer").disabled=true;
    $("#answer-buttons").innerHTML="";
    $("#feedback-place").innerHTML=`<div class="feedback ${good?"good":"bad"}"><strong>${good?(hintUsed?"✅ ¡Bien, con ayuda de la pista!":"✅ ¡Exactamente! Muy bien."):"💛 Esta vez no coincidió con la respuesta esperada."}</strong><p><b>Respuesta:</b> ${html(v.pt)}</p>${v.alternates?.length?`<p>También se acepta: ${html(v.alternates.join(" · "))}</p>`:""}${v.note?`<p>${html(v.note)}</p>`:""}${!good?"<p>Vuelve a intentarlo en esta misma ronda.</p>":""}</div><div class="button-row"><button class="btn btn-primary" id="next-exercise">${exerciseIndex+1>=exercises.length?"Terminar ronda":"Siguiente ejercicio →"}</button><button class="icon-btn" data-voice="${html(v.id)}" title="Escuchar pronunciación">🔊</button></div>`;
    $("#practice-count").textContent=`Pregunta ${exerciseIndex+1} de ${exercises.length}`;
    $("#practice-stats").innerHTML=`<div class="inline-stat"><span>Acertadas</span><strong>${goodCount}</strong></div><div class="inline-stat"><span>Por repasar</span><strong>${badCount}</strong></div>`;
  }
  function nextExercise(){exerciseIndex++;attempted=false;hintUsed=false;renderExercises();}
  function choicesFor(v){
    const pool=mix(inTopic(v.topic).filter(w=>w.id!==v.id));
    const remainder=mix(all().filter(w=>w.id!==v.id && w.topic!==v.topic));
    const choices=[v.pt];
    for(const w of [...pool,...remainder]){
      if(!choices.includes(w.pt))choices.push(w.pt);
      if(choices.length===4)break;
    }
    return mix(choices);
  }
  function beginExam(){
    const available=inTopic(examTopic);
    const a=mix(available).slice(0,Math.min(examSize,available.length));
    if(!a.length){notify("No hay tarjetas para el examen.");return;}
    st.exam={source:key(),index:0,items:a.map(v=>({id:v.id,options:choicesFor(v)})),answers:{}};
    lastExam=null;save();renderExam();
  }
  function examAnswer(index){
    const x=st.exam;if(!x||x.answers[x.index]!==undefined)return;
    x.answers[x.index]=index;save();renderExam();
  }
  function nextExam(){
    if(!st.exam)return;
    if(st.exam.index+1>=st.exam.items.length){finishExam();return;}
    st.exam.index++;save();renderExam();
  }
  function finishExam(){
    const x=st.exam;if(!x)return;
    const rows=x.items.map((q,i)=>{
      const v=all().find(w=>w.id===q.id);
      if(!v)return null;
      const chosen=q.options[x.answers[i]];
      const good=chosen===v.pt;record(v,good);
      return {id:v.id,es:v.prompt||v.es,correct:v.pt,chosen,good};
    }).filter(Boolean);
    const good=rows.filter(q=>q.good).length,pct=rows.length?Math.round(good/rows.length*100):0;
    lastExam={rows,good,pct,total:rows.length};
    st.exams.unshift({date:Date.now(),good,pct,total:rows.length,source:key()});
    st.exams=st.exams.slice(0,30);st.exam=null;save();renderExam();
  }
  function renderExam(){
    const space=$("#exam-space"),x=st.exam && st.exam.source===key()?st.exam:null;
    if(lastExam){
      const r=lastExam;
      space.innerHTML=`<div class="result"><p>HAS TERMINADO TU EVALUACIÓN</p><strong>${(r.pct/10).toFixed(1)} / 10</strong><p>${r.good} respuestas correctas de ${r.total}. ${r.pct>=80?"¡Excelente! 🌷":"El repaso te ayudará a seguir avanzando."}</p></div><div class="button-row"><button class="btn btn-primary" id="new-exam">Nueva evaluación ↻</button></div><h3>Corrección detallada</h3>${r.rows.map((v,i)=>`<div class="review"><b>${v.good?"✅":"🟡"} ${i+1}. ${html(v.es)}</b><small>Tu respuesta: ${html(v.chosen||"Sin responder")}</small><small>Correcta: ${html(v.correct)}</small></div>`).join("")}`;
    }else if(!x){
      space.innerHTML=`<div class="setup"><div class="big">🌺</div><h2>¿Probamos lo que recuerdas?</h2><p>Puedes hacer una evaluación corta o más larga. Responde con calma. Al terminar podrás revisar cada respuesta.</p><div class="size-buttons"><button data-size="5" class="${examSize===5?"chosen":""}">5</button><button data-size="10" class="${examSize===10?"chosen":""}">10</button><button data-size="20" class="${examSize===20?"chosen":""}">20</button></div><label class="input-label" style="max-width:330px;margin:0 auto 15px;text-align:left">Elige un tema<select class="select" id="exam-topic"><option value="all" ${examTopic==="all"?"selected":""}>Todos los temas</option>${topics().map(t=>`<option value="${html(t.id)}" ${examTopic===t.id?"selected":""}>${html(t.title)}</option>`).join("")}</select></label><button class="btn btn-primary" id="begin-exam">Empezar evaluación →</button><p class="tiny" style="margin-top:16px">Sin límite de tiempo · Se seleccionan hasta ${Math.min(examSize,inTopic(examTopic).length)} tarjetas.</p></div>`;
    }else{
      const q=x.items[x.index],v=all().find(z=>z.id===q.id),selected=x.answers[x.index],done=selected!==undefined;
      if(!v){st.exam=null;save();renderExam();return;}
      space.innerHTML=`<div class="row"><span class="tiny">Pregunta ${x.index+1} de ${x.items.length}</span><span class="tiny">Sin límite de tiempo</span></div><div class="progressbar"><span style="width:${100*x.index/x.items.length}%"></span></div><div class="question">ELIGE LA RESPUESTA EN PORTUGUÉS</div>${v.time?clockHtml(v.time):""}<h2 class="prompt">${html(v.prompt||v.es)}</h2><p class="tiny">${html(titleOf(v.topic))}</p><div class="choices">${q.options.map((o,i)=>`<button data-choice="${i}" class="choice ${done?(o===v.pt?"yes":i===selected?"no":""):""} ${i===selected?"pick":""}" ${done?"disabled":""}>${"ABCD"[i]}. ${html(o)}</button>`).join("")}</div>
        ${done?`<div class="feedback ${q.options[selected]===v.pt?"good":"bad"}"><strong>${q.options[selected]===v.pt?"¡Muy bien!":"La respuesta correcta es:"}</strong><p>${html(v.pt)}</p></div><div class="button-row"><button id="next-exam" class="btn btn-primary">${x.index+1===x.items.length?"Terminar y ver nota":"Siguiente pregunta →"}</button><button class="icon-btn" data-voice="${html(v.id)}">🔊</button></div>`:"<p class='tiny'>Selecciona una respuesta para comprobarla.</p>"}`;
    }
    const history=st.exams.filter(e=>e.source===key()).slice(0,5);
    $("#exam-history").innerHTML=history.length?`<h3>Últimos intentos</h3>${history.map(e=>`<div class="inline-stat"><span>${new Date(e.date).toLocaleDateString("es-ES")}</span><strong>${(e.pct/10).toFixed(1)} / 10</strong></div>`).join("")}`:"<p>La primera evaluación está esperando cuando quieras intentarlo.</p>";
  }
  function renderLibrary(){
    const q=tidy($("#search").value),topic=$("#library-topic").value,faves=$("#faves-only").checked;
    const list=inTopic(topic).filter(v=>(!faves||favorite(v))&&(!q||tidy([v.pt,v.es,v.note,titleOf(v.topic)].join(" ")).includes(q)));
    $("#library-table").innerHTML=list.map(v=>`<tr><td>${html(v.pt)}</td><td>${html(v.es)}</td><td>${html(v.note)}</td><td><button class="icon-btn" data-voice="${html(v.id)}" aria-label="Escuchar ${html(v.pt)}">🔊</button><button class="icon-btn ${favorite(v)?"saved":""}" data-fave="${html(v.id)}" aria-label="Marcar favorito">${favorite(v)?"★":"☆"}</button></td></tr>`).join("");
    if(!list.length)$("#library-table").innerHTML="<tr><td colspan='4'>No hay resultados con esos filtros.</td></tr>";
    $("#library-count").textContent=`Mostrando ${list.length} de ${inTopic(topic).length} tarjetas.`;
  }
  function toggleFav(id){
    const v=all().find(x=>x.id===id);if(!v)return;
    const k=ident(v),idx=st.favorites.indexOf(k);
    if(idx<0)st.favorites.push(k);else st.favorites.splice(idx,1);
    save();if(page==="biblioteca")renderLibrary();if(page==="tarjetas")renderCards();
    notify(idx<0?"Guardada como favorita ⭐":"Quitada de favoritos");
  }
  function populateSelectors(){
    for(const id of ["cards-topic","practice-topic","library-topic"]){
      const select=$("#"+id),prev=select.value;
      select.innerHTML='<option value="all">Todos los temas</option>'+topics().map(t=>`<option value="${html(t.id)}">${html(t.title)}</option>`).join("");
      select.value=topics().some(t=>t.id===prev)?prev:"all";
    }
  }
  function renderMaterials(){
    const customActive=!!custom;
    $("#provenance").innerHTML=customActive?`<b>Contenido importado en este dispositivo:</b> ${html(custom.title||"Mis materiales")}. ${custom.cards.length} tarjetas en ${custom.topics.length} temas.`:`<b>Temario del curso:</b> ${all().length} tarjetas y ejercicios en ${topics().length} unidades, basados en ${CONTENT.sources.length} PDF (nueve de Drive y dos documentos nuevos de Navidad).`;
    $("#source-banner").innerHTML=customActive?"📁 <strong>Material importado localmente.</strong> Contenido que has seleccionado en este navegador.":`📚 <strong>Portugués A1:</strong> ${CONTENT.sources.length} materiales · ${topics().length} unidades · ${all().length} actividades. Incluye Navidad y tradiciones de Portugal.`;
    $("#accent").value=st.accent;
  }
  function parseCSV(raw){
    const rows=[];let row=[],cell="",quoted=false;
    for(let i=0;i<raw.length;i++){
      const c=raw[i];
      if(c==='"' && quoted && raw[i+1]==='"'){cell+='"';i++;continue;}
      if(c==='"'){quoted=!quoted;continue;}
      if((c===";"||c==="\t")&&!quoted){row.push(cell.trim());cell="";continue;}
      if((c==="\n"||c==="\r")&&!quoted){if(c==="\r"&&raw[i+1]==="\n")i++;row.push(cell.trim());cell="";if(row.some(Boolean))rows.push(row);row=[];continue;}
      cell+=c;
    }
    if(quoted)throw Error("Hay comillas sin cerrar en el CSV.");
    row.push(cell.trim());if(row.some(Boolean))rows.push(row);
    if(rows.length<2)throw Error("El CSV necesita encabezados y al menos una fila.");
    const header=rows.shift().map(x=>tidy(x).normalize("NFD").replace(/[\u0300-\u036f]/g,""));
    const at=(...opts)=>opts.map(o=>header.indexOf(o)).find(i=>i>=0);
    const iTopic=at("tema","topic"),iPT=at("portugues","portuguese","pt"),iES=at("espanol","español","spanish","es"),iNote=at("nota","explicacion","note");
    if([iTopic,iPT,iES].some(i=>i===undefined))throw Error("Encabezados necesarios: tema;portugues;espanol;nota.");
    const labels=new Map(), cards=[];
    rows.forEach((cols,i)=>{
      const topic=String(cols[iTopic]||"").trim(),pt=String(cols[iPT]||"").trim(),es=String(cols[iES]||"").trim();
      if(!topic||!pt||!es)return;
      if(!labels.has(topic))labels.set(topic,"tema_"+labels.size);
      cards.push({id:"csv_"+i,topic:labels.get(topic),pt,es,note:iNote===undefined?"":String(cols[iNote]||""),alternates:[]});
    });
    return {status:"local",title:"Material importado por mí",topics:[...labels].map(([title,id])=>({id,title,subtitle:"Material personal",icon:"📘"})),cards};
  }
  function parseJSON(raw){
    const data=JSON.parse(raw);
    const topics=Array.isArray(data.topics)?data.topics.map((t,i)=>({id:String(t.id??"tema_"+i),title:String(t.title||t.id||"Tema "+(i+1)),subtitle:String(t.subtitle||""),icon:String(t.icon||"📚")})):[];
    const cards=Array.isArray(data.cards)?data.cards.map((v,i)=>({
      id:String(v.id??"c_"+i),topic:String(v.topic||""),pt:String(v.pt||""),es:String(v.es||""),note:String(v.note||""),alternates:Array.isArray(v.alternates)?v.alternates:[]
    })):[];
    return {status:"local",title:String(data.title||"Mis materiales"),topics,cards};
  }
  async function importFile(file) {
    if(!file)return;
    if(file.size>2_000_000)throw Error("El archivo supera el límite de 2 MB.");
    const raw=await file.text();
    const b=validBank(file.name.toLowerCase().endsWith(".json")?parseJSON(raw):parseCSV(raw.replace(/^\uFEFF/,"")));
    if(!confirm("¿Cargar "+b.cards.length+" tarjetas de "+b.topics.length+" temas? Se cambiará de banco de contenido, pero el progreso anterior se conservará por separado."))return;
    custom=b;store(SOURCE_STORE,custom);
    activeTopic=null;cards=[];exercises=[];lastExam=null;st.exam=null;save();populateSelectors();dashboard();renderMaterials();notify("Material importado correctamente. ¡A estudiar! 🌷");nav("temas");
  }
  function reset(){
    if(!confirm("¿Seguro que quieres borrar las estadísticas, los favoritos y el historial de evaluaciones guardados en este dispositivo?"))return;
    st.stats={};st.favorites=[];st.exams=[];st.exam=null;lastExam=null;cards=[];exercises=[];save();dashboard();notify("Progreso reiniciado.");
    nav("inicio");
  }
  function exportProgress(){
    const data={date:new Date().toISOString(),content:key(),progress:st.stats,favorites:st.favorites,exams:st.exams};
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mi-progreso-portugues.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  document.addEventListener("click",ev=>{
    const t=ev.target.closest("button,#flip-card");if(!t)return;
    if(t.dataset.nav){nav(t.dataset.nav);return;}
    if(t.dataset.showTopic){showTopic(t.dataset.showTopic);return;}
    if(t.dataset.studyTopic){$("#cards-topic").value=t.dataset.studyTopic;deck="all";cards=[];nav("tarjetas");return;}
    if(t.dataset.deck){deck=t.dataset.deck;startCards();return;}
    if(t.dataset.grade){grade(t.dataset.grade==="yes");return;}
    if(t.dataset.fave!==undefined){toggleFav(t.dataset.fave);return;}
    if(t.dataset.voice!==undefined){const v=all().find(x=>x.id===t.dataset.voice);if(v)speak(v);return;}
    if(t.dataset.size){examSize=Number(t.dataset.size);renderExam();return;}
    if(t.dataset.choice!==undefined){examAnswer(Number(t.dataset.choice));return;}
    if(t.id==="flip-card"||t.id==="reveal"){flip();return;}
    if(t.id==="cards-mix"||t.id==="restart-cards"){startCards();return;}
    if(t.id==="hint"){hint();return;}
    if(t.id==="next-exercise"){nextExercise();return;}
    if(t.id==="restart-practice"||t.id==="new-practice"){newExercises();return;}
    if(t.id==="begin-exam"){beginExam();return;}
    if(t.id==="next-exam"){nextExam();return;}
    if(t.id==="new-exam"){lastExam=null;renderExam();return;}
    if(t.id==="close-topic"){activeTopic=null;$("#topic-detail").hidden=true;return;}
    if(t.id==="restore-demo"){
      if(!custom){notify("Ya estás usando el temario del curso.");return;}
      if(!confirm("¿Volver al temario A1 del curso? El material importado se eliminará de este navegador."))return;
      custom=null;localStorage.removeItem(SOURCE_STORE);st.exam=null;lastExam=null;cards=[];exercises=[];activeTopic=null;populateSelectors();dashboard();renderMaterials();nav("inicio");return;
    }
    if(t.id==="reset-progress"){reset();return;}
    if(t.id==="export-data"){exportProgress();return;}
    if(t.id==="text-size"){st.scale=(st.scale+1)%3;applySettings();save();notify(["Tamaño de letra normal","Letra grande","Letra muy grande"][st.scale]);return;}
    if(t.id==="theme"){st.dark=!st.dark;applySettings();save();return;}
  });
  document.addEventListener("submit",e=>{if(e.target.id==="answer-form")checkAnswer(e);});
  document.addEventListener("keydown",ev=>{
    if(ev.target.id==="flip-card" && (ev.key===" "||ev.key==="Enter")){ev.preventDefault();flip();}
  });
  $("#cards-topic").addEventListener("change",()=>startCards());
  $("#practice-topic").addEventListener("change",newExercises);
  $("#practice-errors").addEventListener("change",newExercises);
  $("#library-topic").addEventListener("change",renderLibrary);
  $("#search").addEventListener("input",renderLibrary);
  $("#faves-only").addEventListener("change",renderLibrary);
  document.addEventListener("change",e=>{if(e.target.id==="exam-topic"){examTopic=e.target.value;renderExam();}});
  $("#accent").addEventListener("change",e=>{st.accent=e.target.value;save();notify("Pronunciación seleccionada.");});
  $("#import-file").addEventListener("change",async e=>{
    try{await importFile(e.target.files[0]);}catch(err){notify("No se pudo importar: "+err.message);}finally{e.target.value="";}
  });
  window.addEventListener("hashchange",()=>nav(location.hash.slice(1)));
  function applySettings(){
    document.body.classList.toggle("large-text",st.scale===1);
    document.body.classList.toggle("extra-large-text",st.scale===2);
    document.documentElement.dataset.theme=st.dark?"dark":"light";
    $("#theme").textContent=st.dark?"☀":"☾";
  }
  function init(){
    if(st.exam && st.exam.source!==key())st.exam=null;
    populateSelectors();
    $("#cards-topic").value=topics()[0]?.id||"all";
    $("#practice-topic").value=topics()[0]?.id||"all";
    examTopic=topics()[0]?.id||"all";
    applySettings();renderMaterials();dashboard();
    nav(location.hash.slice(1)||"inicio");
    if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))navigator.serviceWorker.register("./sw.js").catch(()=>{});
  }
  init();
})();