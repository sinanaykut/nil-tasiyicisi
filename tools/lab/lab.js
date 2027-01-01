'use strict';
// The existing game worker caches every navigation under index.html. Refresh
// that entry with the game after a controlled visit to the Pages trial.
if(navigator.serviceWorker?.controller && location.pathname.includes('/lab/')){
 window.addEventListener('load',()=>fetch('../index.html').catch(()=>{}),{once:true});
}
const $=s=>document.querySelector(s), T=THREE, pi=Math.PI;
async function start(){
 const canvas=$('canvas'), r=new T.WebGLRenderer({canvas,antialias:true});
 r.outputEncoding=T.sRGBEncoding;
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.035,110);
 const hemi=new T.HemisphereLight(0xfff4dd,0xb8836d,.83),sun=new T.DirectionalLight(0xffe4b7,1);
 scene.add(hemi,sun);scene.fog=new T.FogExp2(0xf5c691,.021);
 sun.position.set(-9,7,4);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-11,right:11,top:10,bottom:-10,near:.1,far:35});
 sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025;
 r.shadowMap.type=T.PCFSoftShadowMap;
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 const detail=group(scene),cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,14,10);
 const mats=new Map(),cylinders=new Map();
 function mesh(g,geo,c,x,y,z,a=1,b=1,d=1){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.86,side:T.DoubleSide}));
  const m=new T.Mesh(geo,mats.get(c));m.position.set(x,y,z);m.scale.set(a,b,d);m.castShadow=m.receiveShadow=true;g.add(m);return m
 }
 const box=(g,...args)=>mesh(g,cube,...args),oval=(g,...args)=>mesh(g,sphere,...args);
 function pillar(g,c,x,y,z,w,h,t=1){
  if(!cylinders.has(t))cylinders.set(t,new T.CylinderGeometry(t,1,1,18));
  return mesh(g,cylinders.get(t),c,x,y,z,w,h,w)
 }
 const sand=0xd6a263,stone=0xd8a873,red=0xa93822,blue=0x126873,gold=0xe6a63e,wood=0x74391f,linen=0xf4dfba;
 let seed=128;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 box(scene,sand,0,-.42,-9,60,.84,21);
 for(let i=0;i<13;i++)oval(scene,0xca8146,rand()*46-23,0,-17-rand()*6,6,1+rand()*4,5);
 for(let i=-12;i<=12;i++)box(detail,stone,i,-.23,1.5,.98,.55,.48);
 // Raised pylon gateway with a painted cornice.
 // A repeated wing motif ties the painted lintel to the sail.
 function wings(parent,y,z,scale){
  const g=group(parent,0,y,z);g.scale.setScalar(scale);
  oval(g,red,0,0,.035,.21,.21,.045);
  for(let sign of [-1,1]){
   for(let j=0;j<10;j++){
    const x=.22+j*.079;
    oval(g,j%2?blue:0x22475a,sign*x,.14*x,.01,.053,.16-.082*x,.017).rotation.z=-sign*.48
   }
   cord(g,gold,.026,[sign*.15,.14,.045],[sign*.53,.21,.045],[sign*.99,.23,.045])
  }
 }
 const temple=group(scene,2,0,-6);
 for(const sign of [-1,1]){
  const x=sign*2.12;
  pillar(temple,stone,x,2.35,0,2.18,4.7,.8).geometry=new T.CylinderGeometry(.8,1,1,4,1,false,pi/4);
  for(const [y,c,h] of [[4.69,blue,.18],[4.83,gold,.09],[4.99,stone,.25]])box(temple,c,x,y,0,2.85,h,2.85);
  for(let j=-1;j<=1;j++)box(temple,red,x+j*.6,3,1.39,.23,1.62,.08);
  for(let j=0;j<3;j++){
   const u=sign*(1.32+j*1.15);
   pillar(temple,stone,u,1.53,2.1,.3,3,.8);
   pillar(temple,stone,u,.123,2.1,.408,.246,.85);
   for(let y of [.34,.46,2.44,2.55])pillar(temple,y===.46?red:blue,u,y,2.1,y<1?.31:.26,.056);
   for(let k=0;k<7;k++){
    const a=(k-3)*.41;
    oval(temple,blue,u+.284*Math.sin(a),.72,2.1+.284*Math.cos(a),.036,.21,.036)
   }
   pillar(temple,blue,u,2.93,2.1,.25,.46,1.6);
   for(let y of [.24,2.64,3.16])pillar(temple,gold,u,y,2.1,.34,.1)
  }
 }
 box(temple,wood,0,1.7,0,1.5,3.4,.4);
 box(temple,stone,0,3.43,2.1,8.6,.45,1.1);
 box(temple,blue,0,3.45,2.66,8.6,.19,.03);
 wings(temple,3.41,2.71,1.5);
 for(const side of [-1,1]){
  for(let j=0;j<5;j++){
   const x=side*(1.06+.52*j);
   box(temple,blue,x,4.05,1.299,.035,.88,.035).rotation.x=-.065;
   for(let k=0;k<3;k++){
    const y=3.8+.26*k,z=1.56-y*.065;
    box(temple,wood,x+.22,y,z,.26,.022,.03);
    oval(temple,k===1?blue:red,x+.22,y+.094,z,.095,.055,.022);
    box(temple,gold,x+.22,y+.094,z+.019,.032,.174,.013)
   }
  }
 }
 for(let j=0;j<3;j++)box(temple,stone,0,.045+j*.09,1.71-j*.36,1.91,.09,1.55);
 const market=group(scene,-3.5,0,-2);
 box(market,0xc27c45,0,1.36,-1,4.8,2.72,2.2);
 box(market,stone,0,2.75,-1,5,.22,2.5);
 for(let x of [-1.9,0,1.9])pillar(market,wood,x,1.15,1.3,.057,2.3);
 for(let i=0;i<13;i++){
  const x=(i-6)*.37,c=i%2?linen:red;
  const cloth=new T.PlaneGeometry(.37,1,6,16),v=cloth.attributes.position;
  for(let j=0;j<v.count;j++){
   const t=.5-v.getY(j),fold=Math.cos(v.getX(j)*17);
   v.setY(j,2.69-.55*t-.155*Math.sin(pi*t)+.022*fold);
   v.setZ(j,-.31+t*1.86)
  }
  cloth.computeVertexNormals();mesh(market,cloth,c,x,0,0);
  oval(market,c,x,2.05,1.55,.197,.164,.037)
 }
 box(market,wood,0,.36,.96,4,.72,.74);
 for(let i=0;i<5;i++){
  let x=i*.77-1.54;
  pillar(market,0xbc7741,x,.82,1,.26,.22,1.34);
  for(let j=0;j<9;j++)oval(detail,[gold,red,0x82953d][i%3],x-3.5+rand()*.42-.21,.96+rand()*.09,-1+rand()*.32-.16,.087,.09,.087)
 }
 for(const [x,z,h] of [[-6,0,4.8],[-2,-4,5],[7,-1,4.1],[8,-2,5.3],[-8,-5,5]]){
  pillar(scene,wood,x,h/2,z,.19,h,.56);
  for(let i=0;i<13;i++){
   const frond=group(scene,x,h,z);frond.rotation.y=i*2.4;
   const leaf=new T.PlaneGeometry(1,1,18,2),v=leaf.attributes.position;
   const rise=.37+rand()*.92,len=1.42+rand()*.81;
   for(let j=0;j<v.count;j++){
    const u=v.getX(j)+.5,b=v.getY(j);
    v.setXYZ(j,len*u,2*rise*u-1.93*u*u-.18*Math.abs(b),b*Math.sin(pi*u)*(.42+.18*(j%2)))
   }
   leaf.computeVertexNormals();mesh(frond,leaf,i%2?0x346341:0x78924c,0,0,0)
  }
 }
 // Pack donkey facing the quay.
 const donkey=group(scene,-3.48,0,.55),coat=0x896753;
 donkey.rotation.y=pi-.22;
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
  shader.vertexShader='uniform float time; varying vec2 river;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
   vec3 transformed=position;
   river=position.xy; float wave=sin(position.x*2.+position.y*4.+time)*.45+sin(position.y*8.-time*1.3)*.55;
   transformed.z+=wave*.048;`);
  shader.fragmentShader='uniform float time; varying vec2 river;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   float a=river.y*44.+sin(river.x*3.+time)*2.+time;
   float b=sin(a*.37+river.x*2.)+sin(a*.77-time*2.)*.55+sin(a*1.7)*.27;
   diffuseColor.rgb *= .87+.19*b;
   diffuseColor.rgb += vec3(.78,.65,.41)*smoothstep(1.31,1.8,b);
   diffuseColor.rgb *= .55+.45*smoothstep(0.,2.,17.3-river.y);`)
 };
 const ship=group(scene,4.1,0,4.2);
 // Continuous curved strakes, with a narrow painted rail.
 function plank(y0,y1,w0,w1,c){
  const geo=new T.PlaneGeometry(1,1,48,1),v=geo.attributes.position;
  for(let j=0;j<v.count;j++){
   const u=v.getX(j)*2,f=v.getY(j)>.0;
   v.setXYZ(j,u*2.85,(f?y1:y0)+u**4*.69,(f?w1:w0)*(1-u*u))
  }
  geo.computeVertexNormals();mesh(ship,geo,c,0,0,0)
 }
 plank(.315,.315,-.71,.71,0xca8b54);
 for(let side of [-1,1]){
  for(let j=0;j<5;j++)plank(-.3+j*.112,-.188+j*.112,side*(.41+j*.06),side*(.47+j*.06),j%2?wood:0x90472b);
  plank(.26,.34,side*.71,side*.73,blue);
  plank(.34,.39,side*.73,side*.74,gold);
  cord(ship,wood,.015,[side*2.66,.9,0],[side*1.72,1.77,-.07],[0,3.59,0]);
  cord(ship,wood,.014,[side*2.32,.7,0],[side*1.65,2.1,.04],[side*1.57,3.36,0])
 }
 pillar(ship,wood,0,1.95,0,.054,3.4);
 for(let y of [1.22,3.36])box(ship,wood,0,y,0,3.3,.066,.07);
 const sail=new T.PlaneGeometry(2.88,2.1,20,12),verts=sail.attributes.position;
 for(let i=0;i<verts.count;i++)verts.setZ(i,.39*Math.cos(verts.getY(i)*1.49));
 sail.computeVertexNormals();
 mesh(ship,sail,linen,0,2.28,0);
 wings(ship,2.32,.392,1.18);
 for(let y of [1.35,3.2]){
  box(ship,red,0,y,.105,2.88,.073,.022);
  box(ship,gold,0,y+.064,.105+(y<2?.037:-.037),2.88,.028,.023)
 }
 for(let x of [-1.8,1.8]){
  const jar=group(ship,x,.41,0);
  form(jar,0xad5534,[[0,.11,.11],[.28,.19,.19],[.41,.15,.15],[.47,.077,.077],[.55,.077,.077]]);
  pillar(jar,wood,0,.55,0,.091,.034);
  pillar(jar,gold,0,.31,0,.186,.034)
 }
 // Combine repeated pieces in their parent's coordinates before adding animated faces.
 function batch(parent){
  parent.updateWorldMatrix(true,true);
  const inv=parent.matrixWorld.clone().invert(),sets=new Map();
  parent.traverse(m=>{
   if(!m.isMesh)return;
   const id=m.geometry.id+'-'+m.material.id;
   if(!sets.has(id))sets.set(id,[]);
   sets.get(id).push(m)
  });
  for(const list of sets.values()){
   if(list.length<3)continue;
   const first=list[0],draw=new T.InstancedMesh(first.geometry,first.material,list.length);
   draw.castShadow=draw.receiveShadow=true;
   list.forEach((m,j)=>{
    draw.setMatrixAt(j,new T.Matrix4().multiplyMatrices(inv,m.matrixWorld));
    m.parent.remove(m)
   });
   parent.add(draw)
  }
 }
 for(const part of [temple,market,ship,donkey,detail])batch(part);
 // Horizontal sections [height, half-width, depth, forward offset].
 function form(parent,color,rows,pleats=0){
  const n=pleats?80:40,pos=[],idx=[];
  rows.forEach(([y,w,d,z=0],j)=>{
   for(let i=0;i<n;i++){
    const a=2*pi*i/n,k=1+pleats*Math.cos(16*a+j*.2);
    pos.push(w*Math.sin(a)*k,y,z+d*Math.cos(a)*k);
    const b=j*n+i,c=j*n+(i+1)%n;
    if(j)idx.push(b-n,c-n,b,b,c-n,c)
   }
  });
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();
  return mesh(parent,geo,color,0,0,0)
 }
 function cord(parent,color,r,...points){
  const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  return mesh(parent,new T.TubeGeometry(path,16,r,6,false),color,0,0,0)
 }
 // Sculpt a continuous face from horizontal sections and local relief.
 function sculpt(head,skin,i){
  const profile=new T.CatmullRomCurve3([
   [-.181,.001,.008,.079],[-.17,.055,.071,.055],[-.135,i?.119:.092,.117,.025],
   [-.082,i?.145:.124,.141,.009],[-.033,.149,.152,0],[.014,.15,.15,0],
   [.07,.15,.148,0],[.141,.123,.12,0],[.19,.001,.001,0]
  ].map(([y,x,z,offset])=>Object.assign(new T.Vector3(x,y,z),{offset})));
  const geo=new T.PlaneGeometry(1,1,88,48),v=geo.attributes.position,colors=[];
  const bell=(x,y)=>Math.exp(-x*x-y*y);
  const base=new T.Color(skin).convertSRGBToLinear();
  for(let j=0;j<v.count;j++){
   const a=v.getX(j)*2*pi,t=v.getY(j)+.5,p=profile.getPoint(t);
   const k=t*(profile.points.length-1),n=Math.min(Math.floor(k),profile.points.length-2);
   const offset=T.MathUtils.lerp(profile.points[n].offset,profile.points[n+1].offset,k-n);
   const x=p.x*Math.sin(a),y=p.y,u=Math.abs(x),front=Math.max(0,Math.cos(a));
   const cheek=bell((u-.083)/.04,(y+.046)/.034);
   const socket=bell((u-.064)/.037,y/.023);
   const nose=.018*bell(x/.019,(y+.015)/.055)+(i?.03:.026)*bell(x/.023,(y+.047)/.021);
   const wing=bell((u-.022)/.012,(y+.053)/.011);
   const relief=nose+.017*wing+.013*cheek-.009*socket+.01*bell((u-.06)/.052,(y-.032)/.015)
    +.009*bell(x/.056,(y+.098)/.03)+.012*bell(x/.04,(y+.15)/.02);
   v.setXYZ(j,x,y,offset+p.z*Math.cos(a)+front*relief);
   const shade=1-front*(.37*socket+.24*bell(x/.029,(y+.066)/.009)+.23*bell(x/.04,(y+.122)/.01));
   const c=base.clone().multiplyScalar(shade);
   c.r+=.06*cheek*front;
   if(i){
    const beard=T.MathUtils.smoothstep(-y+.65*u,.127,.188);
    c.lerp(new T.Color(.028,.012,.014),beard*.88)
   }
   colors.push(c.r,c.g,c.b)
  }
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
  const face=mesh(head,geo,skin,0,0,0);
  face.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.72});
  for(const s of [-1,1])oval(head,0x54231e,s*.017,-.058,.167,.006,.003,.003)
 }
 function lips(head,i){
  const g=group(head,0,-.099,.157);
  const parts=[0,1,2].map(j=>mesh(g,new T.PlaneGeometry(1,1,24,4),[0x40151a,i?0x71352b:0x8f3231,i?0x9c5141:0xc45b50][j],0,0,0));
  return mood=>{
   const lift=[.002,.016,-.007,-.012,0,0,.008][mood];
   const opening=[.001,.005,.002,.001,.015,.001,.002][mood];
   parts.forEach(({geometry},j)=>{
    const v=geometry.attributes.position,uv=geometry.attributes.uv;
    for(let k=0;k<v.count;k++){
     const u=2*uv.getX(k)-1,t=uv.getY(k),f=1-u*u;
     const y=lift*u*u+(mood===6?.009:mood===5?-.006:0)*u;
     const h=j===0?(2*t-1)*opening:j===1?opening+t*(.01-.004*Math.exp(-40*u*u)):-opening-(1-t)*.011;
     v.setXYZ(k,u*(mood===4?.023:.045),y+f*h,.005-.011*u*u+f*(j?.006*Math.sin(pi*t):0))
    }
    v.needsUpdate=true;geometry.computeVertexNormals()
   })
  }
 }
 const moods=['neutral','happy','angry','sad','surprised','thinking','sly'];
 const actors=[0,1].map(i=>{
  const person=group(scene,i?.65:-.64,0,.8),skin=i?0x994e30:0xb36542;
  const hair=i?0x231721:0x211b25,dress=i?linen:0x195068,trim=i?red:blue;
  person.rotation.y=i?-.13:.21;
  // The waist is the pivot. Keep the belt, skirt and feet in world space.
  const waist=group(person,0,.94),upper=group(waist,0,-.94),arms=[],legs=[];
  const head=group(upper,0,1.54,0),eyes=[];
  const roots=group(head,0,.09),locks=group(roots,0,-.09);
  const hem=group(person,0,.94),cloth=group(hem,0,-.94);
  sculpt(head,skin,i);
  if(i){
   const wrap=group(head);
   wrap.rotation.z=-.08;
   form(wrap,linen,[[.051,.157,.162],[.074,.175,.172],[.123,.175,.173],[.167,.153,.15],[.207,.103,.103],[.218,0,0]],.008);
   for(let j=0;j<3;j++){
    const fold=group(wrap);
    fold.rotation.z=.026-j*.018;
    const y=.069+j*.029;
    form(fold,j===0?red:0xd5b083,[[y,.181,.182],[y+.012,.184,.184],[y+.022,.18,.182]])
   }
   form(wrap,gold,[[.067,.186,.186],[.072,.186,.186]]);
  }else{
  form(head,hair,[[.076,.158,.161],[.112,.156,.155],[.166,.131,.13],[.201,.086,.087],[.214,0,0]],.012);
  form(head,trim,[[.064,.16,.164],[.096,.16,.165]]);
  form(head,gold,[[.09,.161,.166],[.099,.161,.166]]);
  oval(head,gold,0,.08,.166,.023,.03,.009);
  oval(head,blue,0,.08,.174,.013,.019,.005);
  }
  for(const s of [-1,1]){
   if(!i){
    for(let j=0;j<7;j++){
     const a=1.01+j*.32,x=s*Math.sin(a),z=Math.cos(a);
     cord(locks,hair,.032,[x*.119,.091,z*.115],[x*.147,-.003,z*.146],[x*.172,-.211+.012*Math.cos(j*2),z*.17]);
     oval(locks,gold,x*.17,-.184+.009*Math.cos(j*2),z*.168,.035,.008,.035);
     if(j<3)cord(locks,0x392632,.004,[x*.14,.067,z*.141],[x*.179,-.03,z*.179],[x*.199,-.175,z*.196])
    }
   }
   oval(head,skin,.148*s,-.024,0,.028,.051,.028);
   oval(head,gold,.168*s,-.081,.023,.013,.031,.014);
   const eye=group(head,.064*s,.001,.133);
   eye.rotation.y=s*.39;
   oval(eye,0x301921,0,0,0,.042,.017,.009);
   oval(eye,0xffeac6,0,-.002,.002,.035,.013,.009);
   oval(eye,0x63351c,-s*.003,0,.011,.013,.013,.004);
   oval(eye,hair,-s*.003,0,.014,.008,.009,.003);
   oval(eye,0xfff9db,-.007,.005,.016,.0035,.0035,.002);
   cord(eye,hair,.003,[0,.016,.005],[.034*s,.008,.001],[.059*s,.014,-.01]);
   const brow=group(head,.064*s,.033,.147);
   brow.rotation.y=s*.4;
   cord(brow,hair,i?.008:.005,[-.038*s,0,-.004],[.007*s,.01,.002],[.042*s,0,-.009]);
   eyes.push({eye,brow,s});
   const shoulder=group(upper,.201*s,1.18,0),elbow=group(shoulder,0,-.28,0);
   const wrist=group(elbow,0,-.247,0);
   const sleeve=i?skin:dress;
   oval(shoulder,sleeve,0,-.035,0,.066,.092,.073);
   pillar(shoulder,sleeve,0,-.15,0,.045,.26,1.37);
   pillar(shoulder,gold,0,-.212,0,.054,.022);
   oval(elbow,skin,0,0,0,.045,.049,.046);
   pillar(elbow,skin,0,-.122,0,.031,.25,1.43);
   pillar(elbow,gold,0,-.222,0,.039,.034);
   oval(wrist,skin,0,-.05,0,.035,.075,.046);
   oval(wrist,skin,-.024*s,-.04,.035,.017,.036,.017);
   arms.push({shoulder,elbow,wrist,s});
   const hip=group(person,.082*s,hipHeight),knee=group(hip,0,-limb);
   const ankle=group(knee,0,-limb);
   pillar(hip,skin,0,-limb/2,0,.054,limb,1.16);
   oval(knee,skin,0,0,0,.055,.063,.058);
   pillar(knee,skin,0,-limb/2,0,.036,limb,1.51);
   oval(ankle,wood,0,.032-ankleHeight,.045,.063,.032,.13);
   oval(ankle,skin,0,.063-ankleHeight,.048,.058,.04,.117);
   legs.push({hip,knee,ankle,s})
  }
  const mouth=lips(head,i);
  pillar(upper,skin,0,1.344,0,.088,.23);
  form(upper,i?skin:dress,[[.8,.166,.123],[.96,.15,.11],[1.17,.209,.14],[1.212,.24,.112],[1.25,.186,.103],[1.31,.086,.084]]);
  const rows=[[.46,.233,.175],[.733,.197,.145],[.943,.155,.116]];
  if(!i)rows.unshift([.148,.242,.186]);
  const skirt=form(cloth,dress,rows,.025);
  const rest=skirt.geometry.attributes.position.clone();
  function drape(walking){
   const pos=skirt.geometry.attributes.position;
   if(!walking&&skirt.userData.resting)return;
   skirt.userData.resting=!walking;
   for(let j=0;j<pos.count;j++){
    const x=rest.getX(j),y=rest.getY(j),z=rest.getZ(j);
    let depth=z;
    if(walking&&y<.9){
     const leg=legs[x<0?0:1];
     const kneeZ=-limb*Math.sin(leg.hip.rotation.x);
     const ankleZ=kneeZ-limb*Math.sin(leg.hip.rotation.x+leg.knee.rotation.x);
     const reach=y<.3?ankleZ:kneeZ;
     const weight=y>.6?.42:1;
     depth+=weight*(reach*.5+Math.sign(z)*Math.abs(reach)*.4)*Math.min(1,Math.abs(z)*9);
     if(y<.3)depth+=.045
    }
    pos.setZ(j,depth)
   }
   pos.needsUpdate=true;skirt.geometry.computeVertexNormals()
  }
  pillar(person,trim,0,.937,0,.177,.085).scale.z=.14;
  box(person,gold,0,.937,.144,.085,.069,.014);
  // Drape the collar over the shoulders and inlay alternating stone tiles.
  const bands=i?[gold,0x203b49,red,gold]:[gold,blue,gold,0x153f59,blue,gold];
  const collar=group(upper);
  bands.forEach((color,j)=>{
   const geo=new T.PlaneGeometry(1,1,96,4),v=geo.attributes.position,colors=[];
   for(let k=0;k<v.count;k++){
    const a=v.getX(k)*pi*2,u=.5-v.getY(k),t=(j+u)/bands.length;
    const front=Math.max(0,Math.cos(a)),edge=Math.sin(u*pi)*.003;
    const width=.101+t*(i?.09:.118)+.014*Math.sin(t*pi)+edge;
    v.setXYZ(k,width*Math.sin(a),1.32-t*.072-front**2*(.024+t*(i?.069:.119))+edge,
     (.11+.071*Math.sin(t*pi*.62)+edge)*Math.cos(a));
    const tile=(k%97)%4;
    const c=new T.Color(color!==gold&&(tile===0)?gold:color).convertSRGBToLinear();
    colors.push(c.r,c.g,c.b)
   }
   geo.computeVertexNormals();geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   const band=mesh(collar,geo,color,0,0,0);
   band.material=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.38,metalness:.22})
  });
  const pendant=i?1.14:1.097;
  oval(upper,gold,0,pendant,.178,.029,.038,.011);
  oval(upper,i?red:blue,0,pendant,.188,.019,.026,.008);
  return {legs,drape,person,head,eyes,mouth,waist,arms,roots,hem}
 });
 const studio=new T.Scene(),back=document.createElement('canvas');
 back.width=back.height=384;
 const paint=back.getContext('2d'),fade=paint.createRadialGradient(145,148,12,192,192,266);
 fade.addColorStop(0,'#437477');fade.addColorStop(.62,'#183a44');fade.addColorStop(1,'#091922');
 paint.fillStyle=fade;paint.fillRect(0,0,384,384);
 studio.background=new T.CanvasTexture(back);studio.background.encoding=T.sRGBEncoding;
 const keyLight=new T.DirectionalLight(0xffe8c7,1.1),rim=new T.DirectionalLight(0xffbe69,1.65);
 keyLight.position.set(-4,5,5);rim.position.set(3,2,-4);
 keyLight.castShadow=true;
 Object.assign(keyLight.shadow.camera,{left:-.55,right:.55,top:.55,bottom:-.55,near:5,far:11});
 keyLight.shadow.normalBias=.002;
 studio.add(keyLight,keyLight.target,rim,new T.HemisphereLight(0xffefdf,0xad8795,.53));
 // Moving paving marks give the fixed camera a ground-speed reference.
 const track=group(studio),paving=document.createElement('canvas');
 paving.width=paving.height=128;
 const brush=paving.getContext('2d');
 brush.fillStyle='#28434a';brush.fillRect(0,0,128,128);
 brush.fillStyle='#547075';brush.fillRect(0,0,128,2);
 const pavingMap=new T.CanvasTexture(paving);
 pavingMap.encoding=T.sRGBEncoding;pavingMap.wrapT=T.RepeatWrapping;
 pavingMap.repeat.y=8;
 const floor=new T.Mesh(new T.PlaneGeometry(1.25,stride*4),
  new T.MeshStandardMaterial({map:pavingMap,roughness:1}));
 floor.rotation.x=-pi/2;floor.receiveShadow=true;track.add(floor);
 const tex=document.createElement('canvas');tex.width=tex.height=128;
 const ctx=tex.getContext('2d');ctx.fillStyle='#eee4cd';ctx.fillRect(0,0,128,128);
 for(let i=0;i<4600;i++){ctx.fillStyle=rand()>.5?'#94633225':'#ffffff88';ctx.fillRect(rand()*128,rand()*128,2,1)}
 const grain=new T.CanvasTexture(tex);grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(5,5);
 const defaults={view:0,angle:16,zoom:100,light:85,palette:0,shadows:1,quality:1,texture:1,
 full:0,motion0:1,motion1:1,width0:100,width1:100,eyes0:100,eyes1:100,mood0:0,mood1:0};
 const cfg={...defaults},key='nil.lab.v1';
 try{const old=JSON.parse(localStorage.getItem(key));for(let k in defaults)if(Number.isFinite(old?.[k]))cfg[k]=old[k]}catch{}
 const views=['İskele','Hapu','Paneb','Gemi','Tapınak'];
 let tour=null;
 function stop(){tour=null;$('#tour').textContent='▶ Kamera turu'}
 function apply(){
  sun.intensity=cfg.light/94;
  const [sky,light,tint]=[[0x99c7d0,0xffedcc,0x146578],[0xf2b378,0xff9159,0x426f80],[0x455679,0x91afef,0x204662]][cfg.palette];
  scene.background=new T.Color(sky);scene.fog.color.set(cfg.palette===0?0xffd4a1:sky);sun.color.set(light);
  hemi.intensity=cfg.palette===2?.31:.66;water.material.color.set(tint).convertSRGBToLinear();
  detail.visible=!!cfg.quality;
  for(let c of [stone,sand,wood,linen]){
   const m=mats.get(c),map=cfg.texture?grain:null;
   if(m.map!==map){m.map=map;m.needsUpdate=true}
  }
  r.shadowMap.enabled=!!cfg.shadows;
  if(r.shadowMap.enabled)r.shadowMap.needsUpdate=true;
  actors.forEach(({head,eyes,mouth},i)=>{
   head.scale.x=cfg['width'+i]/100;
   const mood=cfg['mood'+i];
   mouth(mood);
   for(const {eye,brow,s} of eyes){
    eye.scale.setScalar(cfg['eyes'+i]/100);
    eye.userData.openness=[.94,.78,.71,.84,1.18,.8,.85+s*.14][mood];
    brow.position.y=[.033,.04,.026,.035,.048,.035+s*.009,.033-s*.008][mood];
    brow.rotation.z=s*[0,.05,.32,-.29,0,.07,.19][mood]
   }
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
   el.oninput=()=>{stop();cfg[k]=+el.value;value.textContent=el.value;
    if(k.startsWith('motion')&&cfg[k]===3){cfg.full=1;$('#full').value='1'}
    apply()}
  }
  let i=cfg.view-1;
  if(i===0||i===1){
   title('Karakter');
   control('full','Kadraj',['Portre','Boy']);
   control('motion'+i,'Hareket',['Sabit','Bekleme','Anlatma','Yürüme']);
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
 const shots=[[.68,1.36,0,18,.31],[-.64,1.485,.8,1.01,.07],[.65,1.485,.8,1.01,.07],[4.1,1.6,4.2,9,.19],[2,2,-5,12,.25]];
 let last=0,count=0,since=0;
 function frame(now){
  requestAnimationFrame(frame);
  if(document.hidden||now-last<32)return;
  const t=now*.001;last=now;
  clock.value=t;ship.position.y=.035*Math.sin(t*1.7);ship.rotation.z=.018*Math.sin(t);
  track.visible=false;
  actors.forEach(({person,legs,drape,head,eyes,waist,arms,roots,hem},i)=>{
   const selected=cfg['motion'+i];
   const walking=selected===3&&cfg.view===i+1&&tour===null;
   const mode=selected===3&&!walking?1:selected,phase=t*(i?1.52:1.74)+i*2;
   const cycle=t*(i?.87:.96),swing=walking?Math.cos(2*pi*cycle):0;
   for(const {hip,knee,ankle,s} of legs){
    const pose=walking?gait(cycle,s):null;
    person.position.y=pose?.bob??0;
    hip.rotation.x=pose?.hip??0;
    knee.rotation.x=pose?.knee??0;
    ankle.rotation.x=pose?.ankle??0;
    // Resting legs reach the same ankle height without bending.
    hip.scale.y=walking?1:(hipHeight-ankleHeight)/(2*limb);
    ankle.scale.y=1/hip.scale.y
   }
   if(walking&&cfg.full){
    track.visible=true;track.position.set(person.position.x,0,person.position.z);
    track.rotation.y=person.rotation.y;
    pavingMap.offset.y=-(cycle*2%1)
   }
   drape(walking);
   const breath=mode?Math.sin(phase):0;
   const gesture=mode===2?(.5-.5*Math.cos(phase))**2:0;
   waist.rotation.y=.09*swing+.032*breath+(i?1:-1)*.105*gesture;
   waist.rotation.x=.012*breath+.045*gesture;
   waist.scale.y=1+.013*breath;
   // A short phase lag lets the hair and loose fabric settle behind the torso.
   roots.rotation.z=mode?.025*Math.sin(phase-.48):0;
   roots.rotation.x=mode?-.018*Math.cos(t+i-.22):0;
   hem.rotation.y=mode?.025*Math.sin(phase-.64)+(i?1:-1)*.036*gesture:0;
   for(const {shoulder,elbow,wrist,s} of arms){
    const lift=s===(i?-1:1)?gesture:gesture*.19;
    shoulder.rotation.z=s*(.165+.019*breath+.24*lift);
    shoulder.rotation.x=-.046-.029*breath-.43*lift-.32*s*swing;
    elbow.rotation.x=-.18-.039*breath-1.13*lift;
    wrist.rotation.z=-s*.22*lift;
    wrist.rotation.y=s*lift*.68
   }
   head.rotation.y=mode?.075*Math.sin(t*.8+i):0;
   head.rotation.x=mode?.023*Math.cos(t+i)+.046*gesture:0;
   const blink=mode?Math.min(1,Math.abs((t+i*1.7)%4-2)*13):1;
   for(const {eye} of eyes)eye.scale.y=eye.scale.x*eye.userData.openness*(.06+.94*blink)
  });
  let [x,y,z,d,pitch]=shots[cfg.view],angle=cfg.angle*pi/180;
  if(cfg.full&&actors[cfg.view-1]){y=.9;d=2.85;pitch=.04}
  if(tour!==null){
   const f=Math.min(1,(now-tour)/9000),u=f*f*(3-2*f);
   x=4.1-3.42*u;y=1.6-.24*u;z=4.2-4.2*u;d=9+9*u;pitch=.19+.12*u;angle=-.62+u*.90;
   if(f>=1){stop();cfg.view=0;cfg.angle=16;panel()}
  }
  d*=Math.max(1,(cfg.view===0||tour!==null?1.12:1)/cam.aspect)*100/cfg.zoom;
  cam.position.set(x+d*Math.sin(angle),y+pitch*d,z+d*Math.cos(angle));cam.lookAt(x,y,z);
  const portrait=tour===null&&actors[cfg.view-1];
  for(const actor of actors){
   const parent=actor===portrait?studio:scene;
   if(actor.person.parent!==parent)parent.add(actor.person)
  }
  if(portrait){
   const span=cfg.full?1.22:.55,shadow=keyLight.shadow.camera;
   if(shadow.right!==span){
    Object.assign(shadow,{left:-span,right:span,top:span,bottom:-span});
    shadow.updateProjectionMatrix()
   }
   keyLight.target.position.set(x,y,z);keyLight.position.set(x-4,y+5,z+5);
   keyLight.color.copy(sun.color);keyLight.intensity=sun.intensity*1.27
  }
  r.render(portrait?studio:scene,cam);count++;
  if(now-since>700){$('#readout').textContent=Math.round(count*1000/(now-since))+' FPS · '+r.info.render.triangles.toLocaleString('tr-TR')+' üçgen';count=0;since=now}
 }
 requestAnimationFrame(frame)
}
start().catch(e=>{$('#readout').textContent='3B görünüm açılamadı. '+e.message;console.error(e)})
