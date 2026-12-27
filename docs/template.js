(function(){
 var shape=JSON.parse(document.getElementById('shape').textContent),KEY=shape.key,form=document.querySelector('form'),FIELDS='input,textarea,select';
 var saved=document.getElementById('saved'),did=document.getElementById('did'),keeps=true,late,demo=false,mine;
 function $(id){return document.getElementById(id)}
 function each(q,f,root){[].forEach.call((root||document).querySelectorAll(q),f)}
 function rowsOf(g){return [].slice.call($(g).querySelectorAll('.row'))}

 function read(){
  var d={v:{},rows:{}};
  each('[name]',function(e){if(e.type==='radio'){if(e.checked)d.v[e.name]=e.value}else if(e.value.trim())d.v[e.name]=e.value.trim()},form);
  Object.keys(shape.rows).forEach(function(g){d.rows[g]=rowsOf(g).map(function(r){return [].map.call(r.querySelectorAll(FIELDS),function(i){return i.value.trim()})})});
  return d;
 }
 function put(i,v){i.value=v||(i.tagName==='SELECT'?i.options[0].value:'')}
 function addRow(g,values){
  var first=rowsOf(g)[0],r=first.cloneNode(true);
  each(FIELDS,function(i,n){put(i,values&&values[n])},r);
  r.querySelector('.drop').hidden=false;
  $(g).appendChild(r);
  return r;
 }
 function write(d){
  each('[name]',function(e){var v=d.v[e.name]||'';if(e.type==='radio')e.checked=e.value===v;else e.value=v},form);
  Object.keys(shape.rows).forEach(function(g){
   rowsOf(g).slice(1).forEach(function(r){r.remove()});
   var all=d.rows[g]||[];
   each(FIELDS,function(i,n){put(i,all[0]&&all[0][n])},rowsOf(g)[0]);
   all.slice(1).forEach(function(v){addRow(g,v)});
  });
 }
 function cell(v){return v?' '+v.replace(/\s*\n\s*/g,' ').replace(/\|/g,'\\|')+' ':' '}
 // the PRD's parts: one form for each, used for both the tracker and the detail below it
 function inUse(p){return p.some(function(v,n){return v&&n!==2})}
 function parts(all,what){
  var used=all.filter(inUse);
  if(!used.length)used=[all[0]];
  if(what==='count')return used.filter(function(p){return /Done/.test(p[2])}).length+' of '+used.length;
  if(what==='table')return used.map(function(p,n){return '| '+(n+1)+' |'+p.slice(0,6).map(cell).join('|')+'|'}).join('\n');
  return used.map(function(p,n){
   return '### Part '+(n+1)+': '+(p[0]||'[name]')+' (owner: '+(p[1]||'[name or role]')+')\n\n'+shape.part.map(function(label,k){
    var v=p[k+6];
    return '- **'+label+'**'+(v?' '+v.replace(/\n/g,'\n  '):'');
   }).join('\n');
  }).join('\n\n');
 }
 function text(){
  var d=read();
  return shape.text.replace(/\{\{(rows:|[=|])?([^}]+)\}\}/g,function(_,kind,id){
   if(kind==='rows:'){
    var full=d.rows[id].filter(function(r){return r.some(Boolean)});
    if(!full.length)full=[new Array(shape.rows[id]).fill('')];
    return full.map(function(r){return '|'+r.map(cell).join('|')+'|'}).join('\n');
   }
   if(id.slice(0,6)==='parts:')return parts(d.rows.parts,id.slice(6));
   var v=d.v[id];
   if(kind==='|')return cell(v);
   if(kind==='=')return v?v.replace(/\s*\n\s*/g,' '):shape.defaults[id];
   return v?' '+v.replace(/\n/g,'\n  '):shape.defaults[id]||'';
  });
 }
 function grow(t){t.style.height='auto';t.style.height=t.scrollHeight+3+'px'}
 function look(){
  var started=0,steps=document.querySelectorAll('nav [data-step]').length;
  each('nav [data-step]',function(a){
   var on=[].some.call($(a.dataset.step).querySelectorAll('input,textarea,select'),function(e){return e.type==='radio'?e.checked:e.value.trim()&&!e.hasAttribute('data-quiet')});
   a.classList.toggle('on',on);if(on)started++;
  });
  $('jet').style.transform='translateX('+started*156/steps+'px)';
  var pick=form.querySelector('.when')&&(form.querySelector('input[name="direction-choose-one"]:checked')||{}).value;
  each('.when',function(w){w.hidden=w.dataset.when!==pick});
  if($('tally')){
   var all=read().rows.parts,done=0,used=0;
   rowsOf('parts').forEach(function(r,n){r.querySelector('legend').textContent='Part '+(n+1)});
   all.forEach(function(p){if(inUse(p)){used++;if(/Done/.test(p[2]))done++}});
   $('tallysay').textContent=used?done+' of '+used+(used===1?' part':' parts')+' done':'No parts yet';
   $('tallybar').style.width=(used?done/used*100:0)+'%';
  }
  each('textarea',grow);
 }
 function store(){
  if(demo)return;
  clearTimeout(late);
  try{localStorage.setItem(KEY,JSON.stringify(read()));saved.textContent='Saved in this browser.'}
  catch(e){keeps=false;warn()}
 }
 function warn(){
  $('safe').textContent='This browser can’t save your answers, so download the file before you leave. Nothing is sent anywhere.';
  saved.textContent='Not saved. Download before you leave.';
 }
 form.addEventListener('submit',function(e){e.preventDefault()});
 function changed(){look();clearTimeout(late);if(!demo)late=setTimeout(store,300)}
 form.addEventListener('input',changed);
 addEventListener('pagehide',function(){if(late&&keeps)store()});
 form.addEventListener('click',function(e){
  var b=e.target;
  if(b.className==='more'){addRow(b.dataset.for).querySelector(FIELDS).focus();changed()}
  if(b.className==='drop'){var g=b.closest('.rows');b.closest('.row').remove();g.nextElementSibling.focus();changed()}
 });
 $('save').addEventListener('click',function(){
  var name=($('name').value.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'').slice(0,60))||'';
  name=shape.file+(name?'-'+name:'');
  var a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text()],{type:'text/markdown'}));a.download=name+'.md';
  document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  did.textContent='Downloaded as '+name+'.md';
 });
 $('copy').addEventListener('click',function(){
  var no=function(){did.textContent='This browser blocked copying. Download the file instead.'};
  if(!navigator.clipboard)return no();
  navigator.clipboard.writeText(text()).then(function(){did.textContent='Copied.'},no);
 });
 $('print').addEventListener('click',function(){print()});
 $('clear').addEventListener('click',function(){
  if(!confirm(shape.clear))return;
  write({v:{},rows:{}});look();store();did.textContent='Cleared.';scrollTo(0,0);
 });
 // dates in the demo are written as days from today, so it never looks out of date
 function dated(x){
  if(typeof x==='string'){
   if(x[0]!=='@')return x;
   var d=new Date();d.setDate(d.getDate()+Number(x.slice(1)));
   return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);
  }
  if(Array.isArray(x))return x.map(dated);
  return Object.keys(x).reduce(function(o,k){o[k]=dated(x[k]);return o},{});
 }
 function setDemo(on,quiet){
  if(on===demo)return;
  if(on){store();mine=read()}
  demo=on;
  write(on?dated(JSON.parse($('example').textContent)):mine);
  look();
  document.body.classList.toggle('demo',on);
  $('demobar').hidden=!on;$('demo').hidden=on;$('clear').hidden=on;did.textContent='';
  $('demosay').textContent=on?'Demo with made-up data, not a real result. Changes here aren’t saved.':'';
  saved.textContent=on?'Demo. Not saved.':keeps?'Your own answers are back.':'Not saved. Download before you leave.';
  try{history.replaceState(null,'',on?'?demo':location.pathname)}catch(e){}
  if(!quiet){scrollTo(0,0);$(on?'undemo':'demo').focus({preventScroll:true})}
 }
 $('demo').hidden=false;
 $('demo').addEventListener('click',function(){setDemo(true)});
 $('undemo').addEventListener('click',function(){setDemo(false)});
 addEventListener('resize',function(){each('textarea',grow)});
 try{var old=localStorage.getItem(KEY);if(old){write(JSON.parse(old));saved.textContent='Picked up where you left off.'}else saved.textContent='Saves as you type.'}
 catch(e){keeps=false;warn()}
 look();
 if(/^\?demo\b/.test(location.search))setDemo(true,true);
 window.cycleText=text;
})();
