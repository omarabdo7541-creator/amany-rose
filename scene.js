let seed=142;
function seeded(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646;}
const L=["I love you Amany", "بحبك Amany", "Te amo Amany", "Je t’aime Amany", "Ti amo Amany", "Eu te amo Amany", "Ich liebe dich Amany", "Ik hou van je Amany", "Jag älskar dig Amany", "Jeg elsker deg Amany", "Jeg elsker dig Amany", "Rakastan sinua Amany", "Ég elska þig Amany", "Eg elski teg Amany", "Kocham cię Amany", "Miluji tě Amany", "Ľúbim ťa Amany", "Ljubim te Amany", "Volim te Amany", "Volim te Amany", "Волим те Amany", "Те сакам Amany", "Обичам те Amany", "Te iubesc Amany", "Szeretlek Amany", "Σ’ αγαπώ Amany", "Të dua Amany", "Ma armastan sind Amany", "Es mīlu tevi Amany", "Aš tave myliu Amany", "Tá grá agam duit Amany", "Tha gaol agam ort Amany", "Rwy’n dy garu di Amany", "Me az kar Amany", "Maite zaitut Amany", "T’estimo Amany", "Quérote Amany", "Ti amu Amany", "Inħobbok Amany", "Ech hunn dech gär Amany", "Ik hâld fan dy Amany", "Te amo Amany", "Я тебя люблю Amany", "Я тебе кохаю Amany", "Я цябе кахаю Amany", "Ես քեզ սիրում եմ Amany", "მე შენ მიყვარხარ Amany", "Seni seviyorum Amany", "Mən səni sevirəm Amany", "دوستت دارم Amany", "אני אוהבת אותך Amany", "Ez ji te hez dikim Amany", "איך האָב דיך ליב Amany", "Мен сені жақсы көремін Amany", "Мен сени сүйөм Amany", "Men seni sevaman Amany", "Ман туро дӯст медорам Amany", "Мин сине яратам Amany", "Би чамд хайртай Amany", "मैं तुमसे प्यार करता हूँ Amany", "میں تم سے محبت کرتا ہوں Amany", "আমি তোমাকে ভালোবাসি Amany", "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ Amany", "હું તને પ્રેમ કરું છું Amany", "माझं तुझ्यावर प्रेम आहे Amany", "म तिमीलाई माया गर्छु Amany", "මම ඔයාට ආදරෙයි Amany", "நான் உன்னை காதலிக்கிறேன் Amany", "నేను నిన్ను ప్రేమిస్తున్నాను Amany", "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ Amany", "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു Amany", "ମୁଁ ତୁମକୁ ଭଲ ପାଏ Amany", "त्वयि स्निह्यामि Amany", "我爱你 Amany", "我愛你 Amany", "我愛你 Amany", "愛してる Amany", "사랑해 Amany", "Anh yêu em Amany", "ฉันรักคุณ Amany", "ຂ້ອຍຮັກເຈົ້າ Amany", "ខ្ញុំស្រឡាញ់អ្នក Amany", "မင်းကိုချစ်တယ် Amany", "Aku cinta kamu Amany", "Saya cintakan awak Amany", "Mahal kita Amany", "Gihigugma tika Amany", "Ay-ayaten ka Amany", "Kuv hlub koj Amany", "Aku tresna karo kowe Amany", "Ek is lief vir jou Amany", "Nakupenda Amany", "Ngiyakuthanda Amany", "Ndiyakuthanda Amany", "Ndinokuda Amany", "Waan ku jeclahay Amany", "እወድሻለሁ Amany", "Ina son ki Amany", "Mo nífẹ̀ẹ́ rẹ Amany", "A hụrụ m gị n’anya Amany", "Me dɔ wo Amany", "Nalingi yo Amany", "Ndagukunda Amany", "Ndagukunda Amany", "Ndimakukonda Amany", "Nkwagala Amany", "Kea u rata Amany", "Ke a go rata Amany", "Tiako ianao Amany", "Sin jaalladha Amany", "Dama la bëgg Amany", "Mwen renmen w Amany", "Qanta munani Amany", "Rohayhu Amany", "ᎬᎨᏳᎯ Amany", "Ayóó anííníshní Amany", "Nimitztlazohtla Amany", "Asavakkit Amany", "Aloha wau iā ʻoe Amany", "Kei te aroha au ki a koe Amany", "Ou te alofa ia te oe Amany", "’Oku ou ’ofa atu kiate koe Amany", "Au domoni iko Amany", "Ua here vau ia oe Amany", "Mi amas vin Amany", "Io te ama Amany", "Mi do prami Amany", "Löfob oli Amany", "'); Amany"];
const FONT="'Segoe UI','Noto Sans',Tahoma,sans-serif",N=24,U=18,V=16,PI=Math.PI;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2,rnd=(a,b)=>a+seeded()*(b-a);
const cv=document.getElementById("c"),nEl=document.getElementById("n");
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true,powerPreference:"high-performance"});
R.setClearColor(0,0);R.setPixelRatio(Math.min(devicePixelRatio||1,2));
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(38,1,.1,80);
scene.add(new THREE.HemisphereLight(0xffc4e2,0x1a0010,.65));
const dl=new THREE.DirectionalLight(0xffe0f0,1.05);dl.position.set(3,6,5);scene.add(dl);
const pl=new THREE.PointLight(0xff3d8b,1.4,14);pl.position.set(0,2.5,2.5);scene.add(pl);

