(() => {
 const compare=document.getElementById('chapter-compare'), details=document.getElementById('branch-details'),
       key=document.getElementById('branch-key'), range=document.getElementById('rx-range');
 const renderOriginal=window.checkAgentReplayOverlay;
 let data, draw, visible=false;
 function show(value) {
  visible=value;
  compare.setAttribute('aria-expanded',String(value));
  compare.textContent=value?'Close comparison':'Compare paths';
  details.hidden=key.hidden=!value;

  draw?.();
 }
 compare.addEventListener('click',()=>{
  if (!data) return;
  if (visible) {show(false);return;}
  range.value=data.wrong_turn_step;
  range.dispatchEvent(new Event('input',{bubbles:true}));
  show(true);
 });
 document.querySelectorAll('[data-beat],#rx-play,#rx-jump').forEach(b=>b.addEventListener('click',()=>show(false),true));
 range.addEventListener('input',()=>show(false),true);
 window.addEventListener('check-agent-replay-data',({detail})=>{
  data=detail.replay;draw=detail.redraw;
  const wt=data.wrong_turn;
  for(const [id,rate,n] of [['branch-win',wt.winners_rate,wt.winners_n],['branch-loss',wt.losers_rate,wt.losers_n]]) {
   document.getElementById(id).textContent=Math.round(rate*100)+'% solved · '+n+' runs';
  }
 },{once:true});
 window.checkAgentReplayOverlay=(ctx,points,ix)=>{
  if (!visible || !data) {renderOriginal?.(ctx,points,ix);return;}
  const wt=data.wrong_turn, a=points[ix.get(wt.wrong_turn_state)];
  if (!a) return;
  ctx.save();ctx.lineCap='round';
  for (const [dest,color] of [[wt.winners_next_state,'#b1b3ea'],[wt.losers_next_state,'#d69af2']]) {
   const b=points[ix.get(dest)];
   if (!b) continue;
   ctx.strokeStyle=color;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();
   ctx.fillStyle=color;ctx.beginPath();ctx.arc(b[0],b[1],9,0,Math.PI*2);ctx.fill();
  }
  ctx.fillStyle='#eaeaf7';ctx.beginPath();ctx.arc(a[0],a[1],7,0,Math.PI*2);ctx.fill();
  ctx.restore();
 };
})();
