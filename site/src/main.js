// The site's 3D page. Pictures are pieces of the real app; see build.js for how they are put together.
import {Scene,PerspectiveCamera,WebGLRenderer,ShaderMaterial,BufferGeometry,BufferAttribute,Mesh,Group,Texture,Color,Vector3,LinearFilter,LinearMipmapLinearFilter,LinearSRGBColorSpace,ColorManagement,DoubleSide,CustomBlending,OneFactor,OneMinusSrcAlphaFactor} from 'three';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {city} from './city.js';
gsap.registerPlugin(ScrollTrigger);ColorManagement.enabled=false;
const D=window.DATA,{map,pos}=D,rtl=D.l==='ar',dir=rtl?-1:1,q=new URLSearchParams(location.search),root=document.documentElement;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let renderer;
try{const t=document.createElement('canvas').getContext('webgl2');if(!t||q.has('flat'))throw 0;t.getExtension('WEBGL_lose_context')?.loseContext();
 renderer=new WebGLRenderer({canvas:$('#c'),alpha:true,antialias:true,stencil:false,powerPreference:'high-performance'})}catch{flat()}
// back to the top: the picture dims, jumps and returns, so a slow phone does not have to draw the whole way back
const up=$('#up'),seeUp=()=>up.classList.toggle('see',scrollY>innerHeight*.8);addEventListener('scroll',seeUp,{passive:true});seeUp();
up.addEventListener('click',()=>{root.classList.add('jump');setTimeout(()=>{scrollTo({top:0,behavior:'instant'});setTimeout(()=>root.classList.remove('jump'),350)},still?0:260)});
if(renderer)try{start()}catch(e){console.error(e);flat()}

/* No WebGL: the same page with still pictures made from the same pieces. */
function flat(){if(root.classList.contains('flat'))return;root.classList.remove('on');root.classList.add('flat');
 const crop=(n,w)=>{const m=map[n],k=w/m.u[2],W=2048*k;const d=document.createElement('div');d.style.cssText=`width:${w}px;height:${m.u[3]*k}px;border-radius:${n==='card'||n==='widget'?22:12}px;background:url(${D[m.a]}) ${-m.u[0]*k}px ${-m.u[1]*k}px/${W}px ${W}px;margin:auto`;return d};
 const w=Math.min(innerWidth-40,640),s=$$('.beat');['w_dash','up','procs','','menu','card','h2','note','','sp','spd0','widget','w_cv',''].forEach((n,i)=>{if(map[n])s[i].append(crop(n,Math.min(w,{widget:370,card:460,menu:300,note:460,spd0:300}[n]||640)))})}