/* textures: dense lines of "I love you" in many languages */
function tex(c0,c1,c2,tc,seed){
  const S=1024,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d");
  const gr=x.createLinearGradient(0,0,0,S);gr.addColorStop(0,c0);gr.addColorStop(.45,c1);gr.addColorStop(1,c2);
  x.fillStyle=gr;x.fillRect(0,0,S,S);
  x.translate(0,S);x.rotate(-PI/2);x.font="600 13px "+FONT;x.textBaseline="middle";
  const lh=14;
  for(let r=0;r*lh<S;r++){
    let s="";for(let i=0;s.length<260;i++)s+=L[(i+r*3+seed*11)%L.length]+"   ";
    x.fillStyle=tc+(.55+.4*((r*7+seed)%5)/4)+")";x.fillText(s,-rnd(0,200),r*lh+7);
  }
  const t=new THREE.CanvasTexture(c);t.anisotropy=Math.min(8,R.capabilities.getMaxAnisotropy());return t;
}
const PT=[tex("#f9b4da","#c9378a","#4b0a36","rgba(255,225,242,",0),tex("#f5a2d0","#d2428f","#56103e","rgba(255,220,240,",1),tex("#fbbddd","#bd2f80","#43082f","rgba(255,230,245,",2)];
const GT=tex("#6fcf93","#2c8a54","#0f4228","rgba(205,255,220,",3);

/* sheet geometry with a (U+1)x(V+1) grid */
function sheet(){
  const g=new THREE.BufferGeometry(),uv=[],idx=[];
  for(let j=0;j<=V;j++)for(let i=0;i<=U;i++)uv.push(i/U,j/V);
  for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+1,c=a+U+1,d=c+1;idx.push(a,c,b,b,c,d);}
  g.setAttribute("position",new THREE.BufferAttribute(new Float32Array((U+1)*(V+1)*3),3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);return g;
}
const tp=v=>v<=.7?.25+.75*Math.sin(v/.7*PI/2):Math.sqrt(Math.max(0,1-Math.pow((v-.7)/.3,2)));
function curve(t,o){
  const a0=.04+.1*(1-t)+o*(.18+Math.pow(1-t,1.2)-.1*(1-t)),cu=.12+o*(.23+.5*(1-t)-.12+.12),ds=(1.1-.5*t)/V;
  let rho=.06+.2*(1-t),y=0;const rr=[rho],yy=[0];
  for(let j=1;j<=V;j++){const v=j/V,al=a0+cu*v*v;rho+=Math.sin(al)*ds;y+=Math.cos(al)*ds;rr.push(rho);yy.push(y);}
  return[rr,yy];
}
const petals=[];
for(let k=0;k<N;k++){const t=k/(N-1);petals.push({k,t,phi:k*2.4,span:2.1+.7*(1-t),g:sheet(),yb:-.18*(1-t)});}
function fillPetal(p,o){
  const [rr,yy]=curve(p.t,o),a=p.g.attributes.position.array;let n=0;
  for(let j=0;j<=V;j++){const v=j/V,w=tp(v);
    for(let i=0;i<=U;i++){
      const u=-1+2*i/U,ph=p.phi+u*w*p.span/2,
        rho=rr[j]*(1+.06*v*v*Math.sin(u*3.2+p.k*1.7)*(1-p.t*.6))+.07*u*u*w*v*o;
      a[n++]=rho*Math.cos(ph);a[n++]=yy[j]+p.yb+.06*u*u*v*o;a[n++]=rho*Math.sin(ph);
    }}
  p.g.attributes.position.needsUpdate=true;p.g.computeVertexNormals();
}
function leafGeo(){
  const g=sheet(),a=g.attributes.position.array;let n=0;
  for(let j=0;j<=V;j++){const v=j/V,hw=.42*Math.pow(Math.sin(PI*Math.min(1,v*.98+.02)),.75);
    for(let i=0;i<=U;i++){const u=-1+2*i/U;a[n++]=u*hw;a[n++]=v*1.3;a[n++]=-.3*v*v-.12*u*u*hw;}}
  g.computeVertexNormals();return g;
}
const LG=leafGeo();
const mat=(map,c,em)=>new THREE.MeshStandardMaterial({map,color:c,emissive:0x40001f,emissiveMap:map,emissiveIntensity:em,roughness:.62,metalness:.05,side:THREE.DoubleSide,transparent:true,opacity:0});
const gmat=()=>new THREE.MeshStandardMaterial({map:GT,emissive:0x0a3a1c,emissiveMap:GT,emissiveIntensity:.5,roughness:.6,side:THREE.DoubleSide,transparent:true,opacity:0});


