(function(){
window.OffenFormular=function(P){
if(!document.getElementById('of-css')){var st=document.createElement('style');st.id='of-css';st.textContent="#f{background:rgba(59,130,246,.09);border:1px solid rgba(59,130,246,.4);border-radius:12px;padding:4px 14px 8px}#f .r{display:flex;flex-direction:column;align-items:flex-start;gap:5px;padding:8px 0;border-bottom:0.5px solid var(--border)}#f .q{font-size:13px;color:var(--text-primary);line-height:1.4;white-space:pre-line}#f .o{display:flex;flex-wrap:wrap;gap:5px;align-items:center}#f .pz{display:inline-flex;gap:5px;align-items:center;white-space:nowrap;margin-left:8px}#f button.b,#f button.c{font-size:12px !important;padding:3px 10px !important;min-height:0 !important;height:auto !important;line-height:1.5 !important;border:0.5px solid var(--border-strong) !important;border-radius:999px !important;background:transparent !important;color:var(--text-primary) !important;cursor:pointer;font-family:inherit;box-shadow:none !important;outline:none !important}#f button.b.emr{border:1.5px solid var(--border-success) !important}#f button.z{padding:3px 8px !important;min-width:26px}#f button.b.on,#f button.c.on{background:#1d4ed8 !important;border-color:#1d4ed8 !important;color:#fff !important}#f button.b.on:not(.z)::before,#f button.c.on::before{content:\"✓ \"}#f .u{display:flex;flex-direction:column;gap:5px;padding:2px 0 2px 12px;border-left:2px solid var(--border-strong)}#f .ur{display:flex;flex-wrap:wrap;gap:5px;align-items:center}#f .ur .q{font-size:12px;margin-right:4px}#f .t{font-size:12px !important;padding:3px 8px !important;min-height:0 !important;border:0.5px solid var(--border-strong) !important;border-radius:var(--radius) !important;background:transparent !important;color:var(--text-primary) !important;font-family:inherit;box-shadow:none !important;width:100% !important;max-width:520px;resize:none;overflow:hidden;line-height:1.5 !important}#f .r:first-child .q{padding-right:30px}#f .ruht .q{color:var(--text-secondary)}#f .lbl{font-size:12px;color:var(--text-secondary);margin:0 4px}#f .gr{font-size:12px;color:var(--text-success);line-height:1.4}#f .top{display:flex;justify-content:flex-start;padding:8px 30px 2px 0}";document.head.appendChild(st);}
var W=document.getElementById('fw');if(W)W.remove();
var F=document.getElementById('f');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e;}
P.forEach(function(d){if(d.z||!d.e||/^(🔧|📜)/.test(d.q)||d.e==='anders'||!(d.o.indexOf(d.e)>=0||(d.m&&d.e==='alles')))d.e='';});
if(P.some(function(d){return d.e&&!d.z;})){var T=el('div','top'),AE=el('button','b emr','★ alle Empfehlungen übernehmen');AE.type='button';T.appendChild(AE);F.appendChild(T);
 AE.addEventListener('click',function(){E.style.display='none';F.querySelectorAll('.r[data-n]').forEach(function(r){var em=r.querySelector('button.em');if(!em||r.querySelector('button.b.on'))return;
  if(em.dataset.all){r.querySelectorAll('button.b:not(.z)').forEach(function(x){if(!x.dataset.a)x.classList.add('on')});}else em.classList.add('on');r.querySelector('textarea.a').style.display='none';
  var uu=r.querySelector('.u');if(uu&&(em.dataset.v===r.dataset.k||em.dataset.all))uu.style.display='flex';});});}
P.forEach(function(d){
 var r=el('div','r');r.dataset.n=d.n;r.appendChild(el('span','q',d.q));
 if(d.z){r.className='r ruht';d.o=['jetzt wieder aufnehmen'];}
 if(d.e&&d.g)r.appendChild(el('span','gr','Empfehlung: '+d.e+' — '+d.g));
 var o=el('span','o'),opts=d.z?d.o:(d.m?['alles']:[]).concat(d.o,['anders']);
 opts.forEach(function(v){var em=d.e&&d.e===v,b=el('button',em?'b em emr':'b',em?'★ '+v:v);b.type='button';b.dataset.v=v;if(v==='anders')b.dataset.a=1;if(v==='alles')b.dataset.all=1;o.appendChild(b);});
 if(d.p){var z=el('span','pz');z.appendChild(el('span','lbl','Pause:'));for(var i=1;i<=7;i++){var b=el('button','b z',String(i));b.type='button';b.dataset.z=i;z.appendChild(b);}z.appendChild(el('span','lbl','Tag(e)'));o.appendChild(z);}
 r.appendChild(o);
 var U=null;if(d.u&&d.u.z&&d.o.indexOf(d.u.k)>=0){U=el('div','u');U.style.display='none';r.dataset.k=d.u.k;
  d.u.z.forEach(function(s){var ur=el('div','ur');ur.dataset.n=s.n;ur.appendChild(el('span','q',s.q));
   (s.o||d.u.o||[]).forEach(function(v){var c=el('button','c',v);c.type='button';c.dataset.v=v;ur.appendChild(c);});U.appendChild(ur);});
  r.appendChild(U);
  U.addEventListener('click',function(ev){var c=ev.target.closest('button.c');if(!c)return;ev.stopPropagation();E.style.display='none';
   var on=c.classList.contains('on');c.parentNode.querySelectorAll('button.c').forEach(function(x){x.classList.remove('on')});if(!on)c.classList.add('on');});}
 var a=el('textarea','t a');a.rows=1;if(d.z)a.style.visibility='hidden';a.placeholder='Was stattdessen?';a.style.display='none';r.appendChild(a);
 F.appendChild(r);
 r.addEventListener('click',function(ev){var b=ev.target.closest('button.b');if(!b)return;E.style.display='none';
  var on=b.classList.contains('on'),grp=b.dataset.z?r.querySelectorAll('button.z'):r.querySelectorAll('button.b:not(.z)');
  if(b.dataset.z){grp.forEach(function(x){x.classList.remove('on')});r.querySelectorAll('button.b:not(.z)').forEach(function(x){x.classList.remove('on')});if(!on)b.classList.add('on');}
  else{r.querySelectorAll('button.z').forEach(function(x){x.classList.remove('on')});
   if(b.dataset.all){grp.forEach(function(x){if(!x.dataset.a)x.classList.toggle('on',!on)});}
   else if(d.m){b.classList.toggle('on');}
   else{grp.forEach(function(x){x.classList.remove('on')});if(!on)b.classList.add('on');}}
  var an=r.querySelector('button[data-a]');a.style.display=(an&&an.classList.contains('on'))?'block':'none';
  if(U){var kon=false;o.querySelectorAll('button.b').forEach(function(x){if(x.dataset.v===d.u.k&&x.classList.contains('on'))kon=true;});U.style.display=kon?'flex':'none';}});
});
var k=el('div','r');k.style.cssText='border-bottom:none;flex-direction:row;align-items:center;flex-wrap:wrap';
var K=el('textarea','t');K.rows=1;K.placeholder='Kommentar (optional)';K.style.flex='1 1 240px';
var S=el('button','b','Absenden');S.type='button';S.style.cssText='background:#1d4ed8 !important;color:#fff !important;border-color:#1d4ed8 !important';
k.appendChild(K);k.appendChild(S);F.appendChild(k);
F.addEventListener('input',function(ev){var t=ev.target;if(t.tagName==='TEXTAREA'){t.style.setProperty('height','auto','important');t.style.setProperty('height',t.scrollHeight+'px','important');}});
var E=el('div','',"Bitte zuerst mindestens eine Antwort wählen.");E.style.cssText='font-size:13px;color:var(--text-danger);display:none';F.appendChild(E);
var KB=el('div','r');KB.style.cssText='border-bottom:none;display:none';
var KT=el('textarea','t');KT.readOnly=true;KT.rows=1;
var KC=el('button','b','Kopieren');KC.type='button';var KH=el('span','lbl','');var KR=el('span','o');KR.appendChild(KC);KR.appendChild(KH);
var KL=el('span','lbl','');KB.appendChild(KL);KB.appendChild(KT);KB.appendChild(KR);F.appendChild(KB);
KC.addEventListener('click',function(){var ok=function(){KH.textContent='✓ kopiert';},
 nein=function(){KT.focus();KT.select();var g=false;try{g=document.execCommand('copy');}catch(e){}KH.textContent=g?'✓ kopiert':'markiert — bitte ⌘C drücken';};
 try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(KT.value).then(ok,nein);}else nein();}catch(e){nein();}});