function start(){
const weak=q.has('weak')||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4;
renderer.outputColorSpace=LinearSRGBColorSpace;renderer.setClearColor(0,0);
const phone=matchMedia('(pointer:coarse)').matches&&Math.min(window.screen.width,window.screen.height)<600;
const scene=new Scene,cam=new PerspectiveCamera(30,1,1,400);
const st={dirty:true,idle:!weak&&!still,scale:1,min:phone?.5:.6,base:1,time:0};
// the light of the room: two colours that every surface shares
const TA={value:new Color('#5ccbea')},TB={value:new Color('#6f7fe8')};
const own={blending:CustomBlending,blendSrc:OneFactor,blendDst:OneMinusSrcAlphaFactor};

/* ---------- pictures ---------- */
const tex={};let waiting=3;
for(const k of ['A','B','C']){const i=new Image;i.onerror=()=>{renderer.setAnimationLoop(null);flat()};i.onload=()=>{let src=i;if((navigator.deviceMemory||8)<=2){src=document.createElement('canvas');src.width=src.height=1024;src.getContext('2d').drawImage(i,0,0,1024,1024)}
 const t=tex[k];t.image=src;t.needsUpdate=true;if(!--waiting)try{ready()}catch(e){console.error(e);renderer.setAnimationLoop(null);flat()}};
 const t=tex[k]=new Texture;t.flipY=false;t.minFilter=LinearMipmapLinearFilter;t.magFilter=LinearFilter;t.anisotropy=weak?2:Math.min(8,renderer.capabilities.getMaxAnisotropy());i.src=D[k]}

const mesh=(g,m,p)=>{const o=new Mesh(g,m);o.frustumCulled=false;if(p)p.add(o);return o};
const geo=(o,ix)=>{const g=new BufferGeometry;for(const k in o)g.setAttribute(k,new BufferAttribute(new Float32Array(o[k][0]),o[k][1]));if(ix)g.setIndex(ix);return g};
const rim=(w,h,r,n=8)=>{const o=[];for(let c=0;c<4;c++){const x=(c===0||c===3?1:-1)*(w/2-r),y=(c<2?1:-1)*(h/2-r);for(let i=0;i<n;i++){const t=(c+i/(n-1))*Math.PI/2;o.push([x,y,Math.cos(t),Math.sin(t)])}}return o};

/* ---------- a thin glassy plate with a picture on it ---------- */
const plateMat=k=>new ShaderMaterial({premultipliedAlpha:true,uniforms:{t:{value:tex[k]},o:{value:1},l:{value:1},ta:TA,tb:TB},
 vertexShader:'attribute float a;varying vec2 v;varying float s;varying vec3 e,m;void main(){v=uv;s=a;vec4 p=modelViewMatrix*vec4(position,1.);m=normalize(mat3(modelViewMatrix)*vec3(0.,0.,1.));e=p.xyz;gl_Position=projectionMatrix*p;}',
 fragmentShader:'uniform sampler2D t;uniform float o,l;uniform vec3 ta,tb;varying vec2 v;varying float s;varying vec3 e,m;void main(){vec3 c;if(s<.5){c=texture2D(t,v).rgb*l;vec3 r=reflect(normalize(e),m);float g=r.x*.9+r.y*1.1,h=smoothstep(.05,.35,g)*smoothstep(.75,.4,g);c+=h*.05*l;}else{float k=s-1.;c=mix(tb*.35,ta*1.15+.12,k*k);c*=.35+.65*l;}gl_FragColor=vec4(c,1.)*o;}'});
function plateGeo(u,w,h,r,d){const p=[],uv=[],a=[],ix=[],R=rim(w,h,r),N=R.length;const put=(x,y,z,e)=>{p.push(x,y,z);uv.push((u[0]+(x/w+.5)*u[2])/2048,(u[1]+(.5-y/h)*u[3])/2048);a.push(e);return a.length-1};
 const P=R.map(([x,y,c,s])=>[x+c*r,y+s*r]),c=put(0,0,0,0),f=P.map(([x,y])=>put(x,y,0,0));for(let i=0;i<N;i++)ix.push(c,f[i],f[(i+1)%N]);
 const A=P.map(([x,y])=>put(x,y,0,1+Math.max(0,Math.min(1,.5+.5*y/h+.5*x/w)))),B=P.map(([x,y])=>put(x,y,-d,1));for(let i=0;i<N;i++){const j=(i+1)%N;ix.push(A[i],B[i],A[j],A[j],B[i],B[j])}
 return geo({position:[p,3],uv:[uv,2],a:[a,1]},ix)}
const P={},stage=new Group,desk=new Group;scene.add(stage);
function piece(n,key,w,r,d,parent){const m=map[key],h=w*m.u[3]/m.u[2],o=mesh(plateGeo(m.u,w,h,r,d),plateMat(m.a),parent);o.matrixAutoUpdate=false;return P[n]={m:o,w,h,s:{x:0,y:0,z:0,rx:0,ry:0,rz:0,k:1,o:0,l:1}}}
const U=.01,home={};for(const n in pos){const[x,y,w,h]=pos[n];piece(n,n,w*U,(n==='base'?12:n==='side'?6:27)*U,n==='base'?.12:.16,desk);home[n]={x:(x+w/2-741)*U,y:(539.5-y-h/2)*U}}
piece('card','card',8.4,.36,.3,stage);piece('widget','widget',7.4,.32,.3,stage);
const looks=['dash','cv','cg','co'];looks.forEach(n=>piece('w_'+n,'w_'+n,13,.18,.2,stage));
for(let i=0;i<16;i++)for(const d of [0,1])piece('a'+i+'_'+d,'a'+i+'_'+d,1.7,.85,.26,stage);
piece('menu','menu',5.4,.44,.3,stage);['h0','h1','h2'].forEach(n=>piece(n,n,12.6,.18,.2,stage));piece('sp','sp',12.6,.18,.2,stage);for(let i=0;i<4;i++)piece('q'+i,'q'+i,5.6,.36,.3,stage);piece('note','note',8.4,.34,.3,stage);piece('spd0','spd0',5,.42,.26,stage);piece('spd1','spd1',5,.42,.26,stage);
const names=Object.keys(P);

/* ---------- the laptop ---------- */
const metal=new ShaderMaterial({side:DoubleSide,uniforms:{ta:TA,tb:TB,glow:{value:0}},
 vertexShader:'varying vec3 n,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalize(mat3(modelViewMatrix)*normal);gl_Position=projectionMatrix*q;}',
 fragmentShader:'uniform vec3 ta,tb;varying vec3 n,p;void main(){vec3 N=normalize(n),V=normalize(p);if(dot(N,V)>0.)N=-N;vec3 r=reflect(V,N);float top=smoothstep(.15,.95,r.y),strip=smoothstep(.5,.62,r.x*.55+r.y*.75)*smoothstep(.98,.8,r.x*.55+r.y*.75),f=pow(1.-max(0.,dot(N,-V)),3.);vec3 c=vec3(.04,.048,.06)+(vec3(.075,.088,.105)*top+vec3(.15,.17,.19)*strip)*(.35+.65*smoothstep(-9.,9.,p.x*.8+p.y));c+=ta*smoothstep(.35,1.,-r.x)*.38+tb*smoothstep(.35,1.,r.x)*.38+mix(ta,tb,.5+.5*N.x)*f*.3;gl_FragColor=vec4(c,1.);}'});
function slab(w,h,t,r,b){const p=[],nn=[],ix=[],K=5,R=rim(w,h,r,10),N=R.length;for(let k=0;k<K*2;k++){const top=k>=K,a=((top?k-K:k)/(K-1))*Math.PI/2+(top?0:-Math.PI/2),e=b*(1-Math.cos(a)),z=(top?t/2-b:-t/2+b)+Math.sin(a)*b;for(const[x,y,c,s]of R){p.push(x+c*(r-e),y+s*(r-e),z);nn.push(c*Math.cos(a),s*Math.cos(a),Math.sin(a))}}
 for(let k=0;k<K*2-1;k++)for(let i=0;i<N;i++){const j=(i+1)%N,A=k*N+i,B=k*N+j;ix.push(A,B,A+N,B,B+N,A+N)}
 for(const z of [-1,1]){const c=p.length/3;p.push(0,0,z*t/2);nn.push(0,0,z);const o=z<0?0:(K*2-1)*N;for(let i=0;i<N;i++)ix.push(c,o+i,o+(i+1)%N)}return geo({position:[p,3],normal:[nn,3]},ix)}
const lap=new Group,lid=new Group;scene.add(lap);
const body=mesh(slab(16.2,11,.46,.75,.12),metal,lap);body.rotation.x=-Math.PI/2;body.position.y=.23;
{ // keyboard, its light and the touch pad: one mesh
 const p=[],k=[],ix=[];const quad=(a,b,c,d,v)=>{const i=k.length;p.push(...a,...b,...c,...d);k.push(...v);ix.push(i,i+1,i+2,i,i+2,i+3)};
 const Y=.466;quad([-7.35,Y,-4.55],[7.35,Y,-4.55],[7.35,Y,.95],[-7.35,Y,.95],[2,2,2,2]);
 quad([-2.6,Y,1.5],[2.6,Y,1.5],[2.6,Y,4.9],[-2.6,Y,4.9],[3,3,3.4,3.4]);
 const key=(x,z,w,d)=>{const t=Y+.09,i=.07,a=x-w/2,b=x+w/2,c=z-d/2,e=z+d/2;const T=[[a+i,t,c+i],[b-i,t,c+i],[b-i,t,e-i],[a+i,t,e-i]],B=[[a,Y+.01,c],[b,Y+.01,c],[b,Y+.01,e],[a,Y+.01,e]];quad(...T,[0,0,.06,.06]);for(let n=0;n<4;n++){const m=(n+1)%4;quad(T[n],T[m],B[m],B[n],[.35,.35,1,1])}};
 for(let r=0;r<5;r++){const n=[14,14,13,12,14][r],w=14.4/n;for(let c=0;c<n;c++)key(-7.2+w*(c+.5),-4.1+r*.92,w-.13,.79)}
 [[-6.6,1.2],[-5.25,1.2],[-3.9,1.2],[0,6.2],[3.9,1.2],[5.25,1.2],[6.6,1.2]].forEach(([x,w])=>key(x,.5,w-.0,.79));
 var deck=mesh(geo({position:[p,3],k:[k,1]},ix),new ShaderMaterial({side:DoubleSide,uniforms:{ta:TA,glow:{value:0}},vertexShader:'attribute float k;varying float v;void main(){v=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 ta;uniform float glow;varying float v;void main(){vec3 c=v>2.5?vec3(.085,.1,.118)+(v-3.)*.05:v>1.5?vec3(.012,.016,.02)+ta*.2*glow:mix(vec3(.05,.058,.068),ta*.42*glow+.02,v);gl_FragColor=vec4(c,1.);}'}),lap)}
lid.position.set(0,.5,-5.45);lap.add(lid);
{const s=mesh(slab(16.2,10.6,.24,.7,.09),metal,lid);s.position.set(0,5.3,0)}
const flatMat=(u,f)=>new ShaderMaterial({premultipliedAlpha:true,uniforms:u,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:f});
const rect=(w,h)=>geo({position:[[-w/2,-h/2,0,w/2,-h/2,0,w/2,h/2,0,-w/2,h/2,0],3],uv:[[0,0,1,0,1,1,0,1],2]},[0,1,2,0,2,3]);
const bez=mesh(plateGeo([0,0,1,1],15.9,10.3,.6,.01),flatMat({},'void main(){gl_FragColor=vec4(.012,.014,.018,1.);}'),lid);bez.position.set(0,5.3,.126);
const wl=map.wall.u,screen=mesh(rect(15.3,9.56),flatMat({t:{value:tex.B},l:{value:0},b:{value:[wl[0]/2048,wl[1]/2048,wl[2]/2048,wl[3]/2048]}},'uniform sampler2D t;uniform vec4 b;uniform float l;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,b.xy+vec2(v.x,1.-v.y)*b.zw).rgb*l,1.);}'),lid);screen.position.set(0,5.32,.14);
desk.position.set(0,5.56,.17);desk.scale.setScalar(.79);lid.add(desk);
deck.renderOrder=-1;screen.renderOrder=1;bez.renderOrder=2;for(const o of [body,lid.children[0]])o.renderOrder=3; // front to back
const lg=map.logo.u,badge=mesh(plateGeo([lg[0]+6,lg[1]+6,lg[2]-12,lg[3]-12],2.5,2.5,1.25,.05),plateMat('B'),lid);badge.position.set(0,5.3,-.15);badge.rotation.y=Math.PI;

/* ---------- light: all added on top, no real blur anywhere ---------- */
const add=(g,u,v,f,p=scene)=>{const m=mesh(g,new ShaderMaterial({...own,transparent:true,depthWrite:false,side:DoubleSide,uniforms:{ta:TA,tb:TB,...u},vertexShader:v,fragmentShader:f}),p);m.visible=false;return m};
const haloU={o:{value:0},s:{value:20},p:{value:new Vector3}};
const halo=add(rect(2,2),haloU,'uniform vec3 p;uniform float s;varying vec2 v;void main(){v=position.xy;vec4 q=viewMatrix*vec4(p,1.);q.xy+=position.xy*s;gl_Position=projectionMatrix*q;gl_Position.z=gl_Position.w*.99999;}','uniform vec3 ta,tb;uniform float o;varying vec2 v;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4(mix(tb,ta,d)*d*d*o,0.);}');halo.renderOrder=-2;
// beams: ribbons of light that carry packets into the card
const beamU={t:{value:0},o:{value:0},b:{value:0},px:{value:.05}};{const N=weak?16:34,S=weak?18:30,p=[],e=[],ix=[];for(let n=0;n<N;n++){const r=n/N;for(let i=0;i<=S;i++)for(const d of [-1,1]){p.push(i/S,d,r);e.push(Math.sin(n*127.1)*.5+.5,Math.sin(n*311.7)*.5+.5)}const o=n*(S+1)*2;for(let i=0;i<S;i++){const b=o+i*2;ix.push(b,b+1,b+2,b+1,b+3,b+2)}}
 var beams=add(geo({position:[p,3],e:[e,2]},ix),beamU,`attribute vec2 e;uniform float px,b;varying float u,k,w,se;vec3 at(float t){float a=position.z*6.2832+e.x*.25;vec3 A=vec3(cos(a)*30.,sin(a)*19.,-14.+e.y*22.),C=vec3(cos(a+.7)*14.,sin(a+.7)*9.,-6.+e.x*10.),B=vec3(cos(a)*3.6,sin(a)*3.2,-.4);float i=1.-t;return A*i*i+C*2.*i*t+B*t*t+vec3(0.,5.,0.);}
 void main(){u=position.x;w=position.y;se=e.y;k=e.x;vec4 q=viewMatrix*vec4(at(u),1.),r=viewMatrix*vec4(at(min(1.02,u+.02)),1.);vec2 d=normalize(r.xy-q.xy+1e-4);q.xy+=vec2(-d.y,d.x)*w*(.05+e.y*.06)*(1.+px);gl_Position=projectionMatrix*q;}`,
 `uniform vec3 ta,tb;uniform float t,o,b;varying float u,k,w,se;void main(){float f=1.-w*w,s=smoothstep(0.,.25,u);float x=fract(u*1.5-t*(.35+k*.3)+se*7.);float pulse=pow(x,9.)*2.6;float stop=mix(1.,smoothstep(.66,.6,u),b);vec3 c=mix(mix(ta,tb,k),vec3(1.,.27,.36),b);gl_FragColor=vec4(c*f*s*(.13+pulse*(1.-b*.55))*stop*o,0.);}`)}
const shieldU={o:{value:0},r:{value:0}};const shield=add(rect(2,2),shieldU,'varying vec2 v;void main(){v=position.xy;vec4 q=viewMatrix*vec4(0.,5.,1.2,1.);q.xy+=position.xy*8.4;gl_Position=projectionMatrix*q;}','uniform float o,r;varying vec2 v;void main(){float d=length(v),e=abs(d-.72*r);float ring=smoothstep(.012,.0,e)+smoothstep(.12,0.,e)*.35;float seg=.75+.25*step(.12,fract(atan(v.y,v.x)*3.8197));gl_FragColor=vec4(vec3(1.,.3,.4)*ring*seg*o,0.);}');
// the tunnel of the speed test
const tunU={z:{value:0},v:{value:0},o:{value:0}};{const N=weak?150:420,p=[],ix=[];let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let n=0;n<N;n++){const a=rnd()*6.283,r=7+rnd()*rnd()*22,z=rnd();for(const c of [[-1,0],[1,0],[1,1],[-1,1]])p.push(a,r,z,c[0],c[1]);const b=n*4;ix.push(b,b+1,b+2,b,b+2,b+3)}
 const A=[],B=[];for(let i=0;i<p.length;i+=5){A.push(p[i],p[i+1],p[i+2]);B.push(p[i+3],p[i+4])}
 var tunnel=add(geo({position:[A,3],c:[B,2]},ix),tunU,'attribute vec2 c;uniform float z,v;varying float k,w,q;void main(){float d=fract(position.z+z),l=.6+v*16.;float Z=mix(-150.,34.,d)-c.y*l;vec2 a=vec2(cos(position.x),sin(position.x));vec3 p=vec3(a*position.y+vec2(-a.y,a.x)*c.x*.055,Z);p.y+=5.;k=smoothstep(0.,.35,d);w=c.y;q=fract(position.x*3.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}','uniform vec3 ta,tb;uniform float o;varying float k,w,q;void main(){gl_FragColor=vec4(mix(ta,tb,q)*k*(1.-w)*(1.-w)*o,0.);}')}
