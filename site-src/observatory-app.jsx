import React from 'react';
import { createRoot } from 'react-dom/client';
import Button from '@mui/material/Button';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import * as T from 'three';
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js';

const button = document.querySelector('#chapter-compare');
const anchor = document.querySelector('#hero-sample');
const host = document.createElement('span');
host.className = 'ob-mui-host';
button.before(host);
const theme = createTheme({palette:{mode:'dark',primary:{main:'#d9bbff'}},typography:{fontFamily:'Manrope Variable, system-ui, sans-serif',button:{textTransform:'none',fontWeight:700}},shape:{borderRadius:10}});
function Actions(){
 const [open, set] = React.useState(button.getAttribute('aria-expanded')==='true');
 React.useEffect(()=>{
  const observer=new MutationObserver(()=>set(button.getAttribute('aria-expanded')==='true'));
  observer.observe(button,{attributes:true,attributeFilter:['aria-expanded']});
  button.classList.add('ob-enhanced');anchor.classList.add('ob-enhanced');
  return ()=>{observer.disconnect();button.classList.remove('ob-enhanced');anchor.classList.remove('ob-enhanced')};
 },[]);
 return <ThemeProvider theme={theme}><Button variant="outlined" aria-expanded={open} aria-controls="branch-details" onClick={()=>button.click()}>{open?'Close comparison':'Compare paths'}</Button><Button component="a" href="#tool" onClick={ev=>{ev.preventDefault();anchor.click()}}>Open full trace ↗</Button></ThemeProvider>
}
createRoot(host).render(<Actions/>);

const mount=document.getElementById('ob-3d');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const liveNodes=[...document.querySelectorAll('.ob-node-controls button')];
const stages=[...document.querySelectorAll('.pf-stage-list [role=tab]')],stageLabel=document.querySelector('#ob-stage');
const labels=['01 / File read','02 / State mapped','03 / Accepted branch','04 / Rejected branch'];
const current=()=>Math.max(0,stages.findIndex(el=>el.getAttribute('aria-selected')==='true'));
new MutationObserver(()=>{const i=current();stageLabel.textContent=labels[i];mount.dataset.route=i;}).observe(document.querySelector('.pf-stage-list'),{subtree:true,attributes:true,attributeFilter:['aria-selected']});
let renderer;
try {renderer=new SVGRenderer();} catch {}
if(renderer){
 const scene=new T.Scene();
 const camera=new T.OrthographicCamera(0,500,180,0,0.1,100);camera.position.z=10;
 const vec=(x,y)=>new T.Vector3(x,180-y,0);
 const paths=[
  new T.CubicBezierCurve3(vec(54,90),vec(100,90),vec(175,90),vec(225,90)),
  new T.CubicBezierCurve3(vec(225,90),vec(310,90),vec(307,42),vec(447,42)),
  new T.CubicBezierCurve3(vec(225,90),vec(310,90),vec(307,139),vec(447,139))
 ];
 const lines=paths.map((path,i)=>{
  const material=new T.LineBasicMaterial({color:[0xdbc0ff,0xb5adff,0xe6a3fc][i],transparent:true,linewidth:2.5});
  scene.add(new T.Line(new T.BufferGeometry().setFromPoints(path.getPoints(36)),material));return material;
 });
 const pulse=new T.Mesh(new T.CircleGeometry(3.7,12),new T.MeshBasicMaterial({color:0xf9e6ff}));scene.add(pulse);
 renderer.domElement.classList.add('ob-rendered');mount.append(renderer.domElement);mount.classList.add('ob-live');
 let id=0,visible=false;
 function draw(t){const state=current();lines.forEach((m,i)=>m.opacity=(i===0||(state===i+1))?1:.38);
 pulse.visible=!reduced.matches;const path=paths[state<2?0:state-1];pulse.position.copy(path.getPoint((t%3000)/3000));renderer.render(scene,camera);}
 function loop(t){draw(t);id=requestAnimationFrame(loop);}
 function sync(){cancelAnimationFrame(id);draw(performance.now());if(visible&&!reduced.matches&&!document.hidden)id=requestAnimationFrame(loop);}
 new ResizeObserver(()=>{renderer.setSize(mount.clientWidth||500,mount.clientHeight||180);sync();}).observe(mount);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(mount);
 new MutationObserver(sync).observe(document.querySelector('.pf-stage-list'),{subtree:true,attributes:true,attributeFilter:['aria-selected']});
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
}