S.addEventListener('click',function(){var t=[];
 F.querySelectorAll('.r[data-n]').forEach(function(r){var w=[];
  r.querySelectorAll('button.b.on').forEach(function(b){if(b.dataset.all)return;
   if(b.dataset.z)w.push('Pause '+b.dataset.z+' Tag(e)');
   else if(b.dataset.a){var v=r.querySelector('textarea.a').value.trim();w.push(v?'anders – '+v:'anders');}
   else w.push(b.dataset.v);});
  var U=r.querySelector('.u');if(U&&U.style.display!=='none'){var s=[];U.querySelectorAll('.ur').forEach(function(ur){var c=ur.querySelector('button.c.on');if(c)s.push(ur.dataset.n+': '+c.dataset.v);});
   var i=w.indexOf(r.dataset.k);if(i>=0&&s.length)w[i]=r.dataset.k+' ['+s.join('; ')+']';}
  if(w.length)t.push(r.dataset.n+': '+w.join(', '));});
 if(K.value.trim())t.push('Kommentar: '+K.value.trim());
 if(!t.length){E.style.display='block';KB.style.display='none';return;}
 var A='Antworten zu den offenen Punkten — '+t.join(' · ');
 var FEHL=function(){KL.textContent='Nicht ins Eingabefeld gelangt — bitte kopieren und dort einfügen.';};
 E.style.display='none';
 KL.textContent='Ins Eingabefeld gelegt — mit Enter abschicken. Steht die Antwort dort nicht: kopieren und einfügen.';
 KT.value=A;KB.style.display='flex';KH.textContent='';KT.style.setProperty('height','auto','important');KT.style.setProperty('height',KT.scrollHeight+'px','important');
 try{var SP=sendPrompt(A);if(SP&&typeof SP.then==='function')SP.then(null,FEHL);}catch(e){FEHL();}});
};
})();
