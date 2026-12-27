(function(){
 function el(n,a,into){var e=document.createElementNS('http://www.w3.org/2000/svg',n);for(var i in a)e.setAttribute(i,a[i]);into.appendChild(e);return e}
 function ease(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)}
 var calm=matchMedia('(prefers-reduced-motion: reduce)'),button=document.querySelector('.windy'),blowing=!calm.matches,k;
 // the narrowing channel: the same air has to fit through, so it goes faster where the channel is thin
 var pipe=document.getElementById('gusts'),channel=document.getElementById('channel'),pipeSeen=false,pipeLast=0,pipeFrame=0,pipeTime=0,pipeTall=1000;
 function halfAt(y){return 138-92*(ease((y/1000-.13)/.23)-ease((y/1000-.66)/.22))}
 var ARRIVE=[0];
 for(k=10;k<=1000;k+=10)ARRIVE.push(ARRIVE[k/10-1]+10*halfAt(k-5)/138);
 var TRIP=ARRIVE[100],TRAIL=34,GUSTS=[];
 function placeAt(time){ // how far down the channel the air is after this long
  if(time<=0)return time;
  if(time>=TRIP)return 1000+time-TRIP;
  for(var a=0,b=100;b-a>1;){var m=a+b>>1;if(ARRIVE[m]<=time)a=m;else b=m}
  return a*10+10*(time-ARRIVE[a])/(ARRIVE[b]-ARRIVE[a]);
 }
 [-.72,-.43,-.14,.14,.43,.72].forEach(function(where,n){
  for(var g=0;g<4;g++)GUSTS.push({where:where,start:(g/4+[0,.13,.06,.19,.03,.15][n]+(g*n%3)*.02)*(TRIP+TRAIL),e:el('path',{},pipe)});
 });
 function flow(){
  GUSTS.forEach(function(g){
   var head=(pipeTime+g.start)%(TRIP+TRAIL),d='';
   for(var i=0;i<=8;i++){
    var y=Math.max(0,Math.min(1000,placeAt(head-TRAIL+TRAIL*i/8)));
    d+=(i?'L':'M')+(150+g.where*halfAt(y)).toFixed(1)+' '+y.toFixed(1);
   }
   g.e.setAttribute('d',d);
  });
 }
 function pipeTick(now){
  var dt=Math.min(.05,pipeLast?(now-pipeLast)/1000:0);
  pipeLast=now;pipeTime+=dt*130*1000/pipeTall;
  flow();
  pipeFrame=requestAnimationFrame(pipeTick);
 }
 function runPipe(){
  cancelAnimationFrame(pipeFrame);pipeLast=0;pipeTall=channel.clientHeight||1000;
  if(blowing&&pipeSeen)pipeFrame=requestAnimationFrame(pipeTick);
  pipe.style.display=blowing?'':'none';
 }

 function run(){button.textContent=blowing?'Pause the wind':'Start the wind';runPipe()}
 button.hidden=false;
 button.addEventListener('click',function(){blowing=!blowing;run()});
 calm.addEventListener('change',function(){blowing=!calm.matches;run()});
 if('IntersectionObserver' in window)new IntersectionObserver(function(e){pipeSeen=e[0].isIntersecting;runPipe()}).observe(channel);else pipeSeen=true;
 run();
})();
