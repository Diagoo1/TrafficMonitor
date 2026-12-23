(()=>{var Kd=0,ph=1,Qd=2;var jo=1,jd=2,js=3,zr=0,Wn=1,An=2,cs=0,to=1,mh=2,gh=3,_h=4,tc=5;var us=100,tp=101,ep=102,np=103,ip=104,rp=200,ec=201,sp=202,op=203,xh=204,ta=205,ap=206,lp=207,cp=208,up=209,hp=210,fp=211,dp=212,pp=213,mp=214,yl=0,Ml=1,Sl=2,qs=3,bl=4,wl=5,Tl=6,Al=7,vh=0,gp=1,_p=2,Qi=0,yh=1,Mh=2,Sh=3,bh=4,wh=5,Th=6,Ah=7;var Eh=300,mr=301,kr=302,ea=303,na=304,El=1e3,qi=1001,Cl=1002,Qe=1003,nc=1004;var Ch=1005;var wn=1006,xp=1007;var gr=1008;var fi=1009,Rh=1010,Ph=1011,eo=1012,ic=1013,Bi=1014,Ti=1015,zi=1016,rc=1017,sc=1018,hs=1020,Ih=35902,Lh=35899,Dh=1021,Nh=1022,ki=1023,Zi=1026,ji=1027,Uh=1028,oc=1029,Vr=1030,ac=1031;var lc=1033,ia=33776,ra=33777,sa=33778,oa=33779,cc=35840,uc=35841,hc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37488,_c=37489,aa=37490,xc=37491,vc=37808,yc=37809,Mc=37810,Sc=37811,bc=37812,wc=37813,Tc=37814,Ac=37815,Ec=37816,Cc=37817,Rc=37818,Pc=37819,Ic=37820,Lc=37821,Dc=36492,Nc=36494,Uc=36495,Fc=36283,Oc=36284,la=36285,Bc=36286;var Fo=2300,Rl=2301,xl=2302,lh=2303,ch=2400,uh=2401,hh=2402;var vp=3200;var Fh=0,yp=1,_r="",ci="srgb",os="srgb-linear",Oo="linear",Fe="srgb";var vl=7680;var Mp=519,Sp=512,bp=513,wp=514,Oh=515,Tp=516,Ap=517,Bh=518,zh=519,Ep=35044;var kh="300 es",Si=2e3,Bo=2001;function d_(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var p_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(p_.Float16Array=Float16Array);function m_(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function zo(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Cp(){let r=zo("canvas");return r.style.display="block",r}var Ed={},Ys=null;function Vh(...r){let t="THREE."+r.shift();Ys?Ys("log",t,...r):console.log(t,...r)}function Rp(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ie(...r){r=Rp(r);let t="THREE."+r.shift();if(Ys)Ys("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function ne(...r){r=Rp(r);let t="THREE."+r.shift();if(Ys)Ys("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Yi(...r){let t=r.join(" ");t in Ed||(Ed[t]=!0,ie(...r))}function Pp(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Ip={[yl]:yl,[Sl]:Tl,[bl]:bl,[qs]:wl,[Ml]:Ml,[Tl]:Sl,[Al]:Al,[wl]:qs},Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zu=Math.PI/180,Pl=180/Math.PI;function ca(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pn[r&255]+Pn[r>>8&255]+Pn[r>>16&255]+Pn[r>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]).toLowerCase()}function Te(r,t,e){return Math.max(t,Math.min(e,r))}function g_(r,t){return(r%t+t)%t}function ku(r,t,e){return(1-e)*r+e*t}function zc(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Gh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function __(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function x_(r,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return r;let e=Gh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var Yh=class Yh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yh.prototype.isVector2=!0;var Ee=Yh,$i=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||l!==h||c!==f||u!==g){let p=l*h+c*f+u*g+d*x;p<0&&(h=-h,f=-f,g=-g,x=-x,p=-p);let _=1-a;if(p<.9995){let v=Math.acos(p),E=Math.sin(v);_=Math.sin(_*v)/E,a=Math.sin(a*v)/E,l=l*_+h*a,c=c*_+f*a,u=u*_+g*a,d=d*_+x*a}else{l=l*_+h*a,c=c*_+f*a,u=u*_+g*a,d=d*_+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+u*d+l*f-c*h,t[e+1]=l*g+u*h+c*d-a*f,t[e+2]=c*g+u*f+a*h-l*d,t[e+3]=u*g-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d+h*f*g;break;case"YZX":this._x=h*u*d+c*f*g,this._y=c*f*d+h*u*g,this._z=c*u*g-h*f*d,this._w=c*u*d-h*f*g;break;case"XZY":this._x=h*u*d-c*f*g,this._y=c*f*d-h*u*g,this._z=c*u*g+h*f*d,this._w=c*u*d+h*f*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Te(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zh=class Zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vu.copy(this).projectOnVector(t),this.sub(Vu)}reflect(t){return this.sub(Vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;var J=Zh,Vu=new J,Cd=new $i,Jh=class Jh{constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],x=i[0],p=i[3],_=i[6],v=i[1],E=i[4],M=i[7],A=i[2],w=i[5],m=i[8];return s[0]=o*x+a*v+l*A,s[3]=o*p+a*E+l*w,s[6]=o*_+a*M+l*m,s[1]=c*x+u*v+d*A,s[4]=c*p+u*E+d*w,s[7]=c*_+u*M+d*m,s[2]=h*x+f*v+g*A,s[5]=h*p+f*E+g*w,s[8]=h*_+f*M+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,g=e*d+n*h+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(i*c-u*n)*x,t[2]=(a*n-i*o)*x,t[3]=h*x,t[4]=(u*e-i*l)*x,t[5]=(i*s-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gu.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gu.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jh.prototype.isMatrix3=!0;var oe=Jh,Gu=new oe,Rd=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pd=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v_(){let r={enabled:!0,workingColorSpace:os,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Fe&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(i.r=Xs(i.r),i.g=Xs(i.g),i.b=Xs(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_r?Oo:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[os]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Rd,fromXYZ:Pd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),r}var Me=v_();function dr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Xs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Ls,Il=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=zo("canvas")),Ls.width=t.width,Ls.height=t.height;let i=Ls.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=zo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=dr(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(dr(e[n]/255)*255):e[n]=dr(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},y_=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ca(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement!="undefined"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame!="undefined"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(Hu(i[o].image)):s.push(Hu(i[o]))}else s=Hu(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Hu(r){return typeof HTMLImageElement!="undefined"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&r instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&r instanceof ImageBitmap?Il.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var M_=0,Wu=new J,Tn=class r extends Ji{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=qi,i=qi,s=wn,o=gr,a=ki,l=fi,c=r.DEFAULT_ANISOTROPY,u=_r){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=ca(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case El:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Cl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case El:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Cl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Eh;Tn.DEFAULT_ANISOTROPY=1;var $h=class $h{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Te(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],g=l[9],x=l[2],p=l[6],_=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,M=(f+1)/2,A=(_+1)/2,w=(u+h)/4,m=(d+x)/4,b=(g+p)/4;return E>M&&E>A?E<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(E),i=w/n,s=m/n):M>A?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=b/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=m/s,i=b/s),this.set(n,i,s,e),this}let v=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(p-g)/v,this.y=(d-x)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Te(this.x,t.x,e.x),this.y=Te(this.y,t.y,e.y),this.z=Te(this.z,t.z,e.z),this.w=Te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Te(this.x,t,e),this.y=Te(this.y,t,e),this.z=Te(this.z,t,e),this.w=Te(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;var Ye=$h,Ll=class extends Ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Tn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ko=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Dl=class extends Tn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var jl=class jl{constructor(t,e,n,i,s,o,a,l,c,u,d,h,f,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,h,f,g,x,p)}set(t,e,n,i,s,o,a,l,c,u,d,h,f,g,x,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=s,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=u,_[10]=d,_[14]=h,_[3]=f,_[7]=g,_[11]=x,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ds.setFromMatrixColumn(t,0).length(),s=1/Ds.setFromMatrixColumn(t,1).length(),o=1/Ds.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=o*u,f=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=h-x*c,e[9]=-a*l,e[2]=x-h*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-g,e[6]=x+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,g=c*u,x=c*d;e[0]=h-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*u,e[9]=x-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,g=a*u,x=a*d;e[0]=l*u,e[4]=g*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=x-h*d,e[8]=g*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+g,e[10]=h-x*d}else if(t.order==="XZY"){let h=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=o*u,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(S_,t,b_)}lookAt(t,e,n){let i=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Cr.crossVectors(n,ai),Cr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Cr.crossVectors(n,ai)),Cr.normalize(),Ya.crossVectors(ai,Cr),i[0]=Cr.x,i[4]=Ya.x,i[8]=ai.x,i[1]=Cr.y,i[5]=Ya.y,i[9]=ai.y,i[2]=Cr.z,i[6]=Ya.z,i[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],x=n[6],p=n[10],_=n[14],v=n[3],E=n[7],M=n[11],A=n[15],w=i[0],m=i[4],b=i[8],R=i[12],T=i[1],U=i[5],N=i[9],L=i[13],F=i[2],k=i[6],H=i[10],O=i[14],Z=i[3],q=i[7],P=i[11],gt=i[15];return s[0]=o*w+a*T+l*F+c*Z,s[4]=o*m+a*U+l*k+c*q,s[8]=o*b+a*N+l*H+c*P,s[12]=o*R+a*L+l*O+c*gt,s[1]=u*w+d*T+h*F+f*Z,s[5]=u*m+d*U+h*k+f*q,s[9]=u*b+d*N+h*H+f*P,s[13]=u*R+d*L+h*O+f*gt,s[2]=g*w+x*T+p*F+_*Z,s[6]=g*m+x*U+p*k+_*q,s[10]=g*b+x*N+p*H+_*P,s[14]=g*R+x*L+p*O+_*gt,s[3]=v*w+E*T+M*F+A*Z,s[7]=v*m+E*U+M*k+A*q,s[11]=v*b+E*N+M*H+A*P,s[15]=v*R+E*L+M*O+A*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],g=t[3],x=t[7],p=t[11],_=t[15],v=l*f-c*h,E=a*f-c*d,M=a*h-l*d,A=o*f-c*u,w=o*h-l*u,m=o*d-a*u;return e*(x*v-p*E+_*M)-n*(g*v-p*A+_*w)+i*(g*E-x*A+_*m)-s*(g*M-x*w+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],g=t[12],x=t[13],p=t[14],_=t[15],v=e*a-n*o,E=e*l-i*o,M=e*c-s*o,A=n*l-i*a,w=n*c-s*a,m=i*c-s*l,b=u*x-d*g,R=u*p-h*g,T=u*_-f*g,U=d*p-h*x,N=d*_-f*x,L=h*_-f*p,F=v*L-E*N+M*U+A*T-w*R+m*b;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/F;return t[0]=(a*L-l*N+c*U)*k,t[1]=(i*N-n*L-s*U)*k,t[2]=(x*m-p*w+_*A)*k,t[3]=(h*w-d*m-f*A)*k,t[4]=(l*T-o*L-c*R)*k,t[5]=(e*L-i*T+s*R)*k,t[6]=(p*M-g*m-_*E)*k,t[7]=(u*m-h*M+f*E)*k,t[8]=(o*N-a*T+c*b)*k,t[9]=(n*T-e*N-s*b)*k,t[10]=(g*w-x*M+_*v)*k,t[11]=(d*M-u*w-f*v)*k,t[12]=(a*R-o*U-l*b)*k,t[13]=(e*U-n*R+i*b)*k,t[14]=(x*E-g*A-p*v)*k,t[15]=(u*A-d*E+h*v)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,g=s*d,x=o*u,p=o*d,_=a*d,v=l*c,E=l*u,M=l*d,A=n.x,w=n.y,m=n.z;return i[0]=(1-(x+_))*A,i[1]=(f+M)*A,i[2]=(g-E)*A,i[3]=0,i[4]=(f-M)*w,i[5]=(1-(h+_))*w,i[6]=(p+v)*w,i[7]=0,i[8]=(g+E)*m,i[9]=(p-v)*m,i[10]=(1-(h+x))*m,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Ds.set(i[0],i[1],i[2]).length(),a=Ds.set(i[4],i[5],i[6]).length(),l=Ds.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Li.copy(this);let c=1/o,u=1/a,d=1/l;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=d,Li.elements[9]*=d,Li.elements[10]*=d,e.setFromRotationMatrix(Li),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=Si,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Si)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Bo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=Si,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Si)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Bo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};jl.prototype.isMatrix4=!0;var sn=jl,Ds=new J,Li=new sn,S_=new J(0,0,0),b_=new J(1,1,1),Cr=new J,Ya=new J,ai=new J,Id=new sn,Ld=new $i,Lr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Te(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Id.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Id,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ld.setFromEuler(this),this.setFromQuaternion(Ld,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Lr.DEFAULT_ORDER="XYZ";var Vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},w_=0,Dd=new J,Ns=new $i,lr=new sn,Za=new J,Lo=new J,T_=new J,A_=new $i,Nd=new J(1,0,0),Ud=new J(0,1,0),Fd=new J(0,0,1),Od={type:"added"},E_={type:"removed"},Us={type:"childadded",child:null},Xu={type:"childremoved",child:null},qu=!0,Yu=!0,Ki=class r extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new J,e=new Lr,n=new $i,i=new J(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new oe}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=qu,this.matrixWorldAutoUpdate=Yu,this.matrixWorldNeedsUpdate=!1,this.layers=new Vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Nd,t)}rotateY(t){return this.rotateOnAxis(Ud,t)}rotateZ(t){return this.rotateOnAxis(Fd,t)}translateOnAxis(t,e){return Dd.copy(t).applyQuaternion(this.quaternion),this.position.add(Dd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nd,t)}translateY(t){return this.translateOnAxis(Ud,t)}translateZ(t){return this.translateOnAxis(Fd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Za.copy(t):Za.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(Lo,Za,this.up):lr.lookAt(Za,Lo,this.up),this.quaternion.setFromRotationMatrix(lr),i&&(lr.extractRotation(i.matrixWorld),Ns.setFromRotationMatrix(lr),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Od),Us.child=t,this.dispatchEvent(Us),Us.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E_),Xu.child=t,this.dispatchEvent(Xu),Xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),lr.multiply(t.parent.matrixWorld)),t.applyMatrix4(lr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Od),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,t,T_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,A_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yu=t}};Ki.DEFAULT_UP=new J(0,1,0);var ti=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},C_={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),_=this._getHandJoint(c,x);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(C_)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},es={h:0,s:0,l:0};function Zu(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Me.workingColorSpace){if(t=g_(t,1),e=Te(e,0,1),n=Te(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Zu(o,s,t+1/3),this.g=Zu(o,s,t),this.b=Zu(o,s,t-1/3)}return Me.colorSpaceToWorking(this,i),this}setStyle(t,e=ci){function n(s){s!==void 0&&parseFloat(s)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ci){let n=Lp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}copyLinearToSRGB(t){return this.r=Xs(t.r),this.g=Xs(t.g),this.b=Xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Me.workingToColorSpace(In.copy(this),t),Math.round(Te(In.r*255,0,255))*65536+Math.round(Te(In.g*255,0,255))*256+Math.round(Te(In.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(In.copy(this),e);let n=In.r,i=In.g,s=In.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(In.copy(this),e),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=ci){Me.workingToColorSpace(In.copy(this),t);let e=In.r,n=In.g,i=In.b;return t!==ci?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(es),Di.s===0&&(Di.h=es.h),es.s===0&&(es.h=Di.h);let n=ku(Di.h,es.h,e),i=ku(Di.s,es.s,e),s=ku(Di.l,es.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Se;Se.NAMES=Lp;var Go=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new J,cr=new J,Ju=new J,ur=new J,Fs=new J,Os=new J,Bd=new J,$u=new J,Ku=new J,Qu=new J,ju=new Ye,th=new Ye,eh=new Ye,Ho=class r{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ni.subVectors(t,e),i.cross(Ni);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Ni.subVectors(i,e),cr.subVectors(n,e),Ju.subVectors(t,e);let o=Ni.dot(Ni),a=Ni.dot(cr),l=Ni.dot(Ju),c=cr.dot(cr),u=cr.dot(Ju),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return ju.setScalar(0),th.setScalar(0),eh.setScalar(0),ju.fromBufferAttribute(t,e),th.fromBufferAttribute(t,n),eh.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ju,s.x),o.addScaledVector(th,s.y),o.addScaledVector(eh,s.z),o}static isFrontFacing(t,e,n,i){return Ni.subVectors(n,e),cr.subVectors(t,e),Ni.cross(cr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Ni.cross(cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Fs.subVectors(i,n),Os.subVectors(s,n),$u.subVectors(t,n);let l=Fs.dot($u),c=Os.dot($u);if(l<=0&&c<=0)return e.copy(n);Ku.subVectors(t,i);let u=Fs.dot(Ku),d=Os.dot(Ku);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Fs,o);Qu.subVectors(t,s);let f=Fs.dot(Qu),g=Os.dot(Qu);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Os,a);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Bd.subVectors(s,i),a=(d-u)/(d-u+(f-g)),e.copy(i).addScaledVector(Bd,a);let _=1/(p+x+h);return o=x*_,a=h*_,e.copy(n).addScaledVector(Fs,o).addScaledVector(Os,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Dr=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ja.copy(n.boundingBox)),Ja.applyMatrix4(t.matrixWorld),this.union(Ja)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),$a.subVectors(this.max,Do),Bs.subVectors(t.a,Do),zs.subVectors(t.b,Do),ks.subVectors(t.c,Do),!nh(R_,Bs,zs,ks,$a)))return!1;Rr.subVectors(zs,Bs),Pr.subVectors(ks,zs),ns.subVectors(Bs,ks);let e=[0,-Rr.z,Rr.y,0,-Pr.z,Pr.y,0,-ns.z,ns.y,Rr.z,0,-Rr.x,Pr.z,0,-Pr.x,ns.z,0,-ns.x,-Rr.y,Rr.x,0,-Pr.y,Pr.x,0,-ns.y,ns.x,0];return nh(e,Bs,zs,ks,$a)?(Ka.crossVectors(Rr,Pr),e=[Ka.x,Ka.y,Ka.z],nh(e,Bs,zs,ks,$a)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hr=[new J,new J,new J,new J,new J,new J,new J,new J],Ui=new J,Ja=new Dr,Bs=new J,zs=new J,ks=new J,Rr=new J,Pr=new J,ns=new J,Do=new J,$a=new J,Ka=new J,is=new J,R_=[1,0,0,0,1,0,0,0,1];function nh(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){is.fromArray(r,s);let a=i.x*Math.abs(is.x)+i.y*Math.abs(is.y)+i.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),u=n.dot(is);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dn=new J,Qa=new Ee,P_=0,Hn=class extends Ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:P_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ep,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Gh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qa.fromBufferAttribute(this,e),Qa.applyMatrix3(t),this.setXY(e,Qa.x,Qa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):__(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):x_(t,this.array)}};var Wo=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xo=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var bi=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},I_=new Dr,No=new J,ih=new J,$s=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):I_.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;No.subVectors(t,this.center);let e=No.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(No,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(No.copy(t.center).add(ih)),this.expandByPoint(No.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L_=0,Mi=new sn,rh=new Ki,Vs=new J,li=new Dr,Uo=new Dr,Wi=new J,ja=new J,tl=new J,Oi=class r extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d_(t)?Xo:Wo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,n){return Mi.makeTranslation(t,e,n),this.applyMatrix4(Mi),this}scale(t,e,n){return Mi.makeScale(t,e,n),this.applyMatrix4(Mi),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new bi(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];li.setFromBufferAttribute(s),this.morphTargetsRelative?(ja.addVectors(this.boundingBox.min,li.min),tl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ja),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(ja.addVectors(li.min,Uo.min),tl.addVectors(li.max,Uo.max),li.expandByPoint(ja),li.expandByPoint(tl)):(li.expandByPoint(Uo.min),li.expandByPoint(Uo.max))}li.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Wi.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Wi));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wi.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(t,c),Wi.add(Vs)),i=Math.max(i,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new J,l[R]=new J;let u=new J,d=new J,h=new J,f=new Ee,g=new Ee,x=new Ee,p=new J,_=new J;function v(R,T,U){c[R]=c[T]=c[U]=1,u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,T),h.fromBufferAttribute(n,U),f.fromBufferAttribute(s,R),g.fromBufferAttribute(s,T),x.fromBufferAttribute(s,U),d.sub(u),h.sub(u),g.sub(f),x.sub(f);let N=1/(g.x*x.y-x.x*g.y);isFinite(N)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(N),_.copy(h).multiplyScalar(g.x).addScaledVector(d,-x.x).multiplyScalar(N),a[R].add(p),a[T].add(p),a[U].add(p),l[R].add(_),l[T].add(_),l[U].add(_))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let R=0,T=E.length;R<T;++R){let U=E[R],N=U.start,L=U.count;for(let F=N,k=Math.min(t.count,N+L);F<k;F+=3)v(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new J,A=new J,w=new J,m=new J;function b(R){w.fromBufferAttribute(i,R),m.copy(w);let T=a[R];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),A.crossVectors(m,T);let N=A.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,N)}for(let R=0,T=n.count;R<T;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new J,s=new J,o=new J,a=new J,l=new J,c=new J,u=new J,d=new J;if(t)for(let h=0,f=t.count;h<f;h+=3){let g=t.getX(h+0),x=t.getX(h+1),p=t.getX(h+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,g=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let _=0;_<u;_++)h[g++]=c[f++]}return new Hn(h,u,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new J,D_=new J,N_=new oe,Fi=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=sh.subVectors(n,e).cross(D_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(sh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||N_.getNormalMatrix(t),i=this.coplanarPoint(sh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},U_=0,as=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:U_++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=to,this.side=zr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xh,this.blendDst=ta,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vl,this.stencilZFail=vl,this.stencilZPass=vl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var fr=new J,oh=new J,el=new J,nl=new J,Nl=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=fr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fr.copy(this.origin).addScaledVector(this.direction,e),fr.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oh.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(oh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(el),a=nl.dot(this.direction),l=-nl.dot(el),c=nl.lengthSq(),u=Math.abs(1-o*o),d,h,f,g;if(u>0)if(d=o*l-a,h=o*a-l,g=s*u,d>=0)if(h>=-g)if(h<=g){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(oh).addScaledVector(el,h),f}intersectSphere(t,e){if(t.radius<0)return null;fr.subVectors(t.center,this.origin);let n=fr.dot(this.direction),i=fr.dot(fr)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,fr)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,p=e.z-o.z,_=n.x-o.x,v=n.y-o.y,E=n.z-o.z,M=Math.abs(l),A=Math.abs(c),w=Math.abs(u),m,b,R,T,U,N,L,F,k,H,O,Z;if(M>=A&&M>=w?(R=l,N=d,k=g,Z=_,l>=0?(m=c,b=u,T=h,U=f,L=x,F=p,H=v,O=E):(m=u,b=c,T=f,U=h,L=p,F=x,H=E,O=v)):A>=w?(R=c,N=h,k=x,Z=v,c>=0?(m=u,b=l,T=f,U=d,L=p,F=g,H=E,O=_):(m=l,b=u,T=d,U=f,L=g,F=p,H=_,O=E)):(R=u,N=f,k=p,Z=E,u>=0?(m=l,b=c,T=d,U=h,L=g,F=x,H=_,O=v):(m=c,b=l,T=h,U=d,L=x,F=g,H=v,O=_)),R===0)return null;let q=m/R,P=b/R,gt=1/R,Et=T-q*N,Jt=U-P*N,$=L-q*k,vt=F-P*k,Ct=H-q*Z,It=O-P*Z,Mt=Ct*vt-It*$,Gt=Et*It-Jt*Ct,Pe=$*Jt-vt*Et;if(i){if(Mt<0||Gt<0||Pe<0)return null}else if((Mt<0||Gt<0||Pe<0)&&(Mt>0||Gt>0||Pe>0))return null;let zt=Mt+Gt+Pe;if(zt===0)return null;let jt=gt*(Mt*N+Gt*k+Pe*Z);return(zt>0?jt<0:jt>0)?null:this.at(jt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ul=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zd=new sn,rs=new Nl,il=new $s,kd=new J,rl=new J,sl=new J,ol=new J,Vd=new J,Gd=new J,Hd=new J,al=new Ee,ll=new Ee,cl=new Ee,ah=new Ye,ul=new Ye,Wd=new J,hl=new J,wi=class extends Ki{constructor(t=new Oi,e=new Ul){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){ul.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(ah.fromBufferAttribute(o[c],e),a?ul.addScaledVector(ah,d):ul.addScaledVector(ah.sub(n),d))}n.add(ul)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(s),rs.copy(t.ray).recast(t.near),!(il.containsPoint(rs.origin)===!1&&(rs.intersectSphere(il,kd)===null||rs.origin.distanceToSquared(kd)>(t.far-t.near)**2))&&(zd.copy(s).invert(),rs.copy(t.ray).applyMatrix4(zd),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],_=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,A=E;M<A;M+=3){let w=a.getX(M),m=a.getX(M+1),b=a.getX(M+2);i=fl(this,_,t,n,c,u,d,w,m,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let v=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);i=fl(this,o,t,n,c,u,d,v,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let p=h[g],_=o[p.materialIndex],v=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=v,A=E;M<A;M+=3){let w=M,m=M+1,b=M+2;i=fl(this,_,t,n,c,u,d,w,m,b),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=g,_=x;p<_;p+=3){let v=p,E=p+1,M=p+2;i=fl(this,o,t,n,c,u,d,v,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function F_(r,t,e,n,i,s,o,a){let l;if(t.side===Wn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===zr,a),l===null)return null;hl.copy(a),hl.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(hl);return c<e.near||c>e.far?null:{distance:c,point:hl.clone(),object:r}}function fl(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,rl),r.getVertexAttribute("position",l,sl),r.getVertexAttribute("position",c,ol);let u=F_(r,t,e,n,rl,sl,ol,Wd);if(u){let d=new J;Ho.getBarycoord(Wd,rl,sl,ol,d),i&&(r.getVertexAttribute("uv",a,al),r.getVertexAttribute("uv",l,ll),r.getVertexAttribute("uv",c,cl),u.uv=new Ee().addScaledVector(al,d.x).addScaledVector(ll,d.y).addScaledVector(cl,d.z)),s&&(r.getVertexAttribute("uv1",a,al),r.getVertexAttribute("uv1",l,ll),r.getVertexAttribute("uv1",c,cl),u.uv1=new Ee().addScaledVector(al,d.x).addScaledVector(ll,d.y).addScaledVector(cl,d.z)),o&&(r.getVertexAttribute("normal",a,Vd),r.getVertexAttribute("normal",l,Gd),r.getVertexAttribute("normal",c,Hd),u.normal=new J().addScaledVector(Vd,d.x).addScaledVector(Gd,d.y).addScaledVector(Hd,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new J,materialIndex:0};Ho.getNormal(rl,sl,ol,h.normal),u.face=h,u.barycoord=d}return u}var Fl=class extends Tn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Qe,u=Qe,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nr=class extends Hn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ss=new $s,O_=new Ee(.5,.5),dl=new J,ls=class{constructor(t=new Fi,e=new Fi,n=new Fi,i=new Fi,s=new Fi,o=new Fi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Si,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],g=s[8],x=s[9],p=s[10],_=s[11],v=s[12],E=s[13],M=s[14],A=s[15];if(i[0].setComponents(c-o,f-u,_-g,A-v).normalize(),i[1].setComponents(c+o,f+u,_+g,A+v).normalize(),i[2].setComponents(c+a,f+d,_+x,A+E).normalize(),i[3].setComponents(c-a,f-d,_-x,A-E).normalize(),n)i[4].setComponents(l,h,p,M).normalize(),i[5].setComponents(c-l,f-h,_-p,A-M).normalize();else if(i[4].setComponents(c-l,f-h,_-p,A-M).normalize(),e===Si)i[5].setComponents(c+l,f+h,_+p,A+M).normalize();else if(e===Bo)i[5].setComponents(l,h,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){ss.center.set(0,0,0);let e=O_.distanceTo(t.center);return ss.radius=.7071067811865476+e,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(dl.x=i.normal.x>0?t.max.x:t.min.x,dl.y=i.normal.y>0?t.max.y:t.min.y,dl.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new sn,Ol=class r{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Xd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new ls),n[i].setFromProjectionMatrix(Xd,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new ls),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var qo=class extends Tn{constructor(t=[],e=mr,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Yo=class extends Tn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var pr=class extends Tn{constructor(t,e,n=Bi,i,s,o,a=Qe,l=Qe,c,u=Zi,d=1){if(u!==Zi&&u!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends pr{constructor(t,e=Bi,n=mr,i,s,o=Qe,a=Qe,l,c=Zi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jo=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ur=class r extends Oi{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,s,0),g("z","y","x",1,-1,n,e,-t,o,s,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new bi(c,3)),this.setAttribute("normal",new bi(u,3)),this.setAttribute("uv",new bi(d,2));function g(x,p,_,v,E,M,A,w,m,b,R){let T=M/m,U=A/b,N=M/2,L=A/2,F=w/2,k=m+1,H=b+1,O=0,Z=0,q=new J;for(let P=0;P<H;P++){let gt=P*U-L;for(let Et=0;Et<k;Et++){let Jt=Et*T-N;q[x]=Jt*v,q[p]=gt*E,q[_]=F,c.push(q.x,q.y,q.z),q[x]=0,q[p]=0,q[_]=w>0?1:-1,u.push(q.x,q.y,q.z),d.push(Et/m),d.push(1-P/b),O+=1}}for(let P=0;P<b;P++)for(let gt=0;gt<m;gt++){let Et=h+gt+k*P,Jt=h+gt+k*(P+1),$=h+(gt+1)+k*(P+1),vt=h+(gt+1)+k*P;l.push(Et,Jt,vt),l.push(Jt,$,vt),Z+=6}a.addGroup(f,Z,R),f+=Z,h+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var $o=class r extends Oi{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],g=[],x=[],p=[];for(let _=0;_<u;_++){let v=_*h-o;for(let E=0;E<c;E++){let M=E*d-s;g.push(M,-v,0),x.push(0,0,1),p.push(E/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let E=v+c*_,M=v+c*(_+1),A=v+1+c*(_+1),w=v+1+c*_;f.push(E,M,w),f.push(M,A,w)}this.setIndex(f),this.setAttribute("position",new bi(g,3)),this.setAttribute("normal",new bi(x,3)),this.setAttribute("uv",new bi(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function fs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(qd(i))i.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qd(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ln(r){let t={};for(let e=0;e<r.length;e++){let n=fs(r[e]);for(let i in n)t[i]=n[i]}return t}function qd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function B_(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Hh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Dp={clone:fs,merge:Ln},z_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hn=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=z_,this.fragmentShader=k_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=B_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"v3":this.uniforms[n].value=new J().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ye().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new sn().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bl=class extends hn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zl=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kl=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function pl(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Fr=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vl=class extends Fr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case uh:s=t,a=2*e-n;break;case hh:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case uh:o=t,l=2*n-e;break;case hh:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,_=-h*p+2*h*x-h*g,v=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,E=(-1-f)*p+(1.5+f)*x+.5*g,M=f*p-f*x;for(let A=0;A!==a;++A)s[A]=_*o[u+A]+v*o[c+A]+E*o[l+A]+M*o[d+A];return s}},Gl=class extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Hl=class extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wl=class extends Fr{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-e)/(i-e),x=1-g;for(let p=0;p!==a;++p)s[p]=o[c+p]*x+o[l+p]*g;return s}let h=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],p=o[l+g],_=f*h+g*2,v=d[_],E=d[_+1],M=t*h+g*2,A=u[M],w=u[M+1],m=G_(n,e,v,A,i);s[g]=Np(m,x,E,w,p)}return s}};function Np(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function V_(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function G_(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Np(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=V_(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var hi=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),pl(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Fo:e=this.InterpolantFactoryMethodDiscrete;break;case Rl:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case lh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fo;case this.InterpolantFactoryMethodLinear:return Rl;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return lh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;pl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;pl(this.settings)&&(Zd(this.settings.inTangents,t),Zd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&m_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===xl,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[h+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,pl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function Zd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Rl;var Or=class extends hi{constructor(t,e,n){super(t,e,n)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Fo;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};Xl.prototype.ValueTypeName="color";var ql=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};ql.prototype.ValueTypeName="number";var Yl=class extends Fr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)$i.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ko=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Yl(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Br=class extends hi{constructor(t,e,n){super(t,e,n)}};Br.prototype.ValueTypeName="string";Br.prototype.ValueBufferType=Array;Br.prototype.DefaultInterpolation=Fo;Br.prototype.InterpolantFactoryMethodLinear=void 0;Br.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends hi{constructor(t,e,n,i){super(t,e,n,i)}};Zl.prototype.ValueTypeName="vector";var Jl=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Up=new Jl,$l=class{constructor(t){this.manager=t!==void 0?t:Up,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var ml=new J,gl=new $i,Xi=new J,Qo=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ml,gl,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,Xi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ir=new J,Jd=new Ee,$d=new Ee,Gn=class extends Qo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pl*2*Math.atan(Math.tan(zu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z)}getViewSize(t,e){return this.getViewBounds(t,Jd,$d),e.subVectors($d,Jd)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zu*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kl=class extends Qo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ks=class extends Oi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Hs=-90,Ws=1,Qs=class extends Ki{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gn(Hs,Ws,t,e);i.layers=this.layers,this.add(i);let s=new Gn(Hs,Ws,t,e);s.layers=this.layers,this.add(s);let o=new Gn(Hs,Ws,t,e);o.layers=this.layers,this.add(o);let a=new Gn(Hs,Ws,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Hs,Ws,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Hs,Ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ql=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wh="\\[\\]\\.:\\/",H_=new RegExp("["+Wh+"]","g"),Xh="[^"+Wh+"]",W_="[^"+Wh.replace("\\.","")+"]",X_=/((?:WC+[\/:])*)/.source.replace("WC",Xh),q_=/(WCOD+)?/.source.replace("WCOD",W_),Y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xh),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xh),J_=new RegExp("^"+X_+q_+Y_+Z_+"$"),$_=["material","materials","bones","map"],_l=["__proto__","constructor","prototype"],fh=class{constructor(t,e,n){let i=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},qe=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(H_,"")}static parseTrackName(t){let e=J_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);$_.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(_l.includes(n)||_l.includes(e.objectIndex)||_l.includes(i)||_l.includes(s)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qe.Composite=fh;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qb=new Float32Array(1);var Kh=class Kh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};Kh.prototype.isMatrix2=!0;var dh=Kh;function qh(r,t,e,n){let i=K_(n);switch(e){case Dh:return r*t;case Uh:return r*t/i.components*i.byteLength;case oc:return r*t/i.components*i.byteLength;case Vr:return r*t*2/i.components*i.byteLength;case ac:return r*t*2/i.components*i.byteLength;case Nh:return r*t*3/i.components*i.byteLength;case ki:return r*t*4/i.components*i.byteLength;case lc:return r*t*4/i.components*i.byteLength;case ia:case ra:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sa:case oa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case uc:case fc:return Math.max(r,16)*Math.max(t,8)/4;case cc:case hc:return Math.max(r,8)*Math.max(t,8)/2;case dc:case pc:case gc:case _c:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case mc:case aa:case xc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case yc:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case wc:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Dc:case Nc:case Uc:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Fc:case Oc:return Math.ceil(r/4)*Math.ceil(t/4)*8;case la:case Bc:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K_(r){switch(r){case fi:case Rh:return{byteLength:1,components:1};case eo:case Ph:case zi:return{byteLength:2,components:1};case rc:case sc:return{byteLength:2,components:4};case Bi:case ic:case Ti:return{byteLength:4,components:1};case Ih:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window!="undefined"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function im(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function j_(r){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,d),l.onUploadCallback();let g;if(u instanceof Float32Array)g=r.FLOAT;else if(typeof Float16Array!="undefined"&&u instanceof Float16Array)g=r.HALF_FLOAT;else if(u instanceof Uint16Array)g=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)g=r.SHORT;else if(u instanceof Uint32Array)g=r.UNSIGNED_INT;else if(u instanceof Int32Array)g=r.INT;else if(u instanceof Int8Array)g=r.BYTE;else if(u instanceof Uint8Array)g=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)g=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:g,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let g=1;g<h.length;g++){let x=h[f],p=h[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++f,h[f]=p)}h.length=f+1;for(let g=0,x=h.length;g<x;g++){let p=h[g];r.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,d0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,p0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,w0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,K0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Q0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,j0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ax=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cx=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xx=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Sx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,ov=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,av=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_v=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,yv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,wv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Av=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Cv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Rv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:r0,alphatest_pars_fragment:s0,aomap_fragment:o0,aomap_pars_fragment:a0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:h0,bsdfs:f0,iridescence_fragment:d0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:M0,color_vertex:S0,common:b0,defaultnormal_vertex:w0,displacementmap_pars_vertex:T0,displacementmap_vertex:A0,emissivemap_fragment:E0,emissivemap_pars_fragment:C0,colorspace_fragment:R0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:O0,fog_fragment:B0,fog_pars_fragment:z0,gradientmap_pars_fragment:k0,lightmap_pars_fragment:V0,lights_lambert_fragment:G0,lights_lambert_pars_fragment:H0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:Z0,lights_phong_pars_fragment:J0,lights_physical_fragment:$0,lights_physical_pars_fragment:K0,lights_fragment_begin:Q0,lights_fragment_maps:j0,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:sx,map_fragment:ox,map_pars_fragment:ax,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:hx,morphinstance_vertex:fx,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:_x,normal_fragment_maps:xx,normal_pars_fragment:vx,normal_pars_vertex:yx,normal_vertex:Mx,normalmap_pars_fragment:Sx,clearcoat_normal_fragment_begin:bx,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Ex,packing:Cx,premultiplied_alpha_fragment:Rx,project_vertex:Px,dithering_fragment:Ix,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:zx,skinning_pars_vertex:kx,skinning_vertex:Vx,skinnormal_vertex:Gx,specularmap_fragment:Hx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:qx,transmission_fragment:Yx,transmission_pars_fragment:Zx,uv_pars_fragment:Jx,uv_pars_vertex:$x,uv_vertex:Kx,worldpos_vertex:Qx,background_vert:jx,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:rv,depth_vert:sv,depth_frag:ov,distance_vert:av,distance_frag:lv,equirect_vert:cv,equirect_frag:uv,linedashed_vert:hv,linedashed_frag:fv,meshbasic_vert:dv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:_v,meshmatcap_frag:xv,meshnormal_vert:vv,meshnormal_frag:yv,meshphong_vert:Mv,meshphong_frag:Sv,meshphysical_vert:bv,meshphysical_frag:wv,meshtoon_vert:Tv,meshtoon_frag:Av,points_vert:Ev,points_frag:Cv,shadow_vert:Rv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},fa=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ur(5,5,5),s=new hn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:cs});s.uniforms.tEquirect.value=e;let o=new wi(i,s),a=e.minFilter;return e.minFilter===gr&&(e.minFilter=wn),new Qs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Gc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new wi(new Ur(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mr||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hc(r,t,e){return new fa(r,{minFilter:gr,generateMipmaps:t,type:zi,colorSpace:os,depthBuffer:e})}function io(r,t,e){return new hn({name:r,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Wn,blending:cs,depthTest:!1,depthWrite:!1})}function Fp(r){return io(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Op(r){return io(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Dv=256,Bp=256,Nv=512,tf=class{constructor(t){this._cubeMapGenerator=new Gc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(zc(6/s),16),Dv),a=Math.min(2*o,Bp),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hc(o,!1,!1),n.texture.minFilter=wn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Uv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===mr||t.mapping===kr?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(zc(i),Bp),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hc(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Uv(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Bt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},er={basic:{uniforms:Ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ln([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ln([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ln([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ln([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ln([Bt.points,Bt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ln([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ln([Bt.common,Bt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ln([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ln([Bt.sprite,Bt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Ln([Bt.common,Bt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Ln([Bt.lights,Bt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};er.physical={uniforms:Ln([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var kc={r:0,b:0,g:0},Fv=new sn,rm=new oe;rm.set(-1,0,0,0,1,0,0,0,1);function Ov(r,t,e,n,i,s){let o=new Se(0),a=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,g=null;function x(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let m=w.mapping;(m===mr||m===kr||m===ea||m===na)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(A):w=t.get(w)}return w}function p(A){let w=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let b=A.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==b){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new tf(r)),m.renderTarget=g.fromTexture(w,b,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function _(A){let w=!1,m=x(A);m===null?E(o,a):m&&m.isColor&&(E(m,1),w=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(A,w){let m=x(w);m&&m.isCubeTexture?(c===void 0&&(c=new wi(new Ur(1,1,1),new hn({name:"BackgroundCubeMaterial",uniforms:fs(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=Me.getTransfer(m.colorSpace)!==Fe,(u!==m||d!==m.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=m,d=m.version,h=r.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new wi(new $o(2,2),new hn({name:"BackgroundMaterial",uniforms:fs(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:zr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Me.getTransfer(m.colorSpace)!==Fe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||d!==m.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=m,d=m.version,h=r.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,w){A.getRGB(kc,Hh(r)),e.buffers.color.setClear(kc.r,kc.g,kc.b,w,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(A,w=1){o.set(A),a=w,E(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,E(o,a)},render:_,addToRenderList:v,dispose:M}}function Bv(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(U,N,L,F,k){let H=!1,O=d(U,F,L,N);s!==O&&(s=O,c(s.object)),H=f(U,F,L,k),H&&g(U,F,L,k),k!==null&&t.update(k,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(U,N,L,F),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return r.createVertexArray()}function c(U){return r.bindVertexArray(U)}function u(U){return r.deleteVertexArray(U)}function d(U,N,L,F){let k=F.wireframe===!0,H=n[N.id];H===void 0&&(H={},n[N.id]=H);let O=U.isInstancedMesh===!0?U.id:0,Z=H[O];Z===void 0&&(Z={},H[O]=Z);let q=Z[L.id];q===void 0&&(q={},Z[L.id]=q);let P=q[k];return P===void 0&&(P=h(l()),q[k]=P),P}function h(U){let N=[],L=[],F=[];for(let k=0;k<e;k++)N[k]=0,L[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:F,object:U,attributes:{},index:null}}function f(U,N,L,F){let k=s.attributes,H=N.attributes,O=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=k[q],Et=H[q];if(Et===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor)),gt===void 0||gt.attribute!==Et||Et&&gt.data!==Et.data)return!0;O++}return s.attributesNum!==O||s.index!==F}function g(U,N,L,F){let k={},H=N.attributes,O=0,Z=L.getAttributes();for(let q in Z)if(Z[q].location>=0){let gt=H[q];gt===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(gt=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(gt=U.instanceColor));let Et={};Et.attribute=gt,gt&&gt.data&&(Et.data=gt.data),k[q]=Et,O++}s.attributes=k,s.attributesNum=O,s.index=F}function x(){let U=s.newAttributes;for(let N=0,L=U.length;N<L;N++)U[N]=0}function p(U){_(U,0)}function _(U,N){let L=s.newAttributes,F=s.enabledAttributes,k=s.attributeDivisors;L[U]=1,F[U]===0&&(r.enableVertexAttribArray(U),F[U]=1),k[U]!==N&&(r.vertexAttribDivisor(U,N),k[U]=N)}function v(){let U=s.newAttributes,N=s.enabledAttributes;for(let L=0,F=N.length;L<F;L++)N[L]!==U[L]&&(r.disableVertexAttribArray(L),N[L]=0)}function E(U,N,L,F,k,H,O){O===!0?r.vertexAttribIPointer(U,N,L,k,H):r.vertexAttribPointer(U,N,L,F,k,H)}function M(U,N,L,F){x();let k=F.attributes,H=L.getAttributes(),O=N.defaultAttributeValues;for(let Z in H){let q=H[Z];if(q.location>=0){let P=k[Z];if(P===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(P=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(P=U.instanceColor)),P!==void 0){let gt=P.normalized,Et=P.itemSize,Jt=t.get(P);if(Jt===void 0)continue;let $=Jt.buffer,vt=Jt.type,Ct=Jt.bytesPerElement,It=vt===r.INT||vt===r.UNSIGNED_INT||P.gpuType===ic;if(P.isInterleavedBufferAttribute){let Mt=P.data,Gt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Pe=P.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let zt=0;zt<q.locationSize;zt++)_(q.location+zt,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<q.locationSize;zt++)p(q.location+zt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let zt=0;zt<q.locationSize;zt++)E(q.location+zt,Et/q.locationSize,vt,gt,Gt*Ct,(Pe+Et/q.locationSize*zt)*Ct,It)}else{if(P.isInstancedBufferAttribute){for(let Mt=0;Mt<q.locationSize;Mt++)_(q.location+Mt,P.meshPerAttribute);U.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let Mt=0;Mt<q.locationSize;Mt++)p(q.location+Mt);r.bindBuffer(r.ARRAY_BUFFER,$);for(let Mt=0;Mt<q.locationSize;Mt++)E(q.location+Mt,Et/q.locationSize,vt,gt,Et*Ct,Et/q.locationSize*Mt*Ct,It)}}else if(O!==void 0){let gt=O[Z];if(gt!==void 0)switch(gt.length){case 2:r.vertexAttrib2fv(q.location,gt);break;case 3:r.vertexAttrib3fv(q.location,gt);break;case 4:r.vertexAttrib4fv(q.location,gt);break;default:r.vertexAttrib1fv(q.location,gt)}}}}v()}function A(){R();for(let U in n){let N=n[U];for(let L in N){let F=N[L];for(let k in F){let H=F[k];for(let O in H)u(H[O].object),delete H[O];delete F[k]}}delete n[U]}}function w(U){if(n[U.id]===void 0)return;let N=n[U.id];for(let L in N){let F=N[L];for(let k in F){let H=F[k];for(let O in H)u(H[O].object),delete H[O];delete F[k]}}delete n[U.id]}function m(U){for(let N in n){let L=n[N];for(let F in L){let k=L[F];if(k[U.id]===void 0)continue;let H=k[U.id];for(let O in H)u(H[O].object),delete H[O];delete k[U.id]}}}function b(U){for(let N in n){let L=n[N],F=U.isInstancedMesh===!0?U.id:0,k=L[F];if(k!==void 0){for(let H in k){let O=k[H];for(let Z in O)u(O[Z].object),delete O[Z];delete k[H]}delete L[F],Object.keys(L).length===0&&delete n[N]}}}function R(){T(),o=!0,s!==i&&(s=i,c(s.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:T,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:x,enableAttribute:p,disableUnusedAttributes:v}}function zv(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function kv(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(m){return!(m!==ki&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==fi&&m!==Ti&&!b&&n.convert(m)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),_=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),E=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),A=r.getParameter(r.MAX_SAMPLES),w=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:w}}function Vv(r){let t=this,e=null,n=0,i=!1,s=!1,o=new Fi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,_=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?u(null):c();else{let v=s?0:n,E=v*4,M=_.clippingState||null;l.value=M,M=u(g,h,E,f);for(let A=0;A!==E;++A)M[A]=e[A];_.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let _=f+x*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<_)&&(p=new Float32Array(_));for(let E=0,M=f;E!==x;++E,M+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(p,M),p[M+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var zp=256,Gv=3,Hv=20,sm=256,om=16,Wv=3,Xv=new J,qv=new Se,Wc=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=Xv}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(qv));let p=new Qs(n,i,u);return p.position.copy(a),p.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zp,zc(t))}_fromTexture(t,e){t.mapping===mr||t.mapping===kr?this._setSize(t.image.length===0?zp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hc(t,!1,!1),n=Math.log2(t)-Gv;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Zv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/om);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-Wv)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(sm*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jv());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function Yv(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Zv(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:om}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Jv(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Hv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function $v(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===ea||f===na)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new fa(g.height);return x.fromEquirectangularTexture(r,h),t.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===ea||f===na,x=f===mr||f===kr;if(g||x){let p=e.get(h),_=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new Wc(r)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let v=h.image;return g&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new Wc(r)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===ea?h.mapping=mr:f===na&&(h.mapping=kr),h}function l(h){let f=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&f++;return f===g}function c(h){let f=h.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Kv(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Yi("WebGLRenderer: "+n+" extension not supported."),i}}}function Qv(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let x=s.get(g);x&&(t.remove(x),s.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function u(g){let x=g.attributes;for(let p in x)t.update(x[p],r.ARRAY_BUFFER)}function d(g){let x=g.index,p=g.attributes.position,_=0;if(p===void 0)return;let v=x!==null?x.count:p.count-1,E=p.count>=65535?Xo:Wo,M=new E(Math.ceil(v/3)*6,1),A=M.array;if(x!==null){let m=x.array;_=x.version;for(let b=0,R=0;b<v;b+=3){let T=m[b+0],U=m[b+1],N=m[b+2];A[R++]=T,A[R++]=U,A[R++]=U,A[R++]=N,A[R++]=N,A[R++]=T}}else{_=p.version;for(let m=0,b=0;m<v;m+=3){let R=m+0,T=m+1,U=m+2;A[b++]=R,A[b++]=T,A[b++]=T,A[b++]=U,A[b++]=U,A[b++]=R}}M.version=_;let w=s.get(g);w&&t.remove(w),s.set(g,M)}function h(g){let x=s.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&d(g)}else d(g);return s.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function jv(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function ty(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ey(r,t,e){let n=new WeakMap,i=new Ye;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let R=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let M=a.attributes.position.count*E,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*A*4*d),m=new ko(w,M,A,d);m.type=Ti,m.needsUpdate=!0;let b=E*4;for(let T=0;T<d;T++){let U=p[T],N=_[T],L=v[T],F=M*A*4*T;for(let k=0;k<U.count;k++){let H=k*b;f===!0&&(i.fromBufferAttribute(U,k),w[F+H+0]=i.x,w[F+H+1]=i.y,w[F+H+2]=i.z,w[F+H+3]=0),g===!0&&(i.fromBufferAttribute(N,k),w[F+H+4]=i.x,w[F+H+5]=i.y,w[F+H+6]=i.z,w[F+H+7]=0),x===!0&&(i.fromBufferAttribute(L,k),w[F+H+8]=i.x,w[F+H+9]=i.y,w[F+H+10]=i.z,w[F+H+11]=L.itemSize===4?i.w:1)}}h={count:d,texture:m,size:new Ee(M,A)},n.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function ny(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var iy={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[bh]:"ACES_FILMIC_TONE_MAPPING",[Th]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[wh]:"CUSTOM_TONE_MAPPING"};function ry(r,t,e,n,i,s){let o=new ui(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Oi;u.setAttribute("position",new bi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new bi([0,2,0,0,2,0],2));let d=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new wi(u,d),f=new Kl(-1,1,1,-1,0,1),g=null,x=null,p=!1,_,v=null,E=[],M=!1,A=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),l!==null&&l.setSize(w,m);for(let b=0;b<E.length;b++){let R=E[b];R.setSize&&R.setSize(w,m)}},this.setEffects=function(w){E=w,M=E.length>0&&E[0].isRenderPass===!0;let m=o.width,b=o.height;E.length>0&&a===null&&(a=new ui(m,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(m,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&E.some(T=>T.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new pr(m,b),s===!0&&(c.format=ji,c.type=hs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let T=0;T<E.length;T++){let U=E[T];U.setSize&&U.setSize(m,b),R&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(w,m){if(p||w.toneMapping===Qi&&E.length===0)return!1;if(v=m,m!==null){let b=m.width,R=m.height;(o.width!==b||o.height!==R)&&this.setSize(b,R)}return M===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=Qi,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=_,p=!0;let m=performance.now(),b=(m-A)/1e3;A=m;let R=o,T=a;for(let U=0;U<E.length;U++){let N=E[U];N.enabled!==!1&&(N.render(w,T,R,b),N.needsSwap!==!1&&(R=T,T=T===a?l:a))}if(g!==w.outputColorSpace||x!==w.toneMapping){g=w.outputColorSpace,x=w.toneMapping,d.defines={},Me.getTransfer(g)===Fe&&(d.defines.SRGB_TRANSFER="");let U=iy[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(v),w.render(h,f),v=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var am=new Tn,lm=new pr(1,1),cm=new Zo(1),um=new ko,hm=new Dl,fm=new qo,kp=[],Vp=[],Gp=new Float32Array(16),Hp=new Float32Array(9),Wp=new Float32Array(4);function ro(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=kp[i];if(s===void 0&&(s=new Float32Array(i),kp[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function gn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function _n(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function qc(r,t){let e=Vp[t];e===void 0&&(e=new Int32Array(t),Vp[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function sy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function oy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2fv(this.addr,t),_n(e,t)}}function ay(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;r.uniform3fv(this.addr,t),_n(e,t)}}function ly(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4fv(this.addr,t),_n(e,t)}}function cy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Wp.set(n),r.uniformMatrix2fv(this.addr,!1,Wp),_n(e,n)}}function uy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Hp.set(n),r.uniformMatrix3fv(this.addr,!1,Hp),_n(e,n)}}function hy(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(gn(e,n))return;Gp.set(n),r.uniformMatrix4fv(this.addr,!1,Gp),_n(e,n)}}function fy(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function dy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2iv(this.addr,t),_n(e,t)}}function py(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3iv(this.addr,t),_n(e,t)}}function my(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4iv(this.addr,t),_n(e,t)}}function gy(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function _y(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;r.uniform2uiv(this.addr,t),_n(e,t)}}function xy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;r.uniform3uiv(this.addr,t),_n(e,t)}}function vy(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;r.uniform4uiv(this.addr,t),_n(e,t)}}function Yc(r){return r.version===0&&(r.compareFunction=zh,r.needsUpdate=!0),r}function yy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Yc(lm):s=am,e.setTexture2D(t||s,i)}function My(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hm,i)}function Sy(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Yc(cm):s=fm,e.setTextureCube(t||s,i)}function by(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||um,i)}function wy(r){switch(r){case 5126:return sy;case 35664:return oy;case 35665:return ay;case 35666:return ly;case 35674:return cy;case 35675:return uy;case 35676:return hy;case 5124:case 35670:return fy;case 35667:case 35671:return dy;case 35668:case 35672:return py;case 35669:case 35673:return my;case 5125:return gy;case 36294:return _y;case 36295:return xy;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return by}}function Ty(r,t){r.uniform1fv(this.addr,t)}function Ay(r,t){let e=ro(t,this.size,2);r.uniform2fv(this.addr,e)}function Ey(r,t){let e=ro(t,this.size,3);r.uniform3fv(this.addr,e)}function Cy(r,t){let e=ro(t,this.size,4);r.uniform4fv(this.addr,e)}function Ry(r,t){let e=ro(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Py(r,t){let e=ro(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Iy(r,t){let e=ro(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Ly(r,t){r.uniform1iv(this.addr,t)}function Dy(r,t){r.uniform2iv(this.addr,t)}function Ny(r,t){r.uniform3iv(this.addr,t)}function Uy(r,t){r.uniform4iv(this.addr,t)}function Fy(r,t){r.uniform1uiv(this.addr,t)}function Oy(r,t){r.uniform2uiv(this.addr,t)}function By(r,t){r.uniform3uiv(this.addr,t)}function zy(r,t){r.uniform4uiv(this.addr,t)}function ky(r,t,e){let n=this.cache,i=t.length,s=qc(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Yc(lm):o=am;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function Vy(r,t,e){let n=this.cache,i=t.length,s=qc(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||hm,s[o])}function Gy(r,t,e){let n=this.cache,i=t.length,s=qc(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Yc(cm):o=fm;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function Hy(r,t,e){let n=this.cache,i=t.length,s=qc(e,i);gn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||um,s[o])}function Wy(r){switch(r){case 5126:return Ty;case 35664:return Ay;case 35665:return Ey;case 35666:return Cy;case 35674:return Ry;case 35675:return Py;case 35676:return Iy;case 5124:case 35670:return Ly;case 35667:case 35671:return Dy;case 35668:case 35672:return Ny;case 35669:case 35673:return Uy;case 5125:return Fy;case 36294:return Oy;case 36295:return By;case 36296:return zy;case 35678:case 36198:case 36298:case 36306:case 35682:return ky;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Gy;case 36289:case 36303:case 36311:case 36292:return Hy}}var ef=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wy(e.type)}},nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wy(e.type)}},rf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Xp(r,t){r.seq.push(t),r.map[t.id]=t}function Xy(r,t,e){let n=r.name,i=n.length;for(Qh.lastIndex=0;;){let s=Qh.exec(n),o=Qh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Xp(e,c===void 0?new ef(a,r,t):new nf(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new rf(a),Xp(e,d)),e=d}}}var no=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Xy(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function qp(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var qy=37297,Yy=0;function Zy(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Yp=new oe;function Jy(r){Me._getMatrix(Yp,Me.workingColorSpace,r);let t=`mat3( ${Yp.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(r)){case Oo:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Zp(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Zy(r.getShaderSource(t),a)}else return s}function $y(r,t){let e=Jy(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ky={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[bh]:"ACESFilmic",[Th]:"AgX",[Ah]:"Neutral",[wh]:"Custom"};function Qy(r,t){let e=Ky[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vc=new J;function jy(){Me.getLuminanceCoefficients(Vc);let r=Vc.x.toFixed(4),t=Vc.y.toFixed(4),e=Vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tM(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function eM(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function nM(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function ha(r){return r!==""}function Jp(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $p(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var iM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(r){return r.replace(iM,rM)}function rM(r,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sf(e)}var sM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(r){return r.replace(sM,oM)}function oM(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Qp(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var aM={[jo]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function lM(r){return aM[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cM={[kr]:"ENVMAP_MODE_REFRACTION"};function uM(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":cM[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hM={[vh]:"ENVMAP_BLENDING_MULTIPLY",[gp]:"ENVMAP_BLENDING_MIX",[_p]:"ENVMAP_BLENDING_ADD"};function fM(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":hM[r.combine]||"ENVMAP_BLENDING_NONE"}function dM(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=lM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uM(e),d=fM(e),h=tM(e),f=eM(s),g=i.createProgram(),x,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ha).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(ha).join(`
`),p.length>0&&(p+=`
`)):(x=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?pe.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Qy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,$y("linearToOutputTexel",e.outputColorSpace),jy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),o=sf(o),o=Jp(o,e),o=$p(o,e),a=sf(a),a=Jp(a,e),a=$p(a,e),o=Kp(o),a=Kp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=_+x+o,E=_+p+a,M=qp(i,i.VERTEX_SHADER,v),A=qp(i,i.FRAGMENT_SHADER,E);i.attachShader(g,M),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function w(T){if(r.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",N=i.getShaderInfoLog(M)||"",L=i.getShaderInfoLog(A)||"",F=U.trim(),k=N.trim(),H=L.trim(),O=!0,Z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(O=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,g,M,A);else{let q=Zp(i,M,"vertex"),P=Zp(i,A,"fragment");ne("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+q+`
`+P)}else F!==""?ie("WebGLProgram: Program Info Log:",F):(k===""||H==="")&&(Z=!1);Z&&(T.diagnostics={runnable:O,programLog:F,vertexShader:{log:k,prefix:x},fragmentShader:{log:H,prefix:p}})}i.deleteShader(M),i.deleteShader(A),m=new no(i,g),b=nM(i,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,qy)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var pM=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new af(t),e.set(t,n)),n}},af=class{constructor(t){this.id=pM++,this.code=t,this.usedTimes=0}};function mM(r){return r===Vr||r===aa||r===la}function gM(r,t,e,n,i,s){let o=new Vo,a=new of,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,R,T,U,N){let L=T.fog,F=U.geometry,k=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?T.environment:null,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||k,H),Z=h[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&ie("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let P=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,gt=P!==void 0?P.length:0,Et=0;F.morphAttributes.position!==void 0&&(Et=1),F.morphAttributes.normal!==void 0&&(Et=2),F.morphAttributes.color!==void 0&&(Et=3);let Jt,$,vt,Ct;if(Z){let nt=er[Z];Jt=nt.vertexShader,$=nt.fragmentShader}else{Jt=m.vertexShader,$=m.fragmentShader;let nt=a.getVertexShaderStage(m),bt=a.getFragmentShaderStage(m);a.update(m,nt,bt),vt=nt.id,Ct=bt.id}let It=r.getRenderTarget(),Mt=r.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Pe=U.isBatchedMesh===!0,zt=!!m.map,jt=!!m.matcap,Xt=!!O,qt=Xt&&O.isPMREMTexture===!0,Ae=!!m.aoMap,fe=!!m.lightMap,K=!!m.bumpMap&&m.wireframe===!1,ue=!!m.normalMap,Kt=!!m.displacementMap,le=!!m.emissiveMap,re=!!m.metalnessMap,ct=!!m.roughnessMap,Ze=m.anisotropy>0,B=m.clearcoat>0,ve=m.diffuseRoughness>0,ye=m.dispersion>0,At=m.retroreflectivity>0,ot=m.iridescence>0,he=m.sheen>0,Wt=m.transmission>0,Zt=Ze&&!!m.anisotropyMap,C=B&&!!m.clearcoatMap,S=B&&!!m.clearcoatNormalMap,G=B&&!!m.clearcoatRoughnessMap,ht=ve&&!!m.diffuseRoughnessMap,st=ot&&!!m.iridescenceMap,yt=ot&&!!m.iridescenceThicknessMap,St=he&&!!m.sheenColorMap,W=he&&!!m.sheenRoughnessMap,tt=!!m.specularMap,xt=!!m.specularColorMap,Lt=!!m.specularIntensityMap,I=Wt&&!!m.transmissionMap,Q=Wt&&!!m.thicknessMap,ut=!!m.gradientMap,_t=!!m.alphaMap,wt=m.alphaTest>0,at=!!m.alphaHash,mt=!!m.extensions,et=Qi;m.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(et=r.toneMapping);let lt=qt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ft={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Jt,fragmentShader:$,defines:m.defines,customVertexShaderID:vt,customFragmentShaderID:Ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Pe,batchingColor:Pe&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:It===null?r.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:zt,matcap:jt,envMap:Xt,envMapMode:Xt&&O.mapping,envMapPMREM:qt,envMapMaxLod:qt?lt.length-1:null,envMapSize:qt?lt[0].width:null,aoMap:Ae,lightMap:fe,bumpMap:K,normalMap:ue,displacementMap:Kt,emissiveMap:le,normalMapObjectSpace:ue&&m.normalMapType===yp,normalMapTangentSpace:ue&&m.normalMapType===Fh,packedNormalMap:ue&&m.normalMapType===Fh&&mM(m.normalMap.format),metalnessMap:re,roughnessMap:ct,anisotropy:Ze,anisotropyMap:Zt,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:G,diffuseRoughness:ve,diffuseRoughnessMap:ht,dispersion:ye,retroreflection:At,iridescence:ot,iridescenceMap:st,iridescenceThicknessMap:yt,sheen:he,sheenColorMap:St,sheenRoughnessMap:W,specularMap:tt,specularColorMap:xt,specularIntensityMap:Lt,transmission:Wt,transmissionMap:I,thicknessMap:Q,gradientMap:ut,opaque:m.transparent===!1&&m.blending===to&&m.alphaToCoverage===!1,alphaMap:_t,alphaTest:wt,alphaHash:at,combine:m.combine,mapUv:zt&&f(m.map.channel),aoMapUv:Ae&&f(m.aoMap.channel),lightMapUv:fe&&f(m.lightMap.channel),bumpMapUv:K&&f(m.bumpMap.channel),normalMapUv:ue&&f(m.normalMap.channel),displacementMapUv:Kt&&f(m.displacementMap.channel),emissiveMapUv:le&&f(m.emissiveMap.channel),metalnessMapUv:re&&f(m.metalnessMap.channel),roughnessMapUv:ct&&f(m.roughnessMap.channel),anisotropyMapUv:Zt&&f(m.anisotropyMap.channel),clearcoatMapUv:C&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:W&&f(m.sheenRoughnessMap.channel),specularMapUv:tt&&f(m.specularMap.channel),specularColorMapUv:xt&&f(m.specularColorMap.channel),specularIntensityMapUv:Lt&&f(m.specularIntensityMap.channel),transmissionMapUv:I&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:_t&&f(m.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ue||Ze),vertexNormals:!!F.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(zt||_t),fog:!!L,useFog:m.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||F.attributes.normal===void 0&&ue===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Et,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(nt=>nt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:et,decodeVideoTexture:zt&&m.map.isVideoTexture===!0&&Me.getTransfer(m.map.colorSpace)===Fe,decodeVideoTextureEmissive:le&&m.emissiveMap.isVideoTexture===!0&&Me.getTransfer(m.emissiveMap.colorSpace)===Fe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===An,flipSided:m.side===Wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:mt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&m.extensions.multiDraw===!0||Pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function x(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)b.push(R),b.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(b,m),_(b,m)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function _(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let b=h[m.type],R;if(b){let T=er[b];R=Dp.clone(T.uniforms)}else R=m.uniforms;return R}function E(m,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new dM(r,b,m,i),c.push(R),u.set(b,R)),R}function M(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:v,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:w}}function _M(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function xM(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function jp(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function tm(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,g,x,p,_){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:g,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:_},r[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=g,v.materialVariant=o(h),v.groupOrder=x,v.renderOrder=h.renderOrder,v.z=p,v.group=_),t++,v}function l(h,f,g,x,p,_,v){v.reversedDepth===!0&&(p=-p);let E=a(h,f,g,x,p,_);g.transmission>0?n.push(E):g.transparent===!0?i.push(E):e.push(E)}function c(h,f,g,x,p,_){let v=a(h,f,g,x,p,_);g.transmission>0?n.unshift(v):g.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||xM),n.length>1&&n.sort(f||jp),i.length>1&&i.sort(f||jp)}function d(){for(let h=t,f=r.length;h<f;h++){let g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function vM(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new tm,r.set(n,[o])):i>=s.length?(o=new tm,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function yM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new J,color:new Se};break;case"SpotLight":e={position:new J,direction:new J,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new J,halfWidth:new J,halfHeight:new J};break}return r[t.id]=e,e}}}function MM(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var SM=0;function bM(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function wM(r){let t=new yM,e=MM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,s=new sn,o=new sn;function a(c){let u=0,d=0,h=0,f=0,g=0,x=0,p=0,_=0,v=0,E=0,M=0,A=0,w=0,m=0,b=0,R=0;c.sort(bM);for(let U=0,N=c.length;U<N;U++){let L=c[U],F=L.color,k=L.intensity,H=L.distance,O=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vr?O=L.shadow.map.texture:O=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=F.r*k,d+=F.g*k,h+=F.b*k;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,P=e.get(L);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=P,n.sunShadowMap[g]=O;let gt=q.getViewportCount();for(let Et=0;Et<gt;Et++)n.sunShadowMatrix[x+Et]=q.getMatrix(Et),n.sunShadowCascade[x+Et]=q._cascadeData[Et];x+=gt,g++}n.sun[f]=Z,f++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,P=e.get(L);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=Z,p++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(k),Z.distance=H,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[v]=Z;let q=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,q.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[v]=q.matrix,L.castShadow){let P=e.get(L);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,n.spotShadow[v]=P,n.spotShadowMap[v]=O,m++}v++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(F).multiplyScalar(k),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Z,E++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let q=L.shadow,P=e.get(L);P.shadowIntensity=q.intensity,P.shadowBias=q.bias,P.shadowNormalBias=q.normalBias,P.shadowRadius=q.radius,P.shadowMapSize=q.mapSize,P.shadowCameraNear=q.camera.near,P.shadowCameraFar=q.camera.far,n.pointShadow[_]=P,n.pointShadowMap[_]=O,n.pointShadowMatrix[_]=L.shadow.matrix,w++}n.point[_]=Z,_++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(k),Z.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[M]=Z,M++}}E>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let T=n.hash;(T.sunLength!==f||T.directionalLength!==p||T.pointLength!==_||T.spotLength!==v||T.rectAreaLength!==E||T.hemiLength!==M||T.numSunShadows!==g||T.numDirectionalShadows!==A||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=v,n.rectArea.length=E,n.point.length=_,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,T.sunLength=f,T.directionalLength=p,T.pointLength=_,T.spotLength=v,T.rectAreaLength=E,T.hemiLength=M,T.numSunShadows=g,T.numDirectionalShadows=A,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=b,n.version=SM++)}function l(c,u){let d=0,h=0,f=0,g=0,x=0,p=0,_=u.matrixWorldInverse;for(let v=0,E=c.length;v<E;v++){let M=c[v];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),d++}else if(M.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(_),h++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),A.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(i),A.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),o.identity(),s.copy(M.matrixWorld),s.premultiply(_),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function em(r){let t=new wM(r),e=[],n=[],i=[];function s(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function TM(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new em(r),t.set(i,[a])):s>=o.length?(a=new em(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var AM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,CM=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],RM=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],nm=new sn,ua=new J,jh=new J;function PM(r,t,e){let n=new ls,i=new Ee,s=new Ee,o=new Ye,a=new zl,l=new kl,c={},u=e.maxTextureSize,d={[zr]:Wn,[Wn]:zr,[An]:An},h=new hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:AM,fragmentShader:EM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new Oi;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new wi(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jo;let _=this.type;this.render=function(w,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===jd&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jo);let R=r.getRenderTarget(),T=r.getActiveCubeFace(),U=r.getActiveMipmapLevel(),N=r.state;N.setBlending(cs),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let L=_!==this.type;L&&m.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(k=>k.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,k=w.length;F<k;F++){let H=w[F],O=H.shadow;if(O===void 0){ie("WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let Z=O.getFrameExtents();i.multiply(Z),s.copy(O.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/Z.x),i.x=s.x*Z.x,O.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/Z.y),i.y=s.y*Z.y,O.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(O.camera._reversedDepth=q,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===js){if(H.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new ui(i.x,i.y,{format:Vr,type:zi,minFilter:wn,magFilter:wn,generateMipmaps:!1}),O.map.texture.name=H.name+".shadowMap",O.map.depthTexture=new pr(i.x,i.y,Ti),O.map.depthTexture.name=H.name+".shadowMapDepth",O.map.depthTexture.format=Zi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe}else H.isPointLight?(O.map=new fa(i.x),O.map.depthTexture=new Zo(i.x,Bi)):(O.map=new ui(i.x,i.y),O.map.depthTexture=new pr(i.x,i.y,Bi)),O.map.depthTexture.name=H.name+".shadowMap",O.map.depthTexture.format=Zi,this.type===jo?(O.map.depthTexture.compareFunction=q?Bh:Oh,O.map.depthTexture.minFilter=wn,O.map.depthTexture.magFilter=wn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Qe,O.map.depthTexture.magFilter=Qe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==i.x||O.map.height!==i.y)&&O.map.setSize(i.x,i.y);let P=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();H.isPointLight!==!0&&O.updateMatrices(H,b);let gt=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let Et=0;Et<P;Et++){let Jt=O.getCamera(Et);if(H.isPointLight){let $=O.camera,vt=O.matrix,Ct=H.distance||$.far;Ct!==$.far&&($.far=Ct,$.updateProjectionMatrix()),ua.setFromMatrixPosition(H.matrixWorld),$.position.copy(ua),jh.copy($.position),jh.add(CM[Et]),$.up.copy(RM[Et]),$.lookAt(jh),$.updateMatrixWorld(),vt.makeTranslation(-ua.x,-ua.y,-ua.z),nm.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),O._frustum.setFromProjectionMatrix(nm,$.coordinateSystem,$.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)r.setRenderTarget(O.map,Et),r.clear();else{Et===0&&(r.setRenderTarget(O.map),r.clear());let $=O.getViewport(Et);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),N.viewport(o)}n=O.getFrustum(Et),M(m,b,Jt,H,gt,this.type)}O.isPointLightShadow!==!0&&this.type===js&&v(O,b),O.needsUpdate=!1}_=this.type,p.needsUpdate=!1,r.setRenderTarget(R,T,U)};function v(w,m){let b=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ui(i.x,i.y,{format:Vr,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,r.setRenderTarget(w.mapPass),r.clear(),r.renderBufferDirect(m,null,b,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,r.setRenderTarget(w.map),r.clear(),r.renderBufferDirect(m,null,b,f,x,null)}function E(w,m,b,R){let T=null,U=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)T=U;else if(T=b.isPointLight===!0?l:a,r.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=T.uuid,L=m.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let k=F[L];k===void 0&&(k=T.clone(),F[L]=k,m.addEventListener("dispose",A)),T=k}if(T.visible=m.visible,T.wireframe=m.wireframe,R===js?T.side=m.shadowSide!==null?m.shadowSide:m.side:T.side=m.shadowSide!==null?m.shadowSide:d[m.side],T.alphaMap=m.alphaMap,T.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,T.map=m.map,T.clipShadows=m.clipShadows,T.clippingPlanes=m.clippingPlanes,T.clipIntersection=m.clipIntersection,T.displacementMap=m.displacementMap,T.displacementScale=m.displacementScale,T.displacementBias=m.displacementBias,T.wireframeLinewidth=m.wireframeLinewidth,T.linewidth=m.linewidth,b.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let N=r.properties.get(T);N.light=b}return T}function M(w,m,b,R,T,U){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&U===js)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),k=w.material;if(Array.isArray(k)){let H=F.groups;for(let O=0,Z=H.length;O<Z;O++){let q=H[O],P=k[q.materialIndex];if(P&&P.visible){let gt=E(w,P,R,U);w.onBeforeShadow(r,w,m,b,F,gt,q),r.renderBufferDirect(b,null,F,gt,w,q),w.onAfterShadow(r,w,m,b,F,gt,q)}}}else if(k.visible){let H=E(w,k,R,U);w.onBeforeShadow(r,w,m,b,F,H,null),r.renderBufferDirect(b,null,F,H,w,null),w.onAfterShadow(r,w,m,b,F,H,null)}}let L=w.children;for(let F=0,k=L.length;F<k;F++)M(L[F],m,b,R,T,U)}function A(w){w.target.removeEventListener("dispose",A);for(let b in c){let R=c[b],T=w.target.uuid;T in R&&(R[T].dispose(),delete R[T])}}}function IM(r,t){function e(){let I=!1,Q=new Ye,ut=null,_t=new Ye(0,0,0,0);return{setMask:function(wt){ut!==wt&&!I&&(r.colorMask(wt,wt,wt,wt),ut=wt)},setLocked:function(wt){I=wt},setClear:function(wt,at,mt,et,lt){lt===!0&&(wt*=et,at*=et,mt*=et),Q.set(wt,at,mt,et),_t.equals(Q)===!1&&(r.clearColor(wt,at,mt,et),_t.copy(Q))},reset:function(){I=!1,ut=null,_t.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,ut=null,_t=null,wt=null;return{setReversed:function(at){if(Q!==at){let mt=t.get("EXT_clip_control");at?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),Q=at;let et=wt;wt=null,this.setClear(et)}},getReversed:function(){return Q},setTest:function(at){at?Mt(r.DEPTH_TEST):Gt(r.DEPTH_TEST)},setMask:function(at){ut!==at&&!I&&(r.depthMask(at),ut=at)},setFunc:function(at){if(Q&&(at=Ip[at]),_t!==at){switch(at){case yl:r.depthFunc(r.NEVER);break;case Ml:r.depthFunc(r.ALWAYS);break;case Sl:r.depthFunc(r.LESS);break;case qs:r.depthFunc(r.LEQUAL);break;case bl:r.depthFunc(r.EQUAL);break;case wl:r.depthFunc(r.GEQUAL);break;case Tl:r.depthFunc(r.GREATER);break;case Al:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}_t=at}},setLocked:function(at){I=at},setClear:function(at){wt!==at&&(wt=at,Q&&(at=1-at),r.clearDepth(at))},reset:function(){I=!1,ut=null,_t=null,wt=null,Q=!1}}}function i(){let I=!1,Q=null,ut=null,_t=null,wt=null,at=null,mt=null,et=null,lt=null;return{setTest:function(ft){I||(ft?Mt(r.STENCIL_TEST):Gt(r.STENCIL_TEST))},setMask:function(ft){Q!==ft&&!I&&(r.stencilMask(ft),Q=ft)},setFunc:function(ft,nt,bt){(ut!==ft||_t!==nt||wt!==bt)&&(r.stencilFunc(ft,nt,bt),ut=ft,_t=nt,wt=bt)},setOp:function(ft,nt,bt){(at!==ft||mt!==nt||et!==bt)&&(r.stencilOp(ft,nt,bt),at=ft,mt=nt,et=bt)},setLocked:function(ft){I=ft},setClear:function(ft){lt!==ft&&(r.clearStencil(ft),lt=ft)},reset:function(){I=!1,Q=null,ut=null,_t=null,wt=null,at=null,mt=null,et=null,lt=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],x=null,p=!1,_=null,v=null,E=null,M=null,A=null,w=null,m=null,b=new Se(0,0,0),R=0,T=!1,U=null,N=null,L=null,F=null,k=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(q)[1]),O=Z>=1):q.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),O=Z>=2);let P=null,gt={},Et=r.getParameter(r.SCISSOR_BOX),Jt=r.getParameter(r.VIEWPORT),$=new Ye().fromArray(Et),vt=new Ye().fromArray(Jt);function Ct(I,Q,ut,_t){let wt=new Uint8Array(4),at=r.createTexture();r.bindTexture(I,at),r.texParameteri(I,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(I,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let mt=0;mt<ut;mt++)I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY?r.texImage3D(Q,0,r.RGBA,1,1,_t,0,r.RGBA,r.UNSIGNED_BYTE,wt):r.texImage2D(Q+mt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,wt);return at}let It={};It[r.TEXTURE_2D]=Ct(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=Ct(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[r.TEXTURE_2D_ARRAY]=Ct(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=Ct(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(r.DEPTH_TEST),o.setFunc(qs),ue(!1),Kt(ph),Mt(r.CULL_FACE),fe(cs);function Mt(I){u[I]!==!0&&(r.enable(I),u[I]=!0)}function Gt(I){u[I]!==!1&&(r.disable(I),u[I]=!1)}function Pe(I,Q){return I===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===Q&&h[r.READ_FRAMEBUFFER]===Q?!1:(r.bindFramebuffer(r.FRAMEBUFFER,Q),h[r.DRAW_FRAMEBUFFER]=Q,h[r.READ_FRAMEBUFFER]=Q,!0):h[I]===Q?!1:(r.bindFramebuffer(I,Q),h[I]=Q,!0)}function zt(I){return I===r.FRAMEBUFFER&&(I=r.DRAW_FRAMEBUFFER),h[I]||null}function jt(I,Q){let ut=g,_t=!1;if(I){ut=f.get(Q),ut===void 0&&(ut=[],f.set(Q,ut));let wt=I.textures;if(ut.length!==wt.length||ut[0]!==r.COLOR_ATTACHMENT0){for(let at=0,mt=wt.length;at<mt;at++)ut[at]=r.COLOR_ATTACHMENT0+at;ut.length=wt.length,_t=!0}}else ut[0]!==r.BACK&&(ut[0]=r.BACK,_t=!0);_t&&r.drawBuffers(ut)}function Xt(I){return x!==I?(r.useProgram(I),x=I,!0):!1}let qt={[us]:r.FUNC_ADD,[tp]:r.FUNC_SUBTRACT,[ep]:r.FUNC_REVERSE_SUBTRACT};qt[np]=r.MIN,qt[ip]=r.MAX;let Ae={[rp]:r.ZERO,[ec]:r.ONE,[sp]:r.SRC_COLOR,[xh]:r.SRC_ALPHA,[hp]:r.SRC_ALPHA_SATURATE,[cp]:r.DST_COLOR,[ap]:r.DST_ALPHA,[op]:r.ONE_MINUS_SRC_COLOR,[ta]:r.ONE_MINUS_SRC_ALPHA,[up]:r.ONE_MINUS_DST_COLOR,[lp]:r.ONE_MINUS_DST_ALPHA,[fp]:r.CONSTANT_COLOR,[dp]:r.ONE_MINUS_CONSTANT_COLOR,[pp]:r.CONSTANT_ALPHA,[mp]:r.ONE_MINUS_CONSTANT_ALPHA};function fe(I,Q,ut,_t,wt,at,mt,et,lt,ft){if(I===cs){p===!0&&(Gt(r.BLEND),p=!1);return}if(p===!1&&(Mt(r.BLEND),p=!0),I!==tc){if(I!==_||ft!==T){if((v!==us||A!==us)&&(r.blendEquation(r.FUNC_ADD),v=us,A=us),ft)switch(I){case to:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mh:r.blendFunc(r.ONE,r.ONE);break;case gh:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _h:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:ne("WebGLState: Invalid blending: ",I);break}else switch(I){case to:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case mh:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case gh:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _h:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",I);break}E=null,M=null,w=null,m=null,b.set(0,0,0),R=0,_=I,T=ft}return}wt=wt||Q,at=at||ut,mt=mt||_t,(Q!==v||wt!==A)&&(r.blendEquationSeparate(qt[Q],qt[wt]),v=Q,A=wt),(ut!==E||_t!==M||at!==w||mt!==m)&&(r.blendFuncSeparate(Ae[ut],Ae[_t],Ae[at],Ae[mt]),E=ut,M=_t,w=at,m=mt),(et.equals(b)===!1||lt!==R)&&(r.blendColor(et.r,et.g,et.b,lt),b.copy(et),R=lt),_=I,T=!1}function K(I,Q){I.side===An?Gt(r.CULL_FACE):Mt(r.CULL_FACE);let ut=I.side===Wn;Q&&(ut=!ut),ue(ut),I.blending===to&&I.transparent===!1?fe(cs):fe(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let _t=I.stencilWrite;a.setTest(_t),_t&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),re(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(r.SAMPLE_ALPHA_TO_COVERAGE):Gt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ue(I){U!==I&&(I?r.frontFace(r.CW):r.frontFace(r.CCW),U=I)}function Kt(I){I!==Kd?(Mt(r.CULL_FACE),I!==N&&(I===ph?r.cullFace(r.BACK):I===Qd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Gt(r.CULL_FACE),N=I}function le(I){I!==L&&(O&&r.lineWidth(I),L=I)}function re(I,Q,ut){I?(Mt(r.POLYGON_OFFSET_FILL),(F!==Q||k!==ut)&&(F=Q,k=ut,o.getReversed()&&(Q=-Q,ut=-ut),r.polygonOffset(Q,ut))):Gt(r.POLYGON_OFFSET_FILL)}function ct(I){I?Mt(r.SCISSOR_TEST):Gt(r.SCISSOR_TEST)}function Ze(I){I===void 0&&(I=r.TEXTURE0+H-1),P!==I&&(r.activeTexture(I),P=I)}function B(I,Q,ut){ut===void 0&&(P===null?ut=r.TEXTURE0+H-1:ut=P);let _t=gt[ut];_t===void 0&&(_t={type:void 0,texture:void 0},gt[ut]=_t),(_t.type!==I||_t.texture!==Q)&&(P!==ut&&(r.activeTexture(ut),P=ut),r.bindTexture(I,Q||It[I]),_t.type=I,_t.texture=Q)}function ve(){let I=gt[P];I!==void 0&&I.type!==void 0&&(r.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ye(){try{r.compressedTexImage2D(...arguments)}catch(I){ne("WebGLState:",I)}}function At(){try{r.compressedTexImage3D(...arguments)}catch(I){ne("WebGLState:",I)}}function ot(){try{r.texSubImage2D(...arguments)}catch(I){ne("WebGLState:",I)}}function he(){try{r.texSubImage3D(...arguments)}catch(I){ne("WebGLState:",I)}}function Wt(){try{r.compressedTexSubImage2D(...arguments)}catch(I){ne("WebGLState:",I)}}function Zt(){try{r.compressedTexSubImage3D(...arguments)}catch(I){ne("WebGLState:",I)}}function C(){try{r.texStorage2D(...arguments)}catch(I){ne("WebGLState:",I)}}function S(){try{r.texStorage3D(...arguments)}catch(I){ne("WebGLState:",I)}}function G(){try{r.texImage2D(...arguments)}catch(I){ne("WebGLState:",I)}}function ht(){try{r.texImage3D(...arguments)}catch(I){ne("WebGLState:",I)}}function st(I){return d[I]!==void 0?d[I]:r.getParameter(I)}function yt(I,Q){d[I]!==Q&&(r.pixelStorei(I,Q),d[I]=Q)}function St(I){$.equals(I)===!1&&(r.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function W(I){vt.equals(I)===!1&&(r.viewport(I.x,I.y,I.z,I.w),vt.copy(I))}function tt(I,Q){let ut=c.get(Q);ut===void 0&&(ut=new WeakMap,c.set(Q,ut));let _t=ut.get(I);_t===void 0&&(_t=r.getUniformBlockIndex(Q,I.name),r.uniformBlockBinding(Q,_t,_t),ut.set(I,_t))}function xt(I,Q,ut){let wt=c.get(Q).get(I);l[wt]!==ut&&(r.bindBufferBase(r.UNIFORM_BUFFER,wt,ut),l[wt]=ut)}function Lt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,gt={},h={},l={},f=new WeakMap,g=[],x=null,p=!1,_=null,v=null,E=null,M=null,A=null,w=null,m=null,b=new Se(0,0,0),R=0,T=!1,U=null,N=null,L=null,F=null,k=null,$.set(0,0,r.canvas.width,r.canvas.height),vt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Mt,disable:Gt,bindFramebuffer:Pe,getBoundFramebuffer:zt,drawBuffers:jt,useProgram:Xt,setBlending:fe,setMaterial:K,setFlipSided:ue,setCullFace:Kt,setLineWidth:le,setPolygonOffset:re,setScissorTest:ct,activeTexture:Ze,bindTexture:B,unbindTexture:ve,compressedTexImage2D:ye,compressedTexImage3D:At,texImage2D:G,texImage3D:ht,pixelStorei:yt,getParameter:st,updateUBOMapping:tt,uniformBlockBinding:xt,texStorage2D:C,texStorage3D:S,texSubImage2D:ot,texSubImage3D:he,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Zt,scissor:St,viewport:W,reset:Lt}}function LM(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,x=new FinalizationRegistry(C=>g.delete(C)),p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function _(C,S){return p?new OffscreenCanvas(C,S):zo("canvas")}function v(C,S,G){let ht=1,st=Zt(C);if((st.width>G||st.height>G)&&(ht=G/Math.max(st.width,st.height)),ht<1)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let yt=Math.floor(ht*st.width),St=Math.floor(ht*st.height);h===void 0&&(h=_(yt,St));let W=S?_(yt,St):h;return W.width=yt,W.height=St,W.getContext("2d").drawImage(C,0,0,yt,St),ie("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+yt+"x"+St+")."),W}else return"data"in C&&ie("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function E(C){return C.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){r.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?r.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function w(C,S,G,ht,st,yt=!1){if(C!==null){if(r[C]!==void 0)return r[C];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let St;ht&&(St=t.get("EXT_texture_norm16"),St||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=S;if(S===r.RED&&(G===r.FLOAT&&(W=r.R32F),G===r.HALF_FLOAT&&(W=r.R16F),G===r.UNSIGNED_BYTE&&(W=r.R8),G===r.UNSIGNED_SHORT&&St&&(W=St.R16_EXT),G===r.SHORT&&St&&(W=St.R16_SNORM_EXT)),S===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.R8UI),G===r.UNSIGNED_SHORT&&(W=r.R16UI),G===r.UNSIGNED_INT&&(W=r.R32UI),G===r.BYTE&&(W=r.R8I),G===r.SHORT&&(W=r.R16I),G===r.INT&&(W=r.R32I)),S===r.RG&&(G===r.FLOAT&&(W=r.RG32F),G===r.HALF_FLOAT&&(W=r.RG16F),G===r.UNSIGNED_BYTE&&(W=r.RG8),G===r.UNSIGNED_SHORT&&St&&(W=St.RG16_EXT),G===r.SHORT&&St&&(W=St.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RG8UI),G===r.UNSIGNED_SHORT&&(W=r.RG16UI),G===r.UNSIGNED_INT&&(W=r.RG32UI),G===r.BYTE&&(W=r.RG8I),G===r.SHORT&&(W=r.RG16I),G===r.INT&&(W=r.RG32I)),S===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGB8UI),G===r.UNSIGNED_SHORT&&(W=r.RGB16UI),G===r.UNSIGNED_INT&&(W=r.RGB32UI),G===r.BYTE&&(W=r.RGB8I),G===r.SHORT&&(W=r.RGB16I),G===r.INT&&(W=r.RGB32I)),S===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(W=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(W=r.RGBA16UI),G===r.UNSIGNED_INT&&(W=r.RGBA32UI),G===r.BYTE&&(W=r.RGBA8I),G===r.SHORT&&(W=r.RGBA16I),G===r.INT&&(W=r.RGBA32I)),S===r.RGB&&(G===r.UNSIGNED_SHORT&&St&&(W=St.RGB16_EXT),G===r.SHORT&&St&&(W=St.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(W=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(W=r.R11F_G11F_B10F)),S===r.RGBA){let tt=yt?Oo:Me.getTransfer(st);G===r.FLOAT&&(W=r.RGBA32F),G===r.HALF_FLOAT&&(W=r.RGBA16F),G===r.UNSIGNED_BYTE&&(W=tt===Fe?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&St&&(W=St.RGBA16_EXT),G===r.SHORT&&St&&(W=St.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(W=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(W=r.RGB5_A1)}return(W===r.R16F||W===r.R32F||W===r.RG16F||W===r.RG32F||W===r.RGBA16F||W===r.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function m(C,S){let G;return C?S===null||S===Bi||S===hs?G=r.DEPTH24_STENCIL8:S===Ti?G=r.DEPTH32F_STENCIL8:S===eo&&(G=r.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===hs?G=r.DEPTH_COMPONENT24:S===Ti?G=r.DEPTH_COMPONENT32F:S===eo&&(G=r.DEPTH_COMPONENT16),G}function b(C,S){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qe&&C.minFilter!==wn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=new WeakRef(C);n.get(C).__ref=S,g.add(S),x.register(C,S,S)}function T(C){let S=n.get(C).__ref;S!==void 0&&(g.delete(S),x.unregister(S))}function U(C){L(C.target)}function N(C){F(C.target)}function L(C){C.removeEventListener("dispose",U),T(C),H(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&d.delete(C)}function F(C){C.removeEventListener("dispose",N),T(C),Z(C)}function k(){for(let C of g){let S=C.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):L(S))}g.clear(),d.clear()}function H(C){let S=n.get(C);if(S.__webglInit===void 0)return;let G=C.source,ht=f.get(G);if(ht){let st=ht[S.__cacheKey];st.usedTimes--,st.usedTimes===0&&O(C),Object.keys(ht).length===0&&f.delete(G)}n.remove(C)}function O(C){let S=n.get(C);r.deleteTexture(S.__webglTexture);let G=C.source,ht=f.get(G);delete ht[S.__cacheKey],o.memory.textures--}function Z(C){let S=n.get(C);S.__depthDisposeCallback&&S.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&L(G),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let yt=0;yt<S.__webglFramebuffer[st].length;yt++)r.deleteFramebuffer(S.__webglFramebuffer[st][yt]);else r.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)r.deleteFramebuffer(S.__webglFramebuffer[st]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ht=C.textures;for(let st=0,yt=ht.length;st<yt;st++){let St=n.get(ht[st]);St.__webglTexture&&(r.deleteTexture(St.__webglTexture),o.memory.textures--),n.remove(ht[st])}n.remove(C)}let q=0;function P(){q=0}function gt(){return q}function Et(C){q=C}function Jt(){let C=q;return C>=i.maxTextures&&ie("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),q+=1,C}function $(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function vt(C,S){let G=n.get(C);if(C.isVideoTexture&&he(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ht=C.image;if(ht===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{fe(G,C,S);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+S)}function Ct(C,S){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fe(G,C,S);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+S)}function It(C,S){let G=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fe(G,C,S);return}e.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+S)}function Mt(C,S){let G=n.get(C);if(C.version>0&&G.__version!==C.version){K(G,C,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+S)}let Gt={[El]:r.REPEAT,[qi]:r.CLAMP_TO_EDGE,[Cl]:r.MIRRORED_REPEAT},Pe={[Qe]:r.NEAREST,[nc]:r.NEAREST_MIPMAP_NEAREST,[Ch]:r.NEAREST_MIPMAP_LINEAR,[wn]:r.LINEAR,[xp]:r.LINEAR_MIPMAP_NEAREST,[gr]:r.LINEAR_MIPMAP_LINEAR},zt={[Sp]:r.NEVER,[zh]:r.ALWAYS,[bp]:r.LESS,[Oh]:r.LEQUAL,[wp]:r.EQUAL,[Bh]:r.GEQUAL,[Tp]:r.GREATER,[Ap]:r.NOTEQUAL};function jt(C,S){let G=S.magFilter,ht=S.minFilter;if(S.type===Ti&&S.format!==Zi&&S.format!==ji&&t.has("OES_texture_float_linear")===!1&&((G!==Qe||ht!==Qe&&ht!==nc)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=Qe,ht=ht!==Qe&&ht!==wn&&S.mipmaps.length>0?nc:Qe),r.texParameteri(C,r.TEXTURE_WRAP_S,Gt[S.wrapS]),r.texParameteri(C,r.TEXTURE_WRAP_T,Gt[S.wrapT]),(C===r.TEXTURE_3D||C===r.TEXTURE_2D_ARRAY)&&r.texParameteri(C,r.TEXTURE_WRAP_R,Gt[S.wrapR]),r.texParameteri(C,r.TEXTURE_MAG_FILTER,Pe[G]),r.texParameteri(C,r.TEXTURE_MIN_FILTER,Pe[ht]),S.compareFunction&&(r.texParameteri(C,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(C,r.TEXTURE_COMPARE_FUNC,zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qe||S.minFilter!==Ch&&S.minFilter!==gr||S.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");r.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(C,S){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U),R(S));let ht=S.source,st=f.get(ht);st===void 0&&(st={},f.set(ht,st));let yt=$(S);if(yt!==C.__cacheKey){st[yt]===void 0&&(st[yt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,G=!0),st[yt].usedTimes++;let St=st[C.__cacheKey];St!==void 0&&(st[C.__cacheKey].usedTimes--,St.usedTimes===0&&O(S)),C.__cacheKey=yt,C.__webglTexture=st[yt].texture}return G}function qt(C,S,G){return Math.floor(Math.floor(C/G)/S)}function Ae(C,S,G,ht){let yt=C.updateRanges;if(yt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,G,ht,S.data);else{yt.sort((Lt,I)=>Lt.start-I.start);let St=0;for(let Lt=1;Lt<yt.length;Lt++){let I=yt[St],Q=yt[Lt],ut=I.start+I.count,_t=qt(Q.start,S.width,4),wt=qt(I.start,S.width,4);Q.start<=ut+1&&_t===wt&&qt(Q.start+Q.count-1,S.width,4)===_t?I.count=Math.max(I.count,Q.start+Q.count-I.start):(++St,yt[St]=Q)}yt.length=St+1;let W=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),xt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let Lt=0,I=yt.length;Lt<I;Lt++){let Q=yt[Lt],ut=Math.floor(Q.start/4),_t=Math.ceil(Q.count/4),wt=ut%S.width,at=Math.floor(ut/S.width),mt=_t,et=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(r.UNPACK_SKIP_ROWS,at),e.texSubImage2D(r.TEXTURE_2D,0,wt,at,mt,et,G,ht,S.data)}C.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,W),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,xt)}}function fe(C,S,G){let ht=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=r.TEXTURE_3D);let st=Xt(C,S),yt=S.source;e.bindTexture(ht,C.__webglTexture,r.TEXTURE0+G);let St=n.get(yt);if(yt.version!==St.__version||st===!0){if(e.activeTexture(r.TEXTURE0+G),(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)===!1){let et=Me.getPrimaries(Me.workingColorSpace),lt=S.colorSpace===_r?null:Me.getPrimaries(S.colorSpace),ft=S.colorSpace===_r||et===lt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let tt=v(S.image,!1,i.maxTextureSize);tt=Wt(S,tt);let xt=s.convert(S.format,S.colorSpace),Lt=s.convert(S.type),I=w(S.internalFormat,xt,Lt,S.normalized,S.colorSpace,S.isVideoTexture);jt(ht,S);let Q,ut=S.mipmaps,_t=S.isVideoTexture!==!0,wt=St.__version===void 0||st===!0,at=yt.dataReady,mt=b(S,tt);if(S.isDepthTexture)I=m(S.format===ji,S.type),wt&&(_t?e.texStorage2D(r.TEXTURE_2D,1,I,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,I,tt.width,tt.height,0,xt,Lt,null));else if(S.isDataTexture)if(ut.length>0){_t&&wt&&e.texStorage2D(r.TEXTURE_2D,mt,I,ut[0].width,ut[0].height);for(let et=0,lt=ut.length;et<lt;et++)Q=ut[et],_t?at&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Q.width,Q.height,xt,Lt,Q.data):e.texImage2D(r.TEXTURE_2D,et,I,Q.width,Q.height,0,xt,Lt,Q.data);S.generateMipmaps=!1}else _t?(wt&&e.texStorage2D(r.TEXTURE_2D,mt,I,tt.width,tt.height),at&&Ae(S,tt,xt,Lt)):e.texImage2D(r.TEXTURE_2D,0,I,tt.width,tt.height,0,xt,Lt,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){_t&&wt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,I,ut[0].width,ut[0].height,tt.depth);for(let et=0,lt=ut.length;et<lt;et++)if(Q=ut[et],S.format!==ki)if(xt!==null)if(_t){if(at)if(S.layerUpdates.size>0){let ft=qh(Q.width,Q.height,S.format,S.type);for(let nt of S.layerUpdates){let bt=Q.data.subarray(nt*ft/Q.data.BYTES_PER_ELEMENT,(nt+1)*ft/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,nt,Q.width,Q.height,1,xt,bt)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Q.width,Q.height,tt.depth,xt,Q.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,et,I,Q.width,Q.height,tt.depth,0,Q.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?at&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,et,0,0,0,Q.width,Q.height,tt.depth,xt,Lt,Q.data):e.texImage3D(r.TEXTURE_2D_ARRAY,et,I,Q.width,Q.height,tt.depth,0,xt,Lt,Q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{_t&&wt&&e.texStorage2D(r.TEXTURE_2D,mt,I,ut[0].width,ut[0].height);for(let et=0,lt=ut.length;et<lt;et++)Q=ut[et],S.format!==ki?xt!==null?_t?at&&e.compressedTexSubImage2D(r.TEXTURE_2D,et,0,0,Q.width,Q.height,xt,Q.data):e.compressedTexImage2D(r.TEXTURE_2D,et,I,Q.width,Q.height,0,Q.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?at&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,Q.width,Q.height,xt,Lt,Q.data):e.texImage2D(r.TEXTURE_2D,et,I,Q.width,Q.height,0,xt,Lt,Q.data)}else if(S.isDataArrayTexture)if(_t){if(wt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,mt,I,tt.width,tt.height,tt.depth),at)if(S.layerUpdates.size>0){let et=qh(tt.width,tt.height,S.format,S.type);for(let lt of S.layerUpdates){let ft=tt.data.subarray(lt*et/tt.data.BYTES_PER_ELEMENT,(lt+1)*et/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,lt,tt.width,tt.height,1,xt,Lt,ft)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,xt,Lt,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,I,tt.width,tt.height,tt.depth,0,xt,Lt,tt.data);else if(S.isData3DTexture)_t?(wt&&e.texStorage3D(r.TEXTURE_3D,mt,I,tt.width,tt.height,tt.depth),at&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,xt,Lt,tt.data)):e.texImage3D(r.TEXTURE_3D,0,I,tt.width,tt.height,tt.depth,0,xt,Lt,tt.data);else if(S.isFramebufferTexture){if(wt)if(_t)e.texStorage2D(r.TEXTURE_2D,mt,I,tt.width,tt.height);else{let et=tt.width,lt=tt.height;for(let ft=0;ft<mt;ft++)e.texImage2D(r.TEXTURE_2D,ft,I,et,lt,0,xt,Lt,null),et>>=1,lt>>=1}}else if(S.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let et=r.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==et){et.appendChild(tt),d.add(S),et.onpaint=bt=>{let ce=bt.changedElements;for(let Qt of d)ce.includes(Qt.image)&&(Qt.needsUpdate=!0)},et.requestPaint();return}let lt;try{lt=et.getElementImageDefaultSize(tt)}catch(bt){if(bt.name!=="InvalidStateError")throw bt;et.requestPaint();return}let ft=Math.ceil(lt.width),nt=Math.ceil(lt.height);if(ft===0||nt===0)return;(wt||C.__width!==ft||C.__height!==nt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,ft,nt,0,r.RGBA,r.UNSIGNED_BYTE,null),C.__width=ft,C.__height=nt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,tt,{width:ft,height:nt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ut.length>0){if(_t&&wt){let et=Zt(ut[0]);e.texStorage2D(r.TEXTURE_2D,mt,I,et.width,et.height)}for(let et=0,lt=ut.length;et<lt;et++)Q=ut[et],_t?at&&e.texSubImage2D(r.TEXTURE_2D,et,0,0,xt,Lt,Q):e.texImage2D(r.TEXTURE_2D,et,I,xt,Lt,Q);S.generateMipmaps=!1}else if(_t){if(wt){let et=Zt(tt);e.texStorage2D(r.TEXTURE_2D,mt,I,et.width,et.height)}at&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,xt,Lt,tt)}else e.texImage2D(r.TEXTURE_2D,0,I,xt,Lt,tt);E(S)&&S.mipmapsAutoUpdate===!0&&M(ht),St.__version=yt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function K(C,S,G){if(S.image.length!==6)return;let ht=Xt(C,S),st=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,C.__webglTexture,r.TEXTURE0+G);let yt=n.get(st);if(st.version!==yt.__version||ht===!0){e.activeTexture(r.TEXTURE0+G);let St=Me.getPrimaries(Me.workingColorSpace),W=S.colorSpace===_r?null:Me.getPrimaries(S.colorSpace),tt=S.colorSpace===_r||St===W?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Lt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let nt=0;nt<6;nt++)!xt&&!Lt?I[nt]=v(S.image[nt],!0,i.maxCubemapSize):I[nt]=Lt?S.image[nt].image:S.image[nt],I[nt]=Wt(S,I[nt]);let Q=I[0],ut=s.convert(S.format,S.colorSpace),_t=s.convert(S.type),wt=w(S.internalFormat,ut,_t,S.normalized,S.colorSpace),at=S.isVideoTexture!==!0,mt=yt.__version===void 0||ht===!0,et=st.dataReady,lt=b(S,Q);jt(r.TEXTURE_CUBE_MAP,S);let ft;if(S.isDepthTexture){if(wt=m(S.format===ji,S.type),mt)if(at)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let nt=0;nt<6;nt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,wt,Q.width,Q.height,0,ut,_t,null)}else if(xt){at&&mt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,wt,Q.width,Q.height);for(let nt=0;nt<6;nt++){ft=I[nt].mipmaps;for(let bt=0;bt<ft.length;bt++){let ce=ft[bt];S.format!==ki?ut!==null?at?et&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,ce.width,ce.height,ut,ce.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,wt,ce.width,ce.height,0,ce.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,ce.width,ce.height,ut,_t,ce.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,wt,ce.width,ce.height,0,ut,_t,ce.data)}}}else{if(ft=S.mipmaps,at&&mt){ft.length>0&&lt++;let nt=Zt(I[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,lt,wt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Lt){at?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,I[nt].width,I[nt].height,ut,_t,I[nt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,wt,I[nt].width,I[nt].height,0,ut,_t,I[nt].data);for(let bt=0;bt<ft.length;bt++){let Qt=ft[bt].image[nt].image;at?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Qt.width,Qt.height,ut,_t,Qt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,wt,Qt.width,Qt.height,0,ut,_t,Qt.data)}}else{at?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ut,_t,I[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,wt,ut,_t,I[nt]);for(let bt=0;bt<ft.length;bt++){let ce=ft[bt];at?et&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,ut,_t,ce.image[nt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,wt,ut,_t,ce.image[nt])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),yt.__version=st.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ue(C,S,G,ht,st,yt){let St=s.convert(G.format,G.colorSpace),W=s.convert(G.type),tt=w(G.internalFormat,St,W,G.normalized,G.colorSpace),xt=n.get(S),Lt=n.get(G);if(Lt.__renderTarget=S,!xt.__hasExternalTextures){let I=Math.max(1,S.width>>yt),Q=Math.max(1,S.height>>yt);st===r.TEXTURE_3D||st===r.TEXTURE_2D_ARRAY?e.texImage3D(st,yt,tt,I,Q,S.depth,0,St,W,null):e.texImage2D(st,yt,tt,I,Q,0,St,W,null)}e.bindFramebuffer(r.FRAMEBUFFER,C),ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ht,st,Lt.__webglTexture,0,At(S)):(st===r.TEXTURE_2D||st>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ht,st,Lt.__webglTexture,yt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Kt(C,S,G){if(r.bindRenderbuffer(r.RENDERBUFFER,C),S.depthBuffer){let ht=S.depthTexture,st=ht&&ht.isDepthTexture?ht.type:null,yt=m(S.stencilBuffer,st),St=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ot(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,At(S),yt,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,At(S),yt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,yt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,St,r.RENDERBUFFER,C)}else{let ht=S.textures;for(let st=0;st<ht.length;st++){let yt=ht[st],St=s.convert(yt.format,yt.colorSpace),W=s.convert(yt.type),tt=w(yt.internalFormat,St,W,yt.normalized,yt.colorSpace);ot(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,At(S),tt,S.width,S.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,At(S),tt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,tt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function le(C,S,G){let ht=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(S.depthTexture);st.__renderTarget=S;let yt=ht?S.depthTexture.image[0]:S.depthTexture.image;(!st.__webglTexture||yt.width!==S.width||yt.height!==S.height)&&(yt.width=S.width,yt.height=S.height,S.depthTexture.needsUpdate=!0),ht?Mt(S.depthTexture,0):vt(S.depthTexture,0);let St=st.__webglTexture,W=At(S),tt=ht?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,xt=S.depthTexture.format===ji?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===Zi)ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,tt,St,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,xt,tt,St,0);else if(S.depthTexture.format===ji)ot(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,tt,St,0,W):r.framebufferTexture2D(r.FRAMEBUFFER,xt,tt,St,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(C){let S=n.get(C),G=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ht=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",st)};ht.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=ht}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(G)for(let ht=0;ht<6;ht++)le(S.__webglFramebuffer[ht],C,ht);else C.texture.mipmaps.length>0?le(S.__webglFramebuffer[0],C,0):le(S.__webglFramebuffer,C,0);else if(G){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=r.createRenderbuffer(),Kt(S.__webglDepthbuffer[ht],C,!1);else{let st=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer[ht];r.bindRenderbuffer(r.RENDERBUFFER,yt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,yt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),Kt(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,yt),r.framebufferRenderbuffer(r.FRAMEBUFFER,st,r.RENDERBUFFER,yt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ct(C,S,G){let ht=n.get(C);S!==void 0&&ue(ht.__webglFramebuffer,C,C.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&re(C)}function Ze(C){let S=C.texture,G=n.get(C),ht=n.get(S);C.addEventListener("dispose",N),R(C);let st=C.textures,yt=C.isWebGLCubeRenderTarget===!0,St=st.length>1;if(St||(ht.__webglTexture===void 0&&(ht.__webglTexture=r.createTexture()),ht.__version=S.version,o.memory.textures++),yt){G.__webglFramebuffer=[];for(let W=0;W<6;W++)if(S.mipmaps.length>0){G.__webglFramebuffer[W]=[];for(let tt=0;tt<S.mipmaps.length;tt++)G.__webglFramebuffer[W][tt]=r.createFramebuffer()}else G.__webglFramebuffer[W]=r.createFramebuffer()}else{if(S.mipmaps.length>0){G.__webglFramebuffer=[];for(let W=0;W<S.mipmaps.length;W++)G.__webglFramebuffer[W]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(St)for(let W=0,tt=st.length;W<tt;W++){let xt=n.get(st[W]);xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture(),o.memory.textures++)}if(C.samples>0&&ot(C)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let W=0;W<st.length;W++){let tt=st[W];G.__webglColorRenderbuffer[W]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[W]);let xt=s.convert(tt.format,tt.colorSpace),Lt=s.convert(tt.type),I=w(tt.internalFormat,xt,Lt,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),Q=At(C);r.renderbufferStorageMultisample(r.RENDERBUFFER,Q,I,C.width,C.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+W,r.RENDERBUFFER,G.__webglColorRenderbuffer[W])}r.bindRenderbuffer(r.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Kt(G.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(yt){e.bindTexture(r.TEXTURE_CUBE_MAP,ht.__webglTexture),jt(r.TEXTURE_CUBE_MAP,S);for(let W=0;W<6;W++)if(S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)ue(G.__webglFramebuffer[W][tt],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,tt);else ue(G.__webglFramebuffer[W],C,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);E(S)?M(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(St){for(let W=0,tt=st.length;W<tt;W++){let xt=st[W],Lt=n.get(xt),I=r.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(I=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(I,Lt.__webglTexture),jt(I,xt),ue(G.__webglFramebuffer,C,xt,r.COLOR_ATTACHMENT0+W,I,0),E(xt)&&M(I)}e.unbindTexture()}else{let W=r.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(W=C.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(W,ht.__webglTexture),jt(W,S),S.mipmaps.length>0)for(let tt=0;tt<S.mipmaps.length;tt++)ue(G.__webglFramebuffer[tt],C,S,r.COLOR_ATTACHMENT0,W,tt);else ue(G.__webglFramebuffer,C,S,r.COLOR_ATTACHMENT0,W,0);E(S)?M(W):S.mipmaps.length>0&&r.texParameteri(W,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&re(C)}function B(C){let S=C.textures;for(let G=0,ht=S.length;G<ht;G++){let st=S[G];if(E(st)&&st.mipmapsAutoUpdate===!0){let yt=A(C),St=n.get(st).__webglTexture;e.bindTexture(yt,St),M(yt),e.unbindTexture()}}}let ve=[];function ye(C){if(C.samples>0){if(ot(C)===!1){let S=C.textures,G=C.width,ht=C.height,st=r.COLOR_BUFFER_BIT,yt=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,St=n.get(C),W=S.length>1;if(W)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=r.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=r.STENCIL_BUFFER_BIT)),W){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Lt=n.get(S[xt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Lt,0)}r.blitFramebuffer(0,0,G,ht,0,0,G,ht,st,r.NEAREST),l===!0&&(ve.length=0,ve.push(r.COLOR_ATTACHMENT0+xt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ve.push(yt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),W)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(r.FRAMEBUFFER,St.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);let Lt=n.get(S[xt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,St.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+xt,r.TEXTURE_2D,Lt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function At(C){return Math.min(i.maxSamples,C.samples)}function ot(C){let S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function Wt(C,S){let G=C.colorSpace,ht=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==os&&G!==_r&&(Me.getTransfer(G)===Fe?(ht!==ki||st!==fi)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",G)),S}function Zt(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=P,this.getTextureUnits=gt,this.setTextureUnits=Et,this.setTexture2D=vt,this.setTexture2DArray=Ct,this.setTexture3D=It,this.setTextureCube=Mt,this.rebindTextures=ct,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ot,this.dispose=k}function DM(r,t){function e(n,i=_r){let s,o=Me.getTransfer(i);if(n===fi)return r.UNSIGNED_BYTE;if(n===rc)return r.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return r.UNSIGNED_SHORT_5_5_5_1;if(n===Ih)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===Lh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return r.BYTE;if(n===Ph)return r.SHORT;if(n===eo)return r.UNSIGNED_SHORT;if(n===ic)return r.INT;if(n===Bi)return r.UNSIGNED_INT;if(n===Ti)return r.FLOAT;if(n===zi)return r.HALF_FLOAT;if(n===Dh)return r.ALPHA;if(n===Nh)return r.RGB;if(n===ki)return r.RGBA;if(n===Zi)return r.DEPTH_COMPONENT;if(n===ji)return r.DEPTH_STENCIL;if(n===Uh)return r.RED;if(n===oc)return r.RED_INTEGER;if(n===Vr)return r.RG;if(n===ac)return r.RG_INTEGER;if(n===lc)return r.RGBA_INTEGER;if(n===ia||n===ra||n===sa||n===oa)if(o===Fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ia)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ia)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===uc||n===hc||n===fc)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===cc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc||n===gc||n===_c||n===aa||n===xc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===dc||n===pc)return o===Fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===gc)return s.COMPRESSED_R11_EAC;if(n===_c)return s.COMPRESSED_SIGNED_R11_EAC;if(n===aa)return s.COMPRESSED_RG11_EAC;if(n===xc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vc||n===yc||n===Mc||n===Sc||n===bc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Pc||n===Ic||n===Lc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===vc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ac)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lc)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dc||n===Nc||n===Uc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Dc)return o===Fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Oc||n===la||n===Bc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Fc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Oc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new hn({vertexShader:NM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new wi(new $o(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends Ji{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,g=null,x=typeof XRWebGLBinding!="undefined",p=new lf,_={},v=e.getContextAttributes(),E=null,M=null,A=[],w=[],m=new Ee,b=null,R=null,T=new Gn;T.viewport=new Ye;let U=new Gn;U.viewport=new Ye;let N=[T,U],L=new Ql,F=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let vt=A[$];return vt===void 0&&(vt=new Js,A[$]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function($){let vt=A[$];return vt===void 0&&(vt=new Js,A[$]=vt),vt.getGripSpace()},this.getHand=function($){let vt=A[$];return vt===void 0&&(vt=new Js,A[$]=vt),vt.getHandSpace()};function H($){let vt=w.indexOf($.inputSource);if(vt===-1)return;let Ct=A[vt];Ct!==void 0&&(Ct.update($.inputSource,$.frame,c||o),Ct.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",Z);for(let $=0;$<A.length;$++){let vt=w[$];vt!==null&&(w[$]=null,A[$].disconnect(vt))}F=null,k=null,p.reset();for(let $ in _)delete _[$];if(t.setRenderTarget(E),f=null,h=null,d=null,i=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),R!==null){let $=R.camera;$.fov=R.fov,$.zoom=R.zoom,$.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",O),i.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,It=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=v.stencil?ji:Zi,It=v.stencil?hs:Bi);let Gt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Gt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new ui(h.textureWidth,h.textureHeight,{format:ki,type:fi,depthTexture:new pr(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ct={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ui(f.framebufferWidth,f.framebufferHeight,{format:ki,type:fi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z($){for(let vt=0;vt<$.removed.length;vt++){let Ct=$.removed[vt],It=w.indexOf(Ct);It>=0&&(w[It]=null,A[It].disconnect(Ct))}for(let vt=0;vt<$.added.length;vt++){let Ct=$.added[vt],It=w.indexOf(Ct);if(It===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=w.length){w.push(Ct),It=Gt;break}else if(w[Gt]===null){w[Gt]=Ct,It=Gt;break}if(It===-1)break}let Mt=A[It];Mt&&Mt.connect(Ct)}}function q($,vt){vt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(vt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let vt=$.near,Ct=$.far;p.texture!==null&&(p.depthNear>0&&(vt=p.depthNear),p.depthFar>0&&(Ct=p.depthFar)),L.near=U.near=T.near=vt,L.far=U.far=T.far=Ct,(F!==L.near||k!==L.far)&&(i.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,k=L.far),L.layers.mask=$.layers.mask|6,T.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let It=$.parent,Mt=L.cameras;q(L,It);for(let Gt=0;Gt<Mt.length;Gt++)q(Mt[Gt],It);L.projectionMatrix.copy(T.projectionMatrix),L.projectionMatrixInverse.copy(T.projectionMatrixInverse),R===null&&$.isPerspectiveCamera&&(R={camera:$,fov:$.fov,zoom:$.zoom}),P($,L,It)};function P($,vt,Ct){Ct===null?$.matrix.copy(vt.matrixWorld):($.matrix.copy(Ct.matrixWorld),$.matrix.invert(),$.matrix.multiply(vt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(vt.projectionMatrix),$.projectionMatrixInverse.copy(vt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Pl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function($){return _[$]};let gt=null;function Et($,vt){if(u=vt.getViewerPose(c||o),g=vt,u!==null){let Ct=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let It=!1;Ct.length!==L.cameras.length&&(L.cameras.length=0,It=!0);for(let zt=0;zt<Ct.length;zt++){let jt=Ct[zt],Xt=null;if(f!==null)Xt=f.getViewport(jt);else{let Ae=d.getViewSubImage(h,jt);Xt=Ae.viewport,zt===0&&(t.setRenderTargetTextures(M,Ae.colorTexture,Ae.depthStencilTexture),t.setRenderTarget(M))}let qt=N[zt];qt===void 0&&(qt=new Gn,qt.layers.enable(zt),qt.viewport=new Ye,N[zt]=qt),qt.matrix.fromArray(jt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(jt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),zt===0&&(L.matrix.copy(qt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),It===!0&&L.cameras.push(qt)}let Mt=i.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let zt=d.getDepthInformation(Ct[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,i.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let zt=0;zt<Ct.length;zt++){let jt=Ct[zt].camera;if(jt){let Xt=_[jt];Xt||(Xt=new Jo,_[jt]=Xt);let qt=d.getCameraImage(jt);Xt.sourceTexture=qt}}}}for(let Ct=0;Ct<A.length;Ct++){let It=w[Ct],Mt=A[Ct];It!==null&&Mt!==void 0&&Mt.update(It,vt,c||o)}gt&&gt($,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Jt=new im;Jt.setAnimationLoop(Et),this.setAnimationLoop=function($){gt=$},this.dispose=function(){}}},FM=new sn,dm=new oe;dm.set(-1,0,0,0,1,0,0,0,1);function OM(r,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Hh(r)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function i(p,_,v,E,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?s(p,_):_.isMeshLambertMaterial?(s(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(s(p,_),d(p,_)):_.isMeshPhongMaterial?(s(p,_),u(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(s(p,_),h(p,_),_.isMeshPhysicalMaterial&&f(p,_,M)):_.isMeshMatcapMaterial?(s(p,_),g(p,_)):_.isMeshDepthMaterial?s(p,_):_.isMeshDistanceMaterial?(s(p,_),x(p,_)):_.isMeshNormalMaterial?s(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,v,E):_.isSpriteMaterial?c(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function s(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Wn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Wn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let v=t.get(_),E=v.envMap,M=v.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(dm),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,v,E){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*v,p.scale.value=E*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function c(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function u(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function d(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function h(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function f(p,_,v){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Wn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,_){_.matcap&&(p.matcap.value=_.matcap)}function x(p,_){let v=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function BM(r,t,e,n){let i={},s={};function o(v,E){let M=E.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,E){let M=i[v.id];M===void 0&&(g(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(v,A);let w=t.render.frame;s[v.id]!==w&&(c(v),s[v.id]=w)}function l(v){let E=r.createBuffer(),M=v.__size,A=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,M,A),r.bindBuffer(r.UNIFORM_BUFFER,null),E}function c(v){let E=i[v.id],M=v.uniforms,A=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,E);for(let w=0,m=M.length;w<m;w++){let b=M[w];if(Array.isArray(b))for(let R=0,T=b.length;R<T;R++)u(b[R],w,R,A);else u(b,w,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,E,M,A){if(h(v,E,M,A)===!0){let w=v.__offset,m=v.value;if(Array.isArray(m)){let b=0;for(let R=0;R<m.length;R++){let T=m[R],U=x(T,!0);d(T,v.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,w,v.__data)}}function d(v,E,M){typeof v=="number"||typeof v=="boolean"?E[M]=v:v.isMatrix3?(E[M]=v.elements[0],E[M+1]=v.elements[1],E[M+2]=v.elements[2],E[M+3]=0,E[M+4]=v.elements[3],E[M+5]=v.elements[4],E[M+6]=v.elements[5],E[M+7]=0,E[M+8]=v.elements[6],E[M+9]=v.elements[7],E[M+10]=v.elements[8],E[M+11]=0):ArrayBuffer.isView(v)?E.set(v.subarray(0,E.length-M),M):v.toArray(E,M)}function h(v,E,M,A){let w=v.value,m=E+"_"+M;if(Array.isArray(w)){A[m]===void 0&&(A[m]=[]);let b=A[m],R=!1;for(let T=0;T<w.length;T++)f(w[T],b,T)===!0&&(R=!0);return R}return f(w,A,m)}function f(v,E,M){if(E[M]===void 0)return typeof v=="number"||typeof v=="boolean"?E[M]=v:ArrayBuffer.isView(v)?E[M]=v.slice():E[M]=v.clone(),!0;{let A=E[M];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return E[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function g(v){let E=v.uniforms,M=0,A=16;for(let m=0,b=E.length;m<b;m++){let R=Array.isArray(E[m])?E[m]:[E[m]];for(let T=0,U=R.length;T<U;T++){let N=R[T],L=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(E[m])||Array.isArray(N.value),k=M;for(let O=0,Z=L.length;O<Z;O++){let q=L[O],P=x(q,F),gt=M%A,Et=gt%P.boundary,Jt=gt+Et;M+=Et,Jt!==0&&A-Jt<P.storage&&(M+=A-Jt),O===0&&(k=M),M+=P.storage}let H=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new H((M-k)/Float32Array.BYTES_PER_ELEMENT),N.__offset=k}}let w=M%A;return w>0&&(M+=A-w),v.__size=M,v.__cache={},this}function x(v,E){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",v),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(v){let E=v.target;E.removeEventListener("dispose",p),r.deleteBuffer(i[E.id]),delete i[E.id],delete s[E.id]}function _(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:_}}var zM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function kM(){return tr===null&&(tr=new Fl(zM,16,16,Vr,zi),tr.name="DFG_LUT",tr.minFilter=wn,tr.magFilter=wn,tr.wrapS=qi,tr.wrapT=qi,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var Xc=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=fi}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,p=new Set([lc,ac,oc]),_=new Set([fi,Bi,eo,hs,rc,sc]),v=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,m=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,U=!1,N=null,L=null,F=null,k=null;this._outputColorSpace=ci;let H=0,O=0,Z=null,q=-1,P=null,gt=new Ye,Et=new Ye,Jt=null,$=new Se(0),vt=0,Ct=e.width,It=e.height,Mt=1,Gt=null,Pe=null,zt=new Ye(0,0,Ct,It),jt=new Ye(0,0,Ct,It),Xt=!1,qt=new ls,Ae=new Ol,fe=!1,K=!1,ue=new sn,Kt=new J,le=new Ye,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function Ze(){return Z===null?Mt:1}let B=n;function ve(y,D){return e.getContext(y,D)}let ye,At,ot,he,Wt,Zt,C,S,G,ht,st,yt,St,W,tt,xt,Lt,I,Q,ut,_t,wt,at;try{let y={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",nt,!1),B===null){let D="webgl2";if(B=ve(D,y),B===null)throw ve(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(y){throw e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ne("WebGLRenderer: "+y.message),y}function mt(){ye=new Kv(B),ye.init(),_t=new DM(B,ye),At=new kv(B,ye,t,_t),ot=new IM(B,ye),At.reversedDepthBuffer&&h&&ot.buffers.depth.setReversed(!0),L=B.createFramebuffer(),F=B.createFramebuffer(),k=B.createFramebuffer(),he=new ty(B),Wt=new _M,Zt=new LM(B,ye,ot,Wt,At,_t,he),C=new $v(T),S=new j_(B),wt=new Bv(B,S),G=new Qv(B,S,he,wt),ht=new ny(B,G,S,wt,he),I=new ey(B,At,Zt),tt=new Vv(Wt),st=new gM(T,C,ye,At,wt,tt),yt=new OM(T,Wt),St=new vM,W=new TM(ye),Lt=new Ov(T,C,ot,ht,g,l),xt=new PM(T,ht,At),at=new BM(B,he,At,ot),Q=new zv(B,ye,he),ut=new jv(B,ye,he),he.programs=st.programs,T.capabilities=At,T.extensions=ye,T.properties=Wt,T.renderLists=St,T.shadowMap=xt,T.state=ot,T.info=he}x!==fi&&(R=new ry(x,e.width,e.height,a,i,s));let et=new cf(T,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let y=ye.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ye.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(y){y===void 0||y===Mt||(Mt=y,this.setSize(Ct,It,!1))},this.getSize=function(y){return y.set(Ct,It)},this.setSize=function(y,D,X=!0){if(et.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=y,It=D,e.width=Math.floor(y*Mt),e.height=Math.floor(D*Mt),X===!0&&(e.style.width=y+"px",e.style.height=D+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Ct*Mt,It*Mt).floor()},this.setDrawingBufferSize=function(y,D,X){Ct=y,It=D,Mt=X,e.width=Math.floor(y*X),e.height=Math.floor(D*X),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(x===fi){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(gt)},this.getViewport=function(y){return y.copy(zt)},this.setViewport=function(y,D,X,V){y.isVector4?zt.set(y.x,y.y,y.z,y.w):zt.set(y,D,X,V),ot.viewport(gt.copy(zt).multiplyScalar(Ze()).round())},this.getScissor=function(y){return y.copy(jt)},this.setScissor=function(y,D,X,V){y.isVector4?jt.set(y.x,y.y,y.z,y.w):jt.set(y,D,X,V),ot.scissor(Et.copy(jt).multiplyScalar(Ze()).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(y){ot.setScissorTest(Xt=y)},this.setOpaqueSort=function(y){Gt=y},this.setTransparentSort=function(y){Pe=y},this.getClearColor=function(y){return y.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,X=!0){let V=0;if(y){let z=!1;if(Z!==null){let dt=Z.texture.format;z=p.has(dt)}if(z){let dt=Z.texture.type,Nt=_.has(dt),Tt=Lt.getClearColor(),Ut=Lt.getClearAlpha(),Pt=Tt.r,Ot=Tt.g,Yt=Tt.b;Nt?(v[0]=Pt,v[1]=Ot,v[2]=Yt,v[3]=Ut,B.clearBufferuiv(B.COLOR,0,v)):(E[0]=Pt,E[1]=Ot,E[2]=Yt,E[3]=Ut,B.clearBufferiv(B.COLOR,0,E))}else V|=B.COLOR_BUFFER_BIT}D&&(V|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(V|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&B.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),R!==null&&R.dispose(),Lt.dispose(),St.dispose(),W.dispose(),Zt.dispose(),Wt.dispose(),C.dispose(),ht.dispose(),G.dispose(),wt.dispose(),at.dispose(),st.dispose(),et.dispose(),et.removeEventListener("sessionstart",de),et.removeEventListener("sessionend",Re),nn.stop()};function lt(y){y.preventDefault(),Vh("WebGLRenderer: Context Lost."),U=!0}function ft(){Vh("WebGLRenderer: Context Restored."),U=!1;let y=he.autoReset,D=xt.enabled,X=xt.autoUpdate,V=xt.needsUpdate,z=xt.type;mt(),he.autoReset=y,xt.enabled=D,xt.autoUpdate=X,xt.needsUpdate=V,xt.type=z}function nt(y){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function bt(y){let D=y.target;D.removeEventListener("dispose",bt),ce(D)}function ce(y){Qt(y),Wt.remove(y)}function Qt(y){let D=Wt.get(y).programs;D!==void 0&&(D.forEach(function(X){st.releaseProgram(X)}),(y.isShaderMaterial||y.isNodeMaterial)&&st.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,X,V,z,dt){D===null&&(D=re);let Nt=z.isMesh&&z.matrixWorld.determinantAffine()<0,Tt=te(y,D,X,V,z);ot.setMaterial(V,Nt);let Ut=X.index,Pt=1;if(V.wireframe===!0){if(Ut=G.getWireframeAttribute(X),Ut===void 0)return;Pt=2}let Ot=X.drawRange,Yt=X.attributes.position,Dt=Ot.start*Pt,ae=(Ot.start+Ot.count)*Pt;dt!==null&&(Dt=Math.max(Dt,dt.start*Pt),ae=Math.min(ae,(dt.start+dt.count)*Pt)),Ut!==null?(Dt=Math.max(Dt,0),ae=Math.min(ae,Ut.count)):Yt!=null&&(Dt=Math.max(Dt,0),ae=Math.min(ae,Yt.count));let We=ae-Dt;if(We<0||We===1/0)return;wt.setup(z,V,Tt,X,Ut);let Ne,Le=Q;if(Ut!==null&&(Ne=S.get(Ut),Le=ut,Le.setIndex(Ne)),z.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*Ze()),Le.setMode(B.LINES)):Le.setMode(B.TRIANGLES);else if(z.isLine){let cn=V.linewidth;cn===void 0&&(cn=1),ot.setLineWidth(cn*Ze()),z.isLineSegments?Le.setMode(B.LINES):z.isLineLoop?Le.setMode(B.LINE_LOOP):Le.setMode(B.LINE_STRIP)}else z.isPoints?Le.setMode(B.POINTS):z.isSprite&&Le.setMode(B.TRIANGLES);if(z.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let cn=z._multiDrawStarts,kt=z._multiDrawCounts,bn=z._multiDrawCount,we=Ut?S.get(Ut).bytesPerElement:1,jn=Wt.get(V).currentProgram.getUniforms();for(let rn=0;rn<bn;rn++)jn.setValue(B,"_gl_DrawID",rn),Le.render(cn[rn]/we,kt[rn])}else if(z.isInstancedMesh)Le.renderInstances(Dt,We,z.count);else if(X.isInstancedBufferGeometry){let cn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,kt=Math.min(X.instanceCount,cn);Le.renderInstances(Dt,We,kt)}else Le.render(Dt,We)};function Be(y,D,X,V){N!==null&&y.isNodeMaterial&&N.setObject(V,y),fe===!0&&tt.setState(y,X,!1),y.transparent===!0&&y.side===An&&y.forceSinglePass===!1?(y.side=Wn,y.needsUpdate=!0,Rt(y,D,V),y.side=zr,y.needsUpdate=!0,Rt(y,D,V),y.side=An):Rt(y,D,V)}this.compile=function(y,D,X=null){X===null&&(X=y),N!==null&&N.renderStart(y,D,X),w=W.get(X),w.init(D),b.push(w),X.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),y!==X&&y.traverseVisible(function(z){z.isLight&&z.layers.test(D.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),K=this.localClippingEnabled,fe=tt.init(this.clippingPlanes,K),fe===!0&&tt.setGlobalState(this.clippingPlanes,D),N!==null&&xt.render(w.state.shadowsArray,X,D);let V=new Set;return y.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let Nt=0;Nt<dt.length;Nt++){let Tt=dt[Nt];Be(Tt,X,D,z),V.add(Tt)}else Be(dt,X,D,z),V.add(dt)}),w=b.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(y,D,X=null){let V=this.compile(y,D,X);return new Promise(z=>{function dt(){if(V.forEach(function(Nt){let Ut=Wt.get(Nt).currentProgram;(Ut===void 0||Ut.isReady())&&V.delete(Nt)}),V.size===0){z(y);return}setTimeout(dt,10)}ye.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let $e=null;function De(y){$e&&$e(y)}function de(){nn.stop()}function Re(){nn.start()}let nn=new im;nn.setAnimationLoop(De),typeof self!="undefined"&&nn.setContext(self),this.setAnimationLoop=function(y){$e=y,et.setAnimationLoop(y),y===null?nn.stop():nn.start()},et.addEventListener("sessionstart",de),et.addEventListener("sessionend",Re),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(y,D);let X=et.enabled===!0&&et.isPresenting===!0,V=R!==null&&(Z===null||X)&&R.begin(T,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),y.isScene===!0&&y.onBeforeRender(T,y,D,Z),w=W.get(y,b.length),w.init(D),w.state.textureUnits=Zt.getTextureUnits(),b.push(w),ue.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ae.setFromArrayCamera(D):qt.setFromProjectionMatrix(ue,Si,D.reversedDepth),K=this.localClippingEnabled,fe=tt.init(this.clippingPlanes,K),A=St.get(y,m.length),A.init(),m.push(A),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();Nt!==null&&ze(Nt,D,-1/0,T.sortObjects)}ze(y,D,0,T.sortObjects),A.finish(),N!==null&&N.updateLights(w.state.lightsArray),T.sortObjects===!0&&A.sort(Gt,Pe),ct=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,ct&&Lt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),fe===!0&&tt.beginShadows();let z=w.state.shadowsArray;if(xt.render(z,y,D),fe===!0&&tt.endShadows(),(V&&R.hasRenderPass())===!1){let Nt=A.opaque,Tt=A.transmissive;if(w.setupLights(),D.isArrayCamera){let Ut=D.cameras;if(Tt.length>0)for(let Pt=0,Ot=Ut.length;Pt<Ot;Pt++){let Yt=Ut[Pt];it(Nt,Tt,y,Yt)}ct&&Lt.render(y);for(let Pt=0,Ot=Ut.length;Pt<Ot;Pt++){let Yt=Ut[Pt];j(A,y,Yt,Yt.viewport)}}else Tt.length>0&&it(Nt,Tt,y,D),ct&&Lt.render(y),j(A,y,D)}Z!==null&&O===0&&(Zt.updateMultisampleRenderTarget(Z),Zt.updateRenderTargetMipmap(Z)),V&&R.end(T),y.isScene===!0&&y.onAfterRender(T,y,D),wt.resetDefaultState(),q=-1,P=null,b.pop(),b.length>0?(w=b[b.length-1],Zt.setTextureUnits(w.state.textureUnits),fe===!0&&tt.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,N!==null&&N.renderEnd()};function ze(y,D,X,V){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)X=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let Nt=D.isArrayCamera?Ae:qt;if(!y.frustumCulled||y.intersectsFrustum(Nt)){V&&le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ue);let Tt=ht.update(y),Ut=y.material;Ut.visible&&A.push(y,Tt,Ut,X,le.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let Nt=D.isArrayCamera?Ae:qt;if(!y.frustumCulled||y.intersectsFrustum(Nt)){let Tt=ht.update(y),Ut=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),le.copy(y.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),le.copy(Tt.boundingSphere.center)),le.applyMatrix4(y.matrixWorld).applyMatrix4(ue)),Array.isArray(Ut)){let Pt=Tt.groups;for(let Ot=0,Yt=Pt.length;Ot<Yt;Ot++){let Dt=Pt[Ot],ae=Ut[Dt.materialIndex];ae&&ae.visible&&A.push(y,Tt,ae,X,le.z,Dt,D)}}else Ut.visible&&A.push(y,Tt,Ut,X,le.z,null,D)}}}let dt=y.children;for(let Nt=0,Tt=dt.length;Nt<Tt;Nt++)ze(dt[Nt],D,X,V)}function j(y,D,X,V){let{opaque:z,transmissive:dt,transparent:Nt}=y;w.setupLightsView(X),fe===!0&&tt.setGlobalState(T.clippingPlanes,X),V&&ot.viewport(gt.copy(V)),z.length>0&&Y(z,D,X),dt.length>0&&Y(dt,D,X),Nt.length>0&&Y(Nt,D,X),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function it(y,D,X,V){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Dt=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new ui(1,1,{generateMipmaps:!0,type:Dt?zi:fi,minFilter:gr,samples:Math.max(4,At.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let dt=w.state.transmissionRenderTarget[V.id],Nt=V.viewport||gt;dt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let Tt=T.getRenderTarget(),Ut=T.getActiveCubeFace(),Pt=T.getActiveMipmapLevel();T.setRenderTarget(dt),T.getClearColor($),vt=T.getClearAlpha(),vt<1&&T.setClearColor(16777215,.5),T.clear(),ct&&Lt.render(X);let Ot=T.toneMapping;T.toneMapping=Qi;let Yt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),fe===!0&&tt.setGlobalState(T.clippingPlanes,V),Y(y,X,V),Zt.updateMultisampleRenderTarget(dt),Zt.updateRenderTargetMipmap(dt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ae=0,We=D.length;ae<We;ae++){let Ne=D[ae],{object:Le,geometry:cn,material:kt,group:bn}=Ne;if(kt.side===An&&Le.layers.test(V.layers)){let we=kt.side;kt.side=Wn,kt.needsUpdate=!0,rt(Le,X,V,cn,kt,bn),kt.side=we,kt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Zt.updateMultisampleRenderTarget(dt),Zt.updateRenderTargetMipmap(dt))}T.setRenderTarget(Tt,Ut,Pt),T.setClearColor($,vt),Yt!==void 0&&(V.viewport=Yt),T.toneMapping=Ot}function Y(y,D,X){let V=D.isScene===!0?D.overrideMaterial:null;for(let z=0,dt=y.length;z<dt;z++){let Nt=y[z],{object:Tt,geometry:Ut,group:Pt}=Nt,Ot=Nt.material;Ot.allowOverride===!0&&V!==null&&(Ot=V),Tt.layers.test(X.layers)&&rt(Tt,D,X,Ut,Ot,Pt)}}function rt(y,D,X,V,z,dt){N!==null&&z.isNodeMaterial&&N.setObject(y,z),y.onBeforeRender(T,D,X,V,z,dt),y.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),z.onBeforeRender(T,D,X,V,y,dt),z.transparent===!0&&z.side===An&&z.forceSinglePass===!1?(z.side=Wn,z.needsUpdate=!0,T.renderBufferDirect(X,D,V,z,y,dt),z.side=zr,z.needsUpdate=!0,T.renderBufferDirect(X,D,V,z,y,dt),z.side=An):T.renderBufferDirect(X,D,V,z,y,dt),y.onAfterRender(T,D,X,V,z,dt)}function pt(y){let D=0;for(let X of y)X.texture!==null&&D++;return D}function Rt(y,D,X){D.isScene!==!0&&(D=re);let V=Wt.get(y),z=w.state.lights,dt=w.state.shadowsArray,Nt=z.state.version,Tt=st.getParameters(y,z.state,dt,D,X,w.state.lightProbeGridArray),Ut=st.getProgramCacheKey(Tt),Pt=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=C.get(y.envMap||V.environment,Ot),V.envMapRotation=V.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Pt===void 0&&(y.addEventListener("dispose",bt),Pt=new Map,V.programs=Pt,V.programVariants=new Map);let Yt=Pt.get(Ut);if(Yt!==void 0){if(V.currentProgram===Yt&&V.lightsStateVersion===Nt)return Ht(y,Tt),Yt}else Tt.uniforms=st.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,X,Tt),y.onBeforeCompile(Tt,T),Yt=st.acquireProgram(Tt,Ut),Pt.set(Ut,Yt),V.uniforms=Tt.uniforms;let Dt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=tt.uniform),Ht(y,Tt),V.needsLights=ee(y),V.lightsStateVersion=Nt,V.needsLights&&(Dt.ambientLightColor.value=z.state.ambient,Dt.sunLights.value=z.state.sun,Dt.sunLightShadows.value=z.state.sunShadow,Dt.directionalLights.value=z.state.directional,Dt.directionalLightShadows.value=z.state.directionalShadow,Dt.spotLights.value=z.state.spot,Dt.spotLightShadows.value=z.state.spotShadow,Dt.rectAreaLights.value=z.state.rectArea,Dt.ltc_1.value=z.state.rectAreaLTC1,Dt.ltc_2.value=z.state.rectAreaLTC2,Dt.pointLights.value=z.state.point,Dt.pointLightShadows.value=z.state.pointShadow,Dt.hemisphereLights.value=z.state.hemi,Dt.sunShadowMatrix.value=z.state.sunShadowMatrix,Dt.sunShadowCascade.value=z.state.sunShadowCascade,Dt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Dt.spotLightMatrix.value=z.state.spotLightMatrix,Dt.spotLightMap.value=z.state.spotLightMap,Dt.pointShadowMatrix.value=z.state.pointShadowMatrix),V.numLightProbeGrids=pt(w.state.lightProbeGridArray),V.currentProgram=Yt,V.uniformsList=null,Yt}function $t(y,D,X,V,z){let dt=Wt.get(y),Nt=dt.currentProgram.id+","+V+","+z,Tt=dt.programVariants.get(Nt);return Tt===void 0?(Tt=Rt(y,D,X),dt.programVariants.set(Nt,Tt)):(dt.currentProgram=Tt,dt.uniformsList=null,dt.outputColorSpace=V,dt.toneMapping=z),Tt}function Ft(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=no.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Ht(y,D){let X=Wt.get(y);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function te(y,D,X,V,z){D.isScene!==!0&&(D=re),Zt.resetTextureUnits();let dt=D.fog,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,Tt=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Me.workingColorSpace,Ut=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Pt=C.get(V.envMap||Nt,Ut),Ot=V.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,We=!!X.morphAttributes.color,Ne=Qi;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ne=T.toneMapping);let Le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,cn=Le!==void 0?Le.length:0,kt=Wt.get(V),bn=w.state.lights;if(fe===!0&&(K===!0||y!==P)){let Ge=y===P&&V.id===q;tt.setState(V,y,Ge)}let we=!1,jn=!1;V.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==bn.state.version||z.isBatchedMesh&&kt.batching===!1||!z.isBatchedMesh&&kt.batching===!0||z.isBatchedMesh&&kt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&kt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&kt.instancing===!1||!z.isInstancedMesh&&kt.instancing===!0||z.isSkinnedMesh&&kt.skinning===!1||!z.isSkinnedMesh&&kt.skinning===!0||z.isInstancedMesh&&kt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&kt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&kt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&kt.instancingMorph===!1&&z.morphTexture!==null||kt.envMap!==Pt||V.fog===!0&&kt.fog!==dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==tt.numPlanes||kt.numIntersection!==tt.numIntersection)||kt.vertexAlphas!==Ot||kt.vertexTangents!==Yt||kt.morphTargets!==Dt||kt.morphNormals!==ae||kt.morphColors!==We||kt.morphTargetsCount!==cn||kt.numLightProbeGrids!==pt(w.state.lightProbeGridArray)?we=!0:(kt.outputColorSpace!==Tt||kt.toneMapping!==Ne)&&(jn=!0):(we=!0,kt.__version=V.version);let rn=kt.currentProgram;(we===!0||jn===!0)&&(rn=jn===!0?$t(V,D,z,Tt,Ne):Rt(V,D,z),N&&V.isNodeMaterial&&N.onUpdateProgram(V,rn,kt));let Hi=!1,yi=!1,kn=!1,se=rn.getUniforms(),Ue=kt.uniforms;if(ot.useProgram(rn.program)&&(Hi=!0,yi=!0,kn=!0),V.id!==q&&(q=V.id,yi=!0),Hi||P!==y){ot.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),se.setValue(B,"projectionMatrix",y.projectionMatrix),se.setValue(B,"viewMatrix",y.matrixWorldInverse);let Ke=se.map.cameraPosition;Ke!==void 0&&Ke.setValue(B,Kt.setFromMatrixPosition(y.matrixWorld)),At.logarithmicDepthBuffer&&se.setValue(B,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(B,"isOrthographic",y.isOrthographicCamera===!0),P!==y&&(P=y,yi=!0,kn=!0)}if(kt.needsLights&&(bn.state.sunShadowMap.length>0&&se.setValue(B,"sunShadowMap",bn.state.sunShadowMap,Zt),bn.state.directionalShadowMap.length>0&&se.setValue(B,"directionalShadowMap",bn.state.directionalShadowMap,Zt),bn.state.spotShadowMap.length>0&&se.setValue(B,"spotShadowMap",bn.state.spotShadowMap,Zt),bn.state.pointShadowMap.length>0&&se.setValue(B,"pointShadowMap",bn.state.pointShadowMap,Zt)),z.isSkinnedMesh){se.setOptional(B,z,"bindMatrix"),se.setOptional(B,z,"bindMatrixInverse");let Ge=z.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),se.setValue(B,"boneTexture",Ge.boneTexture,Zt))}z.isBatchedMesh&&(se.setOptional(B,z,"batchingTexture"),se.setValue(B,"batchingTexture",z._matricesTexture,Zt),se.setOptional(B,z,"batchingIdTexture"),se.setValue(B,"batchingIdTexture",z._indirectTexture,Zt),se.setOptional(B,z,"batchingColorTexture"),z._colorsTexture!==null&&se.setValue(B,"batchingColorTexture",z._colorsTexture,Zt));let un=X.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&I.update(z,X,rn),(yi||kt.receiveShadow!==z.receiveShadow)&&(kt.receiveShadow=z.receiveShadow,se.setValue(B,"receiveShadow",z.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Ue.envMapIntensity.value=D.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=kM()),yi){if(se.setValue(B,"toneMappingExposure",T.toneMappingExposure),kt.needsLights&&Ie(Ue,kn),dt&&V.fog===!0&&yt.refreshFogUniforms(Ue,dt),yt.refreshMaterialUniforms(Ue,V,Mt,It,w.state.transmissionRenderTarget[y.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ge=M,Ke=0;for(let Vn of w.state.lightProbeGridArray)Vn.texture!==null&&(Ge.textures[Ke]=Vn.texture,Ge.min[Ke]=Vn.boundingBox.min,Ge.max[Ke]=Vn.boundingBox.max,Ge.resolution[Ke]=Vn.resolution,Ge.intensity[Ke]=Vn.intensity,Ke++);for(let Vn in Ge)Ge[Vn].length=Ke;Ue.probesSH.value=Ge.textures,Ue.probesMin.value=Ge.min,Ue.probesMax.value=Ge.max,Ue.probesResolution.value=Ge.resolution,Ue.probesIntensity.value=Ge.intensity}no.upload(B,Ft(kt),Ue,Zt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(no.upload(B,Ft(kt),Ue,Zt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(B,"center",z.center),se.setValue(B,"modelViewMatrix",z.modelViewMatrix),se.setValue(B,"normalMatrix",z.normalMatrix),se.setValue(B,"modelMatrix",z.matrixWorld),V.uniformsGroups!==void 0){let Ge=V.uniformsGroups;for(let Ke=0,Vn=Ge.length;Ke<Vn;Ke++){let Io=Ge[Ke];at.update(Io,rn),at.bind(Io,rn)}}return rn}function Ie(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function ee(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,D,X){let V=Wt.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Wt.get(y.texture).__webglTexture=D,Wt.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:X,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let X=Wt.get(y);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,X=0){Z=y,H=D,O=X;let V=null,z=!1,dt=!1;if(y){let Tt=Wt.get(y);if(Tt.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),gt.copy(y.viewport),Et.copy(y.scissor),Jt=y.scissorTest,ot.viewport(gt),ot.scissor(Et),ot.setScissorTest(Jt),q=-1;return}else if(Tt.__webglFramebuffer===void 0)Zt.setupRenderTarget(y);else if(Tt.__hasExternalTextures)Zt.rebindTextures(y,Wt.get(y.texture).__webglTexture,Wt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ot=y.depthTexture;if(Tt.__boundDepthTexture!==Ot){if(Ot!==null&&Wt.has(Ot)&&(y.width!==Ot.image.width||y.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Zt.setupDepthRenderbuffer(y)}}let Ut=y.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(dt=!0);let Pt=Wt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Pt[D])?V=Pt[D][X]:V=Pt[D],z=!0):y.samples>0&&Zt.useMultisampledRTT(y)===!1?V=Wt.get(y).__webglMultisampledFramebuffer:Array.isArray(Pt)?V=Pt[X]:V=Pt,gt.copy(y.viewport),Et.copy(y.scissor),Jt=y.scissorTest}else gt.copy(zt).multiplyScalar(Mt).round(),Et.copy(jt).multiplyScalar(Mt).round(),Jt=Xt;if(X!==0&&(V=L),ot.bindFramebuffer(B.FRAMEBUFFER,V)&&ot.drawBuffers(y,V),ot.viewport(gt),ot.scissor(Et),ot.setScissorTest(Jt),z){let Tt=Wt.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+D,Tt.__webglTexture,X)}else if(dt){let Tt=D;for(let Ut=0;Ut<y.textures.length;Ut++){let Pt=Wt.get(y.textures[Ut]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ut,Pt.__webglTexture,X,Tt)}}else if(y!==null&&X!==0){let Tt=Wt.get(y.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,X)}q=-1};function be(y){let D=Wt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=At.textureFormatReadable(y.format),D.__typeReadable=At.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,X,V,z,dt,Nt,Tt=0){if(!(y&&y.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let Pt=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);try{let Ot=y.textures[Tt],Yt=Ot.format,Dt=Ot.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let ae=be(Ot);if(ae.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-V&&X>=0&&X<=y.height-z&&B.readPixels(D,X,V,z,_t.convert(Yt),_t.convert(Dt),dt)}finally{ot.bindFramebuffer(B.READ_FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(y,D,X,V,z,dt,Nt,Tt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Wt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ut=Ut[Nt]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(D>=0&&D<=y.width-V&&X>=0&&X<=y.height-z){let Pt=ot.getBoundFramebuffer(B.READ_FRAMEBUFFER);ot.bindFramebuffer(B.READ_FRAMEBUFFER,Ut);let Ot=y.textures[Tt],Yt=Ot.format,Dt=Ot.type;y.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let ae=be(Ot);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.bufferData(B.PIXEL_PACK_BUFFER,dt.byteLength,B.STREAM_READ),B.readPixels(D,X,V,z,_t.convert(Yt),_t.convert(Dt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let Ne=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Pp(B,Ne,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,We),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,dt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(We),B.deleteSync(Ne),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,X=0){let V=Math.pow(2,-X),z=Math.floor(y.image.width*V),dt=Math.floor(y.image.height*V),Nt=D!==null?D.x:0,Tt=D!==null?D.y:0;Zt.setTexture2D(y,0),ot.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Nt,Tt,z,dt),ot.unbindTexture()},this.copyTextureToTexture=function(y,D,X=null,V=null,z=0,dt=0){let Nt,Tt,Ut,Pt,Ot,Yt,Dt,ae,We,Ne=y.isCompressedTexture?y.mipmaps[dt]:y.image;if(X!==null)Nt=X.max.x-X.min.x,Tt=X.max.y-X.min.y,Ut=X.isBox3?X.max.z-X.min.z:1,Pt=X.min.x,Ot=X.min.y,Yt=X.isBox3?X.min.z:0;else{let se=Math.pow(2,-z);Nt=Math.floor(y.width*se),Tt=Math.floor(y.height*se),y.isDataArrayTexture?Ut=Ne.depth:y.isData3DTexture?Ut=Math.floor(Ne.depth*se):Ut=1,Pt=0,Ot=0,Yt=0}V!==null?(Dt=V.x,ae=V.y,We=V.z):(Dt=0,ae=0,We=0);let Le=_t.convert(D.format),cn=_t.convert(D.type),kt;D.isData3DTexture?(Zt.setTexture3D(D,0),kt=B.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Zt.setTexture2DArray(D,0),kt=B.TEXTURE_2D_ARRAY):(Zt.setTexture2D(D,0),kt=B.TEXTURE_2D),ot.activeTexture(B.TEXTURE0),ot.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,D.flipY),ot.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ot.pixelStorei(B.UNPACK_ALIGNMENT,D.unpackAlignment);let bn=ot.getParameter(B.UNPACK_ROW_LENGTH),we=ot.getParameter(B.UNPACK_IMAGE_HEIGHT),jn=ot.getParameter(B.UNPACK_SKIP_PIXELS),rn=ot.getParameter(B.UNPACK_SKIP_ROWS),Hi=ot.getParameter(B.UNPACK_SKIP_IMAGES);ot.pixelStorei(B.UNPACK_ROW_LENGTH,Ne.width),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ne.height),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,Pt),ot.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,Yt);let yi=y.isDataArrayTexture||y.isData3DTexture,kn=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let se=Wt.get(y),Ue=Wt.get(D),un=Wt.get(se.__renderTarget),Ge=Wt.get(Ue.__renderTarget);ot.bindFramebuffer(B.READ_FRAMEBUFFER,un.__webglFramebuffer),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ke=0;Ke<Ut;Ke++)yi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(y).__webglTexture,z,Yt+Ke),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,dt,We+Ke)),B.blitFramebuffer(Pt,Ot,Pt+Nt,Ot+Tt,Dt,ae,Dt+Nt,ae+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(z!==0||y.isRenderTargetTexture||Wt.has(y)){let se=Wt.get(y),Ue=Wt.get(D);ot.bindFramebuffer(B.READ_FRAMEBUFFER,F),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let un=0;un<Ut;un++)yi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.__webglTexture,z,Yt+un):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,se.__webglTexture,z),kn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.__webglTexture,dt,We+un):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ue.__webglTexture,dt),z!==0?B.blitFramebuffer(Pt,Ot,Pt+Nt,Ot+Tt,Dt,ae,Dt+Nt,ae+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):kn?B.copyTexSubImage3D(kt,dt,Dt,ae,We+un,Pt,Ot,Nt,Tt):B.copyTexSubImage2D(kt,dt,Dt,ae,Pt,Ot,Nt,Tt);ot.bindFramebuffer(B.READ_FRAMEBUFFER,null),ot.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else kn?y.isDataTexture||y.isData3DTexture?B.texSubImage3D(kt,dt,Dt,ae,We,Nt,Tt,Ut,Le,cn,Ne.data):D.isCompressedArrayTexture?B.compressedTexSubImage3D(kt,dt,Dt,ae,We,Ne.width,Ne.height,Ut,Le,Ne.data):B.texSubImage3D(kt,dt,Dt,ae,We,Nt,Tt,Ut,Le,cn,Ne):y.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,dt,Dt,ae,Nt,Tt,Le,cn,Ne.data):y.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,dt,Dt,ae,Ne.width,Ne.height,Le,Ne.data):B.texSubImage2D(B.TEXTURE_2D,dt,Dt,ae,Nt,Tt,Le,cn,Ne);ot.pixelStorei(B.UNPACK_ROW_LENGTH,bn),ot.pixelStorei(B.UNPACK_IMAGE_HEIGHT,we),ot.pixelStorei(B.UNPACK_SKIP_PIXELS,jn),ot.pixelStorei(B.UNPACK_SKIP_ROWS,rn),ot.pixelStorei(B.UNPACK_SKIP_IMAGES,Hi),dt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&B.generateMipmap(kt),ot.unbindTexture()},this.initRenderTarget=function(y){Wt.get(y).__webglFramebuffer===void 0&&Zt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Zt.setTextureCube(y,0):y.isData3DTexture?Zt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Zt.setTexture2DArray(y,0):Zt.setTexture2D(y,0),ot.unbindTexture()},this.resetState=function(){H=0,O=0,Z=null,ot.reset(),wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};function xr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Sm(r,t){r.prototype=Object.create(t.prototype),r.prototype.constructor=r,r.__proto__=t}var ri={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},xa={duration:.5,overwrite:!1,delay:0},Tf,En,Je,Ei=1e8,He=1/Ei,_f=Math.PI*2,VM=_f/4,GM=0,bm=Math.sqrt,HM=Math.cos,WM=Math.sin,xn=function(t){return typeof t=="string"},on=function(t){return typeof t=="function"},yr=function(t){return typeof t=="number"},su=function(t){return typeof t=="undefined"},rr=function(t){return typeof t=="object"},ii=function(t){return t!==!1},Af=function(){return typeof window!="undefined"},Zc=function(t){return on(t)||xn(t)},wm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Nn=Array.isArray,XM=/random\([^)]+\)/g,qM=/,\s*/g,pm=/(?:-?\.?\d|\.)+/gi,Ef=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,gs=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,uf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cf=/[+-]=-?[.\d]+/,YM=/[^,'"\[\]\s]+/gi,ZM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,tn,nr,xf,Rf,pi={},Qc={},Tm,Am=function(t){return(Qc=oo(t,pi))&&Un},ou=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},va=function(t,e){return!e&&console.warn(t)},Em=function(t,e){return t&&(pi[t]=e)&&Qc&&(Qc[t]=e)||pi},ya=function(){return 0},JM={suppressEvents:!0,isStart:!0,kill:!1},Jc={suppressEvents:!0,kill:!1},$M={suppressEvents:!0},Pf={},Hr=[],vf={},Cm,ei={},hf={},mm=30,$c=[],If="",Lf=function(t){var e=t[0],n,i;if(rr(e)||on(e)||(t=[t]),!(n=(e._gsap||{}).harness)){for(i=$c.length;i--&&!$c[i].targetTest(e););n=$c[i]}for(i=t.length;i--;)t[i]&&(t[i]._gsap||(t[i]._gsap=new Ff(t[i],n)))||t.splice(i,1);return t},Wr=function(t){return t._gsap||Lf(Ci(t))[0]._gsap},Df=function(t,e,n){return(n=t[e])&&on(n)?t[e]():su(n)&&t.getAttribute&&t.getAttribute(e)||n},Xn=function(t,e){return(t=t.split(",")).forEach(e)||t},an=function(t){return Math.round(t*1e5)/1e5||0},je=function(t){return Math.round(t*1e7)/1e7||0},_s=function(t,e){var n=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),n==="+"?t+i:n==="-"?t-i:n==="*"?t*i:t/i},KM=function(t,e){for(var n=e.length,i=0;t.indexOf(e[i])<0&&++i<n;);return i<n},jc=function(){var t=Hr.length,e=Hr.slice(0),n,i;for(vf={},Hr.length=0,n=0;n<t;n++)i=e[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Nf=function(t){return!!(t._initted||t._startAt||t.add)},Rm=function(t,e,n,i){Hr.length&&!En&&jc(),t.render(e,n,i||!!(En&&e<0&&Nf(t))),Hr.length&&!En&&jc()},Pm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(YM).length<2?e:xn(t)?t.trim():t},Im=function(t){return t},mi=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},QM=function(t){return function(e,n){for(var i in n)i in e||i==="duration"&&t||i==="ease"||(e[i]=n[i])}},oo=function(t,e){for(var n in e)t[n]=e[n];return t},gm=function r(t,e){for(var n in e)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(t[n]=rr(e[n])?r(t[n]||(t[n]={}),e[n]):e[n]);return t},tu=function(t,e){var n={},i;for(i in t)i in e||(n[i]=t[i]);return n},ma=function(t){var e=t.parent||tn,n=t.keyframes?QM(Nn(t.keyframes)):mi;if(ii(t.inherit))for(;e;)n(t,e.vars.defaults),e=e.parent||e._dp;return t},jM=function(t,e){for(var n=t.length,i=n===e.length;i&&n--&&t[n]===e[n];);return n<0},Lm=function(t,e,n,i,s){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=t[i],a;if(s)for(a=e[s];o&&o[s]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[n],t[n]=e),e._next?e._next._prev=e:t[i]=e,e._prev=o,e.parent=e._dp=t,e},au=function(t,e,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=e._prev,o=e._next;s?s._next=o:t[n]===e&&(t[n]=o),o?o._prev=s:t[i]===e&&(t[i]=s),e._next=e._prev=e.parent=null},Xr=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},ds=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var n=t;n;)n._dirty=1,n=n.parent;return t},tS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},yf=function(t,e,n,i){return t._startAt&&(En?t._startAt.revert(Jc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))},eS=function r(t){return!t||t._ts&&r(t.parent)},_m=function(t){return t._repeat?ao(t._tTime,t=t.duration()+t._rDelay)*t:0},ao=function(t,e){var n=Math.floor(t=je(t/e));return t&&n===t?n-1:n},eu=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},lu=function(t){return t._end=je(t._start+(t._tDur/Math.abs(t._ts||t._rts||He)||0))},cu=function(t,e){var n=t._dp;return n&&n.smoothChildTiming&&t._ts&&(t._start=je(n._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),lu(t),n._dirty||ds(n,t)),t},Dm=function(t,e){var n;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(n=eu(t.rawTime(),e),(!e._dur||wa(0,e.totalDuration(),n)-e._tTime>He)&&e.render(n,!0)),ds(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(n=t;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;t._zTime=-He}},ir=function(t,e,n,i){return e.parent&&Xr(e),e._start=je((yr(n)?n:!n&&nu(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:n||t!==tn?Ai(t,n,e):t._time)+e._delay),e._end=je(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Lm(t,e,"_first","_last",t._sort?"_start":0),nu(e)||(t._recent=e),i||Dm(t,e),t._ts<0&&cu(t,t._tTime),t},Nm=function(t,e){return(pi.ScrollTrigger||ou("scrollTrigger",e))&&pi.ScrollTrigger.create(e,t)},Um=function(t,e,n,i,s){if(zf(t,e,s),!t._initted)return 1;if(!n&&t._pt&&!En&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&Cm!==ni.frame)return Hr.push(t),t._lazy=[s,i],1},nS=function r(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||r(e))},nu=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},iS=function(t,e,n,i){var s=t.ratio,o=e<0||!e&&(!t._start&&nS(t)&&!(!t._initted&&nu(t))||(t._ts<0||t._dp._ts<0)&&!nu(t))?0:1,a=t._rDelay,l=0,c,u,d;if(a&&t._repeat&&(l=wa(0,t._tDur,e),u=ao(l,a),t._yoyo&&u&1&&(o=1-o),u!==ao(t._tTime,a)&&(s=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==s||En||i||t._zTime===He||!e&&t._zTime){if(!t._initted&&Um(t,e,i,n,l))return;for(d=t._zTime,t._zTime=e||(n?He:0),n||(n=e&&!d),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&yf(t,e,n,!0),t._onUpdate&&!n&&di(t,"onUpdate"),l&&t._repeat&&!n&&t.parent&&di(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Xr(t,1),!n&&!En&&(di(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},rS=function(t,e,n){var i;if(n>e)for(i=t._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<e)return i;i=i._prev}},lo=function(t,e,n,i){var s=t._repeat,o=je(e)||0,a=t._tTime/t._tDur;return a&&!i&&(t._time*=o/t._dur),t._dur=o,t._tDur=s?s<0?1e10:je(o*(s+1)+t._rDelay*s):o,a>0&&!i&&cu(t,t._tTime=t._tDur*a),t.parent&&lu(t),n||ds(t.parent,t),t},xm=function(t){return t instanceof Dn?ds(t):lo(t,t._dur)},sS={_start:0,endTime:ya,totalDuration:ya},Ai=function r(t,e,n){var i=t.labels,s=t._recent||sS,o=t.duration()>=Ei?s.endTime(!1):t._dur,a,l,c;return xn(e)&&(isNaN(e)||e in i)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(e in i||(i[e]=o),i[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&n&&(l=l/100*(Nn(n)?n[0]:n).totalDuration()),a>1?r(t,e.substr(0,a-1),n)+l:o+l)):e==null?o:+e},ga=function(t,e,n){var i=yr(e[1]),s=(i?2:1)+(t<2?0:1),o=e[s],a,l;if(i&&(o.duration=e[1]),o.parent=n,t){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ii(l.vars.inherit)&&l.parent;o.immediateRender=ii(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[s-1]}return new fn(e[0],o,e[s+1])},qr=function(t,e){return t||t===0?e(t):e},wa=function(t,e,n){return n<t?t:n>e?e:n},Cn=function(t,e){return!xn(t)||!(e=ZM.exec(t))?"":e[1]},oS=function(t,e,n){return qr(n,function(i){return wa(t,e,i)})},Mf=[].slice,Fm=function(t,e){return t&&rr(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&rr(t[0]))&&!t.nodeType&&t!==nr},aS=function(t,e,n){return n===void 0&&(n=[]),t.forEach(function(i){var s;return xn(i)&&!e||Fm(i,1)?(s=n).push.apply(s,Ci(i)):n.push(i)})||n},Ci=function(t,e,n){return Je&&!e&&Je.selector?Je.selector(t):xn(t)&&!n&&(xf||!co())?Mf.call((e||Rf).querySelectorAll(t),0):Nn(t)?aS(t,n):Fm(t)?Mf.call(t,0):t?[t]:[]},Sf=function(t){return t=Ci(t)[0]||va("Invalid scope")||{},function(e){var n=t.current||t.nativeElement||t;return Ci(e,n.querySelectorAll?n:n===t?va("Invalid scope")||Rf.createElement("div"):t)}},Om=function(t){return t.sort(function(){return .5-Math.random()})},Bm=function(t){if(on(t))return t;var e=rr(t)?t:{each:t},n=ps(e.ease),i=e.from||0,s=parseFloat(e.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=e.axis,u=i,d=i;return xn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(h,f,g){var x=(g||e).length,p=o[x],_,v,E,M,A,w,m,b,R;if(!p){if(R=e.grid==="auto"?0:(e.grid||[1,Ei])[1],!R){for(m=-Ei;m<(m=g[R++].getBoundingClientRect().left)&&R<x;);R<x&&R--}for(p=o[x]=[],_=l?Math.min(R,x)*u-.5:i%R,v=R===Ei?0:l?x*d/R-.5:i/R|0,m=0,b=Ei,w=0;w<x;w++)E=w%R-_,M=v-(w/R|0),p[w]=A=c?Math.abs(c==="y"?M:E):bm(E*E+M*M),A>m&&(m=A),A<b&&(b=A);i==="random"&&Om(p),p.max=m-b,p.min=b,p.v=x=(parseFloat(e.amount)||parseFloat(e.each)*(R>x?x-1:c?c==="y"?x/R:R:Math.max(R,x/R))||0)*(i==="edges"?-1:1),p.b=x<0?s-x:s,p.u=Cn(e.amount||e.each)||0,n=n&&x<0?yS(n):n}return x=(p[h]-p.min)/p.max||0,je(p.b+(n?n(x):x)*p.v)+p.u}},bf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(n){var i=je(Math.round(parseFloat(n)/t)*t*e);return(i-i%1)/e+(yr(n)?0:Cn(n))}},zm=function(t,e){var n=Nn(t),i,s;return!n&&rr(t)&&(i=n=t.radius||Ei,t.values?(t=Ci(t.values),(s=!yr(t[0]))&&(i*=i)):t=bf(t.increment)),qr(e,n?on(t)?function(o){return s=t(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=Ei,u=0,d=t.length,h,f;d--;)s?(h=t[d].x-a,f=t[d].y-l,h=h*h+f*f):h=Math.abs(t[d]-a),h<c&&(c=h,u=d);return u=!i||c<=i?t[u]:o,s||u===o||yr(o)?u:u+Cn(o)}:bf(t))},km=function(t,e,n,i){return qr(Nn(t)?!e:n===!0?!!(n=0):!i,function(){return Nn(t)?t[~~(Math.random()*t.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((t-n/2+Math.random()*(e-t+n*.99))/n)*n*i)/i})},lS=function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return function(i){return e.reduce(function(s,o){return o(s)},i)}},cS=function(t,e){return function(n){return t(parseFloat(n))+(e||Cn(n))}},uS=function(t,e,n){return Gm(t,e,0,1,n)},Vm=function(t,e,n){return qr(n,function(i){return t[~~e(i)]})},hS=function r(t,e,n){var i=e-t;return Nn(t)?Vm(t,r(0,t.length),e):qr(n,function(s){return(i+(s-t)%i)%i+t})},fS=function r(t,e,n){var i=e-t,s=i*2;return Nn(t)?Vm(t,r(0,t.length-1),e):qr(n,function(o){return o=(s+(o-t)%s)%s||0,t+(o>i?s-o:o)})},uo=function(t){return t.replace(XM,function(e){var n=e.indexOf("[")+1,i=e.substring(n||7,n?e.indexOf("]"):e.length-1).split(qM);return km(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Gm=function(t,e,n,i,s){var o=e-t,a=i-n;return qr(s,function(l){return n+((l-t)/o*a||0)})},dS=function r(t,e,n,i){var s=isNaN(t+e)?0:function(f){return(1-f)*t+f*e};if(!s){var o=xn(t),a={},l,c,u,d,h;if(n===!0&&(i=1)&&(n=null),o)t={p:t},e={p:e};else if(Nn(t)&&!Nn(e)){for(u=[],d=t.length,h=d-2,c=1;c<d;c++)u.push(r(t[c-1],t[c]));d--,s=function(g){g*=d;var x=Math.min(h,~~g);return u[x](g-x)},n=e}else i||(t=oo(Nn(t)?[]:{},t));if(!u){for(l in e)Of.call(a,t,l,"get",e[l]);s=function(g){return Gf(g,a)||(o?t.p:t)}}}return qr(n,s)},vm=function(t,e,n){var i=t.labels,s=Ei,o,a,l;for(o in i)a=i[o]-e,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},di=function(t,e,n){var i=t.vars,s=i[e],o=Je,a=t._ctx,l,c,u;if(s)return l=i[e+"Params"],c=i.callbackScope||t,n&&Hr.length&&jc(),a&&(Je=a),u=l?s.apply(c,l):s.call(c),Je=o,u},da=function(t){return Xr(t),t.scrollTrigger&&t.scrollTrigger.kill(!!En),t.progress()<1&&di(t,"onInterrupt"),t},so,Hm=[],Wm=function(t){if(t)if(t=!t.name&&t.default||t,Af()||t.headless){var e=t.name,n=on(t),i=e&&!n&&t.init?function(){this._props=[]}:t,s={init:ya,render:Gf,add:Of,kill:PS,modifier:RS,rawVars:0},o={targetTest:0,get:0,getSetter:uu,aliases:{},register:0};if(co(),t!==i){if(ei[e])return;mi(i,mi(tu(t,s),o)),oo(i.prototype,oo(s,tu(t,o))),ei[i.prop=e]=i,t.targetTest&&($c.push(i),Pf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Em(e,i),t.register&&t.register(Un,i,qn)}else Hm.push(t)},Xe=255,pa={aqua:[0,Xe,Xe],lime:[0,Xe,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Xe],navy:[0,0,128],white:[Xe,Xe,Xe],olive:[128,128,0],yellow:[Xe,Xe,0],orange:[Xe,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Xe,0,0],pink:[Xe,192,203],cyan:[0,Xe,Xe],transparent:[Xe,Xe,Xe,0]},ff=function(t,e,n){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(n-e)*t*6:t<.5?n:t*3<2?e+(n-e)*(2/3-t)*6:e)*Xe+.5|0},Xm=function(t,e,n){var i=t?yr(t)?[t>>16,t>>8&Xe,t&Xe]:0:pa.black,s,o,a,l,c,u,d,h,f,g;if(!i){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),pa[t])i=pa[t];else if(t.charAt(0)==="#"){if(t.length<6&&(s=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+s+s+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return i=parseInt(t.substr(1,6),16),[i>>16,i>>8&Xe,i&Xe,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),i=[t>>16,t>>8&Xe,t&Xe]}else if(t.substr(0,3)==="hsl"){if(i=g=t.match(pm),!e)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=ff(l+1/3,s,o),i[1]=ff(l,s,o),i[2]=ff(l-1/3,s,o);else if(~t.indexOf("="))return i=t.match(Ef),n&&i.length<4&&(i[3]=1),i}else i=t.match(pm)||pa.transparent;i=i.map(Number)}return e&&!g&&(s=i[0]/Xe,o=i[1]/Xe,a=i[2]/Xe,d=Math.max(s,o,a),h=Math.min(s,o,a),u=(d+h)/2,d===h?l=c=0:(f=d-h,c=u>.5?f/(2-d-h):f/(d+h),l=d===s?(o-a)/f+(o<a?6:0):d===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},qm=function(t){var e=[],n=[],i=-1;return t.split(vr).forEach(function(s){var o=s.match(gs)||[];e.push.apply(e,o),n.push(i+=o.length+1)}),e.c=n,e},ym=function(t,e,n){var i="",s=(t+i).match(vr),o=e?"hsla(":"rgba(",a=0,l,c,u,d;if(!s)return t;if(s=s.map(function(h){return(h=Xm(h,e,1))&&o+(e?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),n&&(u=qm(t),l=n.c,l.join(i)!==u.c.join(i)))for(c=t.replace(vr,"1").split(gs),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=t.split(vr),d=c.length-1;a<d;a++)i+=c[a]+s[a];return i+c[d]},vr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in pa)r+="|"+t+"\\b";return new RegExp(r+")","gi")})(),pS=/hsl[a]?\(/,Uf=function(t){var e=t.join(" "),n;if(vr.lastIndex=0,vr.test(e))return n=pS.test(e),t[1]=ym(t[1],n),t[0]=ym(t[0],n,qm(t[1])),!0},Ma,ni=(function(){var r=Date.now,t=500,e=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,d,h,f,g=function x(p){var _=r()-i,v=p===!0,E,M,A,w;if((_>t||_<0)&&(n+=_-e),i+=_,A=i-n,E=A-o,(E>0||v)&&(w=++d.frame,h=A-d.time*1e3,d.time=A=A/1e3,o+=E+(E>=s?0:s-E),M=1),v||(l=c(x)),M)for(f=0;f<a.length;f++)a[f](A,h,w,p)};return d={time:0,frame:0,tick:function(){g(!0)},deltaRatio:function(p){return h/(1e3/(p||60))},wake:function(){Tm&&(!xf&&Af()&&(nr=xf=window,Rf=nr.document||{},pi.gsap=Un,(nr.gsapVersions||(nr.gsapVersions=[])).push(Un.version),Am(Qc||nr.GreenSockGlobals||!nr.gsap&&nr||{}),Hm.forEach(Wm)),u=typeof requestAnimationFrame!="undefined"&&requestAnimationFrame,l&&d.sleep(),c=u||function(p){return setTimeout(p,o-d.time*1e3+1|0)},Ma=1,g(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Ma=0,c=ya},lagSmoothing:function(p,_){t=p||1/0,e=Math.min(_||33,t)},fps:function(p){s=1e3/(p||240),o=d.time*1e3+s},add:function(p,_,v){var E=_?function(M,A,w,m){p(M,A,w,m),d.remove(E)}:p;return d.remove(p),a[v?"unshift":"push"](E),co(),E},remove:function(p,_){~(_=a.indexOf(p))&&a.splice(_,1)&&f>=_&&f--},_listeners:a},d})(),co=function(){return!Ma&&ni.wake()},Ce={},mS=/^[\d.\-M][\d.\-,\s]/,gS=/["']/g,_S=function(t){for(var e={},n=t.substr(1,t.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[i]=isNaN(c)?c.replace(gS,"").trim():+c,i=l.substr(a+1).trim();return e},xS=function(t){var e=t.indexOf("(")+1,n=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<n?t.indexOf(")",n+1):n)},vS=function(t){var e=(t+"").split("("),n=Ce[e[0]];return n&&e.length>1&&n.config?n.config.apply(null,~t.indexOf("{")?[_S(e[1])]:xS(t).split(",").map(Pm)):Ce._CE&&mS.test(t)?Ce._CE("",t):n},yS=function(t){return function(e){return 1-t(1-e)}},ps=function(t,e){return t&&(on(t)?t:Ce[t]||vS(t))||e},xs=function(t,e,n,i){n===void 0&&(n=function(l){return 1-e(1-l)}),i===void 0&&(i=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var s={easeIn:e,easeOut:n,easeInOut:i},o;return Xn(t,function(a){Ce[a]=pi[a]=s,Ce[o=a.toLowerCase()]=n;for(var l in s)Ce[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Ce[a+"."+l]=s[l]}),s},Ym=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},df=function r(t,e,n){var i=e>=1?e:1,s=(n||(t?.3:.45))/(e<1?e:1),o=s/_f*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*WM((u-o)*s)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:Ym(a);return s=_f/s,l.config=function(c,u){return r(t,c,u)},l},pf=function r(t,e){e===void 0&&(e=1.70158);var n=function(o){return o?--o*o*((e+1)*o+e)+1:0},i=t==="out"?n:t==="in"?function(s){return 1-n(1-s)}:Ym(n);return i.config=function(s){return r(t,s)},i};Xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,t){var e=t<5?t+1:t;xs(r+",Power"+(e-1),t?function(n){return Math.pow(n,e)}:function(n){return n},function(n){return 1-Math.pow(1-n,e)},function(n){return n<.5?Math.pow(n*2,e)/2:1-Math.pow((1-n)*2,e)/2})});Ce.Linear.easeNone=Ce.none=Ce.Linear.easeIn;xs("Elastic",df("in"),df("out"),df());(function(r,t){var e=1/t,n=2*e,i=2.5*e,s=function(a){return a<e?r*a*a:a<n?r*Math.pow(a-1.5/t,2)+.75:a<i?r*(a-=2.25/t)*a+.9375:r*Math.pow(a-2.625/t,2)+.984375};xs("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);xs("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});xs("Circ",function(r){return-(bm(1-r*r)-1)});xs("Sine",function(r){return r===1?1:-HM(r*VM)+1});xs("Back",pf("in"),pf("out"),pf());Ce.SteppedEase=Ce.steps=pi.SteppedEase={config:function(t,e){t===void 0&&(t=1);var n=1/t,i=t+(e?0:1),s=e?1:0,o=1-He;return function(a){return((i*wa(0,o,a)|0)+s)*n}}};xa.ease=Ce["quad.out"];Xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return If+=r+","+r+"Params,"});var Ff=function(t,e){this.id=GM++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:Df,this.set=e?e.getSetter:uu},Sa=(function(){function r(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,lo(this,+e.duration,1,1),this.data=e.data,Je&&(this._ctx=Je,Je.data.push(this)),Ma||ni.wake()}var t=r.prototype;return t.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},t.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},t.totalDuration=function(n){return arguments.length?(this._dirty=0,lo(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(n,i){if(co(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(cu(this,n),!s._dp||s.parent||Dm(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&ir(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===He||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Rm(this,n,i)),this},t.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+_m(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},t.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+_m(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?ao(this._tTime,s)+1:1},t.timeScale=function(n,i){if(!arguments.length)return this._rts===-He?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?eu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-He?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(wa(-Math.abs(this._delay),a,s),i!==!1),lu(this),tS(this)},t.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{co(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==He,o;if(s)for(this._tTime-=He,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+He){s=!1;break}o=o._next}this.totalTime(i,s)}return this},t.startTime=function(n){if(arguments.length){this._start=je(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&ir(i,this,this._start-this._delay),this}return this._start},t.endTime=function(n){return this._start+(ii(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?eu(i.rawTime(n),this):this._tTime:this._tTime},t.revert=function(n){n===void 0&&(n=$M);var i=En;return En=n,Nf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),En=i,this},t.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},t.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,xm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,xm(this),i?this.time(i):this}return this._rDelay},t.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},t.seek=function(n,i){return this.totalTime(Ai(this,n),ii(i))},t.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ii(i)),this._dur||(this._zTime=-He),this},t.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},t.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},t.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-He:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-He,this},t.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-He)},t.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},t.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=on(n)?n:Im,l=function(){var u=i.then;i.then=null,s&&s(),on(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},t.kill=function(){da(this)},r})();mi(Sa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-He,_prom:0,_ps:!1,_rts:1});var Dn=(function(r){Sm(t,r);function t(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=ii(n.sortChildren),tn&&ir(n.parent||tn,xr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&Nm(xr(s),n.scrollTrigger),s}var e=t.prototype;return e.to=function(i,s,o){return ga(0,arguments,this),this},e.from=function(i,s,o){return ga(1,arguments,this),this},e.fromTo=function(i,s,o,a){return ga(2,arguments,this),this},e.set=function(i,s,o){return s.duration=0,s.parent=this,ma(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new fn(i,s,Ai(this,o),1),this},e.call=function(i,s,o){return ir(this,fn.delayedCall(0,i,s),o)},e.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new fn(i,o,Ai(this,l)),this},e.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,ma(o).immediateRender=ii(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},e.staggerFromTo=function(i,s,o,a,l,c,u,d){return a.startAt=o,ma(a).immediateRender=ii(a.immediateRender),this.staggerTo(i,s,a,l,c,u,d)},e.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:je(i),d=this._zTime<0!=i<0&&(this._initted||!c),h,f,g,x,p,_,v,E,M,A,w,m;if(this!==tn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),h=u,M=this._start,E=this._ts,_=!E,d&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(h=je(u%p),u===l?(x=this._repeat,h=c):(A=je(u/p),x=~~A,x&&x===A&&(h=c,x--),h>c&&(h=c)),A=ao(this._tTime,p),!a&&this._tTime&&A!==x&&this._tTime-A*p-this._dur<=0&&(A=x),w&&x&1&&(h=c-h,m=1),x!==A&&!this._lock){var b=w&&A&1,R=b===(w&&x&1);if(x<A&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(m?0:je(x*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&di(this,"onRepeat"),this.vars.repeatRefresh&&!m&&(this.invalidate()._lock=1,A=x),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,R&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!m&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=rS(this,je(a),je(h)),v&&(u-=h-(h=v._start))),this._tTime=u,this._time=h,this._act=!!E,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!A&&(di(this,"onStart"),this._tTime!==u))return this;if(h>=a&&i>=0)for(f=this._first;f;){if(g=f._next,(f._act||h>=f._start)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(h-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(h-f._start)*f._ts,s,o),h!==this._time||!this._ts&&!_){v=0,g&&(u+=this._zTime=-He);break}}f=g}else{f=this._last;for(var T=i<0?i:h;f;){if(g=f._prev,(f._act||T<=f._end)&&f._ts&&v!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(T-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(T-f._start)*f._ts,s,o||En&&Nf(f)),h!==this._time||!this._ts&&!_){v=0,g&&(u+=this._zTime=T?-He:He);break}}f=g}}if(v&&!s&&(this.pause(),v.render(h>=a?0:-He)._zTime=h>=a?1:-1,this._ts))return this._start=M,lu(this),this.render(i,s,o);this._onUpdate&&!s&&di(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(M===this._start||Math.abs(E)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Xr(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(di(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(i,s){var o=this;if(yr(s)||(s=Ai(this,s,i)),!(i instanceof Sa)){if(Nn(i))return i.forEach(function(a){return o.add(a,s)}),this;if(xn(i))return this.addLabel(i,s);if(on(i))i=fn.delayedCall(0,i);else return this}return this!==i?ir(this,i,s):this},e.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof fn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},e.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},e.remove=function(i){return xn(i)?this.removeLabel(i):on(i)?this.killTweensOf(i):(i.parent===this&&au(this,i),i===this._recent&&(this._recent=this._last),ds(this))},e.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=je(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},e.addLabel=function(i,s){return this.labels[i]=Ai(this,s),this},e.removeLabel=function(i){return delete this.labels[i],this},e.addPause=function(i,s,o){var a=fn.delayedCall(0,s||ya,o);return a.data="isPause",this._hasPause=1,ir(this,a,Ai(this,i))},e.removePause=function(i){var s=this._first;for(i=Ai(this,i);s;)s._start===i&&s.data==="isPause"&&Xr(s),s=s._next},e.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Gr!==a[l]&&a[l].kill(i,s);return this},e.getTweensOf=function(i,s){for(var o=[],a=Ci(i),l=this._first,c=yr(s),u;l;)l instanceof fn?KM(l._targets,a)&&(c?(!Gr||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},e.tweenTo=function(i,s){s=s||{};var o=this,a=Ai(o,i),l=s,c=l.startAt,u=l.onStart,d=l.onStartParams,h=l.immediateRender,f,g=fn.to(o,mi({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||He,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());g._dur!==p&&lo(g,p,0,1).render(g._time,!0,!0),f=1}u&&u.apply(g,d||[])}},s));return h?g.render(0):g},e.tweenFromTo=function(i,s,o){return this.tweenTo(s,mi({startAt:{time:Ai(this,i)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(i){return i===void 0&&(i=this._time),vm(this,Ai(this,i))},e.previousLabel=function(i){return i===void 0&&(i=this._time),vm(this,Ai(this,i),1)},e.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+He)},e.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=je(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return ds(this)},e.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},e.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),ds(this)},e.totalDuration=function(i){var s=0,o=this,a=o._last,l=Ei,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,ir(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=je(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;lo(o,o===tn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(i){if(tn._ts&&(Rm(tn,eu(i,tn)),Cm=ni.frame),ni.frame>=mm){mm+=ri.autoSleep||120;var s=tn._first;if((!s||!s._ts)&&ri.autoSleep&&ni._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||ni.sleep()}}},t})(Sa);mi(Dn.prototype,{_lock:0,_hasPause:0,_forcing:0});var MS=function(t,e,n,i,s,o,a){var l=new qn(this._pt,t,e,0,1,Vf,null,s),c=0,u=0,d,h,f,g,x,p,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=uo(i)),o&&(v=[n,i],o(v,t,e),n=v[0],i=v[1]),h=n.match(uf)||[];d=uf.exec(i);)g=d[0],x=i.substring(c,d.index),f?f=(f+1)%5:x.substr(-5)==="rgba("&&(f=1),g!==h[u++]&&(p=parseFloat(h[u-1])||0,l._pt={_next:l._pt,p:x||u===1?x:",",s:p,c:g.charAt(1)==="="?_s(p,g)-p:parseFloat(g)-p,m:f&&f<4?Math.round:0},c=uf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Cf.test(i)||_)&&(l.e=0),this._pt=l,l},Of=function(t,e,n,i,s,o,a,l,c,u){on(i)&&(i=i(s||0,t,o));var d=t[e],h=n!=="get"?n:on(d)?c?t[e.indexOf("set")||!on(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():d,f=on(d)?c?AS:Jm:kf,g;if(xn(i)&&(~i.indexOf("random(")&&(i=uo(i)),i.charAt(1)==="="&&(g=_s(h,i)+(Cn(h)||0),(g||g===0)&&(i=g))),!u||h!==i||wf)return!isNaN(h*i)&&i!==""?(g=new qn(this._pt,t,e,+h||0,i-(h||0),typeof d=="boolean"?CS:$m,0,f),c&&(g.fp=c),a&&g.modifier(a,this,t),this._pt=g):(!d&&!(e in t)&&ou(e,i),MS.call(this,t,e,h,i,f,l||ri.stringFilter,c))},SS=function(t,e,n,i,s){if(on(t)&&(t=_a(t,s,e,n,i)),!rr(t)||t.style&&t.nodeType||Nn(t)||wm(t))return xn(t)?_a(t,s,e,n,i):t;var o={},a;for(a in t)o[a]=_a(t[a],s,e,n,i);return o},Bf=function(t,e,n,i,s,o){var a,l,c,u;if(ei[t]&&(a=new ei[t]).init(s,a.rawVars?e[t]:SS(e[t],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new qn(n._pt,s,t,0,1,a.render,a,0,a.priority),n!==so))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},Gr,wf,zf=function r(t,e,n){var i=t.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,h=i.keyframes,f=i.autoRevert,g=t._dur,x=t._startAt,p=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:p,E=t._overwrite==="auto"&&!Tf,M=t.timeline,A=i.easeReverse||d,w,m,b,R,T,U,N,L,F,k,H,O,Z;if(M&&(!h||!s)&&(s="none"),t._ease=ps(s,xa.ease),t._rEase=A&&(ps(A)||t._ease),t._from=!M&&!!i.runBackwards,t._from&&(t.ratio=1),!M||h&&!i.stagger){if(L=p[0]?Wr(p[0]).harness:0,O=L&&i[L.prop],w=tu(i,Pf),x&&(x._zTime<0&&x.progress(1),e<0&&u&&a&&!f?x.render(-1,!0):x.revert(u&&g?Jc:JM),x._lazy=0),o){if(Xr(t._startAt=fn.set(p,mi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!x&&ii(l),startAt:null,delay:0,onUpdate:c&&function(){return di(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En||!a&&!f)&&t._startAt.revert(Jc),a&&g&&e<=0&&n<=0){e&&(t._zTime=e);return}}else if(u&&g&&!x){if(e&&(a=!1),b=mi({overwrite:!1,data:"isFromStart",lazy:a&&!x&&ii(l),immediateRender:a,stagger:0,parent:_},w),O&&(b[L.prop]=O),Xr(t._startAt=fn.set(p,b)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(En?t._startAt.revert(Jc):t._startAt.render(-1,!0)),t._zTime=e,!a)r(t._startAt,He,He);else if(!e)return}for(t._pt=t._ptCache=0,l=g&&ii(l)||l&&!g,m=0;m<p.length;m++){if(T=p[m],N=T._gsap||Lf(p)[m]._gsap,t._ptLookup[m]=k={},vf[N.id]&&Hr.length&&jc(),H=v===p?m:v.indexOf(T),L&&(F=new L).init(T,O||w,t,H,v)!==!1&&(t._pt=R=new qn(t._pt,T,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(q){k[q]=R}),F.priority&&(U=1)),!L||O)for(b in w)ei[b]&&(F=Bf(b,w,t,H,T,v))?F.priority&&(U=1):k[b]=R=Of.call(t,T,b,"get",w[b],H,v,0,i.stringFilter);t._op&&t._op[m]&&t.kill(T,t._op[m]),E&&t._pt&&(Gr=t,tn.killTweensOf(T,k,t.globalTime(e)),Z=!t.parent,Gr=0),t._pt&&l&&(vf[N.id]=1)}U&&Hf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!Z,h&&e<=0&&M.render(Ei,!0,!0)},bS=function(t,e,n,i,s,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],u,d,h,f;if(!c)for(c=t._ptCache[e]=[],h=t._ptLookup,f=t._targets.length;f--;){if(u=h[f][e],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return wf=1,t.vars[e]="+=0",zf(t,a),wf=0,l?va(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)d=c[f],u=d._pt||d,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=an(n)+Cn(d.e)),d.b&&(d.b=u.s+Cn(d.b))},wS=function(t,e){var n=t[0]?Wr(t[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return e;s=oo({},e);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},TS=function(t,e,n,i){var s=e.ease||i||"power1.inOut",o,a;if(Nn(e))a=n[t]||(n[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:s})});else for(o in e)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:s})},_a=function(t,e,n,i,s){return on(t)?t.call(e,n,i,s):xn(t)&&~t.indexOf("random(")?uo(t):t},iu=If+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Zm={};Xn(iu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Zm[r]=1});iu=iu.split(",");var fn=(function(r){Sm(t,r);function t(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:ma(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,h=l.stagger,f=l.overwrite,g=l.keyframes,x=l.defaults,p=l.scrollTrigger,_=i.parent||tn,v=(Nn(n)||wm(n)?yr(n[0]):"length"in i)?[n]:Ci(n),E,M,A,w,m,b,R,T;if(a._targets=v.length?Lf(v):va("GSAP target "+n+" not found. https://gsap.com",!ri.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,g||h||Zc(c)||Zc(u)){i=a.vars;var U=i.easeReverse||i.yoyoEase;if(E=a.timeline=new Dn({data:"nested",defaults:x||{},targets:_&&_.data==="nested"?_.vars.targets:v}),E.kill(),E.parent=E._dp=xr(a),E._start=0,h||Zc(c)||Zc(u)){if(w=v.length,R=h&&Bm(h),rr(h))for(m in h)~iu.indexOf(m)&&(T||(T={}),T[m]=h[m]);for(M=0;M<w;M++)A=tu(i,Zm),A.stagger=0,U&&(A.easeReverse=U),T&&oo(A,T),b=v[M],A.duration=+_a(c,xr(a),M,b,v),A.delay=(+_a(u,xr(a),M,b,v)||0)-a._delay,!h&&w===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),E.to(b,A,R?R(M,b,v):0),E._ease=Ce.none;E.duration()?c=u=0:a.timeline=0}else if(g){ma(mi(E.vars.defaults,{ease:"none"})),E._ease=ps(g.ease||i.ease||"none");var N=0,L,F,k;if(Nn(g))g.forEach(function(H){return E.to(v,H,">")}),E.duration();else{A={};for(m in g)m==="ease"||m==="easeEach"||TS(m,g[m],A,g.easeEach);for(m in A)for(L=A[m].sort(function(H,O){return H.t-O.t}),N=0,M=0;M<L.length;M++)F=L[M],k={ease:F.e,duration:(F.t-(M?L[M-1].t:0))/100*c},k[m]=F.v,E.to(v,k,N),N+=k.duration;E.duration()<c&&E.to({},{duration:c-E.duration()})}}c||a.duration(c=E.duration())}else a.timeline=0;return f===!0&&!Tf&&(Gr=xr(a),tn.killTweensOf(v),Gr=0),ir(_,xr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!g&&a._start===je(_._time)&&ii(d)&&eS(xr(a))&&_.data!=="nested")&&(a._tTime=-He,a.render(Math.max(0,-u)||0)),p&&Nm(xr(a),p),a}var e=t.prototype;return e.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-He&&!u?l:i<He?0:i,h,f,g,x,p,_,v,E;if(!c)iS(this,i,s,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(h=d,E=this.timeline,this._repeat){if(x=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(x*100+i,s,o);if(h=je(d%x),d===l?(g=this._repeat,h=c):(p=je(d/x),g=~~p,g&&g===p?(h=c,g--):h>c&&(h=c)),_=this._yoyo&&g&1,_&&(h=c-h),p=ao(this._tTime,x),h===a&&!o&&this._initted&&g===p)return this._tTime=d,this;g!==p&&this.vars.repeatRefresh&&!_&&!this._lock&&h!==x&&this._initted&&(this._lock=o=1,this.render(je(x*g),!0).invalidate()._lock=0)}if(!this._initted){if(Um(this,u?i:h,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&g!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var M=h<a;if(M!==this._inv){var A=M?a:c-a;this._inv=M,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=A?(M?-1:1)/A:0,this._invScale=M?-this.ratio:1-this.ratio,this._invEase=M?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(h/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!p&&(di(this,"onStart"),this._tTime!==d))return this;for(f=this._pt;f;)f.r(v,f.d),f=f._next;E&&E.render(i<0?i:E._dur*E._ease(h/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&yf(this,i,s,o),di(this,"onUpdate")),this._repeat&&g!==p&&this.vars.onRepeat&&!s&&this.parent&&di(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&yf(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Xr(this,1),!s&&!(u&&!a)&&(d||a||_)&&(di(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},e.resetTo=function(i,s,o,a,l){Ma||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||zf(this,c),u=this._ease(c/this._dur),bS(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(cu(this,0),this.parent||Lm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?da(this):this.scrollTrigger&&this.scrollTrigger.kill(!!En),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,Gr&&Gr.vars.overwrite!==!0)._first||da(this),this.parent&&o!==this.timeline.totalDuration()&&lo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ci(i):a,c=this._ptLookup,u=this._pt,d,h,f,g,x,p,_;if((!s||s==="all")&&jM(a,l))return s==="all"&&(this._pt=0),da(this);for(d=this._op=this._op||[],s!=="all"&&(xn(s)&&(x={},Xn(s,function(v){return x[v]=1}),s=x),s=wS(a,s)),_=a.length;_--;)if(~l.indexOf(a[_])){h=c[_],s==="all"?(d[_]=s,g=h,f={}):(f=d[_]=d[_]||{},g=s);for(x in g)p=h&&h[x],p&&((!("kill"in p.d)||p.d.kill(x)===!0)&&au(this,p,"_pt"),delete h[x]),f!=="all"&&(f[x]=1)}return this._initted&&!this._pt&&u&&da(this),this},t.to=function(i,s){return new t(i,s,arguments[2])},t.from=function(i,s){return ga(1,arguments)},t.delayedCall=function(i,s,o,a){return new t(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(i,s,o){return ga(2,arguments)},t.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new t(i,s)},t.killTweensOf=function(i,s,o){return tn.killTweensOf(i,s,o)},t})(Sa);mi(fn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Xn("staggerTo,staggerFrom,staggerFromTo",function(r){fn[r]=function(){var t=new Dn,e=Mf.call(arguments,0);return e.splice(r==="staggerFromTo"?5:4,0,0),t[r].apply(t,e)}});var kf=function(t,e,n){return t[e]=n},Jm=function(t,e,n){return t[e](n)},AS=function(t,e,n,i){return t[e](i.fp,n)},ES=function(t,e,n){return t.setAttribute(e,n)},uu=function(t,e){return on(t[e])?Jm:su(t[e])&&t.setAttribute?ES:kf},$m=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},CS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Vf=function(t,e){var n=e._pt,i="";if(!t&&e.b)i=e.b;else if(t===1&&e.e)i=e.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*t):Math.round((n.s+n.c*t)*1e4)/1e4)+i,n=n._next;i+=e.c}e.set(e.t,e.p,i,e)},Gf=function(t,e){for(var n=e._pt;n;)n.r(t,n.d),n=n._next},RS=function(t,e,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(t,e,n),s=o},PS=function(t){for(var e=this._pt,n,i;e;)i=e._next,e.p===t&&!e.op||e.op===t?au(this,e,"_pt"):e.dep||(n=1),e=i;return!n},IS=function(t,e,n,i){i.mSet(t,e,i.m.call(i.tween,n,i.mt),i)},Hf=function(t){for(var e=t._pt,n,i,s,o;e;){for(n=e._next,i=s;i&&i.pr>e.pr;)i=i._next;(e._prev=i?i._prev:o)?e._prev._next=e:s=e,(e._next=i)?i._prev=e:o=e,e=n}t._pt=s},qn=(function(){function r(e,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||$m,this.d=l||this,this.set=c||kf,this.pr=u||0,this._next=e,e&&(e._prev=this)}var t=r.prototype;return t.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=IS,this.m=n,this.mt=s,this.tween=i},r})();Xn(If+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Pf[r]=1});pi.TweenMax=pi.TweenLite=fn;pi.TimelineLite=pi.TimelineMax=Dn;tn=new Dn({sortChildren:!1,defaults:xa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ri.stringFilter=Uf;var ms=[],Kc={},LS=[],Mm=0,DS=0,mf=function(t){return(Kc[t]||LS).map(function(e){return e()})},ba=function(){var t=Date.now(),e=[];t-Mm>2&&(mf("matchMediaInit"),ms.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=nr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&e.push(n))}),mf("matchMediaRevert"),e.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Mm=t,mf("matchMedia"))},Km=(function(){function r(e,n){this.selector=n&&Sf(n),this.data=[],this._r=[],this.isReverted=!1,this.id=DS++,e&&this.add(e)}var t=r.prototype;return t.add=function(n,i,s){on(n)&&(s=i,i=n,n=on);var o=this,a=function(){var c=Je,u=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Sf(s)),Je=o,d=i.apply(o,arguments),on(d)&&o._r.push(d),Je=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===on?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},t.ignore=function(n){var i=Je;Je=null,n(this),Je=i},t.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof fn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Dn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof fn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=ms.length;o--;)ms[o].id===this.id&&ms.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ba):a.removeEventListener("change",ba)}),this._mqs=null}},t.revert=function(n){this.kill(n||{})},r})(),NS=(function(){function r(e){this.contexts=[],this.scope=e,Je&&Je.data.push(this)}var t=r.prototype;return t.add=function(n,i,s){rr(n)||(n={matches:n});var o=new Km(0,s||this.scope),a=o.conditions={},l,c,u;Je&&!o.selector&&(o.selector=Je.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=nr.matchMedia(n[c]),l&&(ms.indexOf(o)<0&&ms.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ba):l.addEventListener("change",ba),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},t.revert=function(n){this.kill(n||{})},t.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),ru={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];e.forEach(function(i){return Wm(i)})},timeline:function(t){return new Dn(t)},getTweensOf:function(t,e){return tn.getTweensOf(t,e)},getProperty:function(t,e,n,i){xn(t)&&(t=Ci(t)[0]);var s=Wr(t||{}).get,o=n?Im:Pm;return n==="native"&&(n=""),t&&(e?o((ei[e]&&ei[e].get||s)(t,e,n,i)):function(a,l,c){return o((ei[a]&&ei[a].get||s)(t,a,l,c))})},quickSetter:function(t,e,n){if(t=Ci(t),t.length>1){var i=t.map(function(u){return Un.quickSetter(u,e,n)}),s=i.length;return function(u){for(var d=s;d--;)i[d](u)}}t=t[0]||{};var o=ei[e],a=Wr(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(u){var d=new o;so._pt=0,d.init(t,n?u+n:u,so,0,[t]),d.render(1,d),so._pt&&Gf(1,so)}:a.set(t,l);return o?c:function(u){return c(t,l,n?u+n:u,a,1)}},quickTo:function(t,e,n){var i,s=Un.to(t,mi((i={},i[e]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(e,l,c,u)};return o.tween=s,o},isTweening:function(t){return tn.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=ps(t.ease,xa.ease)),gm(xa,t||{})},config:function(t){return gm(ri,t||{})},registerEffect:function(t){var e=t.name,n=t.effect,i=t.plugins,s=t.defaults,o=t.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ei[a]&&!pi[a]&&va(e+" effect requires "+a+" plugin.")}),hf[e]=function(a,l,c){return n(Ci(a),mi(l||{},s),c)},o&&(Dn.prototype[e]=function(a,l,c){return this.add(hf[e](a,rr(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Ce[t]=ps(e)},parseEase:function(t,e){return arguments.length?ps(t,e):Ce},getById:function(t){return tn.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var n=new Dn(t),i,s;for(n.smoothChildTiming=ii(t.smoothChildTiming),tn.remove(n),n._dp=0,n._time=n._tTime=tn._time,i=tn._first;i;)s=i._next,(e||!(!i._dur&&i instanceof fn&&i.vars.onComplete===i._targets[0]))&&ir(n,i,i._start-i._delay),i=s;return ir(tn,n,0),n},context:function(t,e){return t?new Km(t,e):Je},matchMedia:function(t){return new NS(t)},matchMediaRefresh:function(){return ms.forEach(function(t){var e=t.conditions,n,i;for(i in e)e[i]&&(e[i]=!1,n=1);n&&t.revert()})||ba()},addEventListener:function(t,e){var n=Kc[t]||(Kc[t]=[]);~n.indexOf(e)||n.push(e)},removeEventListener:function(t,e){var n=Kc[t],i=n&&n.indexOf(e);i>=0&&n.splice(i,1)},utils:{wrap:hS,wrapYoyo:fS,distribute:Bm,random:km,snap:zm,normalize:uS,getUnit:Cn,clamp:oS,splitColor:Xm,toArray:Ci,selector:Sf,mapRange:Gm,pipe:lS,unitize:cS,interpolate:dS,shuffle:Om},install:Am,effects:hf,ticker:ni,updateRoot:Dn.updateRoot,plugins:ei,globalTimeline:tn,core:{PropTween:qn,globals:Em,Tween:fn,Timeline:Dn,Animation:Sa,getCache:Wr,_removeLinkedListItem:au,reverting:function(){return En},context:function(t){return t&&Je&&(Je.data.push(t),t._ctx=Je),Je},suppressOverwrites:function(t){return Tf=t}}};Xn("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return ru[r]=fn[r]});ni.add(Dn.updateRoot);so=ru.to({},{duration:0});var US=function(t,e){for(var n=t._pt;n&&n.p!==e&&n.op!==e&&n.fp!==e;)n=n._next;return n},FS=function(t,e){var n=t._targets,i,s,o;for(i in e)for(s=n.length;s--;)o=t._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=US(o,i)),o&&o.modifier&&o.modifier(e[i],t,n[s],i))},gf=function(t,e){return{name:t,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(xn(s)&&(l={},Xn(s,function(u){return l[u]=1}),s=l),e){l={};for(c in s)l[c]=e(s[c]);s=l}FS(a,s)}}}},Un=ru.registerPlugin({name:"attr",init:function(t,e,n,i,s){var o,a,l;this.tween=n;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var n=e._pt;n;)En?n.set(n.t,n.p,n.b,n):n.r(t,n.d),n=n._next}},{name:"endArray",headless:1,init:function(t,e){for(var n=e.length;n--;)this.add(t,n,t[n]||0,e[n],0,0,0,0,0,1)}},gf("roundProps",bf),gf("modifiers"),gf("snap",zm))||ru;fn.version=Dn.version=Un.version="3.15.1";Tm=1;Af()&&co();var OS=Ce.Power0,BS=Ce.Power1,zS=Ce.Power2,kS=Ce.Power3,VS=Ce.Power4,GS=Ce.Linear,HS=Ce.Quad,WS=Ce.Cubic,XS=Ce.Quart,qS=Ce.Quint,YS=Ce.Strong,ZS=Ce.Elastic,JS=Ce.Back,$S=Ce.SteppedEase,KS=Ce.Bounce,QS=Ce.Sine,jS=Ce.Expo,tb=Ce.Circ;var Qm,Yr,fo,Jf,Ss,eb,jm,$f,nb=function(){return typeof window!="undefined"},Sr={},Ms=180/Math.PI,po=Math.PI/180,ho=Math.atan2,tg=1e8,Kf=/([A-Z])/g,ib=/(left|right|width|margin|padding|x)/i,rb=/[\s,\(]\S/,sr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Xf=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},sb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},ob=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},ab=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},lb=function(t,e){var n=e.s+e.c*t;e.set(e.t,e.p,~~(n+(n<0?-.5:.5))+e.u,e)},lg=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},cg=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},cb=function(t,e,n){return t.style[e]=n},ub=function(t,e,n){return t.style.setProperty(e,n)},hb=function(t,e,n){return t._gsap[e]=n},fb=function(t,e,n){return t._gsap.scaleX=t._gsap.scaleY=n},db=function(t,e,n,i,s){var o=t._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},pb=function(t,e,n,i,s){var o=t._gsap;o[e]=n,o.renderTransform(s,o)},en="transform",si=en+"Origin",mb=function r(t,e){var n=this,i=this.target,s=i.style,o=i._gsap;if(t in Sr&&s){if(this.tfm=this.tfm||{},t!=="transform")t=sr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return n.tfm[a]=Mr(i,a)}):this.tfm[t]=o.x?o[t]:Mr(i,t),t===si&&(this.tfm.zOrigin=o.zOrigin);else return sr.transform.split(",").forEach(function(a){return r.call(n,a,e)});if(this.props.indexOf(en)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(si,e,"")),t=en}(s||e)&&this.props.push(t,e,s[t])},ug=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},gb=function(){var t=this.props,e=this.target,n=e.style,i=e._gsap,s,o;for(s=0;s<t.length;s+=3)t[s+1]?t[s+1]===2?e[t[s]](t[s+2]):e[t[s]]=t[s+2]:t[s+2]?n[t[s]]=t[s+2]:n.removeProperty(t[s].substr(0,2)==="--"?t[s]:t[s].replace(Kf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),s=$f(),(!s||!s.isStart)&&!n[en]&&(ug(n),i.zOrigin&&n[si]&&(n[si]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},hg=function(t,e){var n={target:t,props:[],revert:gb,save:mb};return t._gsap||Un.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(i){return n.save(i)}),n},fg,qf=function(t,e){var n=Yr.createElementNS?Yr.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Yr.createElement(t);return n&&n.style?n:Yr.createElement(t)},gi=function r(t,e,n){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(Kf,"-$1").toLowerCase())||i.getPropertyValue(e)||!n&&r(t,mo(e)||e,1)||""},eg="O,Moz,ms,Ms,Webkit".split(","),mo=function(t,e,n){var i=e||Ss,s=i.style,o=5;if(t in s&&!n)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(eg[o]+t in s););return o<0?null:(o===3?"ms":o>=0?eg[o]:"")+t},Yf=function(){nb()&&window.document&&(Qm=window,Yr=Qm.document,fo=Yr.documentElement,Ss=qf("div")||{style:{}},eb=qf("div"),en=mo(en),si=en+"Origin",Ss.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",fg=!!mo("perspective"),$f=Un.core.reverting,Jf=1)},ng=function(t){var e=t.ownerSVGElement,n=qf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=t.cloneNode(!0),s;i.style.display="block",n.appendChild(i),fo.appendChild(n);try{s=i.getBBox()}catch(o){}return n.removeChild(i),fo.removeChild(n),s},ig=function(t,e){for(var n=e.length;n--;)if(t.hasAttribute(e[n]))return t.getAttribute(e[n])},dg=function(t){var e,n;try{e=t.getBBox()}catch(i){e=ng(t),n=1}return e&&(e.width||e.height)||n||(e=ng(t)),e&&!e.width&&!e.x&&!e.y?{x:+ig(t,["x","cx","x1"])||0,y:+ig(t,["y","cy","y1"])||0,width:0,height:0}:e},pg=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&dg(t))},Jr=function(t,e){if(e){var n=t.style,i;e in Sr&&e!==si&&(e=en),n.removeProperty?(i=e.substr(0,2),(i==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),n.removeProperty(i==="--"?e:e.replace(Kf,"-$1").toLowerCase())):n.removeAttribute(e)}},Zr=function(t,e,n,i,s,o){var a=new qn(t._pt,e,n,0,1,o?cg:lg);return t._pt=a,a.b=i,a.e=s,t._props.push(n),a},rg={deg:1,rad:1,turn:1},_b={grid:1,flex:1},$r=function r(t,e,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=Ss.style,l=ib.test(e),c=t.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,h=i==="px",f=i==="%",g,x,p,_;if(i===o||!s||rg[i]||rg[o])return s;if(o!=="px"&&!h&&(s=r(t,e,n,"px")),_=t.getCTM&&pg(t),(f||o==="%")&&(Sr[e]||~e.indexOf("adius")))return g=_?t.getBBox()[l?"width":"height"]:t[u],an(f?s/g*d:s/100*g);if(a[l?"width":"height"]=d+(h?o:i),x=i!=="rem"&&~e.indexOf("adius")||i==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(x=(t.ownerSVGElement||{}).parentNode),(!x||x===Yr||!x.appendChild)&&(x=Yr.body),p=x._gsap,p&&f&&p.width&&l&&p.time===ni.time&&!p.uncache)return an(s/p.width*d);if(f&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=d+i,g=t[u],v?t.style[e]=v:Jr(t,e)}else(f||o==="%")&&!_b[gi(x,"display")]&&(a.position=gi(t,"position")),x===t&&(a.position="static"),x.appendChild(Ss),g=Ss[u],x.removeChild(Ss),a.position="absolute";return l&&f&&(p=Wr(x),p.time=ni.time,p.width=x[u]),an(h?g*s/d:g&&s?d/g*s:0)},Mr=function(t,e,n,i){var s;return Jf||Yf(),e in sr&&e!=="transform"&&(e=sr[e],~e.indexOf(",")&&(e=e.split(",")[0])),Sr[e]&&e!=="transform"?(s=Ea(t,i),s=e!=="transformOrigin"?s[e]:s.svg?s.origin:fu(gi(t,si))+" "+s.zOrigin+"px"):(s=t.style[e],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=hu[e]&&hu[e](t,e,n)||gi(t,e)||Df(t,e)||(e==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?$r(t,e,s,n)+n:s},xb=function(t,e,n,i){if(!n||n==="none"){var s=mo(e,t,1),o=s&&gi(t,s,1);o&&o!==n?(e=s,n=o):e==="borderColor"&&(n=gi(t,"borderTopColor"))}var a=new qn(this._pt,t.style,e,0,1,Vf),l=0,c=0,u,d,h,f,g,x,p,_,v,E,M,A;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=gi(t,i.substring(4,i.indexOf(")")))),i==="auto"&&(x=t.style[e],t.style[e]=i,i=gi(t,e)||i,x?t.style[e]=x:Jr(t,e)),u=[n,i],Uf(u),n=u[0],i=u[1],h=n.match(gs)||[],A=i.match(gs)||[],A.length){for(;d=gs.exec(i);)p=d[0],v=i.substring(l,d.index),g?g=(g+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(g=1),p!==(x=h[c++]||"")&&(f=parseFloat(x)||0,M=x.substr((f+"").length),p.charAt(1)==="="&&(p=_s(f,p)+M),_=parseFloat(p),E=p.substr((_+"").length),l=gs.lastIndex-E.length,E||(E=E||ri.units[e]||M,l===i.length&&(i+=E,a.e+=E)),M!==E&&(f=$r(t,e,x,E)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:f,c:_-f,m:g&&g<4||e==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=e==="display"&&i==="none"?cg:lg;return Cf.test(i)&&(a.e=0),this._pt=a,a},sg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},vb=function(t){var e=t.split(" "),n=e[0],i=e[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(t=n,n=i,i=t),e[0]=sg[n]||n,e[1]=sg[i]||i,e.join(" ")},yb=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var n=e.t,i=n.style,s=e.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Sr[a]&&(l=1,a=a==="transformOrigin"?si:en),Jr(n,a);l&&(Jr(n,en),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Ea(n,1),o.uncache=1,ug(i)))}},hu={clearProps:function(t,e,n,i,s){if(s.data!=="isFromStart"){var o=t._pt=new qn(t._pt,e,n,0,0,yb);return o.u=i,o.pr=-10,o.tween=s,t._props.push(n),1}}},Aa=[1,0,0,1,0,0],mg={},gg=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},og=function(t){var e=gi(t,en);return gg(e)?Aa:e.substr(7).match(Ef).map(an)},Qf=function(t,e){var n=t._gsap||Wr(t),i=t.style,s=og(t),o,a,l,c;return n.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Aa:s):(s===Aa&&!t.offsetParent&&t!==fo&&!n.svg&&(l=i.display,i.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,fo.appendChild(t)),s=og(t),l?i.display=l:Jr(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):fo.removeChild(t))),e&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Zf=function(t,e,n,i,s,o){var a=t._gsap,l=s||Qf(t,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,h=a.yOffset||0,f=l[0],g=l[1],x=l[2],p=l[3],_=l[4],v=l[5],E=e.split(" "),M=parseFloat(E[0])||0,A=parseFloat(E[1])||0,w,m,b,R;n?l!==Aa&&(m=f*p-g*x)&&(b=M*(p/m)+A*(-x/m)+(x*v-p*_)/m,R=M*(-g/m)+A*(f/m)-(f*v-g*_)/m,M=b,A=R):(w=dg(t),M=w.x+(~E[0].indexOf("%")?M/100*w.width:M),A=w.y+(~(E[1]||E[0]).indexOf("%")?A/100*w.height:A)),i||i!==!1&&a.smooth?(_=M-c,v=A-u,a.xOffset=d+(_*f+v*x)-_,a.yOffset=h+(_*g+v*p)-v):a.xOffset=a.yOffset=0,a.xOrigin=M,a.yOrigin=A,a.smooth=!!i,a.origin=e,a.originIsAbsolute=!!n,t.style[si]="0px 0px",o&&(Zr(o,a,"xOrigin",c,M),Zr(o,a,"yOrigin",u,A),Zr(o,a,"xOffset",d,a.xOffset),Zr(o,a,"yOffset",h,a.yOffset)),t.setAttribute("data-svg-origin",M+" "+A)},Ea=function(t,e){var n=t._gsap||new Ff(t);if("x"in n&&!e&&!n.uncache)return n;var i=t.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=gi(t,si)||"0",u,d,h,f,g,x,p,_,v,E,M,A,w,m,b,R,T,U,N,L,F,k,H,O,Z,q,P,gt,Et,Jt,$,vt;return u=d=h=x=p=_=v=E=M=0,f=g=1,n.svg=!!(t.getCTM&&pg(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[en]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[en]!=="none"?l[en]:"")),i.scale=i.rotate=i.translate="none"),m=Qf(t,n.svg),n.svg&&(n.uncache?(Z=t.getBBox(),c=n.xOrigin-Z.x+"px "+(n.yOrigin-Z.y)+"px",O=""):O=!e&&t.getAttribute("data-svg-origin"),Zf(t,O||c,!!O||n.originIsAbsolute,n.smooth!==!1,m)),A=n.xOrigin||0,w=n.yOrigin||0,m!==Aa&&(U=m[0],N=m[1],L=m[2],F=m[3],u=k=m[4],d=H=m[5],m.length===6?(f=Math.sqrt(U*U+N*N),g=Math.sqrt(F*F+L*L),x=U||N?ho(N,U)*Ms:0,v=L||F?ho(L,F)*Ms+x:0,v&&(g*=Math.abs(Math.cos(v*po))),n.svg&&(u-=A-(A*U+w*L),d-=w-(A*N+w*F))):(vt=m[6],Jt=m[7],P=m[8],gt=m[9],Et=m[10],$=m[11],u=m[12],d=m[13],h=m[14],b=ho(vt,Et),p=b*Ms,b&&(R=Math.cos(-b),T=Math.sin(-b),O=k*R+P*T,Z=H*R+gt*T,q=vt*R+Et*T,P=k*-T+P*R,gt=H*-T+gt*R,Et=vt*-T+Et*R,$=Jt*-T+$*R,k=O,H=Z,vt=q),b=ho(-L,Et),_=b*Ms,b&&(R=Math.cos(-b),T=Math.sin(-b),O=U*R-P*T,Z=N*R-gt*T,q=L*R-Et*T,$=F*T+$*R,U=O,N=Z,L=q),b=ho(N,U),x=b*Ms,b&&(R=Math.cos(b),T=Math.sin(b),O=U*R+N*T,Z=k*R+H*T,N=N*R-U*T,H=H*R-k*T,U=O,k=Z),p&&Math.abs(p)+Math.abs(x)>359.9&&(p=x=0,_=180-_),f=an(Math.sqrt(U*U+N*N+L*L)),g=an(Math.sqrt(H*H+vt*vt)),b=ho(k,H),v=Math.abs(b)>2e-4?b*Ms:0,M=$?1/($<0?-$:$):0),n.svg&&(O=t.getAttribute("transform"),n.forceCSS=t.setAttribute("transform","")||!gg(gi(t,en)),O&&t.setAttribute("transform",O))),Math.abs(v)>90&&Math.abs(v)<270&&(s?(f*=-1,v+=x<=0?180:-180,x+=x<=0?180:-180):(g*=-1,v+=v<=0?180:-180)),e=e||n.uncache,n.x=u-((n.xPercent=u&&(!e&&n.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-u)?-50:0)))?t.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!e&&n.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*n.yPercent/100:0)+o,n.z=h+o,n.scaleX=an(f),n.scaleY=an(g),n.rotation=an(x)+a,n.rotationX=an(p)+a,n.rotationY=an(_)+a,n.skewX=v+a,n.skewY=E+a,n.transformPerspective=M+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!e&&n.zOrigin||0)&&(i[si]=fu(c)),n.xOffset=n.yOffset=0,n.force3D=ri.force3D,n.renderTransform=n.svg?Sb:fg?_g:Mb,n.uncache=0,n},fu=function(t){return(t=t.split(" "))[0]+" "+t[1]},Wf=function(t,e,n){var i=Cn(e);return an(parseFloat(e)+parseFloat($r(t,"x",n+"px",i)))+i},Mb=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,_g(t,e)},vs="0deg",Ta="0px",ys=") ",_g=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,h=n.skewX,f=n.skewY,g=n.scaleX,x=n.scaleY,p=n.transformPerspective,_=n.force3D,v=n.target,E=n.zOrigin,M="",A=_==="auto"&&t&&t!==1||_===!0;if(E&&(d!==vs||u!==vs)){var w=parseFloat(u)*po,m=Math.sin(w),b=Math.cos(w),R;w=parseFloat(d)*po,R=Math.cos(w),o=Wf(v,o,m*R*-E),a=Wf(v,a,-Math.sin(w)*-E),l=Wf(v,l,b*R*-E+E)}p!==Ta&&(M+="perspective("+p+ys),(i||s)&&(M+="translate("+i+"%, "+s+"%) "),(A||o!==Ta||a!==Ta||l!==Ta)&&(M+=l!==Ta||A?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+ys),c!==vs&&(M+="rotate("+c+ys),u!==vs&&(M+="rotateY("+u+ys),d!==vs&&(M+="rotateX("+d+ys),(h!==vs||f!==vs)&&(M+="skew("+h+", "+f+ys),(g!==1||x!==1)&&(M+="scale("+g+", "+x+ys),v.style[en]=M||"translate(0, 0)"},Sb=function(t,e){var n=e||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,h=n.scaleY,f=n.target,g=n.xOrigin,x=n.yOrigin,p=n.xOffset,_=n.yOffset,v=n.forceCSS,E=parseFloat(o),M=parseFloat(a),A,w,m,b,R;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=po,c*=po,A=Math.cos(l)*d,w=Math.sin(l)*d,m=Math.sin(l-c)*-h,b=Math.cos(l-c)*h,c&&(u*=po,R=Math.tan(c-u),R=Math.sqrt(1+R*R),m*=R,b*=R,u&&(R=Math.tan(u),R=Math.sqrt(1+R*R),A*=R,w*=R)),A=an(A),w=an(w),m=an(m),b=an(b)):(A=d,b=h,w=m=0),(E&&!~(o+"").indexOf("px")||M&&!~(a+"").indexOf("px"))&&(E=$r(f,"x",o,"px"),M=$r(f,"y",a,"px")),(g||x||p||_)&&(E=an(E+g-(g*A+x*m)+p),M=an(M+x-(g*w+x*b)+_)),(i||s)&&(R=f.getBBox(),E=an(E+i/100*R.width),M=an(M+s/100*R.height)),R="matrix("+A+","+w+","+m+","+b+","+E+","+M+")",f.setAttribute("transform",R),v&&(f.style[en]=R)},bb=function(t,e,n,i,s){var o=360,a=xn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Ms:1),c=l-i,u=i+c+"deg",d,h;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*tg)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*tg)%o-~~(c/o)*o)),t._pt=h=new qn(t._pt,e,n,i,c,sb),h.e=u,h.u="deg",t._props.push(n),h},ag=function(t,e){for(var n in e)t[n]=e[n];return t},wb=function(t,e,n){var i=ag({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,h,f,g;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[en]=e,a=Ea(n,1),Jr(n,en),n.setAttribute("transform",c)):(c=getComputedStyle(n)[en],o[en]=e,a=Ea(n,1),o[en]=c);for(l in Sr)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=Cn(c),g=Cn(u),d=f!==g?$r(n,l,c,g):parseFloat(c),h=parseFloat(u),t._pt=new qn(t._pt,a,l,d,h-d,Xf),t._pt.u=g||0,t._props.push(l));ag(a,i)};Xn("padding,margin,Width,Radius",function(r,t){var e="Top",n="Right",i="Bottom",s="Left",o=(t<3?[e,n,i,s]:[e+s,e+n,i+n,i+s]).map(function(a){return t<2?r+a:"border"+a+r});hu[t>1?"border"+r:r]=function(a,l,c,u,d){var h,f;if(arguments.length<4)return h=o.map(function(g){return Mr(a,g,c)}),f=h.join(" "),f.split(h[0]).length===5?h[0]:f;h=(u+"").split(" "),f={},o.forEach(function(g,x){return f[g]=h[x]=h[x]||h[(x-1)/2|0]}),a.init(l,f,d)}});var jf={name:"css",register:Yf,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,n,i,s){var o=this._props,a=t.style,l=n.vars.startAt,c,u,d,h,f,g,x,p,_,v,E,M,A,w,m,b,R;Jf||Yf(),this.styles=this.styles||hg(t),b=this.styles.props,this.tween=n;for(x in e)if(x!=="autoRound"&&(u=e[x],!(ei[x]&&Bf(x,e,n,i,t,s)))){if(f=typeof u,g=hu[x],f==="function"&&(u=u.call(n,i,t,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=uo(u)),g)g(this,t,x,u,n)&&(m=1);else if(x.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(x)+"").trim(),u+="",vr.lastIndex=0,vr.test(c)||(p=Cn(c),_=Cn(u),_?p!==_&&(c=$r(t,x,c,_)+_):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,x),o.push(x),b.push(x,0,a[x]);else if(f!=="undefined"){if(l&&x in l?(c=typeof l[x]=="function"?l[x].call(n,i,t,s):l[x],xn(c)&&~c.indexOf("random(")&&(c=uo(c)),Cn(c+"")||c==="auto"||(c+=ri.units[x]||Cn(Mr(t,x))||""),(c+"").charAt(1)==="="&&(c=Mr(t,x))):c=Mr(t,x),h=parseFloat(c),v=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),v&&(u=u.substr(2)),d=parseFloat(u),x in sr&&(x==="autoAlpha"&&(h===1&&Mr(t,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,a.visibility),Zr(this,a,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),x!=="scale"&&x!=="transform"&&(x=sr[x],~x.indexOf(",")&&(x=x.split(",")[0]))),E=x in Sr,E){if(this.styles.save(x),R=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=gi(t,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var T=t.style.perspective;t.style.perspective=u,u=gi(t,"perspective"),T?t.style.perspective=T:Jr(t,"perspective")}d=parseFloat(u)}if(M||(A=t._gsap,A.renderTransform&&!e.parseTransform||Ea(t,e.parseTransform),w=e.smoothOrigin!==!1&&A.smooth,M=this._pt=new qn(this._pt,a,en,0,1,A.renderTransform,A,0,-1),M.dep=1),x==="scale")this._pt=new qn(this._pt,A,"scaleY",A.scaleY,(v?_s(A.scaleY,v+d):d)-A.scaleY||0,Xf),this._pt.u=0,o.push("scaleY",x),x+="X";else if(x==="transformOrigin"){b.push(si,0,a[si]),u=vb(u),A.svg?Zf(t,u,0,w,0,this):(_=parseFloat(u.split(" ")[2])||0,_!==A.zOrigin&&Zr(this,A,"zOrigin",A.zOrigin,_),Zr(this,a,x,fu(c),fu(u)));continue}else if(x==="svgOrigin"){Zf(t,u,1,w,0,this);continue}else if(x in mg){bb(this,A,x,h,v?_s(h,v+u):u);continue}else if(x==="smoothOrigin"){Zr(this,A,"smooth",A.smooth,u);continue}else if(x==="force3D"){A[x]=u;continue}else if(x==="transform"){wb(this,u,t);continue}}else x in a||(x=mo(x)||x);if(E||(d||d===0)&&(h||h===0)&&!rb.test(u)&&x in a)p=(c+"").substr((h+"").length),d||(d=0),_=Cn(u)||(x in ri.units?ri.units[x]:p),p!==_&&(h=$r(t,x,c,_)),this._pt=new qn(this._pt,E?A:a,x,h,(v?_s(h,v+d):d)-h,!E&&(_==="px"||x==="zIndex")&&e.autoRound!==!1?lb:Xf),this._pt.u=_||0,E&&R!==u?(this._pt.b=c,this._pt.e=R,this._pt.r=ab):p!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=ob);else if(x in a)xb.call(this,t,x,c,v?v+u:u);else if(x in t)this.add(t,x,c||t[x],v?v+u:u,i,s);else if(x!=="parseTransform"){ou(x,u);continue}E||(x in a?b.push(x,0,a[x]):typeof t[x]=="function"?b.push(x,2,t[x]()):b.push(x,1,c||t[x])),o.push(x)}}m&&Hf(this)},render:function(t,e){if(e.tween._time||!$f())for(var n=e._pt;n;)n.r(t,n.d),n=n._next;else e.styles.revert()},get:Mr,aliases:sr,getSetter:function(t,e,n){var i=sr[e];return i&&i.indexOf(",")<0&&(e=i),e in Sr&&e!==si&&(t._gsap.x||Mr(t,"x"))?n&&jm===n?e==="scale"?fb:hb:(jm=n||{})&&(e==="scale"?db:pb):t.style&&!su(t.style[e])?cb:~e.indexOf("-")?ub:uu(t,e)},core:{_removeProperty:Jr,_getMatrix:Qf}};Un.utils.checkPrefix=mo;Un.core.getStyleSaver=hg;(function(r,t,e,n){var i=Xn(r+","+t+","+e,function(s){Sr[s]=1});Xn(t,function(s){ri.units[s]="deg",mg[s]=1}),sr[i[13]]=r+","+t,Xn(n,function(s){var o=s.split(":");sr[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ri.units[r]="px"});Un.registerPlugin(jf);var Ca=Un.registerPlugin(jf)||Un,VA=Ca.core.Tween;function xg(r,t){for(var e=0;e<t.length;e++){var n=t[e];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Tb(r,t,e){return t&&xg(r.prototype,t),e&&xg(r,e),r}var Rn,mu,Ab,oi,Kr,Qr,_o,yg,bs,xo,Mg,br,Vi,Sg,bg=function(){return Rn||typeof window!="undefined"&&(Rn=window.gsap)&&Rn.registerPlugin&&Rn},wg=1,go=[],me=[],Gi=[],Pa=Date.now,td=function(t,e){return e},Eb=function(){var t=xo.core,e=t.bridge||{},n=t._scrollers,i=t._proxies;n.push.apply(n,me),i.push.apply(i,Gi),me=n,Gi=i,td=function(o,a){return e[o](a)}},Tr=function(t,e){return~Gi.indexOf(t)&&Gi[Gi.indexOf(t)+1][e]},Ia=function(t){return!!~Mg.indexOf(t)},Zn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:i!==!1,capture:!!s})},Yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},du="scrollLeft",pu="scrollTop",ed=function(){return br&&br.isPressed||me.cache++},gu=function(t,e){var n=function i(s){if(s||s===0){wg&&oi.history.scrollRestoration!=="manual"&&(oi.history.scrollRestoration="manual");var o=br&&br.isPressed;s=i.v=Math.round(s)||(br&&br.iOS?1:0),t(s),i.cacheID=me.cache,o&&td("ss",s)}else(e||me.cache!==i.cacheID||td("ref"))&&(i.cacheID=me.cache,i.v=t());return i.v+i.offset};return n.offset=0,t&&n},Fn={s:du,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:gu(function(r){return arguments.length?oi.scrollTo(r,pn.sc()):oi.pageXOffset||Kr[du]||Qr[du]||_o[du]||0})},pn={s:pu,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Fn,sc:gu(function(r){return arguments.length?oi.scrollTo(Fn.sc(),r):oi.pageYOffset||Kr[pu]||Qr[pu]||_o[pu]||0})},Jn=function(t,e){return(e&&e._ctx&&e._ctx.selector||Rn.utils.toArray)(t)[0]||(typeof t=="string"&&Rn.config().nullTargetWarn!==!1?console.warn("Element not found:",t):null)},Cb=function(t,e){for(var n=e.length;n--;)if(e[n]===t||e[n].contains(t))return!0;return!1},wr=function(t,e){var n=e.s,i=e.sc;Ia(t)&&(t=Kr.scrollingElement||Qr);var s=me.indexOf(t),o=i===pn.sc?1:2;!~s&&(s=me.push(t)-1),me[s+o]||Zn(t,"scroll",ed);var a=me[s+o],l=a||(me[s+o]=gu(Tr(t,n),!0)||(Ia(t)?i:gu(function(c){return arguments.length?t[n]=c:t[n]})));return l.target=t,a||(l.smooth=Rn.getProperty(t,"scrollBehavior")==="smooth"),l},_u=function(t,e,n){var i=t,s=t,o=Pa(),a=o,l=e||50,c=Math.max(500,l*3),u=function(g,x){var p=Pa();x||p-o>l?(s=i,i=g,a=o,o=p):n?i+=g:i=s+(g-s)/(p-a)*(o-a)},d=function(){s=i=n?0:i,a=o=0},h=function(g){var x=a,p=s,_=Pa();return(g||g===0)&&g!==i&&u(g),o===a||_-a>c?0:(i+(n?p:-p))/((n?_:o)-x)*1e3};return{update:u,reset:d,getVelocity:h}},Ra=function(t,e){return e&&!t._gsapAllow&&t.cancelable!==!1&&t.preventDefault(),t.changedTouches?t.changedTouches[0]:t},vg=function(t){var e=Math.max.apply(Math,t),n=Math.min.apply(Math,t);return Math.abs(e)>=Math.abs(n)?e:n},Tg=function(){xo=Rn.core.globals().ScrollTrigger,xo&&xo.core&&Eb()},Ag=function(t){return Rn=t||bg(),!mu&&Rn&&typeof document!="undefined"&&document.body&&(oi=window,Kr=document,Qr=Kr.documentElement,_o=Kr.body,Mg=[oi,Kr,Qr,_o],Ab=Rn.utils.clamp,Sg=Rn.core.context||function(){},bs="onpointerenter"in _o?"pointer":"mouse",yg=ln.isTouch=oi.matchMedia&&oi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in oi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Vi=ln.eventTypes=("ontouchstart"in Qr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Qr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return wg=0},500),mu=1),xo||Tg(),mu};Fn.op=pn;me.cache=0;var ln=(function(){function r(e){this.init(e)}var t=r.prototype;return t.init=function(n){mu||Ag(Rn)||console.warn("Please gsap.registerPlugin(Observer)"),xo||Tg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,h=n.onStopDelay,f=n.ignore,g=n.wheelSpeed,x=n.event,p=n.onDragStart,_=n.onDragEnd,v=n.onDrag,E=n.onPress,M=n.onRelease,A=n.onRight,w=n.onLeft,m=n.onUp,b=n.onDown,R=n.onChangeX,T=n.onChangeY,U=n.onChange,N=n.onToggleX,L=n.onToggleY,F=n.onHover,k=n.onHoverEnd,H=n.onMove,O=n.ignoreCheck,Z=n.isNormalizer,q=n.onGestureStart,P=n.onGestureEnd,gt=n.onWheel,Et=n.onEnable,Jt=n.onDisable,$=n.onClick,vt=n.scrollSpeed,Ct=n.capture,It=n.allowClicks,Mt=n.lockAxis,Gt=n.onLockAxis;this.target=a=Jn(a)||Qr,this.vars=n,f&&(f=Rn.utils.toArray(f)),i=i||1e-9,s=s||0,g=g||1,vt=vt||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(oi.getComputedStyle(_o).lineHeight)||22);var Pe,zt,jt,Xt,qt,Ae,fe,K=this,ue=0,Kt=0,le=n.passive||!u&&n.passive!==!1,re=wr(a,Fn),ct=wr(a,pn),Ze=re(),B=ct(),ve=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Vi[0]==="pointerdown",ye=Ia(a),At=a.ownerDocument||Kr,ot=[0,0,0],he=[0,0,0],Wt=0,Zt=function(){return Wt=Pa()},C=function(mt,et){return(K.event=mt)&&f&&Cb(mt.target,f)||et&&ve&&mt.pointerType!=="touch"||O&&O(mt,et)},S=function(){K._vx.reset(),K._vy.reset(),zt.pause(),d&&d(K)},G=function(){var mt=K.deltaX=vg(ot),et=K.deltaY=vg(he),lt=Math.abs(mt)>=i,ft=Math.abs(et)>=i;U&&(lt||ft)&&U(K,mt,et,ot,he),lt&&(A&&K.deltaX>0&&A(K),w&&K.deltaX<0&&w(K),R&&R(K),N&&K.deltaX<0!=ue<0&&N(K),ue=K.deltaX,ot[0]=ot[1]=ot[2]=0),ft&&(b&&K.deltaY>0&&b(K),m&&K.deltaY<0&&m(K),T&&T(K),L&&K.deltaY<0!=Kt<0&&L(K),Kt=K.deltaY,he[0]=he[1]=he[2]=0),(Xt||jt)&&(H&&H(K),jt&&(p&&jt===1&&p(K),v&&v(K),jt=0),Xt=!1),Ae&&!(Ae=!1)&&Gt&&Gt(K),qt&&(gt(K),qt=!1),Pe=0},ht=function(mt,et,lt){ot[lt]+=mt,he[lt]+=et,K._vx.update(mt),K._vy.update(et),c?Pe||(Pe=requestAnimationFrame(G)):G()},st=function(mt,et){Mt&&!fe&&(K.axis=fe=Math.abs(mt)>Math.abs(et)?"x":"y",Ae=!0),fe!=="y"&&(ot[2]+=mt,K._vx.update(mt,!0)),fe!=="x"&&(he[2]+=et,K._vy.update(et,!0)),c?Pe||(Pe=requestAnimationFrame(G)):G()},yt=function(mt){if(!C(mt,1)){mt=Ra(mt,u);var et=mt.clientX,lt=mt.clientY,ft=et-K.x,nt=lt-K.y,bt=K.isDragging;K.x=et,K.y=lt,(bt||(ft||nt)&&(Math.abs(K.startX-et)>=s||Math.abs(K.startY-lt)>=s))&&(jt||(jt=bt?2:1),bt||(K.isDragging=!0),st(ft,nt))}},St=K.onPress=function(at){C(at,1)||at&&at.button||(K.axis=fe=null,zt.pause(),K.isPressed=!0,at=Ra(at),ue=Kt=0,K.startX=K.x=at.clientX,K.startY=K.y=at.clientY,K._vx.reset(),K._vy.reset(),Zn(Z?a:At,Vi[1],yt,le,!0),K.deltaX=K.deltaY=0,E&&E(K))},W=K.onRelease=function(at){if(!C(at,1)){Yn(Z?a:At,Vi[1],yt,!0);var mt=!isNaN(K.y-K.startY),et=K.isDragging,lt=et&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),ft=Ra(at);!lt&&mt&&(K._vx.reset(),K._vy.reset(),u&&It&&Rn.delayedCall(.08,function(){if(Pa()-Wt>300&&!at.defaultPrevented){if(at.target.click)at.target.click();else if(At.createEvent){var nt=At.createEvent("MouseEvents");nt.initMouseEvent("click",!0,!0,oi,1,ft.screenX,ft.screenY,ft.clientX,ft.clientY,!1,!1,!1,!1,0,null),at.target.dispatchEvent(nt)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,d&&et&&!Z&&zt.restart(!0),jt&&G(),_&&et&&_(K),M&&M(K,lt)}},tt=function(mt){return mt.touches&&mt.touches.length>1&&(K.isGesturing=!0)&&q(mt,K.isDragging)},xt=function(){return(K.isGesturing=!1)||P(K)},Lt=function(mt){if(!C(mt)){var et=re(),lt=ct();ht((et-Ze)*vt,(lt-B)*vt,1),Ze=et,B=lt,d&&zt.restart(!0)}},I=function(mt){if(!C(mt)){mt=Ra(mt,u),gt&&(qt=!0);var et=(mt.deltaMode===1?l:mt.deltaMode===2?oi.innerHeight:1)*g;ht(mt.deltaX*et,mt.deltaY*et,0),d&&!Z&&zt.restart(!0)}},Q=function(mt){if(!C(mt)){var et=mt.clientX,lt=mt.clientY,ft=et-K.x,nt=lt-K.y;K.x=et,K.y=lt,Xt=!0,d&&zt.restart(!0),(ft||nt)&&st(ft,nt)}},ut=function(mt){K.event=mt,F(K)},_t=function(mt){K.event=mt,k(K)},wt=function(mt){return C(mt)||Ra(mt,u)&&$(K)};zt=K._dc=Rn.delayedCall(h||.25,S).pause(),K.deltaX=K.deltaY=0,K._vx=_u(0,50,!0),K._vy=_u(0,50,!0),K.scrollX=re,K.scrollY=ct,K.isDragging=K.isGesturing=K.isPressed=!1,Sg(this),K.enable=function(at){return K.isEnabled||(Zn(ye?At:a,"scroll",ed),o.indexOf("scroll")>=0&&Zn(ye?At:a,"scroll",Lt,le,Ct),o.indexOf("wheel")>=0&&Zn(a,"wheel",I,le,Ct),(o.indexOf("touch")>=0&&yg||o.indexOf("pointer")>=0)&&(Zn(a,Vi[0],St,le,Ct),Zn(At,Vi[2],W),Zn(At,Vi[3],W),It&&Zn(a,"click",Zt,!0,!0),$&&Zn(a,"click",wt),q&&Zn(At,"gesturestart",tt),P&&Zn(At,"gestureend",xt),F&&Zn(a,bs+"enter",ut),k&&Zn(a,bs+"leave",_t),H&&Zn(a,bs+"move",Q)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Xt=jt=!1,K._vx.reset(),K._vy.reset(),Ze=re(),B=ct(),at&&at.type&&St(at),Et&&Et(K)),K},K.disable=function(){K.isEnabled&&(go.filter(function(at){return at!==K&&Ia(at.target)}).length||Yn(ye?At:a,"scroll",ed),K.isPressed&&(K._vx.reset(),K._vy.reset(),Yn(Z?a:At,Vi[1],yt,!0)),Yn(ye?At:a,"scroll",Lt,Ct),Yn(a,"wheel",I,Ct),Yn(a,Vi[0],St,Ct),Yn(At,Vi[2],W),Yn(At,Vi[3],W),Yn(a,"click",Zt,!0),Yn(a,"click",wt),Yn(At,"gesturestart",tt),Yn(At,"gestureend",xt),Yn(a,bs+"enter",ut),Yn(a,bs+"leave",_t),Yn(a,bs+"move",Q),K.isEnabled=K.isPressed=K.isDragging=!1,Jt&&Jt(K))},K.kill=K.revert=function(){K.disable();var at=go.indexOf(K);at>=0&&go.splice(at,1),br===K&&(br=0)},go.push(K),Z&&Ia(a)&&(br=K),K.enable(x)},Tb(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();ln.version="3.15.1";ln.create=function(r){return new ln(r)};ln.register=Ag;ln.getAll=function(){return go.slice()};ln.getById=function(r){return go.filter(function(t){return t.vars.id===r})[0]};bg()&&Rn.registerPlugin(ln);var Vt,So,_e,ke,vi,Oe,md,Du,Wa,Ba,Da,xu,On,Fu,ld,Kn,Eg,Cg,bo,Wg,nd,Xg,$n,cd,qg,Yg,jr,ud,gd,wo,_d,ts,hd,id,vu=1,Bn=Date.now,rd=Bn(),Ii=0,Na=0,Rg=function(t,e,n){var i=xi(t)&&(t.substr(0,6)==="clamp("||t.indexOf("max")>-1);return n["_"+e+"Clamp"]=i,i?t.substr(6,t.length-7):t},Pg=function(t,e){return e&&(!xi(t)||t.substr(0,6)!=="clamp(")?"clamp("+t+")":t},Rb=function r(){return Na&&requestAnimationFrame(r)},Ig=function(){return Fu=1},Lg=function(){return Fu=0},or=function(t){return t},Ua=function(t){return Math.round(t*1e5)/1e5||0},Zg=function(){return typeof window!="undefined"},Jg=function(){return Vt||Zg()&&(Vt=window.gsap)&&Vt.registerPlugin&&Vt},Rs=function(t){return!!~md.indexOf(t)},$g=function(t){return(t==="Height"?_d:_e["inner"+t])||vi["client"+t]||Oe["client"+t]},Kg=function(t){return Tr(t,"getBoundingClientRect")||(Rs(t)?function(){return Lu.width=_e.innerWidth,Lu.height=_d,Lu}:function(){return Ar(t)})},Pb=function(t,e,n){var i=n.d,s=n.d2,o=n.a;return(o=Tr(t,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(e?$g(s):t["client"+s])||0}},Ib=function(t,e){return!e||~Gi.indexOf(t)?Kg(t):function(){return Lu}},ar=function(t,e){var n=e.s,i=e.d2,s=e.d,o=e.a;return Math.max(0,(n="scroll"+i)&&(o=Tr(t,n))?o()-Kg(t)()[s]:Rs(t)?(vi[n]||Oe[n])-$g(i):t[n]-t["offset"+i])},yu=function(t,e){for(var n=0;n<bo.length;n+=3)(!e||~e.indexOf(bo[n+1]))&&t(bo[n],bo[n+1],bo[n+2])},xi=function(t){return typeof t=="string"},zn=function(t){return typeof t=="function"},Fa=function(t){return typeof t=="number"},ws=function(t){return typeof t=="object"},La=function(t,e,n){return t&&t.progress(e?0:1)&&n&&t.pause()},vo=function(t,e,n){if(t.enabled){var i=t._ctx?t._ctx.add(function(){return e(t,n)}):e(t,n);i&&i.totalTime&&(t.callbackAnimation=i)}},yo=Math.abs,Qg="left",jg="top",xd="right",vd="bottom",As="width",Es="height",za="Right",ka="Left",Va="Top",Ga="Bottom",mn="padding",Ri="margin",Ao="Width",yd="Height",vn="px",Pi=function(t){return _e.getComputedStyle(t.nodeType===Node.DOCUMENT_NODE?t.scrollingElement:t)},Lb=function(t){var e=Pi(t).position;t.style.position=e==="absolute"||e==="fixed"?e:"relative"},Dg=function(t,e){for(var n in e)n in t||(t[n]=e[n]);return t},Ar=function(t,e){var n=e&&Pi(t)[ld]!=="matrix(1, 0, 0, 1, 0, 0)"&&Vt.to(t,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=t.getBoundingClientRect?t.getBoundingClientRect():t.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Nu=function(t,e){var n=e.d2;return t["offset"+n]||t["client"+n]||0},t_=function(t){var e=[],n=t.labels,i=t.duration(),s;for(s in n)e.push(n[s]/i);return e},Db=function(t){return function(e){return Vt.utils.snap(t_(t),e)}},Md=function(t){var e=Vt.utils.snap(t),n=Array.isArray(t)&&t.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return e(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=e(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:e(s<0?i-t:i+t)}},Nb=function(t){return function(e,n){return Md(t_(t))(e,n.direction)}},Mu=function(t,e,n,i){return n.split(",").forEach(function(s){return t(e,s,i)})},Mn=function(t,e,n,i,s){return t.addEventListener(e,n,{passive:!i,capture:!!s})},yn=function(t,e,n,i){return t.removeEventListener(e,n,!!i)},Su=function(t,e,n){n=n&&n.wheelHandler,n&&(t(e,"wheel",n),t(e,"touchmove",n))},Ng={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},bu={toggleActions:"play",anticipatePin:0},Uu={top:0,left:0,center:.5,bottom:1,right:1},Cu=function(t,e){if(xi(t)){var n=t.indexOf("="),i=~n?+(t.charAt(n-1)+1)*parseFloat(t.substr(n+1)):0;~n&&(t.indexOf("%")>n&&(i*=e/100),t=t.substr(0,n-1)),t=i+(t in Uu?Uu[t]*e:~t.indexOf("%")?parseFloat(t)*e/100:parseFloat(t)||0)}return t},wu=function(t,e,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,d=s.fontSize,h=s.indent,f=s.fontWeight,g=ke.createElement("div"),x=Rs(n)||Tr(n,"pinType")==="fixed",p=t.indexOf("scroller")!==-1,_=x?Oe:n.tagName==="IFRAME"?n.contentDocument.body:n,v=t.indexOf("start")!==-1,E=v?c:u,M="border-color:"+E+";font-size:"+d+";color:"+E+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return M+="position:"+((p||l)&&x?"fixed;":"absolute;"),(p||l||!x)&&(M+=(i===pn?xd:vd)+":"+(o+parseFloat(h))+"px;"),a&&(M+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),g._isStart=v,g.setAttribute("class","gsap-marker-"+t+(e?" marker-"+e:"")),g.style.cssText=M,g.innerText=e||e===0?t+"-"+e:t,_.children[0]?_.insertBefore(g,_.children[0]):_.appendChild(g),g._offset=g["offset"+i.op.d2],Ru(g,0,i,v),g},Ru=function(t,e,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];t._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ao]=1,s["border"+a+Ao]=0,s[n.p]=e+"px",Vt.set(t,s)},ge=[],fd={},Xa,Ug=function(){return Bn()-Ii>34&&(Xa||(Xa=requestAnimationFrame(Er)))},Mo=function(){(!$n||!$n.isPressed||$n.startX>Oe.clientWidth)&&(me.cache++,$n?Xa||(Xa=requestAnimationFrame(Er)):Er(),Ii||Is("scrollStart"),Ii=Bn())},sd=function(){Yg=_e.innerWidth,qg=_e.innerHeight},Oa=function(t){me.cache++,(t===!0||!On&&!Xg&&!ke.fullscreenElement&&!ke.webkitFullscreenElement&&(!cd||Yg!==_e.innerWidth||Math.abs(_e.innerHeight-qg)>_e.innerHeight*.25))&&Du.restart(!0)},Ps={},Ub=[],e_=function r(){return yn(xe,"scrollEnd",r)||Ts(!0)},Is=function(t){return Ps[t]&&Ps[t].map(function(e){return e()})||Ub},_i=[],n_=function(t){for(var e=0;e<_i.length;e+=5)(!t||_i[e+4]&&_i[e+4].query===t)&&(_i[e].style.cssText=_i[e+1],_i[e].getBBox&&_i[e].setAttribute("transform",_i[e+2]||""),_i[e+3].uncache=1)},i_=function(){me.cache++,me.forEach(function(t){return zn(t)&&(t.rec=t())})},Sd=function(t,e){var n;for(Kn=0;Kn<ge.length;Kn++)n=ge[Kn],n&&(!e||n._ctx===e)&&(t?n.kill(1):n.revert(!0,!0));ts=!0,e&&n_(e),e||Is("revert")},r_=function(t,e){me.cache++,(e||!Qn)&&me.forEach(function(n){return zn(n)&&n.cacheID++&&(n.rec=0)}),xi(t)&&(gd=t,_e.history.scrollRestoration!==t&&(_e.history.scrollRestoration=t))},Qn,Cs=0,Fg,Fb=function(){if(Fg!==Cs){var t=Fg=Cs;requestAnimationFrame(function(){return t===Cs&&Ts(!0)})}},s_=function(){Oe.appendChild(wo),_d=!$n&&wo.offsetHeight||_e.innerHeight,Oe.removeChild(wo)},Og=function(t){return Wa(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(e){return e.style.display=t?"none":"block"})},Ts=function(t,e){if(vi=ke.documentElement,Oe=ke.body,md=[_e,ke,vi,Oe],Ii&&!t&&!ts){Mn(xe,"scrollEnd",e_);return}s_(),Qn=xe.isRefreshing=!0,ts||i_();var n=Is("refreshInit");Wg&&xe.sort(),e||Sd(),me.forEach(function(i){zn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),ge.slice(0).forEach(function(i){return i.refresh()}),ts=!1,ge.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),hd=1,Og(!0),ge.forEach(function(i){var s=ar(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),Og(!1),hd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),me.forEach(function(i){zn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),r_(gd,1),Du.pause(),Cs++,Qn=2,Er(2),ge.forEach(function(i){return zn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Qn=xe.isRefreshing=!1,Is("refresh")},dd=0,Pu=1,Ha,Er=function(t){if(t===2||!Qn&&!ts){xe.isUpdating=!0,Ha&&Ha.update(0);var e=ge.length,n=Bn(),i=n-rd>=50,s=e&&ge[0].scroll();if(Pu=dd>s?-1:1,Qn||(dd=s),i&&(Ii&&!Fu&&n-Ii>200&&(Ii=0,Is("scrollEnd")),Da=rd,rd=n),Pu<0){for(Kn=e;Kn-- >0;)ge[Kn]&&ge[Kn].update(0,i);Pu=1}else for(Kn=0;Kn<e;Kn++)ge[Kn]&&ge[Kn].update(0,i);xe.isUpdating=!1}Xa=0},pd=[Qg,jg,vd,xd,Ri+Ga,Ri+za,Ri+Va,Ri+ka,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Iu=pd.concat([As,Es,"boxSizing","max"+Ao,"max"+yd,"position",Ri,mn,mn+Va,mn+za,mn+Ga,mn+ka]),Ob=function(t,e,n){To(n);var i=t._gsap;if(i.spacerIsNative)To(i.spacerState);else if(t._gsap.swappedIn){var s=e.parentNode;s&&(s.insertBefore(t,e),s.removeChild(e))}t._gsap.swappedIn=!1},od=function(t,e,n,i){if(!t._gsap.swappedIn){for(var s=pd.length,o=e.style,a=t.style,l;s--;)l=pd[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[vd]=a[xd]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[As]=Nu(t,Fn)+vn,o[Es]=Nu(t,pn)+vn,o[mn]=a[Ri]=a[jg]=a[Qg]="0",To(i),a[As]=a["max"+Ao]=n[As],a[Es]=a["max"+yd]=n[Es],a[mn]=n[mn],t.parentNode!==e&&(t.parentNode.insertBefore(e,t),e.appendChild(t)),t._gsap.swappedIn=!0}},Bb=/([A-Z])/g,To=function(t){if(t){var e=t.t.style,n=t.length,i=0,s,o;for((t.t._gsap||Vt.core.getCache(t.t)).uncache=1;i<n;i+=2)o=t[i+1],s=t[i],o?e[s]=o:e[s]&&e.removeProperty(s.replace(Bb,"-$1").toLowerCase())}},Tu=function(t){for(var e=Iu.length,n=t.style,i=[],s=0;s<e;s++)i.push(Iu[s],n[Iu[s]]);return i.t=t,i},zb=function(t,e,n){for(var i=[],s=t.length,o=n?8:0,a;o<s;o+=2)a=t[o],i.push(a,a in e?e[a]:t[o+1]);return i.t=t.t,i},Lu={left:0,top:0},Bg=function(t,e,n,i,s,o,a,l,c,u,d,h,f,g){zn(t)&&(t=t(l)),xi(t)&&t.substr(0,3)==="max"&&(t=h+(t.charAt(4)==="="?Cu("0"+t.substr(3),n):0));var x=f?f.time():0,p,_,v;if(f&&f.seek(0),isNaN(t)||(t=+t),Fa(t))f&&(t=Vt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,h,t)),a&&Ru(a,n,i,!0);else{zn(e)&&(e=e(l));var E=(t||"0").split(" "),M,A,w,m;v=Jn(e,l)||Oe,M=Ar(v)||{},(!M||!M.left&&!M.top)&&Pi(v).display==="none"&&(m=v.style.display,v.style.display="block",M=Ar(v),m?v.style.display=m:v.style.removeProperty("display")),A=Cu(E[0],M[i.d]),w=Cu(E[1]||"0",n),t=M[i.p]-c[i.p]-u+A+s-w,a&&Ru(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(g&&(l[g]=t||-.001,t<0&&(t=0)),o){var b=t+n,R=o._isStart;p="scroll"+i.d2,Ru(o,b,i,R&&b>20||!R&&(d?Math.max(Oe[p],vi[p]):o.parentNode[p])<=b+1),d&&(c=Ar(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+vn))}return f&&v&&(p=Ar(v),f.seek(h),_=Ar(v),f._caScrollDist=p[i.p]-_[i.p],t=t/f._caScrollDist*h),f&&f.seek(x),f?t:Math.round(t)},kb=/(webkit|moz|length|cssText|inset)/i,zg=function(t,e,n,i){if(t.parentNode!==e){var s=t.style,o,a;if(e===Oe){t._stOrig=s.cssText,a=Pi(t);for(o in a)!+o&&!kb.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=t._stOrig;Vt.core.getCache(t).uncache=1,e.appendChild(t)}},o_=function(t,e,n){var i=e,s=i;return function(o){var a=Math.round(t());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},Au=function(t,e,n){var i={};i[e.p]="+="+n,Vt.set(t,i)},kg=function(t,e){var n=wr(t,e),i="_scroll"+e.p2,s=function o(a,l,c,u,d){var h=o.tween,f=l.onComplete,g={};c=c||n();var x=o_(n,c,function(){h.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,h&&h.kill(),l[i]=a,l.inherit=!1,l.modifiers=g,g[i]=function(){return x(c+u*h.ratio+d*h.ratio*h.ratio)},l.onUpdate=function(){me.cache++,o.tween&&Er()},l.onComplete=function(){o.tween=0,f&&f.call(h)},h=o.tween=Vt.to(t,l),h};return t[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Mn(t,"wheel",n.wheelHandler),xe.isTouch&&Mn(t,"touchmove",n.wheelHandler),s},xe=(function(){function r(e,n){So||r.register(Vt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),ud(this),this.init(e,n)}var t=r.prototype;return t.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!Na){this.update=this.refresh=this.kill=or;return}n=Dg(xi(n)||Fa(n)||n.nodeType?{trigger:n}:n,bu);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,d=s.scrub,h=s.trigger,f=s.pin,g=s.pinSpacing,x=s.invalidateOnRefresh,p=s.anticipatePin,_=s.onScrubComplete,v=s.onSnapComplete,E=s.once,M=s.snap,A=s.pinReparent,w=s.pinSpacer,m=s.containerAnimation,b=s.fastScrollEnd,R=s.preventOverlaps,T=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Fn:pn,U=!d&&d!==0,N=Jn(n.scroller||_e),L=Vt.core.getCache(N),F=Rs(N),k=("pinType"in n?n.pinType:Tr(N,"pinType")||F&&"fixed")==="fixed",H=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],O=U&&n.toggleActions.split(" "),Z="markers"in n?n.markers:bu.markers,q=F?0:parseFloat(Pi(N)["border"+T.p2+Ao])||0,P=this,gt=n.onRefreshInit&&function(){return n.onRefreshInit(P)},Et=Pb(N,F,T),Jt=Ib(N,F),$=0,vt=0,Ct=0,It=wr(N,T),Mt,Gt,Pe,zt,jt,Xt,qt,Ae,fe,K,ue,Kt,le,re,ct,Ze,B,ve,ye,At,ot,he,Wt,Zt,C,S,G,ht,st,yt,St,W,tt,xt,Lt,I,Q,ut,_t;if(P._startClamp=P._endClamp=!1,P._dir=T,p*=45,P.scroller=N,P.scroll=m?m.time.bind(m):It,zt=It(),ts&&It.rec==null&&(It.rec=zt),P.vars=n,i=i||n.animation,"refreshPriority"in n&&(Wg=1,n.refreshPriority===-9999&&(Ha=P)),L.tweenScroll=L.tweenScroll||{top:kg(N,pn),left:kg(N,Fn)},P.tweenTo=Mt=L.tweenScroll[T.p],P.scrubDuration=function(lt){tt=Fa(lt)&&lt,tt?W?W.duration(lt):W=Vt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:tt,paused:!0,onComplete:function(){return _&&_(P)}}):(W&&W.progress(1).kill(),W=0)},i&&(i.vars.lazy=!1,i._initted&&!P.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),P.animation=i.pause(),i.scrollTrigger=P,P.scrubDuration(d),yt=0,l||(l=i.vars.id)),M&&((!ws(M)||M.push)&&(M={snapTo:M}),"scrollBehavior"in Oe.style&&Vt.set(F?[Oe,vi]:N,{scrollBehavior:"auto"}),me.forEach(function(lt){return zn(lt)&&lt.target===(F?ke.scrollingElement||vi:N)&&(lt.smooth=!1)}),Pe=zn(M.snapTo)?M.snapTo:M.snapTo==="labels"?Db(i):M.snapTo==="labelsDirectional"?Nb(i):M.directional!==!1?function(lt,ft){return Md(M.snapTo)(lt,Bn()-vt<500?0:ft.direction)}:Vt.utils.snap(M.snapTo),xt=M.duration||{min:.1,max:2},xt=ws(xt)?Ba(xt.min,xt.max):Ba(xt,xt),Lt=Vt.delayedCall(M.delay||tt/2||.1,function(){var lt=It(),ft=Bn()-vt<500,nt=Mt.tween;if((ft||Math.abs(P.getVelocity())<10)&&!nt&&!Fu&&$!==lt){var bt=(lt-Xt)/re,ce=i&&!U?i.totalProgress():bt,Qt=ft?0:(ce-St)/(Bn()-Da)*1e3||0,Be=Vt.utils.clamp(-bt,1-bt,yo(Qt/2)*Qt/.185),$e=bt+(M.inertia===!1?0:Be),De,de,Re=M,nn=Re.onStart,ze=Re.onInterrupt,j=Re.onComplete;if(De=Pe($e,P),Fa(De)||(De=$e),de=Math.max(0,Math.round(Xt+De*re)),lt<=qt&&lt>=Xt&&de!==lt){if(nt&&!nt._initted&&nt.data<=yo(de-lt))return;M.inertia===!1&&(Be=De-bt),Mt(de,{duration:xt(yo(Math.max(yo($e-ce),yo(De-ce))*.185/Qt/.05||0)),ease:M.ease||"power3",data:yo(de-lt),onInterrupt:function(){return Lt.restart(!0)&&ze&&vo(P,ze)},onComplete:function(){P.update(),$=It(),i&&!U&&(W?W.resetTo("totalProgress",De,i._tTime/i._tDur):i.progress(De)),yt=St=i&&!U?i.totalProgress():P.progress,v&&v(P),j&&vo(P,j)}},lt,Be*re,de-lt-Be*re),nn&&vo(P,nn,Mt.tween)}}else P.isActive&&$!==lt&&Lt.restart(!0)}).pause()),l&&(fd[l]=P),h=P.trigger=Jn(h||f!==!0&&f),_t=h&&h._gsap&&h._gsap.stRevert,_t&&(_t=_t(P)),f=f===!0?h:Jn(f),xi(a)&&(a={targets:h,className:a}),f&&(g===!1||g===Ri||(g=!g&&f.parentNode&&f.parentNode.style&&Pi(f.parentNode).display==="flex"?!1:mn),P.pin=f,Gt=Vt.core.getCache(f),Gt.spacer?ct=Gt.pinState:(w&&(w=Jn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Gt.spacerIsNative=!!w,w&&(Gt.spacerState=Tu(w))),Gt.spacer=ve=w||ke.createElement("div"),ve.classList.add("pin-spacer"),l&&ve.classList.add("pin-spacer-"+l),Gt.pinState=ct=Tu(f)),n.force3D!==!1&&Vt.set(f,{force3D:!0}),P.spacer=ve=Gt.spacer,st=Pi(f),Zt=st[g+T.os2],At=Vt.getProperty(f),ot=Vt.quickSetter(f,T.a,vn),od(f,ve,st),B=Tu(f)),Z){Kt=ws(Z)?Dg(Z,Ng):Ng,K=wu("scroller-start",l,N,T,Kt,0),ue=wu("scroller-end",l,N,T,Kt,0,K),ye=K["offset"+T.op.d2];var wt=Jn(Tr(N,"content")||N);Ae=this.markerStart=wu("start",l,wt,T,Kt,ye,0,m),fe=this.markerEnd=wu("end",l,wt,T,Kt,ye,0,m),m&&(ut=Vt.quickSetter([Ae,fe],T.a,vn)),!k&&!(Gi.length&&Tr(N,"fixedMarkers")===!0)&&(Lb(F?Oe:N),Vt.set([K,ue],{force3D:!0}),S=Vt.quickSetter(K,T.a,vn),ht=Vt.quickSetter(ue,T.a,vn))}if(m){var at=m.vars.onUpdate,mt=m.vars.onUpdateParams;m.eventCallback("onUpdate",function(){P.update(0,0,1),at&&at.apply(m,mt||[])})}if(P.previous=function(){return ge[ge.indexOf(P)-1]},P.next=function(){return ge[ge.indexOf(P)+1]},P.revert=function(lt,ft){if(!ft)return P.kill(!0);var nt=lt!==!1||!P.enabled,bt=On;nt!==P.isReverted&&(nt&&(I=Math.max(It(),P.scroll.rec||0),Ct=P.progress,Q=i&&i.progress()),Ae&&[Ae,fe,K,ue].forEach(function(ce){return ce.style.display=nt?"none":"block"}),nt&&(On=P,P.update(nt)),f&&(!A||!P.isActive)&&(nt?Ob(f,ve,ct):od(f,ve,Pi(f),C)),nt||P.update(nt),On=bt,P.isReverted=nt)},P.refresh=function(lt,ft,nt,bt){if(!((On||!P.enabled)&&!ft)){if(f&&lt&&Ii){Mn(r,"scrollEnd",e_);return}!Qn&&gt&&gt(P),On=P,Mt.tween&&!nt&&(Mt.tween.kill(),Mt.tween=0),W&&W.pause(),x&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(V){return V.vars.immediateRender&&V.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),P.isReverted||P.revert(!0,!0),P._subPinOffset=!1;var ce=Et(),Qt=Jt(),Be=m?m.duration():ar(N,T),$e=re<=.01||!re,De=0,de=bt||0,Re=ws(nt)?nt.end:n.end,nn=n.endTrigger||h,ze=ws(nt)?nt.start:n.start||(n.start===0||!h?0:f?"0 0":"0 100%"),j=P.pinnedContainer=n.pinnedContainer&&Jn(n.pinnedContainer,P),it=h&&Math.max(0,ge.indexOf(P))||0,Y=it,rt,pt,Rt,$t,Ft,Ht,te,Ie,ee,be,y,D,X;for(Z&&ws(nt)&&(D=Vt.getProperty(K,T.p),X=Vt.getProperty(ue,T.p));Y-- >0;)Ht=ge[Y],Ht.end||Ht.refresh(0,1)||(On=P),te=Ht.pin,te&&(te===h||te===f||te===j)&&!Ht.isReverted&&(be||(be=[]),be.unshift(Ht),Ht.revert(!0,!0)),Ht!==ge[Y]&&(it--,Y--);for(zn(ze)&&(ze=ze(P)),ze=Rg(ze,"start",P),Xt=Bg(ze,h,ce,T,It(),Ae,K,P,Qt,q,k,Be,m,P._startClamp&&"_startClamp")||(f?-.001:0),zn(Re)&&(Re=Re(P)),xi(Re)&&!Re.indexOf("+=")&&(~Re.indexOf(" ")?Re=(xi(ze)?ze.split(" ")[0]:"")+Re:(De=Cu(Re.substr(2),ce),Re=xi(ze)?ze:(m?Vt.utils.mapRange(0,m.duration(),m.scrollTrigger.start,m.scrollTrigger.end,Xt):Xt)+De,nn=h)),Re=Rg(Re,"end",P),qt=Math.max(Xt,Bg(Re||(nn?"100% 0":Be),nn,ce,T,It()+De,fe,ue,P,Qt,q,k,Be,m,P._endClamp&&"_endClamp"))||-.001,De=0,Y=it;Y--;)Ht=ge[Y]||{},te=Ht.pin,te&&Ht.start-Ht._pinPush<=Xt&&!m&&Ht.end>0&&(rt=Ht.end-(P._startClamp?Math.max(0,Ht.start):Ht.start),(te===h&&Ht.start-Ht._pinPush<Xt||te===j)&&isNaN(ze)&&(De+=rt*(1-Ht.progress)),te===f&&(de+=rt));if(Xt+=De,qt+=De,P._startClamp&&(P._startClamp+=De),P._endClamp&&!Qn&&(P._endClamp=qt||-.001,qt=Math.min(qt,ar(N,T))),re=qt-Xt||(Xt-=.01)&&.001,$e&&(Ct=Vt.utils.clamp(0,1,Vt.utils.normalize(Xt,qt,I))),P._pinPush=de,Ae&&De&&(rt={},rt[T.a]="+="+De,j&&(rt[T.p]="-="+It()),Vt.set([Ae,fe],rt)),f&&!(hd&&P.end>=ar(N,T)))rt=Pi(f),$t=T===pn,Rt=It(),he=parseFloat(At(T.a))+de,!Be&&qt>1&&(y=(F?ke.scrollingElement||vi:N).style,y={style:y,value:y["overflow"+T.a.toUpperCase()]},F&&Pi(Oe)["overflow"+T.a.toUpperCase()]!=="scroll"&&(y.style["overflow"+T.a.toUpperCase()]="scroll")),od(f,ve,rt),B=Tu(f),pt=Ar(f,!0),Ie=k&&wr(N,$t?Fn:pn)(),g?(C=[g+T.os2,re+de+vn],C.t=ve,Y=g===mn?Nu(f,T)+re+de:0,Y&&(C.push(T.d,Y+vn),ve.style.flexBasis!=="auto"&&(ve.style.flexBasis=Y+vn)),To(C),j&&ge.forEach(function(V){V.pin===j&&V.vars.pinSpacing!==!1&&(V._subPinOffset=!0)}),k&&It(I)):(Y=Nu(f,T),Y&&ve.style.flexBasis!=="auto"&&(ve.style.flexBasis=Y+vn)),k&&(Ft={top:pt.top+($t?Rt-Xt:Ie)+vn,left:pt.left+($t?Ie:Rt-Xt)+vn,boxSizing:"border-box",position:"fixed"},Ft[As]=Ft["max"+Ao]=Math.ceil(pt.width)+vn,Ft[Es]=Ft["max"+yd]=Math.ceil(pt.height)+vn,Ft[Ri]=Ft[Ri+Va]=Ft[Ri+za]=Ft[Ri+Ga]=Ft[Ri+ka]="0",Ft[mn]=rt[mn],Ft[mn+Va]=rt[mn+Va],Ft[mn+za]=rt[mn+za],Ft[mn+Ga]=rt[mn+Ga],Ft[mn+ka]=rt[mn+ka],Ze=zb(ct,Ft,A),Qn&&It(0)),i?(ee=i._initted,nd(1),i.render(i.duration(),!0,!0),Wt=At(T.a)-he+re+de,G=Math.abs(re-Wt)>1,k&&G&&Ze.splice(Ze.length-2,2),i.render(0,!0,!0),ee||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),nd(0)):Wt=re,y&&(y.value?y.style["overflow"+T.a.toUpperCase()]=y.value:y.style.removeProperty("overflow-"+T.a));else if(h&&It()&&!m)for(pt=h.parentNode;pt&&pt!==Oe;)pt._pinOffset&&(Xt-=pt._pinOffset,qt-=pt._pinOffset),pt=pt.parentNode;be&&be.forEach(function(V){return V.revert(!1,!0)}),P.start=Xt,P.end=qt,zt=jt=Qn?I:It(),!m&&!Qn&&!ts&&(zt<I&&It(I),P.scroll.rec=0),P.revert(!1,!0),vt=Bn(),Lt&&($=-1,Lt.restart(!0)),On=0,i&&U&&(i._initted||Q)&&i.progress()!==Q&&i.progress(Q||0,!0).render(i.time(),!0,!0),($e||Ct!==P.progress||m||x||i&&!i._initted)&&(i&&!U&&(i._initted||Ct||i.vars.immediateRender!==!1)&&i.totalProgress(m&&Xt<-.001&&!Ct?Vt.utils.normalize(Xt,qt,0):Ct,!0),P.progress=$e||(zt-Xt)/re===Ct?0:Ct),f&&g&&(ve._pinOffset=Math.round(P.progress*Wt)),W&&W.invalidate(),isNaN(D)||(D-=Vt.getProperty(K,T.p),X-=Vt.getProperty(ue,T.p),Au(K,T,D),Au(Ae,T,D-(bt||0)),Au(ue,T,X),Au(fe,T,X-(bt||0))),$e&&!Qn&&P.update(),u&&!Qn&&!le&&(le=!0,u(P),le=!1)}},P.getVelocity=function(){return(It()-jt)/(Bn()-Da)*1e3||0},P.endAnimation=function(){La(P.callbackAnimation),i&&(W?W.progress(1):i.paused()?U||La(i,P.direction<0,1):La(i,i.reversed()))},P.labelToScroll=function(lt){return i&&i.labels&&(Xt||P.refresh()||Xt)+i.labels[lt]/i.duration()*re||0},P.getTrailing=function(lt){var ft=ge.indexOf(P),nt=P.direction>0?ge.slice(0,ft).reverse():ge.slice(ft+1);return(xi(lt)?nt.filter(function(bt){return bt.vars.preventOverlaps===lt}):nt).filter(function(bt){return P.direction>0?bt.end<=Xt:bt.start>=qt})},P.update=function(lt,ft,nt){if(!(m&&!nt&&!lt)){var bt=Qn===!0?I:P.scroll(),ce=lt?0:(bt-Xt)/re,Qt=ce<0?0:ce>1?1:ce||0,Be=P.progress,$e,De,de,Re,nn,ze,j,it;if(ft&&(jt=zt,zt=m?It():bt,M&&(St=yt,yt=i&&!U?i.totalProgress():Qt)),p&&f&&!On&&!vu&&Ii&&(!Qt&&Xt<bt+(bt-jt)/(Bn()-Da)*p?Qt=1e-4:Qt===1&&qt>bt+(bt-jt)/(Bn()-Da)*p&&(Qt=.9999)),Qt!==Be&&P.enabled){if($e=P.isActive=!!Qt&&Qt<1,De=!!Be&&Be<1,ze=$e!==De,nn=ze||!!Qt!=!!Be,P.direction=Qt>Be?1:-1,P.progress=Qt,nn&&!On&&(de=Qt&&!Be?0:Qt===1?1:Be===1?2:3,U&&(Re=!ze&&O[de+1]!=="none"&&O[de+1]||O[de],it=i&&(Re==="complete"||Re==="reset"||Re in i))),R&&(ze||it)&&(it||d||!i)&&(zn(R)?R(P):P.getTrailing(R).forEach(function(Rt){return Rt.endAnimation()})),U||(W&&!On&&!vu?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",Qt,i._tTime/i._tDur):(W.vars.totalProgress=Qt,W.invalidate().restart())):i&&i.totalProgress(Qt,!!(On&&(vt||lt)))),f){if(lt&&g&&(ve.style[g+T.os2]=Zt),!k)ot(Ua(he+Wt*Qt));else if(nn){if(j=!lt&&Qt>Be&&qt+1>bt&&bt+1>=ar(N,T),A)if(!lt&&($e||j)){var Y=Ar(f,!0),rt=bt-Xt;zg(f,Oe,Y.top+(T===pn?rt:0)+vn,Y.left+(T===pn?0:rt)+vn)}else zg(f,ve);To($e||j?Ze:B),G&&Qt<1&&$e||ot(he+(Qt===1&&!j?Wt:0))}}M&&!Mt.tween&&!On&&!vu&&Lt.restart(!0),a&&(ze||E&&Qt&&(Qt<1||!id))&&Wa(a.targets).forEach(function(Rt){return Rt.classList[$e||E?"add":"remove"](a.className)}),o&&!U&&!lt&&o(P),nn&&!On?(U&&(it&&(Re==="complete"?i.pause().totalProgress(1):Re==="reset"?i.restart(!0).pause():Re==="restart"?i.restart(!0):i[Re]()),o&&o(P)),(ze||!id)&&(c&&ze&&vo(P,c),H[de]&&vo(P,H[de]),E&&(Qt===1?P.kill(!1,1):H[de]=0),ze||(de=Qt===1?1:3,H[de]&&vo(P,H[de]))),b&&!$e&&Math.abs(P.getVelocity())>(Fa(b)?b:2500)&&(La(P.callbackAnimation),W?W.progress(1):La(i,Re==="reverse"?1:!Qt,1))):U&&o&&!On&&o(P)}if(ht){var pt=m?bt/m.duration()*(m._caScrollDist||0):bt;S(pt+(K._isFlipped?1:0)),ht(pt)}ut&&ut(-bt/m.duration()*(m._caScrollDist||0))}},P.enable=function(lt,ft){P.enabled||(P.enabled=!0,Mn(N,"resize",Oa),F||Mn(N,"scroll",Mo),gt&&Mn(r,"refreshInit",gt),lt!==!1&&(P.progress=Ct=0,zt=jt=$=It()),ft!==!1&&P.refresh())},P.getTween=function(lt){return lt&&Mt?Mt.tween:W},P.setPositions=function(lt,ft,nt,bt){if(m){var ce=m.scrollTrigger,Qt=m.duration(),Be=ce.end-ce.start;lt=ce.start+Be*lt/Qt,ft=ce.start+Be*ft/Qt}P.refresh(!1,!1,{start:Pg(lt,nt&&!!P._startClamp),end:Pg(ft,nt&&!!P._endClamp)},bt),P.update()},P.adjustPinSpacing=function(lt){if(C&&lt){var ft=C.indexOf(T.d)+1;C[ft]=parseFloat(C[ft])+lt+vn,C[1]=parseFloat(C[1])+lt+vn,To(C)}},P.disable=function(lt,ft){if(lt!==!1&&P.revert(!0,!0),P.enabled&&(P.enabled=P.isActive=!1,ft||W&&W.pause(),I=0,Gt&&(Gt.uncache=1),gt&&yn(r,"refreshInit",gt),Lt&&(Lt.pause(),Mt.tween&&Mt.tween.kill()&&(Mt.tween=0)),!F)){for(var nt=ge.length;nt--;)if(ge[nt].scroller===N&&ge[nt]!==P)return;yn(N,"resize",Oa),F||yn(N,"scroll",Mo)}},P.kill=function(lt,ft){P.disable(lt,ft),W&&!ft&&W.kill(),l&&delete fd[l];var nt=ge.indexOf(P);nt>=0&&ge.splice(nt,1),nt===Kn&&Pu>0&&Kn--,nt=0,ge.forEach(function(bt){return bt.scroller===P.scroller&&(nt=1)}),nt||Qn||ts||(P.scroll.rec=0),i&&(i.scrollTrigger=null,lt&&i.revert({kill:!1}),ft||i.kill()),Ae&&[Ae,fe,K,ue].forEach(function(bt){return bt.parentNode&&bt.parentNode.removeChild(bt)}),Ha===P&&(Ha=0),f&&(Gt&&(Gt.uncache=1),nt=0,ge.forEach(function(bt){return bt.pin===f&&nt++}),nt||(Gt.spacer=0)),n.onKill&&n.onKill(P)},ge.push(P),P.enable(!1,!1),_t&&_t(P),i&&i.add&&!re){var et=P.update;P.update=function(){P.update=et,me.cache++,Xt||qt||P.refresh()},Vt.delayedCall(.01,P.update),re=.01,Xt=qt=0}else P.refresh();f&&Fb()},r.register=function(n){return So||(Vt=n||Jg(),Zg()&&window.document&&r.enable(),So=Na),So},r.defaults=function(n){if(n)for(var i in n)bu[i]=n[i];return bu},r.disable=function(n,i){Na=0,ge.forEach(function(o){return o[i?"kill":"disable"](n)}),yn(_e,"wheel",Mo),yn(ke,"scroll",Mo),clearInterval(xu),yn(ke,"touchcancel",or),yn(Oe,"touchstart",or),Mu(yn,ke,"pointerdown,touchstart,mousedown",Ig),Mu(yn,ke,"pointerup,touchend,mouseup",Lg),Du.kill(),yu(yn);for(var s=0;s<me.length;s+=3)Su(yn,me[s],me[s+1]),Su(yn,me[s],me[s+2])},r.enable=function(){if(_e=window,ke=document,vi=ke.documentElement,Oe=ke.body,Vt){if(Wa=Vt.utils.toArray,Ba=Vt.utils.clamp,ud=Vt.core.context||or,nd=Vt.core.suppressOverwrites||or,gd=_e.history.scrollRestoration||"auto",dd=_e.pageYOffset||0,Vt.core.globals("ScrollTrigger",r),Oe){Na=1,wo=document.createElement("div"),wo.style.height="100vh",wo.style.position="absolute",s_(),Rb(),ln.register(Vt),r.isTouch=ln.isTouch,jr=ln.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),cd=ln.isTouch===1,Mn(_e,"wheel",Mo),md=[_e,ke,vi,Oe],Vt.matchMedia?(r.matchMedia=function(u){var d=Vt.matchMedia(),h;for(h in u)d.add(h,u[h]);return d},Vt.addEventListener("matchMediaInit",function(){i_(),Sd()}),Vt.addEventListener("matchMediaRevert",function(){return n_()}),Vt.addEventListener("matchMedia",function(){Ts(0,1),Is("matchMedia")}),Vt.matchMedia().add("(orientation: portrait)",function(){return sd(),sd})):console.warn("Requires GSAP 3.11.0 or later"),sd(),Mn(ke,"scroll",Mo);var n=Oe.hasAttribute("style"),i=Oe.style,s=i.borderTopStyle,o=Vt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Ar(Oe),pn.m=Math.round(a.top+pn.sc())||0,Fn.m=Math.round(a.left+Fn.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Oe.setAttribute("style",""),Oe.removeAttribute("style")),xu=setInterval(Ug,250),Vt.delayedCall(.5,function(){return vu=0}),Mn(ke,"touchcancel",or),Mn(Oe,"touchstart",or),Mu(Mn,ke,"pointerdown,touchstart,mousedown",Ig),Mu(Mn,ke,"pointerup,touchend,mouseup",Lg),ld=Vt.utils.checkPrefix("transform"),Iu.push(ld),So=Bn(),Du=Vt.delayedCall(.2,Ts).pause(),bo=[ke,"visibilitychange",function(){var u=_e.innerWidth,d=_e.innerHeight;ke.hidden?(Eg=u,Cg=d):(Eg!==u||Cg!==d)&&Oa()},ke,"DOMContentLoaded",Ts,_e,"load",Ts,_e,"resize",Oa],yu(Mn),ge.forEach(function(u){return u.enable(0,1)}),l=0;l<me.length;l+=3)Su(yn,me[l],me[l+1]),Su(yn,me[l],me[l+2])}else if(ke){var c=function u(){r.enable(),ke.removeEventListener("DOMContentLoaded",u)};ke.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(id=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(xu)||(xu=i)&&setInterval(Ug,i),"ignoreMobileResize"in n&&(cd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(yu(yn)||yu(Mn,n.autoRefreshEvents||"none"),Xg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Jn(n),o=me.indexOf(s),a=Rs(s);~o&&me.splice(o,a?6:2),i&&(a?Gi.unshift(_e,i,Oe,i,vi,i):Gi.unshift(s,i))},r.clearMatchMedia=function(n){ge.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(xi(n)?Jn(n):n).getBoundingClientRect(),a=o[s?As:Es]*i||0;return s?o.right-a>0&&o.left+a<_e.innerWidth:o.bottom-a>0&&o.top+a<_e.innerHeight},r.positionInViewport=function(n,i,s){xi(n)&&(n=Jn(n));var o=n.getBoundingClientRect(),a=o[s?As:Es],l=i==null?a/2:i in Uu?Uu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/_e.innerWidth:(o.top+l)/_e.innerHeight},r.killAll=function(n){if(ge.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=Ps.killAll||[];Ps={},i.forEach(function(s){return s()})}},r})();xe.version="3.15.1";xe.saveStyles=function(r){return r?Wa(r).forEach(function(t){if(t&&t.style){var e=_i.indexOf(t);e>=0&&_i.splice(e,5),_i.push(t,t.style.cssText,t.getBBox&&t.getAttribute("transform"),Vt.core.getCache(t),ud())}}):_i};xe.revert=function(r,t){return Sd(!r,t)};xe.create=function(r,t){return new xe(r,t)};xe.refresh=function(r){return r?Oa(!0):(So||xe.register())&&Ts(!0)};xe.update=function(r){return++me.cache&&Er(r===!0?2:0)};xe.clearScrollMemory=r_;xe.maxScroll=function(r,t){return ar(r,t?Fn:pn)};xe.getScrollFunc=function(r,t){return wr(Jn(r),t?Fn:pn)};xe.getById=function(r){return fd[r]};xe.getAll=function(){return ge.filter(function(r){return r.vars.id!=="ScrollSmoother"})};xe.isScrolling=function(){return!!Ii};xe.snapDirectional=Md;xe.addEventListener=function(r,t){var e=Ps[r]||(Ps[r]=[]);~e.indexOf(t)||e.push(t)};xe.removeEventListener=function(r,t){var e=Ps[r],n=e&&e.indexOf(t);n>=0&&e.splice(n,1)};xe.batch=function(r,t){var e=[],n={},i=t.interval||.016,s=t.batchMax||1e9,o=function(c,u){var d=[],h=[],f=Vt.delayedCall(i,function(){u(d,h),d=[],h=[]}).pause();return function(g){d.length||f.restart(!0),d.push(g.trigger),h.push(g),s<=d.length&&f.progress(1)}},a;for(a in t)n[a]=a.substr(0,2)==="on"&&zn(t[a])&&a!=="onRefreshInit"?o(a,t[a]):t[a];return zn(s)&&(s=s(),Mn(xe,"refresh",function(){return s=t.batchMax()})),Wa(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,e.push(xe.create(c))}),e};var Vg=function(t,e,n,i){return e>i?t(i):e<0&&t(0),n>i?(i-e)/(n-e):n<0?e/(e-n):1},ad=function r(t,e){e===!0?t.style.removeProperty("touch-action"):t.style.touchAction=e===!0?"auto":e?"pan-"+e+(ln.isTouch?" pinch-zoom":""):"none",t===vi&&r(Oe,e)},Eu={auto:1,scroll:1},Vb=function(t){var e=t.event,n=t.target,i=t.axis,s=(e.changedTouches?e.changedTouches[0]:e).target,o=s._gsap||Vt.core.getCache(s),a=Bn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Oe&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Eu[(l=Pi(s)).overflowY]||Eu[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Rs(s)&&(Eu[(l=Pi(s)).overflowY]||Eu[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(e.stopPropagation(),e._gsapAllow=!0)},a_=function(t,e,n,i){return ln.create({target:t,capture:!0,debounce:!1,lockAxis:!0,type:e,onWheel:i=i&&Vb,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Mn(ke,ln.eventTypes[0],Hg,!1,!0)},onDisable:function(){return yn(ke,ln.eventTypes[0],Hg,!0)}})},Gb=/(input|label|select|textarea)/i,Gg,Hg=function(t){var e=Gb.test(t.target.tagName);(e||Gg)&&(t._gsapAllow=!0,Gg=e)},Hb=function(t){ws(t)||(t={}),t.preventDefault=t.isNormalizer=t.allowClicks=!0,t.type||(t.type="wheel,touch"),t.debounce=!!t.debounce,t.id=t.id||"normalizer";var e=t,n=e.normalizeScrollX,i=e.momentum,s=e.allowNestedScroll,o=e.onRelease,a,l,c=Jn(t.target)||vi,u=Vt.core.globals().ScrollSmoother,d=u&&u.get(),h=jr&&(t.content&&Jn(t.content)||d&&t.content!==!1&&!d.smooth()&&d.content()),f=wr(c,pn),g=wr(c,Fn),x=1,p=(ln.isTouch&&_e.visualViewport?_e.visualViewport.scale*_e.visualViewport.width:_e.outerWidth)/_e.innerWidth,_=0,v=zn(i)?function(){return i(a)}:function(){return i||2.8},E,M,A=a_(c,t.type,!0,s),w=function(){return M=!1},m=or,b=or,R=function(){l=ar(c,pn),b=Ba(jr?1:0,l),n&&(m=Ba(0,ar(c,Fn))),E=Cs},T=function(){h._gsap.y=Ua(parseFloat(h._gsap.y)+f.offset)+"px",h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(h._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},U=function(){if(M){requestAnimationFrame(w);var Z=Ua(a.deltaY/2),q=b(f.v-Z);if(h&&q!==f.v+f.offset){f.offset=q-f.v;var P=Ua((parseFloat(h&&h._gsap.y)||0)-f.offset);h.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+P+", 0, 1)",h._gsap.y=P+"px",f.cacheID=me.cache,Er()}return!0}f.offset&&T(),M=!0},N,L,F,k,H=function(){R(),N.isActive()&&N.vars.scrollY>l&&(f()>l?N.progress(1)&&f(l):N.resetTo("scrollY",l))};return h&&Vt.set(h,{y:"+=0"}),t.ignoreCheck=function(O){return jr&&O.type==="touchmove"&&U(O)||x>1.05&&O.type!=="touchstart"||a.isGesturing||O.touches&&O.touches.length>1},t.onPress=function(){M=!1;var O=x;x=Ua((_e.visualViewport&&_e.visualViewport.scale||1)/p),N.pause(),O!==x&&ad(c,x>1.01?!0:n?!1:"x"),L=g(),F=f(),R(),E=Cs},t.onRelease=t.onGestureStart=function(O,Z){if(f.offset&&T(),!Z)k.restart(!0);else{me.cache++;var q=v(),P,gt;n&&(P=g(),gt=P+q*.05*-O.velocityX/.227,q*=Vg(g,P,gt,ar(c,Fn)),N.vars.scrollX=m(gt)),P=f(),gt=P+q*.05*-O.velocityY/.227,q*=Vg(f,P,gt,ar(c,pn)),N.vars.scrollY=b(gt),N.invalidate().duration(q).play(.01),(jr&&N.vars.scrollY>=l||P>=l-1)&&Vt.to({},{onUpdate:H,duration:q})}o&&o(O)},t.onWheel=function(){N._ts&&N.pause(),Bn()-_>1e3&&(E=0,_=Bn())},t.onChange=function(O,Z,q,P,gt){if(Cs!==E&&R(),Z&&n&&g(m(P[2]===Z?L+(O.startX-O.x):g()+Z-P[1])),q){f.offset&&T();var Et=gt[2]===q,Jt=Et?F+O.startY-O.y:f()+q-gt[1],$=b(Jt);Et&&Jt!==$&&(F+=$-Jt),f($)}(q||Z)&&Er()},t.onEnable=function(){ad(c,n?!1:"x"),xe.addEventListener("refresh",H),Mn(_e,"resize",H),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=g.smooth=!1),A.enable()},t.onDisable=function(){ad(c,!0),yn(_e,"resize",H),xe.removeEventListener("refresh",H),A.kill()},t.lockAxis=t.lockAxis!==!1,a=new ln(t),a.iOS=jr,jr&&!f()&&f(1),jr&&Vt.ticker.add(or),k=a._dc,N=Vt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:o_(f,f(),function(){return N.pause()})},onUpdate:Er,onComplete:k.vars.onComplete}),a};xe.sort=function(r){if(zn(r))return ge.sort(r);var t=_e.pageYOffset||0;return xe.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+_e.innerHeight}),ge.sort(r||function(e,n){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};xe.observe=function(r){return new ln(r)};xe.normalizeScroll=function(r){if(typeof r=="undefined")return $n;if(r===!0&&$n)return $n.enable();if(r===!1){$n&&$n.kill(),$n=r;return}var t=r instanceof ln?r:Hb(r);return $n&&$n.target===t.target&&$n.kill(),Rs(t.target)&&($n=t),t};xe.core={_getVelocityProp:_u,_inputObserver:a_,_scrollers:me,_proxies:Gi,bridge:{ss:function(){Ii||Is("scrollStart"),Ii=Bn()},ref:function(){return On}}};Jg()&&Vt.registerPlugin(xe);var bd=72,wd=48,Wb=365;function l_({parent:r,TA:t,TB:e,own:n,mesh:i,rect:s,add:o,weak:a,apps:l,redraw:c}){let u=new ti;r.add(u),u.scale.setScalar(.205),u.position.set(0,.6,0);let d={ta:t,tb:e,cam:{value:new J},t:{value:0},t2:{value:0},off:{value:0},rise:{value:0}},h=77,f=()=>(h=h*16807%2147483647)/2147483647,g=`uniform vec3 ta,tb,cam;uniform float rise;vec3 mist(vec3 c,vec3 w){return mix(vec3(.02,.04,.06),c,exp(-max(0.,length(w-cam)-60.)*.006));}
 float hash(vec3 p){p=fract(p*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}`,x=i(s(bd+2,wd+2),new hn({uniforms:d,side:An,vertexShader:"varying vec3 w;void main(){w=vec3(position.x,0.,-position.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}",fragmentShader:g+`varying vec3 w;float ln(float d,float k){float f=fwidth(d);return smoothstep(k+f,k-f*.2,abs(d))*clamp(k*2.4/max(f,.0001),0.,1.);}
  void main(){vec2 p=w.xz;float R=rise*62.-4.,ed=length(p)-R;if(ed>0.)discard;vec2 g=(fract(p/6.+.5)-.5)*6.;float rd=min(abs(g.x),abs(g.y)),e=smoothstep(1.05,.95,rd);vec3 c=mix(vec3(.03,.042,.062),vec3(.012,.017,.028),e);
  float curb=ln(rd-1.,.035),dash=ln(g.x,.03)*step(.5,fract(p.y*.8))*step(1.,abs(g.y))+ln(g.y,.03)*step(.5,fract(p.x*.8))*step(1.,abs(g.x));vec3 L=mix(ta,tb,step(abs(g.y),abs(g.x)));
  c+=L*curb*.75+vec3(.5,.6,.7)*dash*.35+L*(exp(-rd*rd*2.2)*.2+exp(-rd*rd*14.)*.16);vec2 b=vec2(${bd/2+1}.,${wd/2+1}.)-abs(p);c+=ta*smoothstep(.3,.0,min(b.x,b.y))*.8;c+=ta*exp(ed*.5)*1.4*step(rise,.98);gl_FragColor=vec4(mist(c,w),1.);}`}),u),p=new Ur(1,1,1);p.translate(0,.5,0);let _=new Ks;_.index=p.index,_.setAttribute("position",p.attributes.position),_.setAttribute("normal",p.attributes.normal);let v=l.map(([R,T,U,N],L)=>[U,N,3.4,3.4,T*5.2,L?2:1]);for(let R=0;R<12;R++)for(let T=0;T<8;T++){let U=-33+R*6,N=-21+T*6;if(l.some(H=>H[2]===U&&H[3]===N))continue;let L=Math.exp(-(U*U/520+N*N/260)),F=N>-3&&Math.abs(U+9)<4?.45:1,k=()=>(1.1+f()*2.4+L*f()*5.5)*F;if(f()<.12)v.push([U,N,3.4,3.4,k()*1.25,0]);else for(let H of[-.98,.98])for(let O of[-.98,.98])v.push([U+H,N+O,1.45+f()*.4,1.45+f()*.4,k(),0])}for(;v.length>Wb;)v.splice(l.length+(f()*(v.length-l.length)|0),1);v.sort((R,T)=>T[1]-R[1]);let E=[],M=[];for(let R of v)E.push(R[0],R[1],R[2],R[3]),M.push(R[4],R[5],f());_.setAttribute("P",new Nr(new Float32Array(E),4)),_.setAttribute("Z",new Nr(new Float32Array(M),3)),_.instanceCount=v.length;let A=i(_,new hn({uniforms:d,vertexShader:"attribute vec4 P;attribute vec3 Z;uniform float rise;varying vec3 w,l;varying vec2 q;varying float h,id,sd;void main(){float R=clamp(rise*2.-length(P.xy)*.02-Z.z*.12,0.,1.);R=1.-pow(1.-R,3.);h=Z.x*R;w=vec3(P.x+position.x*P.z,position.y*h+.01,P.y+position.z*P.w);if(R<.01)w.y=-2.;l=normal;q=abs(normal.x)>.5?vec2(position.z*P.w,w.y):abs(normal.y)>.5?position.xz:vec2(position.x*P.z,w.y);id=Z.y;sd=Z.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}",fragmentShader:g+`uniform float off,t;varying vec3 w,l;varying vec2 q;varying float h,id,sd;void main(){vec3 C=mix(ta,tb,sd);float ap=step(.5,id),me=ap*step(id,1.5),dead=me*smoothstep(h*(1.-off)*1.05,h*(1.-off)*1.05+.4,w.y+.4)*step(.001,off);vec3 c;
  if(l.y>.5){vec2 e=abs(q)*2.;float m=max(e.x,e.y);c=mix(vec3(.035,.05,.075),C*.32,.35)+C*smoothstep(.86,.97,m)*(.45+ap*.9);c=mix(c,vec3(.55,.09,.14)*(.35+smoothstep(.8,.95,m)*1.6),dead);}
  else{vec2 u=q/vec2(.3,.36),f=fwidth(u),i=floor(u),v=abs(fract(u)-.5);float far=smoothstep(.35,1.1,max(f.x,f.y)),n=hash(vec3(i+37.,floor(sd*997.)+l.x*3.+l.z*7.)),on=step(.52-ap*.2,n),win=smoothstep(.36+f.x,.36-f.x,v.x)*smoothstep(.33+f.y,.33-f.y,v.y);
   vec3 lamp=mix(mix(vec3(1.,.86,.66),C*1.15,clamp(step(.72,n)+ap,0.,1.)),vec3(1.),.12),lit=lamp*mix(on*win*(.45+n*.7)*(.75+.25*sin(t*(.5+n*2.)+n*40.))*(.72+.4*fract(u.y)),.34+ap*.14,far);
   float side=.7+.3*abs(l.z);vec3 wall=mix(vec3(.022,.032,.05),vec3(.05,.07,.105),clamp(w.y/12.,0.,1.))*side;c=wall+lit*1.05+C*exp(-w.y*1.5)*.2+C*smoothstep(h-.13,h-.03,w.y)*(.5+ap);
   vec3 no=wall*.6+vec3(.9,.12,.2)*(smoothstep(h-.2,h-.04,w.y)*.95+.06+on*win*.05*(1.-far));c=mix(c,no,dead);}
  gl_FragColor=vec4(mist(c,w),1.);}`}),u);A.renderOrder=-3,x.renderOrder=-2;let w;{let R=a?380:900,T=new Ks;T.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),T.setAttribute("position",new Hn(new Float32Array([-1,0,-1,1,0,-1,1,0,1,-1,0,1,0,-1,-1,0,1,-1,0,1,1,0,-1,1]),3));let U=[],N=[];for(let L=0;L<R;L++){let F=L<R*.11,k=F?L%2:f()<.45?0:1,H=F?k?L%4<2?-12:-6:L%4<2?-6:0:(f()*(k?13:9)|0)*6-(k?36:24);U.push(H,k,f(),.55+f()*.7),N.push(f()<.5?-1:1,F?1:0,f())}T.setAttribute("s",new Nr(new Float32Array(U),4)),T.setAttribute("o",new Nr(new Float32Array(N),3)),T.instanceCount=R,w=T,i(T,new hn({...n,transparent:!0,depthWrite:!1,side:An,uniforms:d,vertexShader:`attribute vec4 s;attribute vec3 o;uniform float t,t2,off,rise;varying vec2 v;varying float k,d,a;void main(){float L=s.y>.5?${wd}.:${bd}.,T=o.y>.5?t2:t,x=(fract(s.z+T*s.w*o.x*3.4/L)-.5)*L;vec3 b=s.y>.5?vec3(s.x,0.,x):vec3(x,0.,s.x);float z0=-(modelViewMatrix*vec4(b,1.)).z*4.9,ln=.62*(.6+o.z*.7),wd=.085+.03*o.z+z0*.0011;vec3 p=position;float along=x+p.z*ln,side=s.x+o.x*(.3+.36*step(.5,fract(o.z*7.)))+p.x*wd,y=.13+p.y*wd;vec3 w=s.y>.5?vec3(side,y,along):vec3(along,y,side);v=vec2(p.x+p.y,p.z*o.x);k=step(0.,o.x);d=o.y*off;a=smoothstep(.0,.03,.5-abs(x/L))*smoothstep(.5,1.,rise);gl_Position=projectionMatrix*modelViewMatrix*vec4(w,1.);}`,fragmentShader:"uniform vec3 ta,tb;varying vec2 v;varying float k,d,a;void main(){float f=.5+.5*v.y,e=(1.-v.x*v.x)*smoothstep(0.,1.,f)*smoothstep(1.,.93,f);vec3 c=mix(mix(tb,ta,k),vec3(1.,.18,.26),d);c+=pow(f,7.)*.8*(1.-d);gl_FragColor=vec4(c*e*a*1.3,0.);}"}),u)}let m=l.map(([R,T,U,N],L)=>{let F=T*5.2,k=o(s(1,1),{o:{value:0},c:{value:0}},"varying vec2 v;void main(){v=uv;vec4 q=modelViewMatrix*vec4(0.,position.y,0.,1.);q.x+=position.x*.55;gl_Position=projectionMatrix*q;}","uniform vec3 ta;uniform float o,c;varying vec2 v;void main(){float x=abs(v.x-.5)*2.,g=exp(-x*x*9.)*.4+exp(-x*x*160.);gl_FragColor=vec4(mix(ta,vec3(1.,.16,.25),c)*g*pow(1.-v.y,1.6)*o,0.);}",u);k.visible=!0,k.scale.y=26,k.position.set(U,F+13,N);let H=document.createElement("canvas");H.width=512,H.height=192;let O=new Yo(H),Z=()=>{let P=H.getContext("2d");P.clearRect(0,0,512,192),P.textAlign="center",P.shadowColor="#04070c",P.shadowBlur=16,P.fillStyle="#fff",P.font="700 "+(R.length>13?46:58)+"px SP,Segoe UI,sans-serif",P.fillText(R,256,72),P.fillStyle="#bfe6f3",P.font="400 50px SP,Segoe UI,sans-serif",P.fillText(T.toFixed(2)+" GB",256,140),O.needsUpdate=!0,c()};Z(),Promise.all([document.fonts.load("700 58px SP","A"),document.fonts.load("400 50px SP","A")]).then(Z,()=>{});let q=i(s(1,1),new hn({...n,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{m:{value:O},o:{value:0},k:{value:1}},vertexShader:"uniform float k;varying vec2 v;void main(){v=uv;vec4 q=modelViewMatrix*vec4(0.,0.,0.,1.);q.xy+=(position.xy+vec2(0.,.42))*vec2(.128,.048)*k*-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"uniform sampler2D m;uniform float o;varying vec2 v;void main(){gl_FragColor=texture2D(m,v)*o;}"}),u);return q.position.set(U,F+.6,N),q.renderOrder=3,{b:k,s:q}}),b;return{group:u,light(){w.instanceCount=Math.min(w.instanceCount,220)},update(R,T,U,N){u.visible=U.rise>.01,u.visible&&(d.rise.value=U.rise,d.off.value=U.off,d.t.value=R,U.off>.4?b!=null||(b=R):b=void 0,d.t2.value=b!=null?b:R,u.updateWorldMatrix(!0,!1),d.cam.value.copy(T.position),u.worldToLocal(d.cam.value),m.forEach(({b:L,s:F},k)=>{let H=U.sign*(k?1-U.near:1);L.material.uniforms.o.value=H*.8,L.material.uniforms.c.value=k?0:U.off,L.visible=H>.01,F.visible=H>.01&&(N||k!==2),F.material.uniforms.o.value=H,F.material.uniforms.k.value=N?1:.7}))}}}Ca.registerPlugin(xe);Me.enabled=!1;var Bu=window.DATA,{map:Co,pos:c_}=Bu,Td=Bu.l==="ar",Ve=Td?-1:1,Ad=new URLSearchParams(location.search),Po=document.documentElement,Eo=matchMedia("(prefers-reduced-motion: reduce)").matches,Ro=r=>document.querySelector(r),qa=r=>[...document.querySelectorAll(r)],Sn,u_;try{let r=document.createElement("canvas").getContext("webgl2");if(!r||Ad.has("flat"))throw 0;(u_=r.getExtension("WEBGL_lose_context"))==null||u_.loseContext(),Sn=new Xc({canvas:Ro("#c"),alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"})}catch(r){Ou()}var h_=Ro("#up"),f_=()=>h_.classList.toggle("see",scrollY>innerHeight*.8);addEventListener("scroll",f_,{passive:!0});f_();h_.addEventListener("click",()=>{Po.classList.add("jump"),setTimeout(()=>{scrollTo({top:0,behavior:"instant"}),setTimeout(()=>Po.classList.remove("jump"),350)},Eo?0:260)});if(Sn)try{Xb()}catch(r){console.error(r),Ou()}function Ou(){if(Po.classList.contains("flat"))return;Po.classList.remove("on"),Po.classList.add("flat");let r=(n,i)=>{let s=Co[n],o=i/s.u[2],a=2048*o,l=document.createElement("div");return l.style.cssText=`width:${i}px;height:${s.u[3]*o}px;border-radius:${n==="card"||n==="widget"?22:12}px;background:url(${Bu[s.a]}) ${-s.u[0]*o}px ${-s.u[1]*o}px/${a}px ${a}px;margin:auto`,l},t=Math.min(innerWidth-40,640),e=qa(".beat");["w_dash","up","procs","","menu","card","h2","note","","sp","spd0","widget","w_cv",""].forEach((n,i)=>{Co[n]&&e[i].append(r(n,Math.min(t,{widget:370,card:460,menu:300,note:460,spd0:300}[n]||640)))})}function Xb(){let r=Ad.has("weak")||(navigator.deviceMemory||8)<=3||(navigator.hardwareConcurrency||8)<=4;Sn.outputColorSpace=os,Sn.setClearColor(0,0);let t=matchMedia("(pointer:coarse)").matches&&Math.min(window.screen.width,window.screen.height)<600,e=new Go,n=new Gn(30,1,1,400),i={dirty:!0,idle:!r&&!Eo,scale:1,min:t?.5:.6,base:1,time:0},s={value:new Se("#5ccbea")},o={value:new Se("#6f7fe8")},a={blending:tc,blendSrc:ec,blendDst:ta},l={},c=3;for(let j of["A","B","C"]){let it=new Image;it.onerror=()=>{Sn.setAnimationLoop(null),Ou()},it.onload=()=>{let rt=it;(navigator.deviceMemory||8)<=2&&(rt=document.createElement("canvas"),rt.width=rt.height=1024,rt.getContext("2d").drawImage(it,0,0,1024,1024));let pt=l[j];if(pt.image=rt,pt.needsUpdate=!0,!--c)try{ze()}catch(Rt){console.error(Rt),Sn.setAnimationLoop(null),Ou()}};let Y=l[j]=new Tn;Y.flipY=!1,Y.minFilter=gr,Y.magFilter=wn,Y.anisotropy=r?2:Math.min(8,Sn.capabilities.getMaxAnisotropy()),it.src=Bu[j]}let u=(j,it,Y)=>{let rt=new wi(j,it);return rt.frustumCulled=!1,Y&&Y.add(rt),rt},d=(j,it)=>{let Y=new Oi;for(let rt in j)Y.setAttribute(rt,new Hn(new Float32Array(j[rt][0]),j[rt][1]));return it&&Y.setIndex(it),Y},h=(j,it,Y,rt=8)=>{let pt=[];for(let Rt=0;Rt<4;Rt++){let $t=(Rt===0||Rt===3?1:-1)*(j/2-Y),Ft=(Rt<2?1:-1)*(it/2-Y);for(let Ht=0;Ht<rt;Ht++){let te=(Rt+Ht/(rt-1))*Math.PI/2;pt.push([$t,Ft,Math.cos(te),Math.sin(te)])}}return pt},f=j=>new hn({premultipliedAlpha:!0,uniforms:{t:{value:l[j]},o:{value:1},l:{value:1},ta:s,tb:o},vertexShader:"attribute float a;varying vec2 v;varying float s;varying vec3 e,m;void main(){v=uv;s=a;vec4 p=modelViewMatrix*vec4(position,1.);m=normalize(mat3(modelViewMatrix)*vec3(0.,0.,1.));e=p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform sampler2D t;uniform float o,l;uniform vec3 ta,tb;varying vec2 v;varying float s;varying vec3 e,m;void main(){vec3 c;if(s<.5){c=texture2D(t,v).rgb*l;vec3 r=reflect(normalize(e),m);float g=r.x*.9+r.y*1.1,h=smoothstep(.05,.35,g)*smoothstep(.75,.4,g);c+=h*.05*l;}else{float k=s-1.;c=mix(tb*.35,ta*1.15+.12,k*k);c*=.35+.65*l;}gl_FragColor=vec4(c,1.)*o;}"});function g(j,it,Y,rt,pt){let Rt=[],$t=[],Ft=[],Ht=[],te=h(it,Y,rt),Ie=te.length,ee=(z,dt,Nt,Tt)=>(Rt.push(z,dt,Nt),$t.push((j[0]+(z/it+.5)*j[2])/2048,(j[1]+(.5-dt/Y)*j[3])/2048),Ft.push(Tt),Ft.length-1),be=te.map(([z,dt,Nt,Tt])=>[z+Nt*rt,dt+Tt*rt]),y=ee(0,0,0,0),D=be.map(([z,dt])=>ee(z,dt,0,0));for(let z=0;z<Ie;z++)Ht.push(y,D[z],D[(z+1)%Ie]);let X=be.map(([z,dt])=>ee(z,dt,0,1+Math.max(0,Math.min(1,.5+.5*dt/Y+.5*z/it)))),V=be.map(([z,dt])=>ee(z,dt,-pt,1));for(let z=0;z<Ie;z++){let dt=(z+1)%Ie;Ht.push(X[z],V[z],X[dt],X[dt],V[z],V[dt])}return d({position:[Rt,3],uv:[$t,2],a:[Ft,1]},Ht)}let x={},p=new ti,_=new ti;e.add(p);function v(j,it,Y,rt,pt,Rt){let $t=Co[it],Ft=Y*$t.u[3]/$t.u[2],Ht=u(g($t.u,Y,Ft,rt,pt),f($t.a),Rt);return Ht.matrixAutoUpdate=!1,x[j]={m:Ht,w:Y,h:Ft,s:{x:0,y:0,z:0,rx:0,ry:0,rz:0,k:1,o:0,l:1}}}let E=.01,M={};for(let j in c_){let[it,Y,rt,pt]=c_[j];v(j,j,rt*E,(j==="base"?12:j==="side"?6:27)*E,j==="base"?.12:.16,_),M[j]={x:(it+rt/2-741)*E,y:(539.5-Y-pt/2)*E}}v("card","card",8.4,.36,.3,p),v("widget","widget",7.4,.32,.3,p);let A=["dash","cv","cg","co"];A.forEach(j=>v("w_"+j,"w_"+j,13,.18,.2,p));for(let j=0;j<16;j++)for(let it of[0,1])v("a"+j+"_"+it,"a"+j+"_"+it,1.7,.85,.26,p);v("menu","menu",5.4,.44,.3,p),["h0","h1","h2"].forEach(j=>v(j,j,12.6,.18,.2,p)),v("sp","sp",12.6,.18,.2,p);for(let j=0;j<4;j++)v("q"+j,"q"+j,5.6,.36,.3,p);v("note","note",8.4,.34,.3,p),v("spd0","spd0",5,.42,.26,p),v("spd1","spd1",5,.42,.26,p);let w=Object.keys(x),m=new hn({side:An,uniforms:{ta:s,tb:o,glow:{value:0}},vertexShader:"varying vec3 n,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;n=normalize(mat3(modelViewMatrix)*normal);gl_Position=projectionMatrix*q;}",fragmentShader:"uniform vec3 ta,tb;varying vec3 n,p;void main(){vec3 N=normalize(n),V=normalize(p);if(dot(N,V)>0.)N=-N;vec3 r=reflect(V,N);float top=smoothstep(.15,.95,r.y),strip=smoothstep(.5,.62,r.x*.55+r.y*.75)*smoothstep(.98,.8,r.x*.55+r.y*.75),f=pow(1.-max(0.,dot(N,-V)),3.);vec3 c=vec3(.04,.048,.06)+(vec3(.075,.088,.105)*top+vec3(.15,.17,.19)*strip)*(.35+.65*smoothstep(-9.,9.,p.x*.8+p.y));c+=ta*smoothstep(.35,1.,-r.x)*.38+tb*smoothstep(.35,1.,r.x)*.38+mix(ta,tb,.5+.5*N.x)*f*.3;gl_FragColor=vec4(c,1.);}"});function b(j,it,Y,rt,pt){let Rt=[],$t=[],Ft=[],te=h(j,it,rt,10),Ie=te.length;for(let ee=0;ee<10;ee++){let be=ee>=5,y=(be?ee-5:ee)/4*Math.PI/2+(be?0:-Math.PI/2),D=pt*(1-Math.cos(y)),X=(be?Y/2-pt:-Y/2+pt)+Math.sin(y)*pt;for(let[V,z,dt,Nt]of te)Rt.push(V+dt*(rt-D),z+Nt*(rt-D),X),$t.push(dt*Math.cos(y),Nt*Math.cos(y),Math.sin(y))}for(let ee=0;ee<9;ee++)for(let be=0;be<Ie;be++){let y=(be+1)%Ie,D=ee*Ie+be,X=ee*Ie+y;Ft.push(D,X,D+Ie,X,X+Ie,D+Ie)}for(let ee of[-1,1]){let be=Rt.length/3;Rt.push(0,0,ee*Y/2),$t.push(0,0,ee);let y=ee<0?0:9*Ie;for(let D=0;D<Ie;D++)Ft.push(be,y+D,y+(D+1)%Ie)}return d({position:[Rt,3],normal:[$t,3]},Ft)}let R=new ti,T=new ti;e.add(R);let U=u(b(16.2,11,.46,.75,.12),m,R);U.rotation.x=-Math.PI/2,U.position.y=.23;{let j=[],it=[],Y=[],rt=($t,Ft,Ht,te,Ie)=>{let ee=it.length;j.push(...$t,...Ft,...Ht,...te),it.push(...Ie),Y.push(ee,ee+1,ee+2,ee,ee+2,ee+3)};rt([-7.35,.466,-4.55],[7.35,.466,-4.55],[7.35,.466,.95],[-7.35,.466,.95],[2,2,2,2]),rt([-2.6,.466,1.5],[2.6,.466,1.5],[2.6,.466,4.9],[-2.6,.466,4.9],[3,3,3.4,3.4]);let Rt=($t,Ft,Ht,te)=>{let be=$t-Ht/2,y=$t+Ht/2,D=Ft-te/2,X=Ft+te/2,V=[[be+.07,.556,D+.07],[y-.07,.556,D+.07],[y-.07,.556,X-.07],[be+.07,.556,X-.07]],z=[[be,.466+.01,D],[y,.466+.01,D],[y,.466+.01,X],[be,.466+.01,X]];rt(...V,[0,0,.06,.06]);for(let dt=0;dt<4;dt++){let Nt=(dt+1)%4;rt(V[dt],V[Nt],z[Nt],z[dt],[.35,.35,1,1])}};for(let $t=0;$t<5;$t++){let Ft=[14,14,13,12,14][$t],Ht=14.4/Ft;for(let te=0;te<Ft;te++)Rt(-7.2+Ht*(te+.5),-4.1+$t*.92,Ht-.13,.79)}[[-6.6,1.2],[-5.25,1.2],[-3.9,1.2],[0,6.2],[3.9,1.2],[5.25,1.2],[6.6,1.2]].forEach(([$t,Ft])=>Rt($t,.5,Ft-0,.79));var N=u(d({position:[j,3],k:[it,1]},Y),new hn({side:An,uniforms:{ta:s,glow:{value:0}},vertexShader:"attribute float k;varying float v;void main(){v=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform vec3 ta;uniform float glow;varying float v;void main(){vec3 c=v>2.5?vec3(.085,.1,.118)+(v-3.)*.05:v>1.5?vec3(.012,.016,.02)+ta*.2*glow:mix(vec3(.05,.058,.068),ta*.42*glow+.02,v);gl_FragColor=vec4(c,1.);}"}),R)}T.position.set(0,.5,-5.45),R.add(T),u(b(16.2,10.6,.24,.7,.09),m,T).position.set(0,5.3,0);let L=(j,it)=>new hn({premultipliedAlpha:!0,uniforms:j,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:it}),F=(j,it)=>d({position:[[-j/2,-it/2,0,j/2,-it/2,0,j/2,it/2,0,-j/2,it/2,0],3],uv:[[0,0,1,0,1,1,0,1],2]},[0,1,2,0,2,3]),k=u(g([0,0,1,1],15.9,10.3,.6,.01),L({},"void main(){gl_FragColor=vec4(.012,.014,.018,1.);}"),T);k.position.set(0,5.3,.126);let H=Co.wall.u,O=u(F(15.3,9.56),L({t:{value:l.B},l:{value:0},b:{value:[H[0]/2048,H[1]/2048,H[2]/2048,H[3]/2048]}},"uniform sampler2D t;uniform vec4 b;uniform float l;varying vec2 v;void main(){gl_FragColor=vec4(texture2D(t,b.xy+vec2(v.x,1.-v.y)*b.zw).rgb*l,1.);}"),T);O.position.set(0,5.32,.14),_.position.set(0,5.56,.17),_.scale.setScalar(.79),T.add(_),N.renderOrder=-1,O.renderOrder=1,k.renderOrder=2;for(let j of[U,T.children[0]])j.renderOrder=3;let Z=Co.logo.u,q=u(g([Z[0]+6,Z[1]+6,Z[2]-12,Z[3]-12],2.5,2.5,1.25,.05),f("B"),T);q.position.set(0,5.3,-.15),q.rotation.y=Math.PI;let P=(j,it,Y,rt,pt=e)=>{let Rt=u(j,new hn({...a,transparent:!0,depthWrite:!1,side:An,uniforms:{ta:s,tb:o,...it},vertexShader:Y,fragmentShader:rt}),pt);return Rt.visible=!1,Rt},gt={o:{value:0},s:{value:20},p:{value:new J}},Et=P(F(2,2),gt,"uniform vec3 p;uniform float s;varying vec2 v;void main(){v=position.xy;vec4 q=viewMatrix*vec4(p,1.);q.xy+=position.xy*s;gl_Position=projectionMatrix*q;gl_Position.z=gl_Position.w*.99999;}","uniform vec3 ta,tb;uniform float o;varying vec2 v;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4(mix(tb,ta,d)*d*d*o,0.);}");Et.renderOrder=-2;let Jt={t:{value:0},o:{value:0},b:{value:0},px:{value:.05}};{let j=r?16:34,it=r?18:30,Y=[],rt=[],pt=[];for(let Rt=0;Rt<j;Rt++){let $t=Rt/j;for(let Ht=0;Ht<=it;Ht++)for(let te of[-1,1])Y.push(Ht/it,te,$t),rt.push(Math.sin(Rt*127.1)*.5+.5,Math.sin(Rt*311.7)*.5+.5);let Ft=Rt*(it+1)*2;for(let Ht=0;Ht<it;Ht++){let te=Ft+Ht*2;pt.push(te,te+1,te+2,te+1,te+3,te+2)}}var $=P(d({position:[Y,3],e:[rt,2]},pt),Jt,`attribute vec2 e;uniform float px,b;varying float u,k,w,se;vec3 at(float t){float a=position.z*6.2832+e.x*.25;vec3 A=vec3(cos(a)*30.,sin(a)*19.,-14.+e.y*22.),C=vec3(cos(a+.7)*14.,sin(a+.7)*9.,-6.+e.x*10.),B=vec3(cos(a)*3.6,sin(a)*3.2,-.4);float i=1.-t;return A*i*i+C*2.*i*t+B*t*t+vec3(0.,5.,0.);}
 void main(){u=position.x;w=position.y;se=e.y;k=e.x;vec4 q=viewMatrix*vec4(at(u),1.),r=viewMatrix*vec4(at(min(1.02,u+.02)),1.);vec2 d=normalize(r.xy-q.xy+1e-4);q.xy+=vec2(-d.y,d.x)*w*(.05+e.y*.06)*(1.+px);gl_Position=projectionMatrix*q;}`,"uniform vec3 ta,tb;uniform float t,o,b;varying float u,k,w,se;void main(){float f=1.-w*w,s=smoothstep(0.,.25,u);float x=fract(u*1.5-t*(.35+k*.3)+se*7.);float pulse=pow(x,9.)*2.6;float stop=mix(1.,smoothstep(.66,.6,u),b);vec3 c=mix(mix(ta,tb,k),vec3(1.,.27,.36),b);gl_FragColor=vec4(c*f*s*(.13+pulse*(1.-b*.55))*stop*o,0.);}")}let vt={o:{value:0},r:{value:0}},Ct=P(F(2,2),vt,"varying vec2 v;void main(){v=position.xy;vec4 q=viewMatrix*vec4(0.,5.,1.2,1.);q.xy+=position.xy*8.4;gl_Position=projectionMatrix*q;}","uniform float o,r;varying vec2 v;void main(){float d=length(v),e=abs(d-.72*r);float ring=smoothstep(.012,.0,e)+smoothstep(.12,0.,e)*.35;float seg=.75+.25*step(.12,fract(atan(v.y,v.x)*3.8197));gl_FragColor=vec4(vec3(1.,.3,.4)*ring*seg*o,0.);}"),It={z:{value:0},v:{value:0},o:{value:0}};{let j=r?150:420,it=[],Y=[],rt=7,pt=()=>(rt=rt*16807%2147483647)/2147483647;for(let Ft=0;Ft<j;Ft++){let Ht=pt()*6.283,te=7+pt()*pt()*22,Ie=pt();for(let be of[[-1,0],[1,0],[1,1],[-1,1]])it.push(Ht,te,Ie,be[0],be[1]);let ee=Ft*4;Y.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}let Rt=[],$t=[];for(let Ft=0;Ft<it.length;Ft+=5)Rt.push(it[Ft],it[Ft+1],it[Ft+2]),$t.push(it[Ft+3],it[Ft+4]);var Mt=P(d({position:[Rt,3],c:[$t,2]},Y),It,"attribute vec2 c;uniform float z,v;varying float k,w,q;void main(){float d=fract(position.z+z),l=.6+v*16.;float Z=mix(-150.,34.,d)-c.y*l;vec2 a=vec2(cos(position.x),sin(position.x));vec3 p=vec3(a*position.y+vec2(-a.y,a.x)*c.x*.055,Z);p.y+=5.;k=smoothstep(0.,.35,d);w=c.y;q=fract(position.x*3.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}","uniform vec3 ta,tb;uniform float o;varying float k,w,q;void main(){gl_FragColor=vec4(mix(ta,tb,q)*k*(1.-w)*(1.-w)*o,0.);}")}let Gt={v:{value:0},o:{value:0}},Pe=P((()=>{let j=r?70:140,it=[],Y=[];for(let rt=0;rt<=j;rt++)if(it.push(rt/j,0,0,rt/j,1,0),rt<j){let pt=rt*2;Y.push(pt,pt+1,pt+2,pt+1,pt+3,pt+2)}return d({position:[it,3]},Y)})(),Gt,"varying vec2 q;void main(){q=position.xy;float a=radians(212.-q.x*244.),r=mix(4.,7.8,q.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r,sin(a)*r,0.,1.);}","uniform vec3 ta,tb;uniform float v,o;varying vec2 q;void main(){float r=mix(4.,7.8,q.y),band=smoothstep(5.38,5.42,r)*smoothstep(6.12,6.08,r),on=step(q.x,v),d=abs(r-5.75);vec3 c=mix(ta,tb,q.x);float tick=smoothstep(4.62,4.64,r)*smoothstep(4.96,4.94,r)*step(fract(q.x*40.+.06),.13);vec3 l=c*band*on*.92+c*on*exp(-d*2.1)*.34+vec3(.5,.62,.7)*band*(1.-on)*.2+mix(vec3(.3),c+.2,on)*tick;l+=vec3(1.)*smoothstep(.012,0.,abs(q.x-v))*band;gl_FragColor=vec4(l*o,band*.35*o);}");Pe.position.set(0,4.4,0);let zt={t:{value:0},s:{value:1}};{let j=r?40:120,it=[],Y=[],rt=[],pt=99,Rt=()=>(pt=pt*16807%2147483647)/2147483647;for(let $t=0;$t<j;$t++){let Ft=(Rt()-.5)*70,Ht=Rt()*34-10,te=Rt()*50-32,Ie=.03+Rt()*.07;for(let[be,y]of[[-1,-1],[1,-1],[1,1],[-1,1]])it.push(Ft,Ht,te),Y.push(be*Ie,y*Ie);let ee=$t*4;rt.push(ee,ee+1,ee+2,ee,ee+2,ee+3)}var jt=P(d({position:[it,3],c:[Y,2]},rt),zt,"attribute vec2 c;uniform float t;varying vec2 v;varying float k;void main(){vec3 p=position;p.y=mod(p.y+10.+t*.25,34.)-10.;p.x+=sin(t*.2+position.z)*.6;vec4 q=viewMatrix*vec4(p,1.);v=sign(c);k=.35+.65*fract(position.x*7.3);q.xy+=c;gl_Position=projectionMatrix*q;}","uniform vec3 ta;varying vec2 v;varying float k;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4((ta*.6+.3)*d*k*.6,0.);}");jt.visible=!0}let Xt={o:{value:0}},qt=P(F(11,9.4),Xt,"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","uniform vec3 ta;uniform float o;varying vec2 v;void main(){float d=max(0.,1.-length(v));gl_FragColor=vec4(ta*d*d*o,0.);}",T);qt.position.set(0,5.3,-.135);let Ae=(j,it,Y,rt,pt)=>{let Rt=Co[j],$t=it*Rt.u[3]/Rt.u[2],Ft=u(g(Rt.u,it,$t,.02,.01),f(Rt.a),T);return Ft.position.set(Y,rt,pt),Ft},fe=Ae("procs",11.71,0,5.56,.36),K=Ae("bar",6.156,15.3/2-3.078,5.32-4.78+.285,.16);fe.renderOrder=-1;let ue=l_({parent:R,TA:s,TB:o,own:a,mesh:u,rect:F,add:P,weak:r,redraw:()=>{i.dirty=!0},apps:[["Chrome",Td?2.75:2.78,-9,-3],["Visual Studio",4.25,9,-15],["Download Manager",2.93,-27,-15],["Claude",2.69,21,-9]]}),Kt={x:0,y:0,z:0,tx:0,ty:0,tz:0,sx:0,sy:0,p:1},le={open:1,y:0,ry:0,on:1,rx:0},re={open:0,on:0},ct={halo:0,hs:20,hy:5,beam:0,block:0,sh:0,shr:.6,tun:0,gz:0,g:0,gv:0,flow:0,look:0,ring:0,logo:.25,rise:0,off:0,sign:0,near:0,pr:0,hi:0,hk:0,warm:0},Ze=["#ffb454","#ff6a4d"].map(j=>new Se(j)),B=[0,1,2,3,4,5,6,7.55,8.6,9.6,10.7,11.7,12.7,14.56],ve=15.15,ye=[["#5ccbea","#6f7fe8"],["#a78bfa","#ec5fb8"],["#3ddc97","#22b8cf"],["#ffb454","#f2637e"]].map(j=>j.map(it=>new Se(it))),At=!0,ot,he=[1,1],Wt=1,Zt=j=>{let it=7;for(let Y of j)it=(it*31+Y.charCodeAt(0))%997;return it/997},C={base:0,side:1.6,side2:3,t1:2.6,t2:3.4,t3:4.2,t4:5,up:4,dn:5.4,today:2.6,net:1.8,month:6.2},S=j=>({x:M[j].x,y:M[j].y,z:j==="base"?0:j==="side2"?.06:.03,rx:0,ry:0,rz:0,k:1,o:1}),G=()=>{let j=At?.215*Ve:0,it=At?0:-.17,Y={tz:0,p:1};return[{x:0,y:7.6,z:At?33:36,tx:0,ty:4.7,sx:0,sy:At?.17:.1},{x:-17*Ve,y:14.5,z:22.5,tx:-.5*Ve,ty:6.2,sx:j*1.16,sy:it},{x:10*Ve,y:10.5,z:At?24:22,tx:.4*Ve,ty:4,tz:-1,sx:j,sy:it,p:At?1:.9},{x:-1.8+3.4*Ve,y:4.6,z:At?8.6:9,tx:-1.8,ty:At?2.5:2.7,tz:-.6,sx:j,sy:it,p:.5},{x:-8*Ve,y:6.5,z:29,tx:0,ty:5,sx:j,sy:it},{x:7*Ve,y:5.6,z:27,tx:0,ty:5,sx:j,sy:it},{x:-9*Ve,y:8,z:29,tx:0,ty:5,sx:j,sy:it},{x:0,y:5,z:31,tx:0,ty:5,sx:j,sy:it},{x:0,y:5,z:31,tx:0,ty:5,sx:0,sy:At?.09:0},{x:8*Ve,y:7.5,z:29,tx:0,ty:5,sx:j,sy:it},{x:4.6-2.4*Ve,y:3.6,z:At?6.4:7,tx:At?4.4:5.3,ty:2.5,tz:-5.4,sx:j,sy:it,p:.55},{x:0,y:12.5,z:31,tx:0,ty:4.6,sx:j,sy:it},{x:0,y:5.4,z:31,tx:0,ty:5,sx:0,sy:At?.11:.02},{x:0,y:At?45:39,z:At?30:27,tx:0,ty:.3,sx:0,sy:At?-.275:-.235}].map(rt=>({...Y,...rt}))},ht=qa(".beat").map(j=>[...j.querySelectorAll("h1,h2")].flatMap(it=>{let Y=it.textContent.split(" ");return it.textContent="",Y.flatMap((rt,pt)=>{let Rt=document.createElement("span");return Rt.textContent=rt,it.append(Rt,pt<Y.length-1?" ":""),[Rt]})})),st=[];function yt(){let j=(ot==null?void 0:ot.scrollTrigger.progress)||0;ot&&(ot.scrollTrigger.kill(),ot.kill());let it=G();Object.assign(Kt,it[0]),Object.assign(le,{open:1,y:0,ry:0,on:1,rx:0}),Object.assign(ct,{halo:.5,hs:21,hy:5,beam:0,block:0,sh:0,shr:.6,tun:0,gz:0,g:0,gv:0,flow:0,look:0,ring:0,logo:.25,rise:0,off:0,sign:0,near:0,pr:0,hi:0,hk:0,warm:0,lk:0});for(let rt of w)Object.assign(x[rt].s,M[rt]?S(rt):{x:0,y:-4,z:-10,rx:.8,ry:0,rz:0,k:.6,o:0,l:1});ot=Ca.timeline({defaults:{ease:"power2.inOut",lazy:!1},onUpdate(){i.dirty=!0},scrollTrigger:{trigger:"#track",start:"top top",end:"bottom bottom",scrub:Eo?!0:.9}});let Y=(rt,pt,Rt,$t,Ft)=>ot.to(rt,{...pt,duration:$t,...Ft?{ease:Ft}:{}},Rt);Y(Kt,it[1],.25,.8),Y(le,{ry:.12*Ve},.25,.8),Y(ct,{hs:26,halo:.6},.3,.6);for(let rt in M){let pt=x[rt].s;Y(pt,{z:C[rt],x:M[rt].x*1.05,y:M[rt].y*1.05},.38+Zt(rt)*.12,.62)}Y(Kt,it[2],1.3,.72),Y(le,{ry:0},1.3,.6);for(let rt in M){let pt=x[rt].s,Rt=Zt(rt)*6.283;Y(pt,{z:22+Zt(rt)*12,x:M[rt].x*1.6+Math.cos(Rt)*6,y:M[rt].y*1.5+Math.sin(Rt)*5,rx:Math.sin(Rt)*.9,ry:Math.cos(Rt)*.9},1.28+Zt(rt)*.12,.5,"power2.in"),Y(pt,{o:0},1.5+Zt(rt)*.14,.16,"none")}Y(ct,{pr:1},1.62,.2,"none"),Y(ct,{rise:1},1.62,.55,"none"),Y(ct,{sign:1},2,.16,"none"),Y(Kt,it[3],2.42,.6),Y(ct,{near:1},2.5,.25,"none"),Y(ct,{off:1},3,.24,"power1.inOut"),Y(Kt,it[4],3.42,.62),Y(le,{y:-26,rx:.25},3.4,.5,"power2.in"),Y(ct,{sign:0},3.4,.12,"none"),ot.set(ct,{block:1},3.5),ot.set(x.card.s,{x:0,y:-6,z:2,rx:.4,k:.8,l:.6},3.5),Y(x.card.s,{x:(At?-3:-1.2)*Ve,y:5.2,z:0,rx:0,k:At?1.05:.95,o:1},3.6,.4,"power3.out"),Y(ct,{beam:1},3.72,.2,"none"),Y(ct,{flow:1.5},3.7,1,"none"),Y(ct,{hs:18,halo:.75},3.6,.4),Y(ct,{sh:1},3.84,.08,"none"),Y(ct,{shr:1},3.84,.22,"power3.out"),ot.set(x.menu.s,{rx:0,x:9*Ve,y:4.4,z:9,ry:-.7*Ve,o:0},3.6),Y(x.menu.s,{x:(At?3.3:2.3)*Ve,y:4.5,z:4,ry:-.16*Ve,k:At?1.06:.9,o:1},3.86,.34,"power3.out"),Y(x.menu.s,{x:12*Ve,z:14,ry:-1*Ve,o:0},4.42,.26,"power2.in"),Y(ct,{shr:1.5,sh:0},4.5,.24,"power2.out"),Y(ct,{block:0},4.56,.16,"none"),Y(x.card.s,{x:0,y:5,z:1.5,k:1.22,l:1},4.5,.42),Y(Kt,it[5],4.42,.6),Y(ct,{flow:3.6},4.7,.9,"none"),Y(ct,{beam:0},5.42,.16,"none"),Y(x.card.s,{z:34,o:0,rz:.25*Ve},5.4,.34,"power2.in"),Y(Kt,it[6],5.42,.6),Y(ct,{hk:1},5.55,.42,"power3.out"),Y(ct,{hi:1},6.28,.3),Y(ct,{hi:2},6.76,.3),Y(ct,{hk:0},7.02,.28,"power2.in"),Y(Kt,it[7],6.98,.56),ot.set(ct,{gv:0},7.1),Y(ct,{g:1},7.2,.2,"none"),Y(ct,{gv:1},7.26,.44,"power1.inOut"),Y(ct,{warm:1},7.4,.3,"none"),ot.set(x.note.s,{x:0,y:3.2,z:3,k:.7,rx:.5},7.4),Y(x.note.s,{y:4.5,z:1,k:1,rx:0,o:1},7.62,.16,"back.out(1.6)"),Y(x.note.s,{y:9,z:14,o:0},8,.24,"power2.in"),Y(ct,{g:0},8,.16,"none"),Y(ct,{warm:0},8.04,.3,"none"),ot.set(ct,{gv:0},8.2),Y(Kt,it[8],8.02,.5),Y(ct,{tun:1},8.1,.25,"none"),Y(ct,{g:1},8.28,.2,"none"),Y(ct,{gv:.86},8.32,.62,"power2.out"),Y(ct,{gz:2.6},8.1,1.15,"none"),Y(ct,{hs:24,halo:.55},8.2,.3),Y(ct,{tun:0,g:0},9.02,.2,"none"),Y(Kt,it[9],9.02,.6),ot.set(x.sp.s,{x:0,y:5,z:-60,rx:0},9.02),Y(x.sp.s,{y:At?5.9:6.2,z:-2,o:1,l:.62},9.06,.44,"power3.out");for(let rt=0;rt<4;rt++){let pt=(rt%2?1:-1)*(Td?-1:1),Rt=rt>>1;ot.set(x["q"+rt].s,{rx:-.05,x:pt*3,y:2,z:-1,k:.6,o:0},9.3),Y(x["q"+rt].s,{x:pt*(At?3.15:3),y:(At?4.3:4.6)-Rt*2.15,z:3.4,k:1.02,o:1},9.42+rt*.06,.26,"back.out(1.3)"),Y(x["q"+rt].s,{x:pt*14,y:4-Rt*3,z:14,o:0},10.1+rt*.02,.26,"power2.in")}Y(x.sp.s,{y:18,o:0,rx:-.6},10.12,.3,"power2.in");for(let rt in M)ot.set(x[rt].s,S(rt),9.9);ot.set(le,{ry:.3*Ve,rx:0,y:-21.9},10.04),ot.set(ct,{rise:0,pr:0,off:0,near:0},9.9),Y(le,{y:0,ry:0},10.06,.5,"power3.out"),Y(Kt,it[10],10.12,.62),[0,1].forEach(rt=>{let pt="spd"+rt;ot.set(x[pt].s,{rx:0,x:3.8,y:1.35,z:-5.3,k:.18,o:0,ry:0},10.5),Y(x[pt].s,{x:4.5-(At?.4:0)*Ve+(rt?.45:-.45)*(At?1:.6),y:rt?2.95:4.4,z:-3.4+rt*.5,k:At?.62:.52,o:1,ry:.1*Ve},10.66+rt*.07,.3,"back.out(1.2)"),Y(x[pt].s,{y:9,z:4,o:0},11.12+rt*.03,.24,"power2.in")}),Y(le,{y:-26,rx:.25},11.12,.5,"power2.in"),Y(Kt,it[11],11.12,.58),Y(x.widget.s,{x:0,y:6.6,z:0,rx:-.12,k:At?1.2:1.05,o:1},11.28,.42,"power3.out"),Y(ct,{ring:1},11.2,.95,"power1.inOut"),Y(ct,{hs:20,halo:.6},11.2,.3),Y(x.widget.s,{y:-6,z:-8,o:0},12.12,.3,"power2.in"),Y(ct,{ring:2},12.15,.4,"power2.in"),Y(Kt,it[12],12.15,.5),Y(ct,{look:3},12.65,1.05,"none"),Y(ct,{lk:1},12.32,.3,"power2.out"),Y(ct,{hs:30,halo:.85},12.3,.3);for(let rt in M)ot.set(x[rt].s,S(rt),13.72);ot.set(le,{ry:-.5*Ve,rx:0,y:-24},13.72),Y(ct,{lk:0},13.8,.3,"power2.in"),Y(ct,{look:0},14.1,.3,"none"),Y(Kt,it[13],13.85,.6),Y(le,{y:0,ry:Math.PI+.13*Ve},13.9,.62,"power3.out"),Y(le,{open:0,on:0},14.2,.42),Y(ct,{logo:1},14.48,.2),Y(ct,{hs:27,hy:-1,halo:.75},14.2,.4),ot.fromTo(".pulse path",{strokeDashoffset:1},{strokeDashoffset:0,duration:.26,ease:"power1.inOut"},14.72).fromTo(".pulse p",{opacity:0},{opacity:1,duration:.14},14.78).fromTo(".heart",{scale:0},{scale:1,duration:.16,ease:"back.out(2.2)"},14.88).fromTo(".name",{y:26,opacity:0},{y:0,opacity:1,duration:.16,ease:"power3.out"},14.94),ot.to({},{duration:.01},ve-.01),qa(".beat").forEach((rt,pt)=>{let Rt=B[pt]-(pt&&pt<13?.12:0),$t=pt===13?0:pt===12?13.75:pt?B[pt+1]-.58:.28,Ft=[...rt.querySelectorAll(".in")];pt&&(ot.fromTo(ht[pt],{y:46,opacity:0},{y:0,opacity:1,duration:.2,stagger:.035,ease:"power3.out",immediateRender:!0},Rt),Ft.length&&ot.fromTo(Ft,{y:24,opacity:0},{y:0,opacity:1,duration:.18,stagger:.05,ease:"power2.out",immediateRender:!0},Rt+.1)),st[pt]={b:rt,a:pt?Rt-.01:-1,z:$t||99,s:""}}),i.dirty=!0,xe.refresh()}ct.lk=0;function St(){let j=innerWidth,it=Ro("#c").clientHeight||innerHeight;he=[j,it],n.aspect=j/it,At=j/it>1.05,Wt=At?Math.max(1,1.55/n.aspect):Math.min(2.6,.98/n.aspect),i.base=Math.min(devicePixelRatio||1,r?1.5:j<800?2:1.75),W()}function W(){Sn.setPixelRatio(i.base*i.scale),Sn.setSize(he[0],he[1],!1),i.dirty=!0}let tt=innerWidth,xt=innerHeight;addEventListener("resize",()=>{innerWidth===tt&&Math.abs(innerHeight-xt)<140||(tt=innerWidth,xt=innerHeight,St(),yt())});let Lt=Ro("#num"),I=qa("#bg i"),Q=Ro("#bar i"),ut=qa("nav a"),_t=0,wt=0,at=0,mt=0,et="",lt=-1,ft=[],nt=0,bt=0,ce=!1,Qt=0,Be=0,$e="";!r&&!Eo&&matchMedia("(hover:hover)").matches&&addEventListener("pointermove",j=>{_t=j.clientX/innerWidth-.5,wt=j.clientY/innerHeight-.5},{passive:!0});let De=new J,de=(j,it,Y)=>Math.max(it,Math.min(Y,j));function Re(j){var Tt,Ut;let it=nt?j-nt:16;nt=j;let Y=Math.abs(_t-at)+Math.abs(wt-mt)>.002;if(!(i.dirty||i.idle||Y)||document.hidden){Be=0;return}if(!i.dirty&&!Y&&j-Be<(t?30:14))return;let rt=i.dirty;at+=(_t-at)*.05,mt+=(wt-mt)*.05,i.idle&&(i.time+=Math.min(it,50)/1e3);let pt=i.time;i.dirty=!1;let Rt=de(ct.look,0,3),$t=Math.min(2,Rt|0),Ft=Rt-$t;s.value.lerpColors(ye[$t][0],ye[$t+1][0],Ft),o.value.lerpColors(ye[$t][1],ye[$t+1][1],Ft),ct.warm>.001&&(s.value.lerp(Ze[0],ct.warm),o.value.lerp(Ze[1],ct.warm));let Ht=I.map((Pt,Ot)=>de(1-Math.abs(Rt-Ot),0,1).toFixed(2)),te=Ht.join();te!==$e&&($e=te,I.forEach((Pt,Ot)=>{Pt.style.opacity=Ht[Ot],Pt.style.visibility=+Ht[Ot]?"visible":"hidden"}));let Ie=Wt**Kt.p;De.set(Kt.x-Kt.tx,Kt.y-Kt.ty,Kt.z-Kt.tz).multiplyScalar(Ie);let ee=at*.16+Math.sin(pt*.31)*.018,be=Math.cos(ee),y=Math.sin(ee);n.position.set(Kt.tx+De.x*be+De.z*y,Kt.ty+De.y-mt*3*Ie+Math.sin(pt*.43)*.16,Kt.tz-De.x*y+De.z*be),n.lookAt(Kt.tx,Kt.ty,Kt.tz),n.setViewOffset(he[0],he[1],-Kt.sx*he[0],-Kt.sy*he[1],he[0],he[1]);let D=le.open*re.open,X=le.on*re.on;R.visible=le.y>-22,R.position.y=le.y,R.rotation.set(le.rx,le.ry,0),T.rotation.x=(90-106*D)*Math.PI/180,O.material.uniforms.l.value=X,N.material.uniforms.glow.value=X,q.material.uniforms.l.value=.3+ct.logo*.8;for(let Pt of w){let Ot=x[Pt],Yt=Ot.s,Dt=Ot.m,ae=M[Pt],We=Yt.x,Ne=Yt.y,Le=Yt.z,cn=Yt.rx,kt=Yt.ry,bn=Yt.rz,we=Yt.k,jn=Yt.o,rn=Yt.l;if(ae)rn=X;else if(Pt[0]==="h"){let kn=+Pt[1],se=kn-ct.hi,Ue=Math.max(0,-se),un=Math.max(0,se);We=un*1.5*Ve,Ne=4.8+un*1.75+Ue*Ue*12-(1-ct.hk)*(9+kn*3),Le=-un*4+Ue*5,cn=-.05-Ue*.7+(1-ct.hk)*.6,kt=-.05*Ve,jn=de(ct.hk*1.6-un*.06,0,1)*de(1.5-Ue*1.6,0,1),rn=1-Math.min(.62,un*.36),we=At?1:.92}else if(Pt[0]==="w"&&Pt[1]==="_"){let kn=A.indexOf(Pt.slice(2)),se=kn-ct.look,Ue=de(se,-1,1);jn=de(ct.lk*1.4-Math.abs(se)*.12,0,1)*de(2.6-Math.abs(se),0,1),We=se*(At?9.6:8)*Ve,Ne=5-(1-ct.lk)*9,Le=-Math.abs(se)*6,cn=(1-ct.lk)*.5,kt=-Ue*.62*Ve,we=At?1:.84,rn=1-Math.min(.6,Math.abs(se)*.42)}else if(Pt[0]==="a"){let kn=Pt.split("_"),se=+kn[0].slice(1),Ue=ct.ring,un=de(Ue*1.5-se*.03,0,1),Ge=de(Ue-1,0,1),Ke=se/16*6.283+Ue*2.2+pt*.12,Vn=(At?7.9:6.6)*(2.2-1.2*un+Ge*2);We=Math.cos(Ke)*Vn+(+kn[1]?.8:-.8)*(At?1:.75);let Io=Math.sin(Ke)*Vn;Le=Io,Ne=(At?2.4:3)+Math.sin(Ke*2+pt*.4)*.3-(1-un)*6,cn=-.32,kt=0,jn=un*(1-Ge),rn=.45+.55*de((Io+Vn)/(Vn*1.4),0,1),we=At?.82:.62}if(Dt.visible=jn>.01&&(!ae||R.visible||Yt.z>1),!Dt.visible)continue;Dt.position.set(We,Ne,Le),Dt.rotation.set(cn,kt,bn),Dt.scale.setScalar(we),Dt.updateMatrix();let Hi=Dt.material,yi=jn<.995;Hi.transparent!==yi&&(Hi.transparent=yi,Hi.depthWrite=!yi),Hi.uniforms.o.value=jn,Hi.uniforms.l.value=rn}let V=de(ct.pr,0,1);if(fe.visible=R.visible&&V>.01,fe.visible){let Pt=fe.material,Ot=V<.995;Pt.transparent=Ot,Pt.uniforms.o.value=V,Pt.uniforms.l.value=X*(1-.5*ct.sign-.15*ct.near)}K.material.uniforms.l.value=X,R.updateMatrixWorld(),ue.update(pt+ct.flow,n,ct,At),N.visible=ct.rise<.995,Xt.o.value=ct.logo*.5,qt.visible=R.visible&&ct.logo>.3,gt.o.value=ct.halo*(.25+.75*Math.max(re.on,0)),gt.s.value=ct.hs,gt.p.value.set(0,ct.hy,-7),Et.visible=!0,$.visible=ct.beam>.01,Jt.o.value=ct.beam,Jt.b.value=ct.block,Jt.t.value=ct.flow+pt*(1-ct.block*.8),Jt.px.value=At?0:.7,Ct.visible=ct.sh>.01,vt.o.value=ct.sh*(.85+.15*Math.sin(pt*3)),vt.r.value=ct.shr,Mt.visible=ct.tun>.01,It.o.value=ct.tun,It.v.value=ct.gv,It.z.value=ct.gz*.55+pt*.05*(1+ct.gv*3),Pe.visible=ct.g>.01,Gt.o.value=ct.g,Gt.v.value=ct.gv+Math.sin(pt*7)*.0025*ct.gv,zt.t.value=pt+ct.flow;let z=(ct.gv/.86*94.3).toFixed(1);z!==et&&(Lt.textContent=et=z);{let Pt=ot.time();for(let Ot of st){let Yt=Pt>=Ot.a&&Pt<Ot.z+.16,Dt=Yt?de((Pt-Ot.z)/.16,0,1)**2:1,ae=Yt?Dt.toFixed(3):"x";ae!==Ot.s&&(Ot.s=ae,Ot.b.style.visibility=Yt?"visible":"hidden",Ot.b.classList.toggle("live",Yt),Ot.b.style.opacity=Yt?1-Dt:0,Ot.b.style.translate=Dt&&Yt?`0 ${(-60*Dt).toFixed(1)}px`:"")}}let dt=ot.scrollTrigger.progress;Q.style.transform=`scaleX(${dt.toFixed(4)})`;let Nt=B.reduce((Pt,Ot,Yt)=>dt*ve>=Ot-.35?Yt:Pt,0);if(Nt!==lt&&((Tt=ut[lt])==null||Tt.removeAttribute("aria-current"),(Ut=ut[lt=Nt])==null||Ut.setAttribute("aria-current","true")),Sn.render(e,n),Qt++,!rt)ft.length=0;else if(ce&&it<250&&(ft.push(it),ft.length>=24)){let Pt=[...ft].sort((Yt,Dt)=>Yt-Dt),Ot=Pt.slice(0,20).reduce((Yt,Dt)=>Yt+Dt)/20;ft=[],i.fps=1e3/Ot,Ot>20?(bt=0,i.scale>i.min?(i.scale=Math.max(i.min,i.scale*(Ot>28?.68:.82)),i.drops=(i.drops||0)+1,W()):i.light?i.idle=!1:(i.light=!0,jt.visible=!1,ue.light())):Ot<17.2&&bt++}!rt&&bt>6&&i.scale<1&&!i.drops&&(bt=0,i.scale=Math.min(1,i.scale*1.15),W()),ce=rt,Be=j}function nn(){let j=Sn.getContext(),it=new Uint8Array(4),Y=ot.progress(),rt={...re};Object.assign(re,{open:1,on:1});let pt=0;i.scale=.5,W();for(let $t of[2.25,3.3]){ot.progress($t/ve);let Ft=1e3;for(let Ht=0;Ht<5;Ht++){i.dirty=!0;let te=performance.now();if(Re(te),j.readPixels(0,0,1,1,j.RGBA,j.UNSIGNED_BYTE,it),Ht&&(Ft=Math.min(Ft,performance.now()-te)),Ht&&Ft>40)break}pt=Math.max(pt,Ft)}i.cost=pt,ot.progress(Y),Object.assign(re,rt);let Rt=t?10:12;i.scale=Math.max(i.min,Math.min(1,.5*Math.sqrt(Rt/pt))),W(),pt>25&&(i.light=!0,jt.visible=!1,ue.light()),nt=0,Be=0,ft=[],bt=0,ce=!1,i.dirty=!0}function ze(){St(),yt(),Sn.initTexture(l.A),Sn.initTexture(l.B),Sn.initTexture(l.C),e.traverse(it=>{it.userData.v=it.visible,it.visible=!0}),Sn.compile(e,n),Sn.render(e,n),e.traverse(it=>{it.visible=it.userData.v}),nn(),Sn.setAnimationLoop(Re),Po.classList.add("on");let j=()=>{i.dirty=!0};Eo||scrollY>200?Object.assign(re,{open:1,on:1}):Ca.timeline({onUpdate:j}).to(re,{open:1,duration:1.7,ease:"power3.inOut"},.15).to(re,{on:1,duration:.7,ease:"power2.out"},1.05)}ut.forEach((j,it)=>j.addEventListener("click",Y=>{Y.preventDefault();let rt=(it===13?ve:it?B[it]+.14:0)/ve;scrollTo({top:rt*(Ro("#track").offsetHeight-innerHeight),behavior:Eo?"auto":"smooth"})})),Ad.has("test")&&(window.TM={tune:nn,len:ve,F:ct,C:Kt,st:i,renderer:Sn,drawn:()=>Qt,tl:()=>ot,I:re})}})();
