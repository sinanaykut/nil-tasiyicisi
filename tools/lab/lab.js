'use strict';
const $=s=>document.querySelector(s), T=THREE, pi=Math.PI;
async function start(){
 const canvas=$('canvas'), r=new T.WebGLRenderer({canvas,antialias:true});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.035,110);
 const hemi=new T.HemisphereLight(0xfff4dd,0xb8836d,.83),sun=new T.DirectionalLight(0xffe4b7,1);
 scene.add(hemi,sun);scene.fog=new T.FogExp2(0xf5c691,.031);
 sun.position.set(-6,10,5);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:10,bottom:-10,near:.1,far:35});
 sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;
 r.shadowMap.type=T.PCFSoftShadowMap;
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 const detail=group(scene),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,16,12);
 const mats=new Map(),cylinders=new Map();
 function mesh(g,geo,c,x,y,z,a=1,b=1,d=1){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.86,side:T.DoubleSide}));
  const m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.castShadow=m.receiveShadow=true;g.add(m);return m
 }
 const box=(g,...args)=>mesh(g,cube,...args),oval=(g,...args)=>mesh(g,sphere,...args);
 function pillar(g,c,x,y,z,w,h,t=1){
  if(!cylinders.has(t))cylinders.set(t,new T.CylinderGeometry(t,1,1,18));
  return mesh(g,cylinders.get(t),c,x,y,z,w,h,w)
 }
 const sand=0xe8b872,stone=0xe9be84,red=0xa93822,blue=0x126873,gold=0xffb43a,wood=0x74391f,linen=0xffedae;
 let seed=128;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 box(scene,sand,0,-.42,-9,60,.84,21);
 for(let i=0;i<13;i++)oval(scene,0xca8146,rand()*46-23,0,-17-rand()*6,6,1+rand()*4,5);
 for(let i=-12;i<=12;i++)box(detail,stone,i,-.23,1.5,.98,.55,.48);
 // Raised pylon gateway with a painted cornice.
 const temple=group(scene,2,0,-6);
 for(const sign of [-1,1]){
  const x=sign*2.12;
  pillar(temple,stone,x,2.35,0,2.18,4.7,.8).geometry=new T.CylinderGeometry(.8,1,1,4,1,false,pi/4);
  for(const [y,c,h] of [[4.69,blue,.18],[4.83,gold,.09],[4.99,stone,.25]])box(temple,c,x,y,0,2.85,h,2.85);
  for(let j=-1;j<=1;j++)box(temple,red,x+j*.6,3,1.39,.23,1.62,.08);
  for(let j=0;j<3;j++){
   const u=sign*(1.32+j*1.15);
   pillar(temple,stone,u,1.53,2.1,.3,3,.8);
   pillar(temple,blue,u,2.93,2.1,.25,.46,1.6);
   for(let y of [.24,2.64,3.16])pillar(temple,gold,u,y,2.1,.34,.1)
  }
 }
 box(temple,wood,0,1.7,0,1.5,3.4,.4);
 box(temple,stone,0,3.43,2.1,8.6,.45,1.1);
 box(temple,blue,0,3.45,2.66,8.6,.19,.03);
 oval(temple,gold,0,3.45,2.72,.32,.32,.065);
 const market=group(scene,-3.5,0,-2);
 box(market,0xc27c45,0,1.36,-1,4.8,2.72,2.2);
 box(market,stone,0,2.75,-1,5,.22,2.5);
 for(let x of [-1.9,0,1.9])pillar(market,wood,x,1.15,1.3,.057,2.3);
 for(let i=0;i<13;i++){
  const x=(i-6)*.37,c=i%2?linen:red;
  box(market,c,x,2.43,.62,.37,.065,1.95).rotation.x=.27;
  box(market,c,x,2.06,1.55,.37,.26,.07)
 }
 box(market,wood,0,.36,.96,4,.72,.74);
 for(let i=0;i<5;i++){
  let x=i*.77-1.54;
  pillar(market,0xbc7741,x,.82,1,.26,.22,1.34);
  for(let j=0;j<9;j++)oval(detail,[gold,red,0x82953d][i%3],x-3.5+rand()*.42-.21,.96+rand()*.09,-1+rand()*.32-.16,.087,.09,.087)
 }
 for(const [x,z,h] of [[-6,0,4.8],[-2,-4,5],[5,-1,4.1],[6,-2,5.3],[-8,-5,5]]){
  pillar(scene,wood,x,h/2,z,.19,h,.56);
  for(let i=0;i<13;i++){
   const frond=group(scene,x,h,z);frond.rotation.y=i*2.4;
   const leaf=oval(frond,i%2?0x417239:0x719144,.88,0,0,1.16,.085,.23);
   leaf.rotation.z=rand()*.9-.55
  }
 }
 // Pack donkey facing the quay.
 const donkey=group(scene,2.5,0,.25),coat=0x896753;
 oval(donkey,coat,0,.91,0,.78,.38,.31);
 for(let x of [-.48,.48])for(let z of [-.17,.17]){
  pillar(donkey,coat,x,.42,z,.08,.82,1.22);
  pillar(donkey,0x362821,x,.07,z,.09,.14)
 }
 oval(donkey,coat,-.58,1.2,0,.2,.54,.22).rotation.z=.52;
 oval(donkey,coat,-.9,1.54,0,.35,.24,.22);
 oval(donkey,0xe6c79e,-1.14,1.42,0,.2,.16,.2);
 for(let sign of [-1,1]){
  oval(donkey,coat,-.76,1.86,.11*sign,.073,.26,.066).rotation.z=-.27;
  oval(donkey,0x211916,-.96,1.6,.21*sign,.046,.046,.03);
  box(donkey,red,.07,1.19,.245*sign,.8,.25,.21);
  box(donkey,0xc99554,.07,.97,.36*sign,.61,.45,.21);
  box(donkey,wood,.07,.99,.36*sign,.08,.48,.24)
 }
 const water=mesh(scene,new T.PlaneGeometry(70,35,120,40),0x158790,0,-.22,19);
 water.rotation.x=-pi/2;water.castShadow=false;
 const clock={value:0};
 water.material.onBeforeCompile=shader=>{
  shader.uniforms.time=clock;
  shader.vertexShader='uniform float time; varying float wave;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   wave=sin(position.x*2.+position.y*4.+time)*.45+sin(position.y*8.-time*1.3)*.55;
   transformed.z+=wave*.048;`);
  shader.fragmentShader='varying float wave;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   diffuseColor.rgb += vec3(.24,.28,.24)*smoothstep(.57,1.,wave)+wave*.07;`)
 };
 const ship=group(scene,4.1,0,4.2);
 for(let i=-12;i<=12;i++){
  const u=i/12;
  box(ship,wood,i*.22,.09+u**4*.57,0,.235,.52,1.42-u*u*1.23);
  box(ship,gold,i*.22,.34+u**4*.57,0,.235,.065,1.46-u*u*1.23)
 }
 pillar(ship,wood,0,1.95,0,.054,3.4);
 for(let y of [1.22,3.36])box(ship,wood,0,y,0,3.3,.066,.07);
 const sail=new T.PlaneGeometry(2.88,2.1,20,12),verts=sail.attributes.position;
 for(let i=0;i<verts.count;i++)verts.setZ(i,.39*Math.cos(verts.getY(i)*1.49));
 sail.computeVertexNormals();
 mesh(ship,sail,linen,0,2.28,0);
 oval(ship,red,0,2.28,.4,.38,.38,.04);
 for(let x of [-1.8,1.8])pillar(ship,0x994d31,x,.66,0,.2,.5,.67);
 if(!await CH33.load())throw Error('Karakterler yüklenemedi. Güncel Chrome veya Safari kullan.');
 const rig=CH33._dbg,bi=CH33.kit.bi;
 const actors=['hapu','paneb'].map((key,i)=>{
  const g=rig.instance(key),s=g.userData.c33;
  g.position.set(i?.65:-.64,0,.8);g.rotation.y=i?-.32:.32;
  scene.add(g);s.mesh.castShadow=true;
  return {s,head:s.bones[bi.head].scale.x}
 });
 const tex=document.createElement('canvas');tex.width=tex.height=128;
 const ctx=tex.getContext('2d');ctx.fillStyle='#eee4cd';ctx.fillRect(0,0,128,128);
 for(let i=0;i<4600;i++){ctx.fillStyle=rand()>.5?'#94633255':'#ffffff88';ctx.fillRect(rand()*128,rand()*128,2,1)}
 const grain=new T.CanvasTexture(tex);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(3,3);
 const defaults={view:0,angle:16,zoom:100,light:85,palette:0,shadows:1,quality:1,texture:1,
 width0:100,width1:100,eyes0:100,eyes1:100,mood0:0,mood1:0};
 const cfg={...defaults},key='nil.lab.v1';
 try{const old=JSON.parse(localStorage.getItem(key));for(let k in defaults)if(Number.isFinite(old?.[k]))cfg[k]=old[k]}catch{}
 const views=['İskele','Hapu','Paneb','Gemi','Tapınak'],moods=Object.keys(rig.MOODS);
 let tour=null;
 function stop(){tour=null;$('#tour').textContent='▶ Kamera turu'}
 function apply(){
  sun.intensity=cfg.light/85;
  const [sky,light,tint]=[[0x95cddd,0xffedcc,0x158790],[0xf2b378,0xff9159,0x426f80],[0x455679,0x91afef,0x204662]][cfg.palette];
  scene.background=new T.Color(sky);scene.fog.color.set(sky);sun.color.set(light);
  hemi.intensity=cfg.palette===2?.44:.88;water.material.color.set(tint);
  rig.townMats().U.uLit.value.set(light).multiplyScalar(cfg.light/85);
  detail.visible=!!cfg.quality;
  for(let c of [stone,sand,wood,linen]){
   const m=mats.get(c),map=cfg.texture?grain:null;
   if(m.map!==map){m.map=map;m.needsUpdate=true}
  }
  r.shadowMap.enabled=!!cfg.shadows;
  if(r.shadowMap.enabled)r.shadowMap.needsUpdate=true;
  actors.forEach(({s,head},i)=>{
   s.bones[bi.head].scale.x=head*cfg['width'+i]/100;
   for(let j of [bi.eyeL,bi.eyeR])s.bones[j].scale.setScalar(cfg['eyes'+i]/100);
   s.face.mood=moods[cfg['mood'+i]]
  });
  resize()
 }
 function resize(){
  const w=canvas.clientWidth,h=canvas.clientHeight;
  cam.aspect=w/h;cam.updateProjectionMatrix();
  const scale=Math.min(devicePixelRatio,cfg.quality?1.65:1,Math.sqrt((cfg.quality?1200000:360000)/(w*h)));
  if(r.getPixelRatio()!==scale)r.setPixelRatio(scale);
  if(canvas.width!==Math.floor(w*scale)||canvas.height!==Math.floor(h*scale))r.setSize(w,h,false)
 }
 new ResizeObserver(resize).observe(canvas);
 function panel(){
  $('nav').innerHTML=views.map((v,i)=>'<button class="'+(i===cfg.view?'active':'')+'">'+v+'</button>').join('');
  $('nav').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{stop();cfg.view=i;panel()});
  const section=$('section');section.replaceChildren();
  function title(t){let el=document.createElement('h2');el.textContent=t;section.append(el)}
  function control(k,t,a,b){
   const select=Array.isArray(a),label=document.createElement('label');
   label.textContent=t;section.append(label);
   let el=document.createElement(select?'select':'input'),value=document.createElement('output');
   if(select){a.forEach((v,i)=>el.add(new Option(v,i)));label.append(el)}
   else{el.type='range';el.min=a;el.max=b;label.append(value);section.append(el)}
   el.id=k;el.setAttribute('aria-label',t);el.value=value.textContent=cfg[k];
   el.oninput=()=>{stop();cfg[k]=+el.value;value.textContent=el.value;apply()}
  }
  let i=cfg.view-1;
  if(i===0||i===1){
   title('Yüz oranları');
   control('width'+i,'Yüz genişliği',80,120);control('eyes'+i,'Göz boyutu',75,125);
   control('mood'+i,'İfade',moods.map(m=>({neutral:'Sakin',happy:'Mutlu',angry:'Öfkeli',sad:'Üzgün',surprised:'Şaşkın',thinking:'Düşünceli',sly:'Kurnaz'})[m]))
  }
  title('Kamera');control('angle','Açı (°)',-75,75);control('zoom','Yakınlık (%)',65,155);
  title('Atmosfer');control('palette','Palet',['Öğle','Gün batımı','Alacakaranlık']);control('light','Işık',30,130);
  title('Çizim');control('quality','Detay',['Ekonomik','Yüksek']);control('shadows','Gölgeler',['Kapalı','Yumuşak']);control('texture','Malzeme',['Düz','Dokulu'])
 }
 $('#save').onclick=()=>{try{localStorage.setItem(key,JSON.stringify(cfg));$('#status').textContent='Ayarlar bu tarayıcıya kaydedildi.'}catch{$('#status').textContent='Kayıt engellendi. JSON indir seçeneğini kullan.'}};
 $('#reset').onclick=()=>{stop();Object.assign(cfg,defaults);panel();apply();$('#status').textContent='Varsayılanlar yüklendi. Kalıcı olması için kaydet.'};
 $('#export').onclick=()=>{const a=document.createElement('a');a.download='nil-lab.json';a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify(cfg,null,2));a.click()};
 $('#tour').onclick=()=>{if(tour!==null)return stop();tour=performance.now();$('#tour').textContent='■ Durdur'};
 let drag;
 canvas.onpointerdown=e=>{stop();drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onlostpointercapture=()=>drag=null;
 canvas.onpointermove=e=>{if(drag==null)return;cfg.angle=Math.round(T.MathUtils.clamp(cfg.angle+(drag-e.clientX)*.42,-75,75));drag=e.clientX;$('#angle').value=cfg.angle;$('#angle').previousSibling.querySelector('output').textContent=cfg.angle};
 panel();apply();
 const shots=[[0,1,0,16,.38],[-.64,1.48,.8,1.08,.07],[.65,1.46,.8,1.08,.07],[4.1,1.6,4.2,8,.19],[2,2,-5,12,.25]];
 let last=0,count=0,since=0;
 function frame(now){
  requestAnimationFrame(frame);
  if(document.hidden||now-last<32)return;
  const t=now*.001,dt=Math.min(.08,(now-last)*.001);last=now;
  clock.value=t;ship.position.y=.035*Math.sin(t*1.7);ship.rotation.z=.018*Math.sin(t);
  for(const {s} of actors){rig.pose(s,dt);rig.face(s,dt,t)}
  let [x,y,z,d,pitch]=shots[cfg.view],angle=cfg.angle*pi/180;
  if(tour!==null){
   const f=Math.min(1,(now-tour)/9000),u=f*f*(3-2*f);
   x=4.1*(1-u);y=1.6-.6*u;z=4.2-4.2*u;d=8+8*u;pitch=.17+.21*u;angle=-.62+u*.97;
   if(f>=1){stop();cfg.view=0;cfg.angle=20;panel()}
  }
  d*=Math.max(1,.96/cam.aspect)*100/cfg.zoom;
  cam.position.set(x+d*Math.sin(angle),y+pitch*d,z+d*Math.cos(angle));cam.lookAt(x,y,z);
  r.render(scene,cam);count++;
  if(now-since>700){$('#readout').textContent=Math.round(count*1000/(now-since))+' FPS · '+r.info.render.triangles.toLocaleString('tr-TR')+' üçgen';count=0;since=now}
 }
 requestAnimationFrame(frame)
}
start().catch(e=>{$('#readout').textContent='3B görünüm açılamadı. '+e.message;console.error(e)})
