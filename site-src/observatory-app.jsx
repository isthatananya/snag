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
const labels=['01 / Raw actions','02 / Shared state','03 / Branch outcomes'];
const current=()=>Math.max(0,stages.findIndex(el=>el.getAttribute('aria-selected')==='true'));
const view=new IntersectionObserver(entries=>{if(!entries.some(e=>e.isIntersecting))return;view.disconnect();boot();});
view.observe(mount);
function boot(){
 let renderer; const surface=document.createElement('canvas');
 try {const context=surface.getContext('webgl2'); renderer=context ? new T.WebGLRenderer({canvas:surface,context,alpha:true,antialias:true,powerPreference:'low-power'}) : new SVGRenderer();} catch {renderer=new SVGRenderer();}
 const scene=new T.Scene(), group=new T.Group();
 const camera=new T.PerspectiveCamera(33,1,.1,100);camera.position.set(0,0,10);
 scene.add(group);
 const points=[[-3,0,0],[-2,0,.4],[-1.1,0,-.15],[0,0,.35],[1.45,.7,-.35],[2.9,1.12,-.65],[1.45,-.65,.1],[2.9,-1.05,.4]].map(a=>new T.Vector3(...a));
 const edges=[[0,1],[1,2],[2,3],[3,4],[4,5],[3,6],[6,7]].map(([a,b])=>{
  const material=new T.LineBasicMaterial({color:0xa185d1,transparent:true});
  group.add(new T.Line(new T.BufferGeometry().setFromPoints([points[a],points[b]]),material));return material;
 });
 const palette=[0xa5a5f7,0xa5a5f7,0xa5a5f7,0xe3c5ff,0xb0a7fa,0xb0a7fa,0xc088ee,0xc088ee];
 const meshes=points.map((position,i)=>{
  const material=new T.MeshBasicMaterial({color:palette[i],transparent:true});
  const mesh=new T.Mesh(new T.IcosahedronGeometry(i===3?.20:.12,0),material);
  mesh.position.copy(position);group.add(mesh);return mesh;
 });
 const pulses=Array.from({length:3},()=>{const m=new T.Mesh(new T.SphereGeometry(.044,8,8),new T.MeshBasicMaterial({color:0xf1dfff}));group.add(m);return m;});
 const guide=new T.GridHelper(10,20,0x614781,0x3b2d51);guide.position.y=-1.55;guide.material.transparent=true;guide.material.opacity=.45;group.add(guide);
 renderer.domElement.classList.add('ob-rendered');mount.append(renderer.domElement);mount.classList.add('ob-live');
 renderer.domElement.addEventListener('webglcontextlost',()=>mount.classList.remove('ob-live'));
 let active=current(),visible=false,frame=0;
 function draw(now){
  const t=reduced.matches?0:now*.001;
  group.rotation.y=-.16+Math.sin(t*.5)*.15;
  group.rotation.x=.10+Math.sin(t*.36)*.08;
  edges.forEach((m,i)=>m.opacity=i<(active===0?3:active===1?5:7)?.87:.22);
  meshes.forEach((m,i)=>{m.material.opacity=i<=(active===0?2:active===1?3:7)?1:.38;m.scale.setScalar(i===active+1?1.3:1)});
  pulses.forEach((m,i)=>{m.visible=!reduced.matches && (i===0||active===2);const path=i===0?[0,1,2,3]:i===1?[3,4,5]:[3,6,7];const progress=((t*.81+i*.7)%(path.length-1));const j=Math.floor(progress);m.position.copy(points[path[j]]).lerp(points[path[j+1]],progress-j);});
  if(liveNodes.length){
   group.updateMatrixWorld(true);camera.updateMatrixWorld(true);
   const v=new T.Vector3();[0,3,5].forEach((index,j)=>{
    v.copy(points[index]);group.localToWorld(v);v.project(camera);
    liveNodes[j].style.setProperty('--ob-x',((v.x+1)*50).toFixed(3)+'%');
    liveNodes[j].style.setProperty('--ob-y',((1-v.y)*50).toFixed(3)+'%');
   });
  }
  renderer.render(scene,camera);
 }
 function tick(t){draw(t);frame=requestAnimationFrame(tick);}
 function sync(){cancelAnimationFrame(frame);draw(performance.now());if(visible&&!reduced.matches&&!document.hidden)frame=requestAnimationFrame(tick);}
 function resize(){const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.position.z=camera.aspect<2?12:10;camera.updateProjectionMatrix();renderer.setPixelRatio?.(Math.min(devicePixelRatio||1,1.5));renderer.setSize(w,h,false);draw(performance.now());}
 new ResizeObserver(resize).observe(mount);
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(mount);
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 const stageObserver=new MutationObserver(()=>{active=current();stageLabel.textContent=labels[active];draw(performance.now());});
 stages.forEach(el=>stageObserver.observe(el,{attributes:true,attributeFilter:['aria-selected']}));
 resize();
}