const gaugeU={v:{value:0},o:{value:0}};const gauge=add((()=>{const N=weak?70:140,p=[],ix=[];for(let i=0;i<=N;i++){p.push(i/N,0,0,i/N,1,0);if(i<N){const b=i*2;ix.push(b,b+1,b+2,b+1,b+3,b+2)}}return geo({position:[p,3]},ix)})(),gaugeU,'varying vec2 q;void main(){q=position.xy;float a=radians(212.-q.x*244.),r=mix(4.,7.8,q.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r,sin(a)*r,0.,1.);}',
 'uniform vec3 ta,tb;uniform float v,o;varying vec2 q;void main(){float r=mix(4.,7.8,q.y),band=smoothstep(5.38,5.42,r)*smoothstep(6.12,6.08,r),on=step(q.x,v),d=abs(r-5.75);vec3 c=mix(ta,tb,q.x);float tick=smoothstep(4.62,4.64,r)*smoothstep(4.96,4.94,r)*step(fract(q.x*40.+.06),.13);vec3 l=c*band*on*.92+c*on*exp(-d*2.1)*.34+vec3(.5,.62,.7)*band*(1.-on)*.2+mix(vec3(.3),c+.2,on)*tick;l+=vec3(1.)*smoothstep(.012,0.,abs(q.x-v))*band;gl_FragColor=vec4(l*o,band*.35*o);}');gauge.position.set(0,4.4,0);