/* Interpolate precomputed petal vertices on the CPU for broad WebGL compatibility. */
petals.forEach(p=>{
  fillPetal(p,0);
  p.closed=Float32Array.from(p.g.attributes.position.array);
  p.closedNormal=Float32Array.from(p.g.attributes.normal.array);
  const end=sheet();
  fillPetal({...p,g:end},1);
  p.open=Float32Array.from(end.attributes.position.array);
  p.openNormal=Float32Array.from(end.attributes.normal.array);
  p.g.attributes.position.setUsage(THREE.DynamicDrawUsage);
  p.g.attributes.normal.setUsage(THREE.DynamicDrawUsage);
});
function setBloom(p,b){
  if(p.lastBloom===b)return;
  p.lastBloom=b;
  const pos=p.g.attributes.position, norm=p.g.attributes.normal;
  for(let i=0;i<pos.array.length;i++){
    pos.array[i]=p.closed[i]+(p.open[i]-p.closed[i])*b;
    norm.array[i]=p.closedNormal[i]+(p.openNormal[i]-p.closedNormal[i])*b;
  }
  pos.needsUpdate=true;norm.needsUpdate=true;
}
const rose=new THREE.Group();
scene.add(rose);
const flyers=[];
petals.forEach(p=>{
  const material=mat(PT[p.k%3],new THREE.Color().setHSL(.93,.35+.3*p.t,.62+.38*(1-p.t)),.55);

  const m=new THREE.Mesh(p.g,material);
  m.frustumCulled=false;
  const direction=new THREE.Vector3(rnd(-1,1),rnd(-.6,1),rnd(-1,1)).normalize().multiplyScalar(rnd(5,8));
  flyers.push({m,p,direction,spin:new THREE.Vector3(rnd(-2,2),rnd(-2,2),rnd(-2,2))});
  rose.add(m);
});
const fades=[];
function fade(material,delay){fades.push({material,delay});}
for(let i=0;i<5;i++){
  const pivot=new THREE.Group();pivot.rotation.y=i*2*Math.PI/5;
  const leaf=new THREE.Mesh(LG,gmat());leaf.scale.set(.28,.4,.28);leaf.rotation.z=2.2;
  pivot.add(leaf);rose.add(pivot);fade(leaf.material,2.6);
}
const stemMat=gmat();
const stemCurve=new THREE.CatmullRomCurve3([
  new THREE.Vector3(0,-.10,0),new THREE.Vector3(.12,-1.3,0),
  new THREE.Vector3(0,-2.7,0)
]);
rose.add(new THREE.Mesh(new THREE.TubeGeometry(stemCurve,48,.045,8,false),stemMat));
fade(stemMat,.7);
for(let i=0;i<2;i++){
  const pivot=new THREE.Group();
  pivot.position.copy(stemCurve.getPoint(.45+i*.22));
  pivot.rotation.y=i*Math.PI+.3;
  const leaf=new THREE.Mesh(LG,gmat());leaf.rotation.z=1.05;leaf.scale.setScalar(.8);
  pivot.add(leaf);rose.add(pivot);fade(leaf.material,2.5+i*.35);
}
const dustGeo=new THREE.BufferGeometry();
const dustPos=new Float32Array(900);
for(let i=0;i<dustPos.length;i++)dustPos[i]=rnd(-7,7);
dustGeo.setAttribute("position",new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({
  color:0xff86bf,size:.022,transparent:true,opacity:.42,depthWrite:false
}));
scene.add(dust);
/* Floating words travel into the bloom as the petals open. */
const wordSprites=[];
for(let i=0;i<32;i++){
  const label=L[(i*17)%L.length];
  const tile=document.createElement("canvas");tile.width=512;tile.height=80;
  const pen=tile.getContext("2d");
  pen.font="500 32px "+FONT;pen.textAlign="center";pen.textBaseline="middle";
  pen.shadowColor="#ff4f9d";pen.shadowBlur=12;pen.fillStyle="#ffd3e9";
  pen.fillText(label,256,40,490);
  const map=new THREE.CanvasTexture(tile);
  const material=new THREE.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false});
  const sprite=new THREE.Sprite(material);
  scene.add(sprite);
  const angle=i*2.39996, radius=2.3+(i%5)*.32;
  wordSprites.push({sprite,angle,radius,phase:(i%8)*.085,scale:.7+(i%3)*.12});
}
function moveWords(t){
  for(const w of wordSprites){
    const cycle=t;
    const local=cycle-.15-w.phase;
    const u=Math.max(0,Math.min(1,local/3.5));
    const e=u*u*u*(u*(u*6-15)+10);
    const a=w.angle+u*1.25;
    const r=w.radius*(1-e)+.18*e;
    w.sprite.position.set(Math.cos(a)*r, .34+Math.sin(a)*r*.72, .25+(1-e)*.9);
    w.sprite.scale.set(w.scale*(1-.6*e),w.scale*.156*(1-.6*e),1);
    w.sprite.material.opacity=Math.min(1,u*7)*Math.min(1,(1-u)*5)*.9;
    w.sprite.visible=u>0&&u<1;
  }
}
const smooth=x=>{x=cl(x,0,1);return x*x*x*(x*(x*6-15)+10);};
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
let W,H,full,close,drag=null, yaw=0,pitch=0,wantYaw=0,wantPitch=0;
const target=new THREE.Vector3(),look=new THREE.Vector3(),base=new THREE.Vector3(0,-.75,0);
function size(){
  W=innerWidth;H=innerHeight;
  R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
  const tan=Math.tan(cam.fov*Math.PI/360);
  full=Math.max(2.2/tan,1.65/(W/H)/tan)*1.12;
  close=Math.max(2.0,1.12/(W/H))/tan;
}
addEventListener("resize",size);size();
cv.addEventListener("pointerdown",e=>{
  drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);
});
cv.addEventListener("pointermove",e=>{
  if(!drag)return;
  wantYaw-=(e.clientX-drag.x)*.006;
  wantPitch=cl(wantPitch+(e.clientY-drag.y)*.004,-.6,.7);
  drag={x:e.clientX,y:e.clientY};
});
for(const ev of ["pointerup","pointercancel","lostpointercapture"])
  cv.addEventListener(ev,()=>{drag=null;});
