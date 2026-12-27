(function(){
 var still=matchMedia('(prefers-reduced-motion: reduce)'),canMove=!!Element.prototype.animate&&'IntersectionObserver' in window;
 // plays once, when the section is properly on screen; until then the page shows the finished drawing
 function whenSeen(target,ready,play){
  if(!canMove)return;
  var set=false,io=new IntersectionObserver(function(e){
   e=e[e.length-1];
   if(still.matches||!e.isIntersecting)return;
   if(!set){set=true;ready()}
   if(e.intersectionRatio>.55||e.intersectionRect.height>innerHeight*.6){io.disconnect();play()}
  },{threshold:[0,.2,.4,.56,.8]});
  io.observe(target);
 }

 if(document.querySelector('.dials')){
 // dials: like a cockpit at start-up, each needle runs to the end of the scale and settles on its reading
 var starts=[];
 whenSeen(document.querySelector('.dials'),function(){
  starts=[.62,.8,.35].map(function(v,k){
   var a=document.querySelectorAll('.needle')[k].animate([
    {transform:'rotate('+-240*v+'deg)',easing:'cubic-bezier(.5,0,.3,1)'},
    {transform:'rotate('+240*(1-v)+'deg)',offset:.45,easing:'cubic-bezier(.5,0,.4,1)'},
    {transform:'rotate(-9deg)',offset:.8,easing:'ease-in-out'},
    {transform:'rotate(4deg)',offset:.91,easing:'ease-in-out'},
    {transform:'none'}],{duration:2300,delay:k*220,fill:'backwards'});
   a.pause();return a;
  });
 },function(){starts.forEach(function(a){a.play()})});
 }
 if(document.querySelector('.climb')){
 // climb: the jet flies the path, slowing at each level it reaches
 var again=document.getElementById('again'),flying=0,charts=[].map.call(document.querySelectorAll('.climb'),function(c){
  var trail=c.querySelector('path[stroke="#f57f22"]'),jet=c.querySelector('g[transform*="rotate"]'),dash=c.querySelector('path[stroke-dasharray]');
  var m=jet.getAttribute('transform').match(/translate\(([\d.]+) ([\d.]+)\) rotate\(([\d.]+)\) scale\(([\d.]+)\)/).slice(1).map(Number);
  return {svg:c,trail:trail,jet:jet,dash:dash,to:m,home:jet.getAttribute('transform'),boxes:[].slice.call(c.querySelectorAll('rect'),0,4),texts:[].slice.call(c.querySelectorAll('text[text-anchor="middle"]'),0,4)};
 });
 function flyTo(part){ // 0 is level 1, 3 is level 4
  charts.forEach(function(c){
   var all=c.all||(c.all=c.trail.getTotalLength());
   if(!all)return;
   var leg=Math.min(2,Math.floor(part)),in_=part-leg,go=in_*in_*(3-2*in_),f=(leg+go)/3,at=f*all;
   var a=c.trail.getPointAtLength(Math.max(0,at-6)),b=c.trail.getPointAtLength(Math.min(all,at+6)),pt=c.trail.getPointAtLength(at),end=c.trail.getPointAtLength(all);
   var turn=90+Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI,late=Math.max(0,(f-.8)/.2);
   turn+=(c.to[2]-turn)*late*late;
   c.jet.setAttribute('transform','translate('+(pt.x+(c.to[0]-end.x)*f).toFixed(1)+' '+(pt.y+(c.to[1]-end.y)*f).toFixed(1)+') rotate('+turn.toFixed(1)+') scale('+c.to[3]+')');
   c.trail.setAttribute('stroke-dasharray',at.toFixed(1)+' '+(all+20));
   c.trail.setAttribute('stroke-opacity',at>1?1:0);
   c.dash.setAttribute('opacity',part>=3?1:.18);
   c.boxes.forEach(function(x,k){var on=part>=k-.04;x.setAttribute('fill',on?'#0e2a52':'#eaf6fb');c.texts[k].setAttribute('fill',on?'#fff':'#43587a')});
  });
 }
 function landed(){
  charts.forEach(function(c){c.jet.setAttribute('transform',c.home);c.trail.removeAttribute('stroke-dasharray');c.trail.removeAttribute('stroke-opacity');c.dash.removeAttribute('opacity');c.all=0});
 }
 function fly(){
  var t0;
  cancelAnimationFrame(flying);
  flying=requestAnimationFrame(function step(now){
   t0=t0||now;
   var part=Math.max(0,(now-t0-250)/1150);
   if(part>=3)return flyTo(3),landed();
   flyTo(part);flying=requestAnimationFrame(step);
  });
 }
 again.hidden=!canMove||still.matches;
 still.addEventListener('change',function(){again.hidden=!canMove||still.matches});
 again.addEventListener('click',fly);
 whenSeen(charts[0].svg.parentNode,function(){flyTo(0)},fly);
 }
})();