// dust in the air
const dustU={t:{value:0},s:{value:1}};{const N=weak?40:120,p=[],c=[],ix=[];let s=99;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;for(let n=0;n<N;n++){const x=(rnd()-.5)*70,y=rnd()*34-10,z=rnd()*50-32,r=.03+rnd()*.07;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){p.push(x,y,z);c.push(a*r,b*r)}const b=n*4;ix.push(b,b+1,b+2,b,b+2,b+3)}
 var dust=add(geo({position:[p,3],c:[c,2]},ix),dustU,'attribute vec2 c;uniform float t;varying vec2 v;varying float k;void main(){vec3 p=position;p.y=mod(p.y+10.+t*.25,34.)-10.;p.x+=sin(t*.2+position.z)*.6;vec4 q=viewMatrix*vec4(p,1.);v=sign(c);k=.35+.65*fract(position.x*7.3);q.xy+=c;gl_Position=projectionMatrix*q;}','uniform vec3 ta;varying vec2 v;varying float k;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4((ta*.6+.3)*d*k*.6,0.);}');dust.visible=true}

const logoU={o:{value:0}},logoGlow=add(rect(11,9.4),logoU,'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}','uniform vec3 ta;uniform float o;varying vec2 v;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4(ta*d*d*o,0.);}',lid);logoGlow.position.set(0,5.3,-.135);

// the programs page on the screen, a sharp taskbar, and the city on the keys
const onLid=(k,w,x,y,z)=>{const m=map[k],h=w*m.u[3]/m.u[2],o=mesh(plateGeo(m.u,w,h,.02,.01),plateMat(m.a),lid);o.position.set(x,y,z);return o};
const procs=onLid('procs',11.71,0,5.56,.36),barP=onLid('bar',6.156,15.3/2-3.078,5.32-4.78+.285,.16);
procs.renderOrder=-1;
const town=city({parent:lap,TA,TB,own,mesh,rect,add,weak,redraw:()=>{st.dirty=true},apps:[['Chrome',rtl?2.75:2.78,-9,-3],['Visual Studio',4.25,9,-15],['Download Manager',2.93,-27,-15],['Claude',2.69,21,-9]]});