let start=performance.now(),last=start,clock=0;
function frame(now){
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
  if(!reduced.matches)clock+=dt;
  const t=reduced.matches?20:clock;
  const damping=1-Math.exp(-dt*9);
  yaw+=(wantYaw-yaw)*damping;pitch+=(wantPitch-pitch)*damping;
  for(const {m,p,direction,spin} of flyers){
    const arrive=smooth((t-(.12+(N-1-p.k)*.045))/2.5);
    const bloom=smooth((t-1.35-p.t*.85)/3.4);
    m.visible=arrive>0;
    m.position.copy(direction).multiplyScalar(1-arrive);
    m.rotation.set(spin.x*(1-arrive),spin.y*(1-arrive),spin.z*(1-arrive));
    m.scale.setScalar(.35+.65*arrive);
    setBloom(p,bloom);
    m.material.opacity=smooth(arrive*1.7);
    if(arrive>=1 && m.material.transparent){
      m.material.transparent=false;m.material.needsUpdate=true;
    }
  }
  for(const f of fades)f.material.opacity=smooth((t-f.delay)/2.1);
  rose.rotation.y=.07*Math.sin(t*.55);
  rose.rotation.z=.035*Math.sin(t*.42);
  const approach=smooth((t-5.5)/4.5)*(.5-.5*Math.cos((t-5.5)*Math.PI/8));
  look.copy(base).lerp(new THREE.Vector3(0,.33,0),approach);
  target.copy(look);
  const dist=full+(close-full)*approach;
  const th=.38*Math.sin(t*.31)+yaw,pt=.12+.08*Math.sin(t*.25)+pitch;
  cam.position.set(target.x+dist*Math.cos(pt)*Math.sin(th),
    target.y+dist*Math.sin(pt),target.z+dist*Math.cos(pt)*Math.cos(th));
  cam.lookAt(target);
  pl.position.copy(cam.position).add(new THREE.Vector3(0,1.2,0));
  moveWords(t);
  dust.rotation.y=t*.014;
  nEl.textContent=Math.round(L.length*smooth(t/4));
  R.render(scene,cam);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const song=document.getElementById("song");
function play(){const p=song.play();if(p)p.catch(()=>{});}
play();
for(const ev of ["pointerdown","touchend","keydown"])addEventListener(ev,play,{passive:true});

