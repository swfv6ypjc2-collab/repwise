(()=>{
const bin=Uint8Array.from(atob(window.BODY),c=>c.charCodeAt(0)).buffer,[nv,nf]=new Uint32Array(bin,0,2);
const pos=new Int16Array(bin,8,nv*3),nor=new Int8Array(bin,8+nv*6,nv*3),lab=new Uint8Array(bin,8+nv*9,nv),idx=new Uint32Array(bin,Math.ceil((8+nv*10)/4)*4,nf*3);
const IDS=window.BODY_IDS,col=new Float32Array(nv*3),NAME={chest:'Chest',front_delts:'Front delts',side_delts:'Side delts',rear_delts:'Rear delts',traps:'Trapezius',biceps:'Biceps',triceps:'Triceps',forearms:'Forearms',abs:'Abs',obliques:'Obliques',quads:'Quads',calves_front:'Shins',mid_back:'Mid back',lats:'Lats',lower_back:'Lower back',glutes:'Glutes',hamstrings:'Hamstrings',calves_back:'Calves'};
const BASE={chest:48,front_delts:40,side_delts:40,rear_delts:40,traps:48,biceps:36,triceps:36,forearms:36,abs:28,obliques:28,quads:60,calves_front:30,mid_back:48,lats:48,lower_back:48,glutes:54,hamstrings:60,calves_back:30};
function regions(s){const n=s.ex.toLowerCase();
if(/rear delt|face pull/.test(n))return['rear_delts'];if(/lateral raise/.test(n))return['side_delts'];if(/shoulder press/.test(n))return['front_delts','side_delts'];
if(/romanian|deadlift/.test(n))return['hamstrings','glutes','lower_back'];if(/pulldown|pull up/.test(n))return['lats'];if(/row/.test(n))return['mid_back','lats'];
return{Chest:['chest'],Shoulders:['front_delts','side_delts'],Triceps:['triceps'],Back:['lats','mid_back'], 'Upper Back':['traps','mid_back'],Lats:['lats'],Biceps:['biceps'],Quads:['quads'],Hamstrings:['hamstrings'],Glutes:['glutes'],Calves:['calves_back'],Abs:['abs'],Forearms:['forearms'],Erectors:['lower_back'],Obliques:['obliques'],Trapezius:['traps'],'Rotator Cuff':['rear_delts','front_delts']}[s.m]||[]}
let data={past:[]},sel=null,yaw=0,goal=0,info;
function stat(id){const hits=data.past.map(w=>({w,s:w.sets.filter(s=>regions(s).includes(id))})).filter(x=>x.s.length);if(!hits.length)return null;
hits.sort((a,b)=>new Date(b.w.date)-new Date(a.w.date));let left=0,p=100;for(const{w,s}of hits){const load=s.reduce((a,x)=>{const r=x.rir===''||x.rir==null?2:+x.rir;return a+(r<1?1.35:r<2?1.15:r<3?1:.8)*(+x.reps>=15?1.15:1)},0),need=Math.max(18,Math.min(96,BASE[id]*(.5+load/12))),l=need-(Date.now()-new Date(w.date))/36e5;if(l>left){left=l;p=Math.max(0,Math.round((1-l/need)*100))}}
return{hits,p,h:Math.ceil(left)}}
const cv=document.createElement('canvas');cv.style.cssText='width:100%;height:420px;display:block';cv.tabIndex=0;cv.setAttribute('role','group');cv.setAttribute('aria-label','Interactive 3D anatomical model. Select a muscle to inspect recovery.');
const gl=cv.getContext('webgl',{antialias:true,preserveDrawingBuffer:true});
const ok=gl&&gl.getExtension('OES_element_index_uint');let prog,cbuf;
if(ok){const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};prog=gl.createProgram();
gl.attachShader(prog,sh(35633,'attribute vec3 p,n,c;uniform float a,x;varying vec3 vn,vc;void main(){float C=cos(a),S=sin(a);mat3 r=mat3(C,0.,-S,0.,1.,0.,S,0.,C);vec3 q=r*p;vn=r*n;vc=c;gl_Position=vec4(q.x*x,q.y*1.02,-q.z*.5,1.);}'));
gl.attachShader(prog,sh(35632,'precision mediump float;varying vec3 vn,vc;void main(){vec3 n=normalize(vn);vec3 light=normalize(vec3(.38,.62,.78));float diffuse=max(dot(n,light),0.);float fill=max(dot(n,normalize(vec3(-.55,.12,.5))),0.);float rim=pow(1.-abs(n.z),2.6);float shade=.34+.58*diffuse+.13*fill;vec3 edge=vec3(.16,.13,.25)*rim;vec3 color=vc*shade+edge;color=pow(max(color,vec3(0.0)),vec3(.94));gl_FragColor=vec4(color,1.);}'));
gl.linkProgram(prog);gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);gl.clearColor(.035,.035,.055,1);
const buf=(name,arr,type,norm,size=3)=>{const b=gl.createBuffer();gl.bindBuffer(34962,b);gl.bufferData(34962,arr,35044);const l=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,type,norm,0,0);return b};
buf('p',Float32Array.from(pos,v=>v/32000),5126,false);buf('n',nor,5120,true);cbuf=buf('c',col,5126,false);
gl.bindBuffer(34963,gl.createBuffer());gl.bufferData(34963,idx,35044)}
const sideOf=v=>pos[v*3]<0?'R':'L';
function paint(){const tone=IDS.map(id=>{const s=id&&stat(id);return!id?[.66,.66,.68]:!s?[.42,.42,.46]:s.p>=100?[.13,.77,.37]:s.p>=50?[.96,.62,.04]:[.94,.27,.27]});
for(let v=0;v<nv;v++){const t=sel&&sel.id===IDS[lab[v]]&&sel.side===sideOf(v)?[.55,.36,.96]:tone[lab[v]];col.set(t,v*3)}
gl.bindBuffer(34962,cbuf);gl.bufferData(34962,col,35044)}
function render(){if(!ok||!cv.clientWidth)return;const r=Math.min(2,window.devicePixelRatio||1),w=Math.round(cv.clientWidth*r),h=Math.round(cv.clientHeight*r);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,cv.width,cv.height);gl.clear(16640);gl.uniform1f(gl.getUniformLocation(prog,'a'),yaw);gl.uniform1f(gl.getUniformLocation(prog,'x'),1.02*cv.height/cv.width);gl.drawElements(4,nf*3,5125,0)}
function turn(){const d=goal-yaw;if(matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(d)<.02){yaw=goal;render();return}yaw+=d*.2;render();requestAnimationFrame(turn)}
cv.onclick=e=>{const b=cv.getBoundingClientRect(),X=(e.clientX-b.left)/b.width*2-1,Y=1-(e.clientY-b.top)/b.height*2,C=Math.cos(yaw),S=Math.sin(yaw),sx=1.02*b.height/b.width;
const P=v=>{const x=pos[v*3]/32000,z=pos[v*3+2]/32000;return[(C*x+S*z)*sx,pos[v*3+1]/32000*1.02,C*z-S*x]};let best=-9,hit=-1;
for(let i=0;i<nf*3;i+=3){const a=P(idx[i]),c=P(idx[i+1]),d=P(idx[i+2]),den=(c[1]-d[1])*(a[0]-d[0])+(d[0]-c[0])*(a[1]-d[1]);if(!den)continue;const u=((c[1]-d[1])*(X-d[0])+(d[0]-c[0])*(Y-d[1]))/den,w=((d[1]-a[1])*(X-d[0])+(a[0]-d[0])*(Y-d[1]))/den;if(u<0||w<0||u+w>1)continue;const z=u*a[2]+w*c[2]+(1-u-w)*d[2];if(z>best){best=z;hit=idx[i]}}
sel=hit>=0&&lab[hit]?{id:IDS[lab[hit]],side:sideOf(hit)}:null;paint();render();panel()};
function panel(){if(!sel){info.innerHTML='<p class="m">Tap a muscle. Green: ready. Amber: recovering. Red: needs rest. Grey: no data.</p>';return}
const s=stat(sel.id),title=`<b>${sel.side==='L'?'Left':'Right'} ${NAME[sel.id].toLowerCase()}</b>`;if(!s){info.innerHTML=title+'<p class="m">No data yet.</p>';return}
const wk=s.hits.filter(h=>Date.now()-new Date(h.w.date)<6048e5),ws=wk.flatMap(h=>h.s),last=s.hits[0];
const row=(a,b)=>`<div class="f m"><span>${a}</span><span>${b}</span></div>`,ex={};last.s.forEach(x=>(ex[x.ex]=ex[x.ex]||[]).push(`${x.wt}×${x.reps}`));
let extra='';if(sel.id==='chest'&&ws.length){const up=ws.filter(x=>/incline/i.test(x.ex)).length;extra=row('Upper chest sets (estimate)',up)+row('Mid and lower (estimate)',ws.length-up)}
info.innerHTML=title+row('Recovery estimate',s.p>=100?'Ready':`${s.p}%, about ${s.h}h left`)+row('Last trained',new Date(last.w.date).toLocaleDateString())+row('Sets, last 7 days',ws.length)+row('Volume, last 7 days',ws.reduce((a,x)=>{const u=typeof units!=='undefined'?units:(x.unit||'kg'),from=x.unit||u,v=+x.wt||0;return a+(from===u?v:u==='kg'?v*.45359237:v/ .45359237)*(+x.reps||0)},0).toLocaleString()+' '+(typeof units!=='undefined'?units:'kg'))+row('Sessions, last 30 days',s.hits.filter(h=>Date.now()-new Date(h.w.date)<2592e6).length)+row('Training frequency',`${s.hits.filter(h=>Date.now()-new Date(h.w.date)<2592e6).length} sessions / 30 days`)+extra+Object.entries(ex).map(([n,v])=>row(n.replace(/[<>&]/g,''),v.join(', '))).join('')}
window.A3D={mount(el,d){data=d;if(!ok){el.innerHTML='<p class="m">This device can’t show the 3D body.</p>';return}
el.innerHTML='<div class="seg" role="group" aria-label="Anatomy view"><button type="button" data-v="0" aria-pressed="true">Front</button><button type="button" data-v="1" aria-pressed="false">Back</button></div>';info=document.createElement('div');info.className='muscle-detail';info.setAttribute('aria-live','polite');info.setAttribute('aria-atomic','true');el.append(cv,info);
const mark=()=>el.querySelectorAll('[data-v]').forEach(b=>{const active=(goal?'1':'0')===b.dataset.v;b.className=active?'on':'';b.setAttribute('aria-pressed',String(active))});
el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{goal=+b.dataset.v*Math.PI;mark();turn()});mark();paint();panel();render();if(window.ResizeObserver){const ro=new ResizeObserver(()=>render());ro.observe(el);el._anatomyResizeObserver=ro}}};
})();