/* ---------- direction ---------- */
const C={x:0,y:0,z:0,tx:0,ty:0,tz:0,sx:0,sy:0,p:1},L={open:1,y:0,ry:0,on:1,rx:0},I={open:0,on:0},F={halo:0,hs:20,hy:5,beam:0,block:0,sh:0,shr:.6,tun:0,gz:0,g:0,gv:0,flow:0,look:0,ring:0,logo:.25,rise:0,off:0,sign:0,near:0,pr:0,hi:0,hk:0,warm:0};
const amber=['#ffb454','#ff6a4d'].map(c=>new Color(c)),B=[0,1,2,3,4,5,6,7.55,8.6,9.6,10.7,11.7,12.7,14.56],LEN=15.15;
const tints=[['#5ccbea','#6f7fe8'],['#a78bfa','#ec5fb8'],['#3ddc97','#22b8cf'],['#ffb454','#f2637e']].map(t=>t.map(c=>new Color(c)));
let wide=true,tl,size=[1,1],far=1;
const spread=n=>{let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))%997;return h/997};
const lift={base:0,side:1.6,side2:3,t1:2.6,t2:3.4,t3:4.2,t4:5,up:4,dn:5.4,today:2.6,net:1.8,month:6.2};
const inScreen=n=>({x:home[n].x,y:home[n].y,z:n==='base'?0:n==='side2'?.06:.03,rx:0,ry:0,rz:0,k:1,o:1});
const shots=()=>{const side=wide?.215*dir:0,up=wide?0:-.17,A={tz:0,p:1};return[
 {x:0,y:7.6,z:wide?33:36,tx:0,ty:4.7,sx:0,sy:wide?.17:.1},
 {x:-17*dir,y:14.5,z:22.5,tx:-.5*dir,ty:6.2,sx:side*1.16,sy:up},
 {x:10*dir,y:10.5,z:wide?24:22,tx:.4*dir,ty:4,tz:-1,sx:side,sy:up,p:wide?1:.9},
 {x:-1.8+3.4*dir,y:4.6,z:wide?8.6:9,tx:-1.8,ty:wide?2.5:2.7,tz:-.6,sx:side,sy:up,p:.5},
 {x:-8*dir,y:6.5,z:29,tx:0,ty:5,sx:side,sy:up},
 {x:7*dir,y:5.6,z:27,tx:0,ty:5,sx:side,sy:up},
 {x:-9*dir,y:8,z:29,tx:0,ty:5,sx:side,sy:up},
 {x:0,y:5,z:31,tx:0,ty:5,sx:side,sy:up},
 {x:0,y:5,z:31,tx:0,ty:5,sx:0,sy:wide?.09:0},
 {x:8*dir,y:7.5,z:29,tx:0,ty:5,sx:side,sy:up},
 {x:4.6-2.4*dir,y:3.6,z:wide?6.4:7,tx:wide?4.4:5.3,ty:2.5,tz:-5.4,sx:side,sy:up,p:.55},
 {x:0,y:12.5,z:31,tx:0,ty:4.6,sx:side,sy:up},
 {x:0,y:5.4,z:31,tx:0,ty:5,sx:0,sy:wide?.11:.02},
 {x:0,y:wide?45:39,z:wide?30:27,tx:0,ty:.3,sx:0,sy:wide?-.275:-.235}].map(o=>({...A,...o}))};
