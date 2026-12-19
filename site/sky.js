(() => {
 const canvas=document.getElementById('star-motion'), c=canvas.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let w=0,h=0,raf=0,previous=0,still=reduce.matches,started=performance.now(),stars=[];
 let seed=301553;
 const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 const make=()=>Array.from({length:Math.max(48,Math.min(152,Math.round(w*h/7700)))},()=>({x:random(),y:random(),r:.5+random()**2*1.8,p:random()*6.283,s:.38+random()*.95,z:.19+random()*.9}));
 function resize(){w=innerWidth;h=innerHeight;const d=Math.min(1.6,devicePixelRatio||1);canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0);seed=301553;stars=make();paint(0);}
 function paint(t){
  c.clearRect(0,0,w,h);
  const scroll=still?0:scrollY;
  for(const b of stars){
   const x=((b.x*w+ t*2.1*b.z)%w+w)%w;
   const y=((b.y*h-scroll*.085*b.z+t*.9*b.z)%h+h)%h;
   const a=.37+.32*Math.sin(t*b.s+b.p);
   if(b.r>1.52){c.globalAlpha=a*.21;c.fillStyle='#ab7cff';c.beginPath();c.arc(x,y,b.r*3.6,0,Math.PI*2);c.fill();}
   c.globalAlpha=a; c.fillStyle=b.r>1.45?'#f1e7ff':'#c2baff';
   c.beginPath();c.arc(x,y,b.r,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
  const travel=t%16;
  if(!still&&t>3&&travel>2&&travel<3.15){
   const p=(travel-2)/1.15, x=w*(.69+p*.21),y=h*(.10+p*.25), tail=Math.min(82,w/6);
   const grad=c.createLinearGradient(x-tail,y-tail*.5,x,y);grad.addColorStop(0,'#ad8aff00');grad.addColorStop(1,'#ebd9ff');
   c.globalAlpha=Math.sin(p*Math.PI)*.86;c.strokeStyle=grad;c.lineWidth=1.2;c.beginPath();c.moveTo(x-tail,y-tail*.5);c.lineTo(x,y);c.stroke();c.globalAlpha=1;
  }
 }
 function loop(now){if(!still&&!document.hidden){if(now-previous>47){paint((now-started)/1000);previous=now;}raf=requestAnimationFrame(loop);}}
 function toggle(){
  cancelAnimationFrame(raf);document.documentElement.classList.toggle('sky-paused',still);
  if(!still&&!document.hidden){started=performance.now();raf=requestAnimationFrame(loop)}else paint(0);
 }
 reduce.addEventListener('change',()=>{still=reduce.matches;toggle()});
 document.addEventListener('visibilitychange',toggle); addEventListener('resize',resize,{passive:true});resize();toggle();

 const signal=document.querySelector('.pf-signal'), tabs=[...document.querySelectorAll('.pf-stage-list [role=tab]')];
 function mark(){if(signal)signal.dataset.stage=tabs.findIndex(x=>x.getAttribute('aria-selected')==='true');}
 const selection=new MutationObserver(mark);
 tabs.forEach(el=>selection.observe(el,{attributes:true,attributeFilter:['aria-selected']}));
 mark();
 if(window.IntersectionObserver){
  const watcher=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('sky-seen');watcher.unobserve(e.target);}}),{threshold:.24});
  document.querySelectorAll('#build,.pf-results,#limits,#project,#tool').forEach(el=>watcher.observe(el));
 }
})();
