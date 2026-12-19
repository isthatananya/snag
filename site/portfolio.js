(() => {
 const stage=document.querySelector('.pf-stage-list');
 const tabs=[...stage.querySelectorAll('[role=tab]')], diagram=document.querySelector('.ob-node-controls'), nodes=[...diagram.querySelectorAll('[role=tab]')];
 stage.hidden=true;
 function select(n,focus=false){
  tabs.forEach((tab,i)=>{
   const picked=i===n, panel=document.getElementById(tab.getAttribute('aria-controls'));
   tab.tabIndex=picked?0:-1;tab.setAttribute('aria-selected',String(picked));panel.hidden=!picked;
  });
  nodes.forEach((node,i)=>{node.tabIndex=i===n?0:-1;node.setAttribute('aria-selected',String(i===n));});
  if(focus)nodes[n].focus();
 }
 nodes.forEach((node,i)=>node.addEventListener('click',()=>select(i)));
 diagram.addEventListener('keydown',e=>{
  const pos=nodes.indexOf(e.target);if(pos<0)return;
  const map={ArrowDown:(pos+1)%tabs.length,ArrowRight:(pos+1)%tabs.length,ArrowUp:(pos+tabs.length-1)%tabs.length,ArrowLeft:(pos+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1};
  if(!Object.hasOwn(map,e.key))return;e.preventDefault();select(map[e.key],true);
 });
 document.getElementById('pf-open-evidence').addEventListener('click',e=>{e.preventDefault();document.getElementById('hero-sample').click()});
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 if(!motion.matches && window.IntersectionObserver){
  const fade=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('pf-entered');fade.unobserve(e.target)}},{threshold:.17});
  document.querySelectorAll('.pf-chapter,.portfolio-stage').forEach(x=>fade.observe(x));
 }
})();