const words=$$('.beat').map(b=>[...b.querySelectorAll('h1,h2')].flatMap(h=>{const w=h.textContent.split(' ');h.textContent='';return w.flatMap((x,i)=>{const s=document.createElement('span');s.textContent=x;h.append(s,i<w.length-1?' ':'');return[s]})}));
const acts=[];
function build(){const at=tl?.scrollTrigger.progress||0;if(tl){tl.scrollTrigger.kill();tl.kill()}
 const S=shots();Object.assign(C,S[0]);Object.assign(L,{open:1,y:0,ry:0,on:1,rx:0});Object.assign(F,{halo:.5,hs:21,hy:5,beam:0,block:0,sh:0,shr:.6,tun:0,gz:0,g:0,gv:0,flow:0,look:0,ring:0,logo:.25,rise:0,off:0,sign:0,near:0,pr:0,hi:0,hk:0,warm:0,lk:0});
 for(const n of names)Object.assign(P[n].s,home[n]?inScreen(n):{x:0,y:-4,z:-10,rx:.8,ry:0,rz:0,k:.6,o:0,l:1});
 tl=gsap.timeline({defaults:{ease:'power2.inOut',lazy:false},onUpdate(){st.dirty=true},scrollTrigger:{trigger:'#track',start:'top top',end:'bottom bottom',scrub:still?true:.9}});
 const to=(o,v,t,d,e)=>tl.to(o,{...v,duration:d,...(e?{ease:e}:{})},t);
 // 0 -> 1 the interface leaves the screen in layers
 to(C,S[1],.25,.8);to(L,{ry:.12*dir},.25,.8);to(F,{hs:26,halo:.6},.3,.6);
 for(const n in home){const s=P[n].s;to(s,{z:lift[n],x:home[n].x*1.05,y:home[n].y*1.05},.38+spread(n)*.12,.62)}
 // 1 -> 2 the layers fly past the camera; the programs page opens and the city grows out of the keys
 to(C,S[2],1.3,.72);to(L,{ry:0},1.3,.6);
 for(const n in home){const s=P[n].s,a=spread(n)*6.283;to(s,{z:22+spread(n)*12,x:home[n].x*1.6+Math.cos(a)*6,y:home[n].y*1.5+Math.sin(a)*5,rx:Math.sin(a)*.9,ry:Math.cos(a)*.9},1.28+spread(n)*.12,.5,'power2.in');to(s,{o:0},1.5+spread(n)*.14,.16,'none')}
 to(F,{pr:1},1.62,.2,'none');to(F,{rise:1},1.62,.55,'none');to(F,{sign:1},2.0,.16,'none');
 // 2 -> 3 down to one tower, and its lights go out
 to(C,S[3],2.42,.6);to(F,{near:1},2.5,.25,'none');to(F,{off:1},3.0,.24,'power1.inOut');
 // 3 -> 4 the laptop sinks; the same program, held behind the shield, and for how long
 to(C,S[4],3.42,.62);to(L,{y:-26,rx:.25},3.4,.5,'power2.in');to(F,{sign:0},3.4,.12,'none');tl.set(F,{block:1},3.5);
 tl.set(P.card.s,{x:0,y:-6,z:2,rx:.4,k:.8,l:.6},3.5);to(P.card.s,{x:(wide?-3:-1.2)*dir,y:5.2,z:0,rx:0,k:wide?1.05:.95,o:1},3.6,.4,'power3.out');to(F,{beam:1},3.72,.2,'none');to(F,{flow:1.5},3.7,1,'none');to(F,{hs:18,halo:.75},3.6,.4);to(F,{sh:1},3.84,.08,'none');to(F,{shr:1},3.84,.22,'power3.out');
 tl.set(P.menu.s,{rx:0,x:9*dir,y:4.4,z:9,ry:-.7*dir,o:0},3.6);to(P.menu.s,{x:(wide?3.3:2.3)*dir,y:4.5,z:4,ry:-.16*dir,k:wide?1.06:.9,o:1},3.86,.34,'power3.out');
 // 4 -> 5 allowed again: the shield opens and the traffic comes back
 to(P.menu.s,{x:12*dir,z:14,ry:-1*dir,o:0},4.42,.26,'power2.in');to(F,{shr:1.5,sh:0},4.5,.24,'power2.out');to(F,{block:0},4.56,.16,'none');to(P.card.s,{x:0,y:5,z:1.5,k:1.22,l:1},4.5,.42);to(C,S[5],4.42,.6);to(F,{flow:3.6},4.7,.9,'none');
 // 5 -> 6 the days, the months and the calendar, one behind the other
 to(F,{beam:0},5.42,.16,'none');to(P.card.s,{z:34,o:0,rz:.25*dir},5.4,.34,'power2.in');to(C,S[6],5.42,.6);to(F,{hk:1},5.55,.42,'power3.out');to(F,{hi:1},6.28,.3);to(F,{hi:2},6.76,.3);
 // 6 -> 7 the daily limit: the ring fills, the room turns warm, the warning comes
 to(F,{hk:0},7.02,.28,'power2.in');to(C,S[7],6.98,.56);tl.set(F,{gv:0},7.1);to(F,{g:1},7.2,.2,'none');to(F,{gv:1},7.26,.44,'power1.inOut');to(F,{warm:1},7.4,.3,'none');tl.set(P.note.s,{x:0,y:3.2,z:3,k:.7,rx:.5},7.4);to(P.note.s,{y:4.5,z:1,k:1,rx:0,o:1},7.62,.16,'back.out(1.6)');
 to(P.note.s,{y:9,z:14,o:0},8.0,.24,'power2.in');to(F,{g:0},8.0,.16,'none');to(F,{warm:0},8.04,.3,'none');tl.set(F,{gv:0},8.2);
 // 7 -> 8 into the tunnel
 to(C,S[8],8.02,.5);to(F,{tun:1},8.1,.25,'none');to(F,{g:1},8.28,.2,'none');to(F,{gv:.86},8.32,.62,'power2.out');to(F,{gz:2.6},8.1,1.15,'none');to(F,{hs:24,halo:.55},8.2,.3);
 // 8 -> 9 what the result is good for
 to(F,{tun:0,g:0},9.02,.2,'none');to(C,S[9],9.02,.6);tl.set(P.sp.s,{x:0,y:5,z:-60,rx:0},9.02);to(P.sp.s,{y:wide?5.9:6.2,z:-2,o:1,l:.62},9.06,.44,'power3.out');
 for(let i=0;i<4;i++){const c=(i%2?1:-1)*(rtl?-1:1),r=i>>1;tl.set(P['q'+i].s,{rx:-.05,x:c*3,y:2,z:-1,k:.6,o:0},9.3);to(P['q'+i].s,{x:c*(wide?3.15:3),y:(wide?4.3:4.6)-r*2.15,z:3.4,k:1.02,o:1},9.42+i*.06,.26,'back.out(1.3)');to(P['q'+i].s,{x:c*14,y:4-r*3,z:14,o:0},10.1+i*.02,.26,'power2.in')}
 to(P.sp.s,{y:18,o:0,rx:-.6},10.12,.3,'power2.in');
 // 9 -> 10 the laptop comes back, and the camera goes down to its clock
 for(const n in home)tl.set(P[n].s,inScreen(n),9.9);tl.set(L,{ry:.3*dir,rx:0,y:-21.9},10.04);tl.set(F,{rise:0,pr:0,off:0,near:0},9.9);to(L,{y:0,ry:0},10.06,.5,'power3.out');to(C,S[10],10.12,.62);
 [0,1].forEach(i=>{const n='spd'+i;tl.set(P[n].s,{rx:0,x:3.8,y:1.35,z:-5.3,k:.18,o:0,ry:0},10.5);to(P[n].s,{x:4.5-(wide?.4:0)*dir+(i?.45:-.45)*(wide?1:.6),y:i?2.95:4.4,z:-3.4+i*.5,k:wide?.62:.52,o:1,ry:.1*dir},10.66+i*.07,.3,'back.out(1.2)');to(P[n].s,{y:9,z:4,o:0},11.12+i*.03,.24,'power2.in')});
 // 10 -> 11 the widget and a ring of arrows
 to(L,{y:-26,rx:.25},11.12,.5,'power2.in');to(C,S[11],11.12,.58);to(P.widget.s,{x:0,y:6.6,z:0,rx:-.12,k:wide?1.2:1.05,o:1},11.28,.42,'power3.out');to(F,{ring:1},11.2,.95,'power1.inOut');to(F,{hs:20,halo:.6},11.2,.3);
 // 11 -> 12 the colours, and the room follows them
 to(P.widget.s,{y:-6,z:-8,o:0},12.12,.3,'power2.in');to(F,{ring:2},12.15,.4,'power2.in');to(C,S[12],12.15,.5);to(F,{look:3},12.65,1.05,'none');to(F,{lk:1},12.32,.3,'power2.out');to(F,{hs:30,halo:.85},12.3,.3);
 // 12 -> 13 back into the laptop, and it closes
 for(const n in home)tl.set(P[n].s,inScreen(n),13.72);tl.set(L,{ry:-.5*dir,rx:0,y:-24},13.72);
 to(F,{lk:0},13.8,.3,'power2.in');to(F,{look:0},14.1,.3,'none');to(C,S[13],13.85,.6);to(L,{y:0,ry:Math.PI+.13*dir},13.9,.62,'power3.out');to(L,{open:0,on:0},14.2,.42);to(F,{logo:1},14.48,.2);to(F,{hs:27,hy:-1,halo:.75},14.2,.4);
 // under the button the signature: a pulse runs in from both sides, and where it meets the heart beats
 tl.fromTo('.pulse path',{strokeDashoffset:1},{strokeDashoffset:0,duration:.26,ease:'power1.inOut'},14.72).fromTo('.pulse p',{opacity:0},{opacity:1,duration:.14},14.78).fromTo('.heart',{scale:0},{scale:1,duration:.16,ease:'back.out(2.2)'},14.88).fromTo('.name',{y:26,opacity:0},{y:0,opacity:1,duration:.16,ease:'power3.out'},14.94);
 tl.to({},{duration:.01},LEN-.01);
 // words
 $$('.beat').forEach((b,i)=>{const a=B[i]-(i&&i<13?.12:0),z=i===13?0:i===12?13.75:i?B[i+1]-.58:.28,rest=[...b.querySelectorAll('.in')];
  if(i){tl.fromTo(words[i],{y:46,opacity:0},{y:0,opacity:1,duration:.2,stagger:.035,ease:'power3.out',immediateRender:true},a);if(rest.length)tl.fromTo(rest,{y:24,opacity:0},{y:0,opacity:1,duration:.18,stagger:.05,ease:'power2.out',immediateRender:true},a+.1)}
  acts[i]={b,a:i?a-.01:-1,z:z||99,s:''}});
 st.dirty=true;ScrollTrigger.refresh()}
F.lk=0;

function resize(){const w=innerWidth,h=$('#c').clientHeight||innerHeight;size=[w,h];cam.aspect=w/h;wide=w/h>1.05;far=wide?Math.max(1,1.55/cam.aspect):Math.min(2.6,.98/cam.aspect);st.base=Math.min(devicePixelRatio||1,weak?1.5:w<800?2:1.75);apply()}
function apply(){renderer.setPixelRatio(st.base*st.scale);renderer.setSize(size[0],size[1],false);st.dirty=true}
let lw=innerWidth,lh=innerHeight;addEventListener('resize',()=>{if(innerWidth===lw&&Math.abs(innerHeight-lh)<140)return;lw=innerWidth;lh=innerHeight;resize();build()});

/* ---------- drawing ---------- */
const num=$('#num'),bg=$$('#bg i'),bar=$('#bar i'),dots=$$('nav a');let mx=0,my=0,cx=0,cy=0,shown='',dot=-1,acc=[],last=0,good=0,wasLive=false,drawn=0,drawAt=0,bgs='';
if(!weak&&!still&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
const V=new Vector3,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
function frame(time){const dt=last?time-last:16;last=time;const moving=Math.abs(mx-cx)+Math.abs(my-cy)>.002;
 if(!(st.dirty||st.idle||moving)||document.hidden){drawAt=0;return}if(!st.dirty&&!moving&&time-drawAt<(phone?30:14))return;const live=st.dirty; // between scrolls a phone rests at half the pace
 cx+=(mx-cx)*.05;cy+=(my-cy)*.05;if(st.idle)st.time+=Math.min(dt,50)/1000;const t=st.time;st.dirty=false;
 // room light
 const k=clamp(F.look,0,3),a=Math.min(2,k|0),m=k-a;TA.value.lerpColors(tints[a][0],tints[a+1][0],m);TB.value.lerpColors(tints[a][1],tints[a+1][1],m);if(F.warm>.001){TA.value.lerp(amber[0],F.warm);TB.value.lerp(amber[1],F.warm)}
 const b=bg.map((_,i)=>clamp(1-Math.abs(k-i),0,1).toFixed(2)),bj=b.join();if(bj!==bgs){bgs=bj;bg.forEach((e,i)=>{e.style.opacity=b[i];e.style.visibility=+b[i]?'visible':'hidden'})}
 // camera
 const f=far**C.p;V.set(C.x-C.tx,C.y-C.ty,C.z-C.tz).multiplyScalar(f);const yaw=cx*.16+Math.sin(t*.31)*.018,c=Math.cos(yaw),s=Math.sin(yaw);cam.position.set(C.tx+V.x*c+V.z*s,C.ty+V.y-cy*3*f+Math.sin(t*.43)*.16,C.tz-V.x*s+V.z*c);cam.lookAt(C.tx,C.ty,C.tz);
 cam.setViewOffset(size[0],size[1],-C.sx*size[0],-C.sy*size[1],size[0],size[1]);
 // laptop
 const open=L.open*I.open,on=L.on*I.on;lap.visible=L.y>-22;lap.position.y=L.y;lap.rotation.set(L.rx,L.ry,0);lid.rotation.x=(90-106*open)*Math.PI/180;screen.material.uniforms.l.value=on;deck.material.uniforms.glow.value=on;badge.material.uniforms.l.value=.3+F.logo*.8;
 for(const n of names){const p=P[n],s=p.s,o=p.m,home_=home[n];let x=s.x,y=s.y,z=s.z,rx=s.rx,ry=s.ry,rz=s.rz,kk=s.k,al=s.o,li=s.l;
  if(home_)li=on;else if(n[0]==='h'){const j=+n[1],e=j-F.hi,u=Math.max(0,-e),d=Math.max(0,e);x=d*1.5*dir;y=4.8+d*1.75+u*u*12-(1-F.hk)*(9+j*3);z=-d*4+u*5;rx=-.05-u*.7+(1-F.hk)*.6;ry=-.05*dir;al=clamp(F.hk*1.6-d*.06,0,1)*clamp(1.5-u*1.6,0,1);li=1-Math.min(.62,d*.36);kk=wide?1:.92}else if(n[0]==='w'&&n[1]==='_'){const i=looks.indexOf(n.slice(2)),e=i-F.look,g=clamp(e,-1,1);al=clamp(F.lk*1.4-Math.abs(e)*.12,0,1)*clamp(2.6-Math.abs(e),0,1);x=e*(wide?9.6:8)*dir;y=5-(1-F.lk)*9;z=-Math.abs(e)*6;rx=(1-F.lk)*.5;ry=-g*.62*dir;kk=wide?1:.84;li=1-Math.min(.6,Math.abs(e)*.42)}
  else if(n[0]==='a'){const j=n.split('_'),i=+j[0].slice(1),r=F.ring,w=clamp(r*1.5-i*.03,0,1),u=clamp(r-1,0,1),an=i/16*6.283+r*2.2+t*.12,R=(wide?7.9:6.6)*(2.2-1.2*w+u*2);x=Math.cos(an)*R+(+j[1]?.8:-.8)*(wide?1:.75);const zz=Math.sin(an)*R;z=zz;y=(wide?2.4:3)+Math.sin(an*2+t*.4)*.3-(1-w)*6;rx=-.32;ry=0;al=w*(1-u);li=.45+.55*clamp((zz+R)/(R*1.4),0,1);kk=wide?.82:.62}
  o.visible=al>.01&&(!home_||lap.visible||s.z>1);if(!o.visible)continue;o.position.set(x,y,z);o.rotation.set(rx,ry,rz);o.scale.setScalar(kk);o.updateMatrix();const M=o.material,tr=al<.995;if(M.transparent!==tr){M.transparent=tr;M.depthWrite=!tr}M.uniforms.o.value=al;M.uniforms.l.value=li}
 // light
 const pv=clamp(F.pr,0,1);procs.visible=lap.visible&&pv>.01;if(procs.visible){const M=procs.material,tr=pv<.995;M.transparent=tr;M.uniforms.o.value=pv;M.uniforms.l.value=on*(1-.5*F.sign-.15*F.near)}barP.material.uniforms.l.value=on;lap.updateMatrixWorld();town.update(t+F.flow,cam,F,wide);deck.visible=F.rise<.995;
 logoU.o.value=F.logo*.5;logoGlow.visible=lap.visible&&F.logo>.3; haloU.o.value=F.halo*(.25+.75*Math.max(I.on,0));haloU.s.value=F.hs;haloU.p.value.set(0,F.hy,-7);halo.visible=true;
 beams.visible=F.beam>.01;beamU.o.value=F.beam;beamU.b.value=F.block;beamU.t.value=F.flow+t*(1-F.block*.8);beamU.px.value=wide?0:.7;shield.visible=F.sh>.01;shieldU.o.value=F.sh*(.85+.15*Math.sin(t*3));shieldU.r.value=F.shr;
 tunnel.visible=F.tun>.01;tunU.o.value=F.tun;tunU.v.value=F.gv;tunU.z.value=F.gz*.55+t*.05*(1+F.gv*3);gauge.visible=F.g>.01;gaugeU.o.value=F.g;gaugeU.v.value=F.gv+Math.sin(t*7)*.0025*F.gv;dustU.t.value=t+F.flow;
 const v=(F.gv/.86*94.3).toFixed(1);if(v!==shown)num.textContent=shown=v;
 {const now=tl.time();for(const o of acts){const on=now>=o.a&&now<o.z+.16,k=on?clamp((now-o.z)/.16,0,1)**2:1,s=on?k.toFixed(3):'x';if(s!==o.s){o.s=s;o.b.style.visibility=on?'visible':'hidden';o.b.classList.toggle('live',on);o.b.style.opacity=on?1-k:0;o.b.style.translate=k&&on?`0 ${(-60*k).toFixed(1)}px`:''}}}
 const pr=tl.scrollTrigger.progress;bar.style.transform=`scaleX(${pr.toFixed(4)})`;const d=B.reduce((q,b,i)=>pr*LEN>=b-.35?i:q,0);if(d!==dot){dots[dot]?.removeAttribute('aria-current');dots[dot=d]?.setAttribute('aria-current','true')}
 renderer.render(scene,cam);drawn++;
 // the quality was chosen before the start; it drops while moving only if it must, and rises only at rest, where a change is not felt
 if(!live)acc.length=0;else if(wasLive&&dt<250){acc.push(dt);if(acc.length>=24){const m=[...acc].sort((x,y)=>x-y),avg=m.slice(0,20).reduce((x,y)=>x+y)/20;acc=[];st.fps=1000/avg;
  if(avg>20){good=0;if(st.scale>st.min){st.scale=Math.max(st.min,st.scale*(avg>28?.68:.82));st.drops=(st.drops||0)+1;apply()}else if(!st.light){st.light=true;dust.visible=false;town.light()}else st.idle=false}else if(avg<17.2)good++}}
 if(!live&&good>6&&st.scale<1&&!st.drops){good=0;st.scale=Math.min(1,st.scale*1.15);apply()}
 wasLive=live;
 drawAt=time}
// draws the two heaviest scenes out of sight and picks the resolution this device can hold
function tune(){const gl=renderer.getContext(),px=new Uint8Array(4),p0=tl.progress(),i0={...I};Object.assign(I,{open:1,on:1});let worst=0;st.scale=.5;apply(); // on a small picture, so that it is quick on a slow device
 for(const at of [2.25,3.3]){tl.progress(at/LEN);let best=1e3;for(let n=0;n<5;n++){st.dirty=true;const a=performance.now();frame(a);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);if(n)best=Math.min(best,performance.now()-a);if(n&&best>40)break}worst=Math.max(worst,best)}
 st.cost=worst;tl.progress(p0);Object.assign(I,i0);const room=phone?10:12;st.scale=Math.max(st.min,Math.min(1,.5*Math.sqrt(room/worst)));apply();if(worst>25){st.light=true;dust.visible=false;town.light()}
 last=0;drawAt=0;acc=[];good=0;wasLive=false;st.dirty=true}
function ready(){resize();build();
 // send everything to the graphics card now, not in the middle of the scroll
 renderer.initTexture(tex.A);renderer.initTexture(tex.B);renderer.initTexture(tex.C);scene.traverse(o=>{o.userData.v=o.visible;o.visible=true});renderer.compile(scene,cam);renderer.render(scene,cam);scene.traverse(o=>{o.visible=o.userData.v});
 tune();renderer.setAnimationLoop(frame);root.classList.add('on');const go=()=>{st.dirty=true};
 if(still||scrollY>200)Object.assign(I,{open:1,on:1});else gsap.timeline({onUpdate:go}).to(I,{open:1,duration:1.7,ease:'power3.inOut'},.15).to(I,{on:1,duration:.7,ease:'power2.out'},1.05)}
dots.forEach((a,i)=>a.addEventListener('click',e=>{e.preventDefault();const T=(i===13?LEN:i?B[i]+.14:0)/LEN;scrollTo({top:T*($('#track').offsetHeight-innerHeight),behavior:still?'auto':'smooth'})}));
if(q.has('test'))window.TM={tune,len:LEN,F,C,st,renderer,drawn:()=>drawn,tl:()=>tl,I}}
