import{c as et,L as Ql,M as jl,l as ec,b as tc,p as Ju,A as Qu,a as ju}from"./preload-CnPPXsTo.js";const il="187",ed=0,nc=1,td=2,qr=1,nd=2,zs=3,hi=0,Kt=1,xt=2,Di=0,bi=1,Et=2,ic=3,sc=4,id=5,ls=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,hd=202,ud=203,Vh=204,Wh=205,dd=206,fd=207,pd=208,md=209,gd=210,vd=211,xd=212,_d=213,Md=214,lo=0,co=1,ho=2,Xs=3,uo=4,fo=5,po=6,mo=7,Xh=0,Sd=1,yd=2,oi=0,sl=1,rl=2,al=3,pa=4,ol=5,ll=6,cl=7,qh=300,fs=301,qs=302,ba=303,wa=304,zt=1e3,dn=1001,go=1002,Qt=1003,bd=1004,lr=1005,jt=1006,Ea=1007,In=1008,_n=1009,Yh=1010,$h=1011,Ys=1012,hl=1013,Yn=1014,Dn=1015,fn=1016,ul=1017,dl=1018,ps=1020,Zh=35902,Kh=35899,Jh=1021,Qh=1022,Xn=1023,wi=1026,yi=1027,fl=1028,pl=1029,Ui=1030,ml=1031,gl=1033,Yr=33776,$r=33777,Zr=33778,Kr=33779,vo=35840,xo=35841,_o=35842,Mo=35843,So=36196,yo=37492,bo=37496,wo=37488,Eo=37489,na=37490,To=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Io=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Go=36492,Ho=36494,Vo=36495,Wo=36283,Xo=36284,ia=36285,qo=36286,wd=3200,Yo=0,Ed=1,Vn="",pt="srgb",sa="srgb-linear",ra="linear",St="srgb",Ta=7680,Td=519,Ad=512,Rd=513,Cd=514,jh=515,Pd=516,Ld=517,eu=518,tu=519,nu=35044,rc="300 es",Nn=2e3,$s=2001;function Id(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){const i=Zs("canvas");return i.style.display="block",i}const ac={};function aa(...i){const e="THREE."+i.shift();console.log(e,...i)}function iu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=iu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=iu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hs(...i){const e=i.join(" ");e in ac||(ac[e]=!0,Je(...i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Ud={[lo]:lo,[ho]:po,[uo]:uo,[Xs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Xs};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const us=Math.PI/180,Ks=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function Fd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Od(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function Bd(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function zd(i,e=1){return e-Math.abs(vl(i,e*2)-e)}function kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Vd(i,e){return i+Math.random()*(e-i)}function Wd(i){return i*(.5-Math.random())}function Xd(i){i!==void 0&&(oc=i);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qd(i){return i*us}function Yd(i){return i*Ks}function $d(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Zd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Kd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*h,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _l(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const vn={DEG2RAD:us,RAD2DEG:Ks,generateUUID:ui,clamp:ct,euclideanModulo:vl,mapLinear:Fd,inverseLerp:Od,lerp:Hs,damp:Bd,pingpong:zd,smoothstep:kd,smootherstep:Gd,randInt:Hd,randFloat:Vd,randFloatSpread:Wd,seededRandom:Xd,degToRad:qd,radToDeg:Yd,isPowerOfTwo:$d,ceilPowerOfTwo:Zd,floorPowerOfTwo:su,setQuaternionFromProperEuler:Kd,normalize:_l,denormalize:xl},Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;let ue=Ol;class $n{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==g){let p=c*d+l*f+h*g+u*v;p<0&&(d=-d,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const S=Math.acos(p),b=Math.sin(S);m=Math.sin(m*S)/b,o=Math.sin(o*S)/b,c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+g*o,u=u*m+v*o;const S=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=S,l*=S,h*=S,u*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-o*f,e[t+2]=l*g+h*f+o*d-c*u,e[t+3]=h*g-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bl=class Bl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;let T=Bl;const Aa=new T,lc=new $n,zl=class zl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],S=s[1],b=s[4],x=s[7],A=s[2],E=s[5],M=s[8];return r[0]=a*v+o*S+c*A,r[3]=a*p+o*b+c*E,r[6]=a*m+o*x+c*M,r[1]=l*v+h*S+u*A,r[4]=l*p+h*b+u*E,r[7]=l*m+h*x+u*M,r[2]=d*v+f*S+g*A,r[5]=d*p+f*b+g*E,r[8]=d*m+f*x+g*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;let tt=zl;const Ra=new tt,cc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jd(){const i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}const dt=Jd();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Qd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Zs("canvas")),Hi.width=e.width,Hi.height=e.height;const s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let jd=0;class Ml{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let ef=0;const Pa=new T;class en extends Bi{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=dn,s=dn,r=jt,a=In,o=Xn,c=_n,l=en.DEFAULT_ANISOTROPY,h=Vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=ui(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zt:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zt:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=qh;en.DEFAULT_ANISOTROPY=1;const kl=class kl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(f+1)/2,A=(m+1)/2,E=(h+d)/4,M=(u+v)/4,y=(g+p)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=M/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=y/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=M/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(S)<.001&&(S=1),this.x=(p-g)/S,this.y=(u-v)/S,this.z=(d-h)/S,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;let Nt=kl;class tf extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends tf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ru extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class nf extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fa=class fa{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,v=o*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*c,f=a*l,g=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sf,e,rf)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),pi.crossVectors(n,mn),pi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),pi.crossVectors(n,mn)),pi.normalize(),cr.crossVectors(mn,pi),s[0]=pi.x,s[4]=cr.x,s[8]=mn.x,s[1]=pi.y,s[5]=cr.y,s[9]=mn.y,s[2]=pi.z,s[6]=cr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],S=n[3],b=n[7],x=n[11],A=n[15],E=s[0],M=s[4],y=s[8],N=s[12],L=s[1],I=s[5],k=s[9],q=s[13],P=s[2],z=s[6],D=s[10],U=s[14],G=s[3],w=s[7],O=s[11],B=s[15];return r[0]=a*E+o*L+c*P+l*G,r[4]=a*M+o*I+c*z+l*w,r[8]=a*y+o*k+c*D+l*O,r[12]=a*N+o*q+c*U+l*B,r[1]=h*E+u*L+d*P+f*G,r[5]=h*M+u*I+d*z+f*w,r[9]=h*y+u*k+d*D+f*O,r[13]=h*N+u*q+d*U+f*B,r[2]=g*E+v*L+p*P+m*G,r[6]=g*M+v*I+p*z+m*w,r[10]=g*y+v*k+p*D+m*O,r[14]=g*N+v*q+p*U+m*B,r[3]=S*E+b*L+x*P+A*G,r[7]=S*M+b*I+x*z+A*w,r[11]=S*y+b*k+x*D+A*O,r[15]=S*N+b*q+x*U+A*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],S=c*f-l*d,b=o*f-l*u,x=o*d-c*u,A=a*f-l*h,E=a*d-c*h,M=a*u-o*h;return t*(v*S-p*b+m*x)-n*(g*S-p*A+m*E)+s*(g*b-v*A+m*M)-r*(g*x-v*E+p*M)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],S=t*o-n*a,b=t*c-s*a,x=t*l-r*a,A=n*c-s*o,E=n*l-r*o,M=s*l-r*c,y=h*v-u*g,N=h*p-d*g,L=h*m-f*g,I=u*p-d*v,k=u*m-f*v,q=d*m-f*p,P=S*q-b*k+x*I+A*L-E*N+M*y;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=(o*q-c*k+l*I)*z,e[1]=(s*k-n*q-r*I)*z,e[2]=(v*M-p*E+m*A)*z,e[3]=(d*E-u*M-f*A)*z,e[4]=(c*L-a*q-l*N)*z,e[5]=(t*q-s*L+r*N)*z,e[6]=(p*x-g*M-m*b)*z,e[7]=(h*M-d*x+f*b)*z,e[8]=(a*k-o*L+l*y)*z,e[9]=(n*L-t*k-r*y)*z,e[10]=(g*E-v*x+m*S)*z,e[11]=(u*x-h*E-f*S)*z,e[12]=(o*N-a*I-c*y)*z,e[13]=(t*I-n*N+s*y)*z,e[14]=(v*b-g*A-p*S)*z,e[15]=(h*A-u*b+d*S)*z,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,v=a*h,p=a*u,m=o*u,S=c*l,b=c*h,x=c*u,A=n.x,E=n.y,M=n.z;return s[0]=(1-(v+m))*A,s[1]=(f+x)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-x)*E,s[5]=(1-(d+m))*E,s[6]=(p+S)*E,s[7]=0,s[8]=(g+b)*M,s[9]=(p-S)*M,s[10]=(1-(d+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);const l=1/a,h=1/o,u=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=u,Rn.elements[9]*=u,Rn.elements[10]*=u,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Nn,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let g,v;if(c)g=r/(a-r),v=a*r/(a-r);else if(o===Nn)g=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$s)g=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let g,v;if(c)g=1/(a-r),v=a/(a-r);else if(o===Nn)g=-2/(a-r),v=-(a+r)/(a-r);else if(o===$s)g=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fa.prototype.isMatrix4=!0;let lt=fa;const Vi=new T,Rn=new lt,sf=new T(0,0,0),rf=new T(1,1,1),pi=new T,cr=new T,mn=new T,uc=new lt,dc=new $n;class Zn{constructor(e=0,t=0,n=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class Sl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let af=0;const fc=new T,Wi=new $n,jn=new lt,hr=new T,ws=new T,of=new T,lf=new $n,pc=new T(1,0,0),mc=new T(0,1,0),gc=new T(0,0,1),vc={type:"added"},cf={type:"removed"},Xi={type:"childadded",child:null},La={type:"childremoved",child:null};class Rt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new T,t=new Zn,n=new $n,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new tt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(ws,hr,this.up):jn.lookAt(hr,ws,this.up),this.quaternion.setFromRotationMatrix(jn),s&&(jn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(jn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cf),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rt.DEFAULT_UP=new T(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hf={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const au={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class ve{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=vl(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){const n=au[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return dt.workingToColorSpace(rn.copy(this),e),Math.round(ct(rn.r*255,0,255))*65536+Math.round(ct(rn.g*255,0,255))*256+Math.round(ct(rn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(rn.copy(this),t);const n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=pt){dt.workingToColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,s=rn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(ur);const n=Hs(mi.h,ur.h,t),s=Hs(mi.s,ur.s,t),r=Hs(mi.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new ve;ve.NAMES=au;class yl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ou extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Cn=new T,ei=new T,Na=new T,ti=new T,qi=new T,Yi=new T,xc=new T,Ua=new T,Fa=new T,Oa=new T,Ba=new Nt,za=new Nt,ka=new Nt;class Mn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),ei.subVectors(n,t),Na.subVectors(e,t);const a=Cn.dot(Cn),o=Cn.dot(ei),c=Cn.dot(Na),l=ei.dot(ei),h=ei.dot(Na),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ti)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ti.x),c.addScaledVector(a,ti.y),c.addScaledVector(o,ti.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),ei.subVectors(e,t),Cn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Ua.subVectors(e,n);const c=qi.dot(Ua),l=Yi.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Fa.subVectors(e,s);const h=qi.dot(Fa),u=Yi.dot(Fa);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(qi,a);Oa.subVectors(e,r);const f=qi.dot(Oa),g=Yi.dot(Oa);if(g>=0&&f<=g)return t.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Yi,o);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return xc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(xc,o);const m=1/(p+v+d);return a=v*m,o=d*m,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),fr.subVectors(this.max,Es),$i.subVectors(e.a,Es),Zi.subVectors(e.b,Es),Ki.subVectors(e.c,Es),gi.subVectors(Zi,$i),vi.subVectors(Ki,Zi),Ci.subVectors($i,Ki);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Ci.z,Ci.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Ci.z,0,-Ci.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Ci.y,Ci.x,0];return!Ga(t,$i,Zi,Ki,fr)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,$i,Zi,Ki,fr))?!1:(pr.crossVectors(gi,vi),t=[pr.x,pr.y,pr.z],Ga(t,$i,Zi,Ki,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ni=[new T,new T,new T,new T,new T,new T,new T,new T],Pn=new T,dr=new zi,$i=new T,Zi=new T,Ki=new T,gi=new T,vi=new T,Ci=new T,Es=new T,fr=new T,pr=new T,Pi=new T;function Ga(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Pi.fromArray(i,r);const o=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),c=e.dot(Pi),l=t.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ht=new T,mr=new ue;let uf=0;class st extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nu,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.array)}}class lu extends st{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class cu extends st{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends st{constructor(e,t,n){super(new Float32Array(e),t,n)}}const df=new zi,Ts=new T,Ha=new T;class ki{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Ha)),this.expandByPoint(Ts.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ff=0;const yn=new lt,Va=new Rt,Ji=new T,gn=new zi,As=new zi,Zt=new T;class ft extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Id(e)?cu:lu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Zt.addVectors(gn.min,As.min),gn.expandByPoint(Zt),Zt.addVectors(gn.max,As.max),gn.expandByPoint(Zt)):(gn.expandByPoint(As.min),gn.expandByPoint(As.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zt.fromBufferAttribute(o,l),c&&(Ji.fromBufferAttribute(e,l),Zt.add(Ji)),s=Math.max(s,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new st(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new T,c[N]=new T;const h=new T,u=new T,d=new T,f=new ue,g=new ue,v=new ue,p=new T,m=new T;function S(N,L,I){l[N]=l[L]=l[I]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,N),g.fromBufferAttribute(r,L),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),g.sub(f),v.sub(f);const k=1/(g.x*v.y-v.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-g.y).multiplyScalar(k),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(k),o[N].add(p),o[L].add(p),o[I].add(p),c[N].add(m),c[L].add(m),c[I].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,L=b.length;N<L;++N){const I=b[N],k=I.start,q=I.count;for(let P=k,z=k+q;P<z;P+=3)S(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new T,A=new T,E=new T,M=new T;function y(N){E.fromBufferAttribute(s,N),M.copy(E);const L=o[N];x.copy(L),x.sub(E.multiplyScalar(E.dot(L))).normalize(),A.crossVectors(M,L);const k=A.dot(c[N])<0?-1:1;a.setXYZW(N,x.x,x.y,x.z,k)}for(let N=0,L=n.count;N<L;++N)l[N]&&y(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new st(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new st(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nu,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function _c(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ui()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new T;class oa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new st(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.data.array)}}const Wa=new T,mf=new T,gf=new tt;class Mi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wa.subVectors(n,t).cross(mf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||gf.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let vf=0;class Ei extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=bi,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vh,this.blendDst=Wh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Sn extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qi;const Rs=new T,ji=new T,es=new T,ts=new ue,Cs=new ue,hu=new lt,gr=new T,Ps=new T,vr=new T,Mc=new ue,Xa=new ue,Sc=new ue;class En extends Rt{constructor(e=new Sn){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new pf(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new oa(n,3,0,!1)),Qi.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),hu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;xr(gr.set(-.5,-.5,0),es,a,ji,s,r),xr(Ps.set(.5,-.5,0),es,a,ji,s,r),xr(vr.set(.5,.5,0),es,a,ji,s,r),Mc.set(0,0),Xa.set(1,0),Sc.set(1,1);let o=e.ray.intersectTriangle(gr,Ps,vr,!1,Rs);if(o===null&&(xr(Ps.set(-.5,.5,0),es,a,ji,s,r),Xa.set(0,1),o=e.ray.intersectTriangle(gr,vr,Ps,!1,Rs),o===null))return;const c=e.ray.origin.distanceTo(Rs);c<e.near||c>e.far||t.push({distance:c,point:Rs.clone(),uv:Mn.getInterpolation(Rs,gr,Ps,vr,Mc,Xa,Sc,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function xr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Cs.x=r*ts.x-s*ts.y,Cs.y=s*ts.x+r*ts.y):Cs.copy(ts),i.copy(e),i.x+=Cs.x,i.y+=Cs.y,i.applyMatrix4(hu)}const ii=new T,qa=new T,_r=new T,Mr=new T;class ga{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=Mr.dot(this.direction),c=-Mr.dot(_r),l=Mr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(_r,d),f}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=n.x-a.x,S=n.y-a.y,b=n.z-a.z,x=Math.abs(c),A=Math.abs(l),E=Math.abs(h);let M,y,N,L,I,k,q,P,z,D,U,G;if(x>=A&&x>=E?(N=c,k=u,z=g,G=m,c>=0?(M=l,y=h,L=d,I=f,q=v,P=p,D=S,U=b):(M=h,y=l,L=f,I=d,q=p,P=v,D=b,U=S)):A>=E?(N=l,k=d,z=v,G=S,l>=0?(M=h,y=c,L=f,I=u,q=p,P=g,D=b,U=m):(M=c,y=h,L=u,I=f,q=g,P=p,D=m,U=b)):(N=h,k=f,z=p,G=b,h>=0?(M=c,y=l,L=u,I=d,q=g,P=v,D=m,U=S):(M=l,y=c,L=d,I=u,q=v,P=g,D=S,U=m)),N===0)return null;const w=M/N,O=y/N,B=1/N,j=L-w*k,re=I-O*k,X=q-w*z,oe=P-O*z,ge=D-w*G,le=U-O*G,pe=ge*oe-le*X,xe=j*le-re*ge,Fe=X*re-oe*j;if(s){if(pe<0||xe<0||Fe<0)return null}else if((pe<0||xe<0||Fe<0)&&(pe>0||xe>0||Fe>0))return null;const Te=pe+xe+Fe;if(Te===0)return null;const Ie=B*(pe*k+xe*z+Fe*G);return(Te>0?Ie<0:Ie>0)?null:this.at(Ie/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yc=new lt,Li=new ga,Sr=new ki,bc=new T,yr=new T,br=new T,wr=new T,Ya=new T,Er=new T,wc=new T,Tr=new T;class Re extends Rt{constructor(e=new ft,t=new Lt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ya.fromBufferAttribute(u,e),a?Er.addScaledVector(Ya,h):Er.addScaledVector(Ya.sub(t),h))}t.add(Er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Li.copy(e.ray).recast(e.near),!(Sr.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Sr,bc)===null||Li.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),Li.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Li)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,A=b;x<A;x+=3){const E=o.getX(x),M=o.getX(x+1),y=o.getX(x+2);s=Ar(this,m,e,n,l,h,u,E,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=o.getX(p),b=o.getX(p+1),x=o.getX(p+2);s=Ar(this,a,e,n,l,h,u,S,b,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){const p=d[g],m=a[p.materialIndex],S=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,A=b;x<A;x+=3){const E=x,M=x+1,y=x+2;s=Ar(this,m,e,n,l,h,u,E,M,y),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const S=p,b=p+1,x=p+2;s=Ar(this,a,e,n,l,h,u,S,b,x),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function xf(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===hi,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,yr),i.getVertexPosition(c,br),i.getVertexPosition(l,wr);const h=xf(i,e,t,n,yr,br,wr,wc);if(h){const u=new T;Mn.getBarycoord(wc,yr,br,wr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,o,c,l,u,new ue)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,c,l,u,new ue)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new T,materialIndex:0};Mn.getNormal(yr,br,wr,d.normal),h.face=d,h.barycoord=u}return h}class uu extends en{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,h=Qt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ni extends st{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new lt,Ec=new lt,Rr=[],Tc=new zi,_f=new lt,Ls=new Re,Is=new ki;class kt extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_f)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Tc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Tc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Is.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Ec.multiplyMatrices(n,ns),Ls.matrixWorld=Ec,Ls.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){const c=Rr[a];c.instanceId=r,c.object=this,t.push(c)}Rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uu(new Float32Array(s*this.count),s,this.count,fl,Dn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ii=new ki,Mf=new ue(.5,.5),Cr=new T;class Js{constructor(e=new Mi,t=new Mi,n=new Mi,s=new Mi,r=new Mi,a=new Mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],v=r[9],p=r[10],m=r[11],S=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-g,A-S).normalize(),s[1].setComponents(l+a,f+h,m+g,A+S).normalize(),s[2].setComponents(l+o,f+u,m+v,A+b).normalize(),s[3].setComponents(l-o,f-u,m-v,A-b).normalize(),n)s[4].setComponents(c,d,p,x).normalize(),s[5].setComponents(l-c,f-d,m-p,A-x).normalize();else if(s[4].setComponents(l-c,f-d,m-p,A-x).normalize(),t===Nn)s[5].setComponents(l+c,f+d,m+p,A+x).normalize();else if(t===$s)s[5].setComponents(c,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){Ii.center.set(0,0,0);const t=Mf.distanceTo(e.center);return Ii.radius=.7071067811865476+t,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ac=new lt;class bl{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(Ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new bl().copy(this)}}class wl extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new T,ca=new T,Rc=new lt,Ds=new ga,Pr=new ki,$a=new T,Cc=new T;class Sf extends Rt{constructor(e=new ft,t=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new Ze(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;Rc.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(Rc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=l){const m=h.getX(v),S=h.getX(v+1),b=Lr(this,e,Ds,c,m,S,v);b&&t.push(b)}if(this.isLineLoop){const v=h.getX(g-1),p=h.getX(f),m=Lr(this,e,Ds,c,v,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=f,p=g-1;v<p;v+=l){const m=Lr(this,e,Ds,c,v,v+1,v);m&&t.push(m)}if(this.isLineLoop){const v=Lr(this,e,Ds,c,g-1,f,g-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),t.distanceSqToSegment(la,ca,$a,Cc)>n)return;$a.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($a);if(!(l<e.near||l>e.far))return{distance:l,point:Cc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Pc=new T,Lc=new T;class du extends Sf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pc.fromBufferAttribute(t,s),Lc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pc.distanceTo(Lc);e.setAttribute("lineDistance",new Ze(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class yf extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ic=new lt,$o=new ga,Ir=new ki,Dr=new T;class Un extends Rt{constructor(e=new ft,t=new yf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;Ic.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=d,v=f;g<v;g++){const p=l.getX(g);Dr.fromBufferAttribute(u,p),Dc(Dr,p,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,v=f;g<v;g++)Dr.fromBufferAttribute(u,g),Dc(Dr,g,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dc(i,e,t,n,s,r,a){const o=$o.distanceSqToPoint(i);if(o<t){const c=new T;$o.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class El extends en{constructor(e=[],t=fs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ft extends en{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ms extends en{constructor(e,t,n=Yn,s,r,a,o=Qt,c=Qt,l,h=wi,u=1){if(h!==wi&&h!==yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class fu extends ms{constructor(e,t=Yn,n=fs,s,r,a=Qt,o=Qt,c,l=wi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pu extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fn extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function g(v,p,m,S,b,x,A,E,M,y,N){const L=x/M,I=A/y,k=x/2,q=A/2,P=E/2,z=M+1,D=y+1;let U=0,G=0;const w=new T;for(let O=0;O<D;O++){const B=O*I-q;for(let j=0;j<z;j++){const re=j*L-k;w[v]=re*S,w[p]=B*b,w[m]=P,l.push(w.x,w.y,w.z),w[v]=0,w[p]=0,w[m]=E>0?1:-1,h.push(w.x,w.y,w.z),u.push(j/M),u.push(1-O/y),U+=1}}for(let O=0;O<y;O++)for(let B=0;B<M;B++){const j=d+B+z*O,re=d+B+z*(O+1),X=d+(B+1)+z*(O+1),oe=d+(B+1)+z*O;c.push(j,re,oe),c.push(re,X,oe),G+=6}o.addGroup(f,G,N),f+=G,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tl extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new T,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const v=[],p=n/2;let m=0;S(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function S(){const x=new T,A=new T;let E=0;const M=(t-e)/n;for(let y=0;y<=r;y++){const N=[],L=y/r,I=L*(t-e)+e;for(let k=0;k<=s;k++){const q=k/s,P=q*c+o,z=Math.sin(P),D=Math.cos(P);A.x=I*z,A.y=-L*n+p,A.z=I*D,u.push(A.x,A.y,A.z),x.set(z,M,D).normalize(),d.push(x.x,x.y,x.z),f.push(q,1-L),N.push(g++)}v.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){const L=v[N][y],I=v[N+1][y],k=v[N+1][y+1],q=v[N][y+1];(e>0||N!==0)&&(h.push(L,I,q),E+=3),(t>0||N!==r-1)&&(h.push(I,k,q),E+=3)}l.addGroup(m,E,0),m+=E}function b(x){const A=g,E=new ue,M=new T;let y=0;const N=x===!0?e:t,L=x===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),g++;const I=g;for(let k=0;k<=s;k++){const P=k/s*c+o,z=Math.cos(P),D=Math.sin(P);M.x=N*D,M.y=p*L,M.z=N*z,u.push(M.x,M.y,M.z),d.push(0,L,0),E.x=z*.5+.5,E.y=D*.5*L+.5,f.push(E.x,E.y),g++}for(let k=0;k<s;k++){const q=A+k,P=I+k;x===!0?h.push(P,P+1,q):h.push(P+1,P,q),y+=3}l.addGroup(m,y,x===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fi extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Nr=new T,Ur=new T,Za=new T,Fr=new Mn;class bf extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(us*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:v,b:p,c:m}=Fr;if(v.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),m.fromBufferAttribute(o,l[2]),Fr.getNormal(Za),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const b=(S+1)%3,x=u[S],A=u[b],E=Fr[h[S]],M=Fr[h[b]],y=`${x}_${A}`,N=`${A}_${x}`,L=d.get(N);L?(Za.dot(L.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(M.x,M.y,M.z)),d.set(N,null)):d.has(y)||d.set(y,{index0:l[S],index1:l[b],normal:Za.clone()})}}for(const g of d.values())if(g){const{index0:v,index1:p}=g;Nr.fromBufferAttribute(o,v),Ur.fromBufferAttribute(o,p),f.push(Nr.x,Nr.y,Nr.z),f.push(Ur.x,Ur.y,Ur.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new T,s=[],r=[],a=[],o=new T,c=new lt;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Al extends Jn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class wf extends Al{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Rl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Nc=new T,Uc=new T,Ka=new Rl,Ja=new Rl,Qa=new Rl;class Qs extends Jn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),l=Uc);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Ka.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,p),Ja.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,p),Qa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ka.calc(c),Ja.calc(c),Qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Ef(i,e){const t=1-i;return t*t*e}function Tf(i,e){return 2*(1-i)*i*e}function Af(i,e){return i*i*e}function Vs(i,e,t,n){return Ef(i,e)+Tf(i,t)+Af(i,n)}function Rf(i,e){const t=1-i;return t*t*t*e}function Cf(i,e){const t=1-i;return 3*t*t*i*e}function Pf(i,e){return 3*(1-i)*i*i*e}function Lf(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return Rf(i,e)+Cf(i,t)+Pf(i,n)+Lf(i,s)}class mu extends Jn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class If extends Jn{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gu extends Jn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Df extends Jn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vu extends Jn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class va extends Jn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fc(o,c.x,l.x,h.x,u.x),Fc(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:wf,CatmullRomCurve3:Qs,CubicBezierCurve:mu,CubicBezierCurve3:If,EllipseCurve:Al,LineCurve:gu,LineCurve3:Df,QuadraticBezierCurve:vu,QuadraticBezierCurve3:va,SplineCurve:xu});class Nf extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class js extends Nf{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gu(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new vu(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new mu(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new xu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Al(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qn extends js{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new js().fromJSON(s))}return this}}function Uf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=_u(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=kf(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){const f=i[d],g=i[d+1];f<o&&(o=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return er(r,a,t,o,c,l,0),a}function _u(i,e,t,n,s){let r;if(s===Jf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Oc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Oc(a/n|0,i[a],i[a+1],r);return r&&gs(r,r.next)&&(nr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Of(i,n,s,r):Ff(i)){e.push(c.i,i.i,l.i),nr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Bf(Oi(i),e),er(i,e,t,n,s,r,2)):a===2&&zf(i,e,t,n,s,r):er(Oi(i),e,t,n,s,r,1);break}}}function Ff(i){const e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ks(s,o,r,c,a,l,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Of(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),g=Math.min(h,u,d),v=Math.max(o,c,l),p=Math.max(h,u,d),m=Zo(f,g,e,t,n),S=Zo(v,p,e,t,n);let b=i.prevZ,x=i.nextZ;for(;b&&b.z>=m&&x&&x.z<=S;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&ks(o,h,c,u,l,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ks(o,h,c,u,l,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=m;){if(b.x>=f&&b.x<=v&&b.y>=g&&b.y<=p&&b!==s&&b!==a&&ks(o,h,c,u,l,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&ks(o,h,c,u,l,d,x.x,x.y)&&Ut(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gs(n,s)&&Su(n,t,t.next,s)&&tr(n,s)&&tr(s,n)&&(e.push(n.i,t.i,s.i),nr(t),nr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function zf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&$f(a,o)){let c=yu(a,o);a=Oi(a,a.next),c=Oi(c,c.next),er(a,e,t,n,s,r,0),er(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function kf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=_u(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Yf(l))}s.sort(Gf);for(let r=0;r<s.length;r++)t=Hf(s[r],t);return t}function Gf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hf(i,e){const t=Vf(i,e);if(!t)return e;const n=yu(t,i);return Oi(n,n.next),Oi(t,t.next)}function Vf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(gs(i,t))return t;do{if(gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Mu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);tr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Wf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Wf(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Xf(i,e,t,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,qf(s)}function qf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Mu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Mu(i,e,t,n,s,r,a,o)}function $f(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Zf(i,e)&&(tr(i,e)&&tr(e,i)&&Kf(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||gs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gs(i,e){return i.x===e.x&&i.y===e.y}function Su(i,e,t,n){const s=Br(Ut(i,e,t)),r=Br(Ut(i,e,n)),a=Br(Ut(t,n,i)),o=Br(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Or(i,t,e)||r===0&&Or(i,n,e)||a===0&&Or(t,i,n)||o===0&&Or(t,e,n))}function Or(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Br(i){return i>0?1:i<0?-1:0}function Zf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Su(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Kf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yu(i,e){const t=Ko(i.i,i.x,i.y),n=Ko(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oc(i,e,t,n){const s=Ko(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ko(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Qf{static triangulate(e,t,n=2){return Uf(e,t,n)}}class ri{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ri.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Bc(e),zc(n,e);let a=e.length;t.forEach(Bc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zc(n,t[c]);const o=Qf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Bc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ci extends ft{constructor(e=new qn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:jf;let b,x=!1,A,E,M,y;if(m){b=m.getSpacedPoints(h),x=!0,d=!1;const ie=m.isCatmullRomCurve3?m.closed:!1;A=m.computeFrenetFrames(h,ie),E=new T,M=new T,y=new T}d||(p=0,f=0,g=0,v=0);const N=o.extractPoints(l);let L=N.shape;const I=N.holes;if(!ri.isClockWise(L)){L=L.reverse();for(let ie=0,fe=I.length;ie<fe;ie++){const Z=I[ie];ri.isClockWise(Z)&&(I[ie]=Z.reverse())}}function q(ie){const Z=10000000000000001e-36;let de=ie[0];for(let Y=1;Y<=ie.length;Y++){const _e=Y%ie.length,Ae=ie[_e],Ce=Ae.x-de.x,Ve=Ae.y-de.y,We=Ce*Ce+Ve*Ve,V=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(de.x),Math.abs(de.y)),Xe=Z*V*V;if(We<=Xe){ie.splice(_e,1),Y--;continue}de=Ae}}q(L),I.forEach(q);const P=I.length,z=L;for(let ie=0;ie<P;ie++){const fe=I[ie];L=L.concat(fe)}function D(ie,fe,Z){return fe||gt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,Z)}const U=L.length;function G(ie,fe,Z){let de,Y,_e;const Ae=ie.x-fe.x,Ce=ie.y-fe.y,Ve=Z.x-ie.x,We=Z.y-ie.y,V=Ae*Ae+Ce*Ce,Xe=Ae*We-Ce*Ve;if(Math.abs(Xe)>Number.EPSILON){const $e=Math.sqrt(V),je=Math.sqrt(Ve*Ve+We*We),Me=fe.x-Ce/$e,mt=fe.y+Ae/$e,Ge=Z.x-We/je,qe=Z.y+Ve/je,R=((Ge-Me)*We-(qe-mt)*Ve)/(Ae*We-Ce*Ve);de=Me+Ae*R-ie.x,Y=mt+Ce*R-ie.y;const _=de*de+Y*Y;if(_<=2)return new ue(de,Y);_e=Math.sqrt(_/2)}else{let $e=!1;Ae>Number.EPSILON?Ve>Number.EPSILON&&($e=!0):Ae<-Number.EPSILON?Ve<-Number.EPSILON&&($e=!0):Math.sign(Ce)===Math.sign(We)&&($e=!0),$e?(de=-Ce,Y=Ae,_e=Math.sqrt(V)):(de=Ae,Y=Ce,_e=Math.sqrt(V/2))}return new ue(de/_e,Y/_e)}const w=[];for(let ie=0,fe=z.length,Z=fe-1,de=ie+1;ie<fe;ie++,Z++,de++)Z===fe&&(Z=0),de===fe&&(de=0),w[ie]=G(z[ie],z[Z],z[de]);const O=[];let B,j=w.concat();for(let ie=0,fe=P;ie<fe;ie++){const Z=I[ie];B=[];for(let de=0,Y=Z.length,_e=Y-1,Ae=de+1;de<Y;de++,_e++,Ae++)_e===Y&&(_e=0),Ae===Y&&(Ae=0),B[de]=G(Z[de],Z[_e],Z[Ae]);O.push(B),j=j.concat(B)}let re;if(p===0)re=ri.triangulateShape(z,I);else{const ie=[],fe=[];for(let Z=0;Z<p;Z++){const de=Z/p,Y=f*Math.cos(de*Math.PI/2),_e=g*Math.sin(de*Math.PI/2)+v;for(let Ae=0,Ce=z.length;Ae<Ce;Ae++){const Ve=D(z[Ae],w[Ae],_e);xe(Ve.x,Ve.y,-Y),de===0&&ie.push(Ve)}for(let Ae=0,Ce=P;Ae<Ce;Ae++){const Ve=I[Ae];B=O[Ae];const We=[];for(let V=0,Xe=Ve.length;V<Xe;V++){const $e=D(Ve[V],B[V],_e);xe($e.x,$e.y,-Y),de===0&&We.push($e)}de===0&&fe.push(We)}}re=ri.triangulateShape(ie,fe)}const X=re.length,oe=g+v;for(let ie=0;ie<U;ie++){const fe=d?D(L[ie],j[ie],oe):L[ie];x?(M.copy(A.normals[0]).multiplyScalar(fe.x),E.copy(A.binormals[0]).multiplyScalar(fe.y),y.copy(b[0]).add(M).add(E),xe(y.x,y.y,y.z)):xe(fe.x,fe.y,0)}for(let ie=1;ie<=h;ie++)for(let fe=0;fe<U;fe++){const Z=d?D(L[fe],j[fe],oe):L[fe];x?(M.copy(A.normals[ie]).multiplyScalar(Z.x),E.copy(A.binormals[ie]).multiplyScalar(Z.y),y.copy(b[ie]).add(M).add(E),xe(y.x,y.y,y.z)):xe(Z.x,Z.y,u/h*ie)}for(let ie=p-1;ie>=0;ie--){const fe=ie/p,Z=f*Math.cos(fe*Math.PI/2),de=g*Math.sin(fe*Math.PI/2)+v;for(let Y=0,_e=z.length;Y<_e;Y++){const Ae=D(z[Y],w[Y],de);xe(Ae.x,Ae.y,u+Z)}for(let Y=0,_e=I.length;Y<_e;Y++){const Ae=I[Y];B=O[Y];for(let Ce=0,Ve=Ae.length;Ce<Ve;Ce++){const We=D(Ae[Ce],B[Ce],de);x?xe(We.x,We.y+b[h-1].y,b[h-1].x+Z):xe(We.x,We.y,u+Z)}}}ge(),le();function ge(){const ie=s.length/3;if(d){let fe=0,Z=U*fe;for(let de=0;de<X;de++){const Y=re[de];Fe(Y[2]+Z,Y[1]+Z,Y[0]+Z)}fe=h+p*2,Z=U*fe;for(let de=0;de<X;de++){const Y=re[de];Fe(Y[0]+Z,Y[1]+Z,Y[2]+Z)}}else{for(let fe=0;fe<X;fe++){const Z=re[fe];Fe(Z[2],Z[1],Z[0])}for(let fe=0;fe<X;fe++){const Z=re[fe];Fe(Z[0]+U*h,Z[1]+U*h,Z[2]+U*h)}}n.addGroup(ie,s.length/3-ie,0)}function le(){const ie=s.length/3;let fe=0;pe(z,fe),fe+=z.length;for(let Z=0,de=I.length;Z<de;Z++){const Y=I[Z];pe(Y,fe),fe+=Y.length}n.addGroup(ie,s.length/3-ie,1)}function pe(ie,fe){let Z=ie.length;for(;--Z>=0;){const de=Z;let Y=Z-1;Y<0&&(Y=ie.length-1);for(let _e=0,Ae=h+p*2;_e<Ae;_e++){const Ce=U*_e,Ve=U*(_e+1),We=fe+de+Ce,V=fe+Y+Ce,Xe=fe+Y+Ve,$e=fe+de+Ve;Te(We,V,Xe,$e)}}}function xe(ie,fe,Z){c.push(ie),c.push(fe),c.push(Z)}function Fe(ie,fe,Z){Ie(ie),Ie(fe),Ie(Z);const de=s.length/3,Y=S.generateTopUV(n,s,de-3,de-2,de-1);Ee(Y[0]),Ee(Y[1]),Ee(Y[2])}function Te(ie,fe,Z,de){Ie(ie),Ie(fe),Ie(de),Ie(fe),Ie(Z),Ie(de);const Y=s.length/3,_e=S.generateSideWallUV(n,s,Y-6,Y-3,Y-2,Y-1);Ee(_e[0]),Ee(_e[1]),Ee(_e[3]),Ee(_e[1]),Ee(_e[2]),Ee(_e[3])}function Ie(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ee(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ep(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new ci(n,e.options)}}const jf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],v=e[r*3],p=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-u),new ue(d,1-g),new ue(v,1-m)]:[new ue(o,1-c),new ue(h,1-u),new ue(f,1-g),new ue(p,1-m)]}};function ep(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gi extends ft{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new T,d=new ue,f=new T,g=new T,v=new T;let p=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=t;S++){const b=n+S*h*s,x=Math.sin(b),A=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*x,u.y=e[E].y,u.z=e[E].x*A,a.push(u.x,u.y,u.z),d.x=S/t,d.y=E/(e.length-1),o.push(d.x,d.y);const M=c[3*E+0]*x,y=c[3*E+1],N=c[3*E+0]*A;l.push(M,y,N)}}for(let S=0;S<t;S++)for(let b=0;b<e.length-1;b++){const x=b+S*e.length,A=x,E=x+e.length,M=x+e.length+1,y=x+1;r.push(A,E,y),r.push(M,y,E)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.points,e.segments,e.phiStart,e.phiLength)}}class Ot extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<h;m++){const S=m*d-a;for(let b=0;b<l;b++){const x=b*u-r;g.push(x,-S,0),v.push(0,0,1),p.push(b/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let S=0;S<o;S++){const b=S+l*m,x=S+l*(m+1),A=S+1+l*(m+1),E=S+1+l*m;f.push(b,x,E),f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cl extends ft{constructor(e=new qn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function l(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const g=d.holes;ri.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const S=g[p];ri.isClockWise(S)===!0&&(g[p]=S.reverse())}const v=ri.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const S=g[p];f=f.concat(S)}for(let p=0,m=f.length;p<m;p++){const S=f[p];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let p=0,m=v.length;p<m;p++){const S=v[p],b=S[0]+u,x=S[1]+u,A=S[2]+u;n.push(b,x,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return tp(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Cl(n,e.curveSegments)}}function tp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Pt extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new T,d=new T,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const S=[],b=m/n,x=a+b*o,A=e*Math.cos(x),E=Math.sqrt(e*e-A*A);let M=0;m===0&&a===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){const N=y/t,L=s+N*r;u.x=-E*Math.cos(L),u.y=A,u.z=E*Math.sin(L),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(N+M,1-b),S.push(l++)}h.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){const b=h[m][S+1],x=h[m][S],A=h[m+1][S],E=h[m+1][S+1];(m!==0||a>0)&&f.push(b,x,E),(m!==n-1||c<Math.PI)&&f.push(x,A,E)}this.setIndex(f),this.setAttribute("position",new Ze(g,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ai extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new T,f=new T,g=new T;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let m=0;m<=s;m++){const S=m/s*r;f.x=(e+t*Math.cos(p))*Math.cos(S),f.y=(e+t*Math.cos(p))*Math.sin(S),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(S),d.y=e*Math.sin(S),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const m=(s+1)*v+p-1,S=(s+1)*(v-1)+p-1,b=(s+1)*(v-1)+p,x=(s+1)*v+p;c.push(m,S,x),c.push(S,b,x)}this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ai(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class vs extends ft{constructor(e=new va(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,c=new T,l=new ue;let h=new T;const u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function v(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),S(),m()}function p(b){h=e.getPointAt(b/t,h);const x=a.normals[b],A=a.binormals[b];for(let E=0;E<=s;E++){const M=E/s*Math.PI*2,y=Math.sin(M),N=-Math.cos(M);c.x=N*x.x+y*A.x,c.y=N*x.y+y*A.y,c.z=N*x.z+y*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let b=1;b<=t;b++)for(let x=1;x<=s;x++){const A=(s+1)*(b-1)+(x-1),E=(s+1)*b+(x-1),M=(s+1)*b+x,y=(s+1)*(b-1)+x;g.push(A,E,y),g.push(E,M,y)}}function S(){for(let b=0;b<=t;b++)for(let x=0;x<=s;x++)l.x=b/t,l.y=x/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vs(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function xs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(kc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=xs(i[t]);for(const s in n)e[s]=n[s]}return e}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function np(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function bu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const ir={clone:xs,merge:cn};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class At extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=np(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class wu extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class un extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class rp extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ap extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ja={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class op{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lp=new op;class Pl{constructor(e){this.manager=e!==void 0?e:lp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class cp extends Pl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ja.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=is.get(a);u===void 0&&(u=[],is.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Zs("img");function c(){h(),t&&t(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ja.remove(`image:${e}`);const d=is.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class xa extends Pl{constructor(e){super(e)}load(e,t,n,s){const r=new en,a=new cp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ll extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class hp extends Ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eo=new lt,Hc=new T,Vc=new T;class Eu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new T,kr=new $n,Bn=new T;class Tu extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,kr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zr,kr,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,Bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const xi=new T,Wc=new ue,Xc=new ue;class wn extends Tu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xi.x,xi.y).multiplyScalar(-e/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-e/xi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class up extends Eu{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}}class an extends Ll{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new up}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Il extends Tu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class dp extends Eu{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class to extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ss=-90,rs=1;class Jo extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(ss,rs,e,t);s.layers=this.layers,this.add(s);const r=new wn(ss,rs,e,t);r.layers=this.layers,this.add(r);const a=new wn(ss,rs,e,t);a.layers=this.layers,this.add(a);const o=new wn(ss,rs,e,t);o.layers=this.layers,this.add(o);const c=new wn(ss,rs,e,t);c.layers=this.layers,this.add(c);const l=new wn(ss,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class fp extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class pp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function mp(){this._document.hidden===!1&&this.reset()}const qc=new lt;class gp{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(e,t=!0,n=[]){return Qo(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qo(e[s],this,n,t);return n.sort(Yc),n}}function Yc(i,e){return i.distance-e.distance}function Qo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Qo(r[a],e,t,!0)}}function $c(i,e,t,n){const s=vp(n);switch(t){case Jh:return i*e;case fl:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case Xn:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Kr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case vo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case So:case yo:case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case na:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Ho:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vp(i){switch(i){case _n:case Yh:return{byteLength:1,components:1};case Ys:case $h:case fn:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case Yn:case hl:case Dn:return{byteLength:4,components:1};case Zh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function Au(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xp(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mp=`#ifdef USE_ALPHAHASH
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
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ip=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,a0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,h0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,u0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m0=`PhysicalMaterial material;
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
#endif`,g0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,S0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,L0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I0=`#if defined( USE_MORPHCOLORS )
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
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Em=`#if DEPTH_PACKING == 3200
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
}`,Tm=`#define DISTANCE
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Im=`#include <common>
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,qm=`uniform float size;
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
}`,Ym=`uniform vec3 diffuse;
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
}`,$m=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:_p,alphahash_pars_fragment:Mp,alphamap_fragment:Sp,alphamap_pars_fragment:yp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Pp,bsdfs:Lp,iridescence_fragment:Ip,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:zp,color_pars_vertex:kp,color_vertex:Gp,common:Hp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:Yp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:Kp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Qp,envmap_pars_vertex:jp,envmap_physical_pars_fragment:h0,envmap_vertex:e0,fog_vertex:t0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:a0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:l0,lights_pars_begin:c0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:v0,lights_fragment_maps:x0,lights_fragment_end:_0,lightprobes_pars_fragment:M0,logdepthbuf_fragment:S0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:w0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:L0,morphcolor_vertex:I0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:O0,normal_pars_fragment:B0,normal_pars_vertex:z0,normal_vertex:k0,normalmap_pars_fragment:G0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:$0,project_vertex:Z0,dithering_fragment:K0,dithering_pars_fragment:J0,roughnessmap_fragment:Q0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:vm,background_vert:xm,background_frag:_m,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:ym,cube_frag:bm,depth_vert:wm,depth_frag:Em,distance_vert:Tm,distance_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Im,meshbasic_frag:Dm,meshlambert_vert:Nm,meshlambert_frag:Um,meshmatcap_vert:Fm,meshmatcap_frag:Om,meshnormal_vert:Bm,meshnormal_frag:zm,meshphong_vert:km,meshphong_frag:Gm,meshphysical_vert:Hm,meshphysical_frag:Vm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:qm,points_frag:Ym,shadow_vert:$m,shadow_frag:Zm,sprite_vert:Km,sprite_frag:Jm},Ne={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Hn={basic:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:cn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:cn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new ve(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:cn([Ne.points,Ne.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:cn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:cn([Ne.common,Ne.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:cn([Ne.sprite,Ne.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:cn([Ne.common,Ne.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:cn([Ne.lights,Ne.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};Hn.physical={uniforms:cn([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const Gr={r:0,b:0,g:0},Qm=new lt,Ru=new tt;Ru.set(-1,0,0,0,1,0,0,0,1);function jm(i,e,t,n,s,r){const a=new ve(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){const x=S.backgroundBlurriness>0;b=e.get(b,x)}return b}function g(S){let b=!1;const x=f(S);x===null?p(a,o):x&&x.isColor&&(p(x,1),b=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){const x=f(b);x&&x.isCubeTexture?(l===void 0&&(l=new Re(new Fn(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:xs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Qm.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ru),l.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Re(new Ot(2,2),new At({name:"BackgroundMaterial",uniforms:xs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=dt.getTransfer(x.colorSpace)!==St,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,b){S.getRGB(Gr,bu(i)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,b,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,p(a,o)},render:g,addToRenderList:v,dispose:m}}function eg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(I,k,q,P,z){let D=!1;const U=u(I,P,q,k);r!==U&&(r=U,l(r.object)),D=f(I,P,q,z),D&&g(I,P,q,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,x(I,k,q,P),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,k,q,P){const z=P.wireframe===!0;let D=n[k.id];D===void 0&&(D={},n[k.id]=D);const U=I.isInstancedMesh===!0?I.id:0;let G=D[U];G===void 0&&(G={},D[U]=G);let w=G[q.id];w===void 0&&(w={},G[q.id]=w);let O=w[z];return O===void 0&&(O=d(c()),w[z]=O),O}function d(I){const k=[],q=[],P=[];for(let z=0;z<t;z++)k[z]=0,q[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,k,q,P){const z=r.attributes,D=k.attributes;let U=0;const G=q.getAttributes();for(const w in G)if(G[w].location>=0){const B=z[w];let j=D[w];if(j===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(j=I.instanceColor)),B===void 0||B.attribute!==j||j&&B.data!==j.data)return!0;U++}return r.attributesNum!==U||r.index!==P}function g(I,k,q,P){const z={},D=k.attributes;let U=0;const G=q.getAttributes();for(const w in G)if(G[w].location>=0){let B=D[w];B===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(B=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(B=I.instanceColor));const j={};j.attribute=B,B&&B.data&&(j.data=B.data),z[w]=j,U++}r.attributes=z,r.attributesNum=U,r.index=P}function v(){const I=r.newAttributes;for(let k=0,q=I.length;k<q;k++)I[k]=0}function p(I){m(I,0)}function m(I,k){const q=r.newAttributes,P=r.enabledAttributes,z=r.attributeDivisors;q[I]=1,P[I]===0&&(i.enableVertexAttribArray(I),P[I]=1),z[I]!==k&&(i.vertexAttribDivisor(I,k),z[I]=k)}function S(){const I=r.newAttributes,k=r.enabledAttributes;for(let q=0,P=k.length;q<P;q++)k[q]!==I[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function b(I,k,q,P,z,D,U){U===!0?i.vertexAttribIPointer(I,k,q,z,D):i.vertexAttribPointer(I,k,q,P,z,D)}function x(I,k,q,P){v();const z=P.attributes,D=q.getAttributes(),U=k.defaultAttributeValues;for(const G in D){const w=D[G];if(w.location>=0){let O=z[G];if(O===void 0&&(G==="instanceMatrix"&&I.instanceMatrix&&(O=I.instanceMatrix),G==="instanceColor"&&I.instanceColor&&(O=I.instanceColor)),O!==void 0){const B=O.normalized,j=O.itemSize,re=e.get(O);if(re===void 0)continue;const X=re.buffer,oe=re.type,ge=re.bytesPerElement,le=oe===i.INT||oe===i.UNSIGNED_INT||O.gpuType===hl;if(O.isInterleavedBufferAttribute){const pe=O.data,xe=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,Fe=O.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Te=0;Te<w.locationSize;Te++)m(w.location+Te,pe.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Te=0;Te<w.locationSize;Te++)p(w.location+Te);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Te=0;Te<w.locationSize;Te++)b(w.location+Te,j/w.locationSize,oe,B,xe*ge,(Fe+j/w.locationSize*Te)*ge,le)}else{if(O.isInstancedBufferAttribute){for(let pe=0;pe<w.locationSize;pe++)m(w.location+pe,O.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let pe=0;pe<w.locationSize;pe++)p(w.location+pe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pe=0;pe<w.locationSize;pe++)b(w.location+pe,j/w.locationSize,oe,B,j*ge,j/w.locationSize*pe*ge,le)}}else if(U!==void 0){const B=U[G];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(w.location,B);break;case 3:i.vertexAttrib3fv(w.location,B);break;case 4:i.vertexAttrib4fv(w.location,B);break;default:i.vertexAttrib1fv(w.location,B)}}}}S()}function A(){N();for(const I in n){const k=n[I];for(const q in k){const P=k[q];for(const z in P){const D=P[z];for(const U in D)h(D[U].object),delete D[U];delete P[z]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const k=n[I.id];for(const q in k){const P=k[q];for(const z in P){const D=P[z];for(const U in D)h(D[U].object),delete D[U];delete P[z]}}delete n[I.id]}function M(I){for(const k in n){const q=n[k];for(const P in q){const z=q[P];if(z[I.id]===void 0)continue;const D=z[I.id];for(const U in D)h(D[U].object),delete D[U];delete z[I.id]}}}function y(I){for(const k in n){const q=n[k],P=I.isInstancedMesh===!0?I.id:0,z=q[P];if(z!==void 0){for(const D in z){const U=z[D];for(const G in U)h(U[G].object),delete U[G];delete z[D]}delete q[P],Object.keys(q).length===0&&delete n[k]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:p,disableUnusedAttributes:S}}function tg(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ng(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Xn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const y=M===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==_n&&M!==Dn&&!y&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:x,maxSamples:A,samples:E}}function ig(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Mi,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const S=r?0:n,b=S*4;let x=m.clippingState||null;c.value=x,x=h(g,d,b,f);for(let A=0;A!==b;++A)x[A]=t[A];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,S=d.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(u[b]).applyMatrix4(S,o),a.normal.toArray(p,x),p[x+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Dl extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new El(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Di});r.uniforms.tEquirect.value=t;const a=new Re(s,r),o=t.minFilter;return t.minFilter===In&&(t.minFilter=jt),new Jo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Zc=256,sg=3,rg=20,Cu=256,Pu=16,ag=3,og=new T,lg=new ve;class sr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jo(1,10,null),this._boxMesh=new Re(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=og}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(lg));const p=new Jo(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=g,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,su(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===qs?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Kc(e,!1,!1),n=Math.log2(e)-sg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cg(),this._integrationMaterial=hg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Pu);for(let a=0;a<=n;a++){const o=sr.lodToRoughness(a,n);if(a>n-ag)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Cu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ug());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Kc(i,e,t){return new Dl(i,{minFilter:In,generateMipmaps:e,type:fn,colorSpace:sa,depthBuffer:t})}function rr(i,e,t){return new At({name:i,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Kt,blending:Di,depthTest:!1,depthWrite:!1})}function cg(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cu}u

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
	`)}function hg(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Pu}},`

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
	`)}function ug(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rg}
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
	`)}function Jc(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qc(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ba||f===wa)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const v=new Dl(g.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===ba||f===wa,v=f===fs||f===qs;if(g||v){let p=t.get(d);const m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new sr(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const S=d.image;return g&&S&&S.height>0||v&&S&&c(S)?(n===null&&(n=new sr(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ba?d.mapping=fs:f===wa&&(d.mapping=qs),d}function c(d){let f=0;const g=6;for(let v=0;v<g;v++)d[v]!==void 0&&f++;return f===g}function l(d){const f=d.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function fg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&hs("WebGLRenderer: "+n+" extension not supported."),s}}}function pg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);const v=r.get(g);v&&(e.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(g){const v=g.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(g){const v=g.index,p=g.attributes.position;let m=0;if(p===void 0)return;const S=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?cu:lu,x=new b(Math.ceil(S/3)*6,1),A=x.array;if(v!==null){const M=v.array;m=v.version;for(let y=0,N=0;y<S;y+=3){const L=M[y+0],I=M[y+1],k=M[y+2];A[N++]=L,A[N++]=I,A[N++]=I,A[N++]=k,A[N++]=k,A[N++]=L}}else{m=p.version;for(let M=0,y=0;M<S;M+=3){const N=M+0,L=M+1,I=M+2;A[y++]=N,A[y++]=L,A[y++]=L,A[y++]=I,A[y++]=I,A[y++]=N}}x.version=m;const E=r.get(g);E&&e.remove(E),r.set(g,x)}function d(g){const v=r.get(g);if(v){const p=g.index;p!==null&&v.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(const g in s){const v=s[g].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function mg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function gg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vg(i,e,t){const n=new WeakMap,s=new Nt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let N=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,A=1;x>e.maxTextureSize&&(A=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const E=new Float32Array(x*A*4*u),M=new ru(E,x,A,u);M.type=Dn,M.needsUpdate=!0;const y=b*4;for(let L=0;L<u;L++){const I=p[L],k=m[L],q=S[L],P=x*A*4*L;for(let z=0;z<I.count;z++){const D=z*y;f===!0&&(s.fromBufferAttribute(I,z),E[P+D+0]=s.x,E[P+D+1]=s.y,E[P+D+2]=s.z,E[P+D+3]=0),g===!0&&(s.fromBufferAttribute(k,z),E[P+D+4]=s.x,E[P+D+5]=s.y,E[P+D+6]=s.z,E[P+D+7]=0),v===!0&&(s.fromBufferAttribute(q,z),E[P+D+8]=s.x,E[P+D+9]=s.y,E[P+D+10]=s.z,E[P+D+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:M,size:new ue(x,A)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function xg(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const _g={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function Mg(i,e,t,n,s,r){const a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ft;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));const u=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new Il(-1,1,1,-1,0,1);let g=null,v=null,p=!1,m,S=null,b=[],x=!1;this.setSize=function(A,E){a.setSize(A,E),o!==null&&o.setSize(A,E),c!==null&&c.setSize(A,E);for(let M=0;M<b.length;M++){const y=b[M];y.setSize&&y.setSize(A,E)}},this.setEffects=function(A){b=A,x=b.length>0&&b[0].isRenderPass===!0;const E=a.width,M=a.height;b.length>0&&o===null&&(o=new pn(E,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(E,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(N=>N.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ms(E,M),r===!0&&(l.format=yi,l.type=ps)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let N=0;N<b.length;N++){const L=b[N];L.setSize&&L.setSize(E,M),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,E){if(p||A.toneMapping===oi&&b.length===0)return!1;if(S=E,E!==null){const M=E.width,y=E.height;(a.width!==M||a.height!==y)&&this.setSize(M,y)}return x===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=oi,!0},this.hasRenderPass=function(){return x},this.end=function(A,E){A.toneMapping=m,p=!0;let M=a,y=o;for(let N=0;N<b.length;N++){const L=b[N];L.enabled!==!1&&(L.render(A,y,M,E),L.needsSwap!==!1&&(M=y,y=y===o?c:o))}if(g!==A.outputColorSpace||v!==A.toneMapping){g=A.outputColorSpace,v=A.toneMapping,u.defines={},dt.getTransfer(g)===St&&(u.defines.SRGB_TRANSFER="");const N=_g[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,A.setRenderTarget(S),A.render(d,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Lu=new en,Iu=new ms(1,1),Du=new fu(1),Nu=new ru,Uu=new nf,Fu=new El,jc=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function Eg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),qt(t,n)}}function Tg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),qt(t,n)}}function Ag(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),qt(t,n)}}function Rg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function Pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function Ig(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function Ng(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function Ma(i){return i.version===0&&(i.compareFunction=tu,i.needsUpdate=!0),i}function Fg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ma(Iu):r=Lu,t.setTexture2D(e||r,s)}function Og(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uu,s)}function Bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ma(Du):r=Fu,t.setTextureCube(e||r,s)}function zg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nu,s)}function kg(i){switch(i){case 5126:return Sg;case 35664:return yg;case 35665:return bg;case 35666:return wg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Lg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}function Gg(i,e){i.uniform1fv(this.addr,e)}function Hg(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Vg(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $g(i,e){i.uniform1iv(this.addr,e)}function Zg(i,e){i.uniform2iv(this.addr,e)}function Kg(i,e){i.uniform3iv(this.addr,e)}function Jg(i,e){i.uniform4iv(this.addr,e)}function Qg(i,e){i.uniform1uiv(this.addr,e)}function jg(i,e){i.uniform2uiv(this.addr,e)}function ev(i,e){i.uniform3uiv(this.addr,e)}function tv(i,e){i.uniform4uiv(this.addr,e)}function nv(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ma(Iu):a=Lu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iv(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uu,r[a])}function sv(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ma(Du):a=Fu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rv(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Xt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nu,r[a])}function av(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return $g;case 35667:case 35671:return Zg;case 35668:case 35672:return Kg;case 35669:case 35673:return Jg;case 5125:return Qg;case 36294:return jg;case 36295:return ev;case 36296:return tv;case 35678:case 36198:case 36298:case 36306:case 35682:return nv;case 35679:case 36299:case 36307:return iv;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return rv}}class ov{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kg(t.type)}}class lv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=av(t.type)}}class cv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function sh(i,e){i.seq.push(e),i.map[e.id]=e}function hv(i,e,t){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sh(t,l===void 0?new ov(o,i,e):new lv(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new cv(o),sh(t,u)),t=u}}}class Jr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);hv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const uv=37297;let dv=0;function fv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ah=new tt;function pv(i){dt._getMatrix(ah,dt.workingColorSpace,i);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),o)}else return r}function mv(i,e){const t=pv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const gv={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[pa]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function vv(i,e){const t=gv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hr=new T;function xv(){dt.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function Mv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gs(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(yv,bv)}function bv(i,e){const t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jo(t)}const wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(wv,Ev)}function Ev(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Tv={[qr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function Av(i){return Tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Rv={[qs]:"ENVMAP_MODE_REFRACTION"};function Cv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Pv={[Xh]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function Lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pv[i.combine]||"ENVMAP_BLENDING_NONE"}function Iv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Av(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cv(t),u=Lv(t),d=_v(t),f=Mv(r),g=s.createProgram();let v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(v=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ot.tonemapping_pars_fragment:"",t.toneMapping!==oi?vv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,mv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),a=jo(a),a=lh(a,t),a=ch(a,t),o=jo(o),o=lh(o,t),o=ch(o,t),a=hh(a),o=hh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=m+v+a,b=m+p+o,x=rh(s,s.VERTEX_SHADER,S),A=rh(s,s.FRAGMENT_SHADER,b);s.attachShader(g,x),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(x)||"",q=s.getShaderInfoLog(A)||"",P=I.trim(),z=k.trim(),D=q.trim();let U=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,A);else{const w=oh(s,x,"vertex"),O=oh(s,A,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+P+`
`+w+`
`+O)}else P!==""?Je("WebGLProgram: Program Info Log:",P):(z===""||D==="")&&(G=!1);G&&(L.diagnostics={runnable:U,programLog:P,vertexShader:{log:z,prefix:v},fragmentShader:{log:D,prefix:p}})}s.deleteShader(x),s.deleteShader(A),M=new Jr(s,g),y=Sv(s,g)}let M;this.getUniforms=function(){return M===void 0&&E(this),M};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,uv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=A,this}let Dv=0;class Nv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Uv(e),t.set(e,n)),n}}class Uv{constructor(e){this.id=Dv++,this.code=e,this.usedTimes=0}}function Fv(i){return i===Ui||i===na||i===ia}function Ov(i,e,t,n,s,r){const a=new Sl,o=new Nv,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,y,N,L,I,k){const q=L.fog,P=I.geometry,z=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,D=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,U=e.get(M.envMap||z,D),G=d[M.type];let w=n.precision;M.precision!==null&&(w=n.getMaxPrecision(M.precision),w!==M.precision&&Je("WebGLProgram.getParameters:",M.precision,"not supported, using",w,"instead."));const O=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,B=O!==void 0?O.length:0;let j=0;P.morphAttributes.position!==void 0&&(j=1),P.morphAttributes.normal!==void 0&&(j=2),P.morphAttributes.color!==void 0&&(j=3);let re,X,oe,ge;if(G){const De=Hn[G];re=De.vertexShader,X=De.fragmentShader}else{re=M.vertexShader,X=M.fragmentShader;const De=o.getVertexShaderStage(M),yt=o.getFragmentShaderStage(M);o.update(M,De,yt),oe=De.id,ge=yt.id}const le=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),xe=I.isInstancedMesh===!0,Fe=I.isBatchedMesh===!0,Te=!!M.map,Ie=!!M.matcap,Ee=!!U,ie=Ee&&U.isPMREMTexture===!0,fe=!!M.aoMap,Z=!!M.lightMap,de=!!M.bumpMap&&M.wireframe===!1,Y=!!M.normalMap,_e=!!M.displacementMap,Ae=!!M.emissiveMap,Ce=!!M.metalnessMap,Ve=!!M.roughnessMap,We=M.anisotropy>0,V=M.clearcoat>0,Xe=M.diffuseRoughness>0,$e=M.dispersion>0,je=M.retroreflectivity>0,Me=M.iridescence>0,mt=M.sheen>0,Ge=M.transmission>0,qe=We&&!!M.anisotropyMap,R=V&&!!M.clearcoatMap,_=V&&!!M.clearcoatNormalMap,F=V&&!!M.clearcoatRoughnessMap,K=Xe&&!!M.diffuseRoughnessMap,$=Me&&!!M.iridescenceMap,te=Me&&!!M.iridescenceThicknessMap,ce=mt&&!!M.sheenColorMap,Q=mt&&!!M.sheenRoughnessMap,J=!!M.specularMap,me=!!M.specularColorMap,H=!!M.specularIntensityMap,he=Ge&&!!M.transmissionMap,se=Ge&&!!M.thicknessMap,be=!!M.gradientMap,Se=!!M.alphaMap,we=M.alphaTest>0,He=!!M.alphaHash,rt=!!M.extensions;let ye=oi;M.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Ke=ie?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,at={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:re,fragmentShader:X,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:w,batching:Fe,batchingColor:Fe&&I._colorsTexture!==null,instancing:xe,instancingColor:xe&&I.instanceColor!==null,instancingMorph:xe&&I.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Te,matcap:Ie,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:ie,envMapMaxLod:ie?Ke.length-1:null,envMapSize:ie?Ke[0].width:null,aoMap:fe,lightMap:Z,bumpMap:de,normalMap:Y,displacementMap:_e,emissiveMap:Ae,normalMapObjectSpace:Y&&M.normalMapType===Ed,normalMapTangentSpace:Y&&M.normalMapType===Yo,packedNormalMap:Y&&M.normalMapType===Yo&&Fv(M.normalMap.format),metalnessMap:Ce,roughnessMap:Ve,anisotropy:We,anisotropyMap:qe,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:_,clearcoatRoughnessMap:F,diffuseRoughness:Xe,diffuseRoughnessMap:K,dispersion:$e,retroreflection:je,iridescence:Me,iridescenceMap:$,iridescenceThicknessMap:te,sheen:mt,sheenColorMap:ce,sheenRoughnessMap:Q,specularMap:J,specularColorMap:me,specularIntensityMap:H,transmission:Ge,transmissionMap:he,thicknessMap:se,gradientMap:be,opaque:M.transparent===!1&&M.blending===bi&&M.alphaToCoverage===!1,alphaMap:Se,alphaTest:we,alphaHash:He,combine:M.combine,mapUv:Te&&f(M.map.channel),aoMapUv:fe&&f(M.aoMap.channel),lightMapUv:Z&&f(M.lightMap.channel),bumpMapUv:de&&f(M.bumpMap.channel),normalMapUv:Y&&f(M.normalMap.channel),displacementMapUv:_e&&f(M.displacementMap.channel),emissiveMapUv:Ae&&f(M.emissiveMap.channel),metalnessMapUv:Ce&&f(M.metalnessMap.channel),roughnessMapUv:Ve&&f(M.roughnessMap.channel),anisotropyMapUv:qe&&f(M.anisotropyMap.channel),clearcoatMapUv:R&&f(M.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&f(M.diffuseRoughnessMap.channel),iridescenceMapUv:$&&f(M.iridescenceMap.channel),iridescenceThicknessMapUv:te&&f(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(M.sheenRoughnessMap.channel),specularMapUv:J&&f(M.specularMap.channel),specularColorMapUv:me&&f(M.specularColorMap.channel),specularIntensityMapUv:H&&f(M.specularIntensityMap.channel),transmissionMapUv:he&&f(M.transmissionMap.channel),thicknessMapUv:se&&f(M.thicknessMap.channel),alphaMapUv:Se&&f(M.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Y||We),vertexNormals:!!P.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Te||Se),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||P.attributes.normal===void 0&&Y===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:j,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:k.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:Ae&&M.emissiveMap.isVideoTexture===!0&&dt.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===xt,flipSided:M.side===Kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:rt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&M.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at}function v(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const N in M.defines)y.push(N),y.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(p(y,M),m(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function p(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapPMREM),M.push(y.envMapMaxLod),M.push(y.envMapSize),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.diffuseRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.numSunLights),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numSunLightShadows),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.numLightProbeGrids),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function m(M,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function S(M){const y=d[M.type];let N;if(y){const L=Hn[y];N=ir.clone(L.uniforms)}else N=M.uniforms;return N}function b(M,y){let N=h.get(y);return N!==void 0?++N.usedTimes:(N=new Iv(i,y,M,s),l.push(N),h.set(y,N)),N}function x(M){if(--M.usedTimes===0){const y=l.indexOf(M);l[y]=l[l.length-1],l.pop(),h.delete(M.cacheKey),M.destroy()}}function A(M){o.remove(M)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:S,acquireProgram:b,releaseProgram:x,releaseShaderCache:A,programs:l,dispose:E}}function Bv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,v,p,m){let S=i[e];return S===void 0?(S={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:m},i[e]=S):(S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=a(d),S.groupOrder=v,S.renderOrder=d.renderOrder,S.z=p,S.group=m),e++,S}function c(d,f,g,v,p,m,S){S.reversedDepth===!0&&(p=-p);const b=o(d,f,g,v,p,m);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):t.push(b)}function l(d,f,g,v,p,m){const S=o(d,f,g,v,p,m);g.transmission>0?n.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function h(d,f){t.length>1&&t.sort(d||zv),n.length>1&&n.sort(f||dh),s.length>1&&s.sort(f||dh)}function u(){for(let d=e,f=i.length;d<f;d++){const g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function kv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new fh,i.set(n,[a])):s>=r.length?(a=new fh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new ve};break;case"SpotLight":t={position:new T,direction:new T,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Hv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Vv=0;function Wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xv(i){const e=new Gv,t=Hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new lt,a=new lt;function o(l){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,S=0,b=0,x=0,A=0,E=0,M=0,y=0,N=0,L=0;l.sort(Wv);for(let k=0,q=l.length;k<q;k++){const P=l[k],z=P.color,D=P.intensity,U=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*D,u+=z.g*D,d+=z.b*D;else if(P.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(P.sh.coefficients[w],D);L++}else if(P.isSunLight){const w=e.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,B=t.get(P);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=B,n.sunShadowMap[g]=G;const j=O.getViewportCount();for(let re=0;re<j;re++)n.sunShadowMatrix[v+re]=O.getMatrix(re),n.sunShadowCascade[v+re]=O._cascadeData[re];v+=j,g++}n.sun[f]=w,f++}else if(P.isDirectionalLight){const w=e.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,B=t.get(P);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=P.shadow.matrix,A++}n.directional[p]=w,p++}else if(P.isSpotLight){const w=e.get(P);w.position.setFromMatrixPosition(P.matrixWorld),w.color.copy(z).multiplyScalar(D),w.distance=U,w.coneCos=Math.cos(P.angle),w.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),w.decay=P.decay,n.spot[S]=w;const O=P.shadow;if(P.map&&(n.spotLightMap[y]=P.map,y++,O.updateMatrices(P),P.castShadow&&N++),n.spotLightMatrix[S]=O.matrix,P.castShadow){const B=t.get(P);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,n.spotShadow[S]=B,n.spotShadowMap[S]=G,M++}S++}else if(P.isRectAreaLight){const w=e.get(P);w.color.copy(z).multiplyScalar(D),w.halfWidth.set(P.width*.5,0,0),w.halfHeight.set(0,P.height*.5,0),n.rectArea[b]=w,b++}else if(P.isPointLight){const w=e.get(P);if(w.color.copy(P.color).multiplyScalar(P.intensity),w.distance=P.distance,w.decay=P.decay,P.castShadow){const O=P.shadow,B=t.get(P);B.shadowIntensity=O.intensity,B.shadowBias=O.bias,B.shadowNormalBias=O.normalBias,B.shadowRadius=O.radius,B.shadowMapSize=O.mapSize,B.shadowCameraNear=O.camera.near,B.shadowCameraFar=O.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=G,n.pointShadowMatrix[m]=P.shadow.matrix,E++}n.point[m]=w,m++}else if(P.isHemisphereLight){const w=e.get(P);w.skyColor.copy(P.color).multiplyScalar(D),w.groundColor.copy(P.groundColor).multiplyScalar(D),n.hemi[x]=w,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==S||I.rectAreaLength!==b||I.hemiLength!==x||I.numSunShadows!==g||I.numDirectionalShadows!==A||I.numPointShadows!==E||I.numSpotShadows!==M||I.numSpotMaps!==y||I.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=b,n.point.length=m,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,I.sunLength=f,I.directionalLength=p,I.pointLength=m,I.spotLength=S,I.rectAreaLength=b,I.hemiLength=x,I.numSunShadows=g,I.numDirectionalShadows=A,I.numPointShadows=E,I.numSpotShadows=M,I.numSpotMaps=y,I.numLightProbes=L,n.version=Vv++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,p=0;const m=h.matrixWorldInverse;for(let S=0,b=l.length;S<b;S++){const x=l[S];if(x.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(m),u++}else if(x.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(x.isSpotLight){const A=n.spot[g];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function ph(i){const e=new Xv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function qv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ph(i),e.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zv=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Kv=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],mh=new lt,Ns=new T,io=new T;function Jv(i,e,t){let n=new Js;const s=new ue,r=new ue,a=new Nt,o=new rp,c=new ap,l={},h=t.maxTextureSize,u={[hi]:Kt,[Kt]:hi,[xt]:xt},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Yv,fragmentShader:$v}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ft;g.setAttribute("position",new st(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let m=this.type;this.render=function(E,M,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===nd&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Di),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const q=m!==this.type;q&&M.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=E.length;P<z;P++){const D=E[P],U=D.shadow;if(U===void 0){Je("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));const w=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=w,U.map===null||q===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===zs){if(D.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:Ui,type:fn,minFilter:jt,magFilter:jt,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new ms(s.x,s.y,Dn),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=wi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt}else D.isPointLight?(U.map=new Dl(s.x),U.map.depthTexture=new fu(s.x,Yn)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new ms(s.x,s.y,Yn)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=wi,this.type===qr?(U.map.depthTexture.compareFunction=w?eu:jh,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const O=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,y);const B=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let j=0;j<O;j++){const re=U.getCamera(j);if(D.isPointLight){const X=U.camera,oe=U.matrix,ge=D.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),Ns.setFromMatrixPosition(D.matrixWorld),X.position.copy(Ns),io.copy(X.position),io.add(Zv[j]),X.up.copy(Kv[j]),X.lookAt(io),X.updateMatrixWorld(),oe.makeTranslation(-Ns.x,-Ns.y,-Ns.z),mh.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),U._frustum.setFromProjectionMatrix(mh,X.coordinateSystem,X.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,j),i.clear();else{j===0&&(i.setRenderTarget(U.map),i.clear());const X=U.getViewport(j);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),k.viewport(a)}n=U.getFrustum(j),x(M,y,re,D,B,this.type)}U.isPointLightShadow!==!0&&this.type===zs&&S(U,y),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(N,L,I)};function S(E,M){const y=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new pn(s.x,s.y,{format:Ui,type:fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,y,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,y,f,v,null)}function b(E,M,y,N){let L=null;const I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const k=L.uuid,q=M.uuid;let P=l[k];P===void 0&&(P={},l[k]=P);let z=P[q];z===void 0&&(z=L.clone(),P[q]=z,M.addEventListener("dispose",A)),L=z}if(L.visible=M.visible,L.wireframe=M.wireframe,N===zs?L.side=M.shadowSide!==null?M.shadowSide:M.side:L.side=M.shadowSide!==null?M.shadowSide:u[M.side],L.alphaMap=M.alphaMap,L.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,L.map=M.map,L.clipShadows=M.clipShadows,L.clippingPlanes=M.clippingPlanes,L.clipIntersection=M.clipIntersection,L.displacementMap=M.displacementMap,L.displacementScale=M.displacementScale,L.displacementBias=M.displacementBias,L.wireframeLinewidth=M.wireframeLinewidth,L.linewidth=M.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const k=i.properties.get(L);k.light=y}return L}function x(E,M,y,N,L,I){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===zs)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const P=e.update(E),z=E.material;if(Array.isArray(z)){const D=P.groups;for(let U=0,G=D.length;U<G;U++){const w=D[U],O=z[w.materialIndex];if(O&&O.visible){const B=b(E,O,N,I);E.onBeforeShadow(i,E,M,y,P,B,w),i.renderBufferDirect(y,null,P,B,E,w),E.onAfterShadow(i,E,M,y,P,B,w)}}}else if(z.visible){const D=b(E,z,N,I);E.onBeforeShadow(i,E,M,y,P,D,null),i.renderBufferDirect(y,null,P,D,E,null),E.onAfterShadow(i,E,M,y,P,D,null)}}const q=E.children;for(let P=0,z=q.length;P<z;P++)x(q[P],M,y,N,L,I)}function A(E){E.target.removeEventListener("dispose",A);for(const y in l){const N=l[y],L=E.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Qv(i,e){function t(){let H=!1;const he=new Nt;let se=null;const be=new Nt(0,0,0,0);return{setMask:function(Se){se!==Se&&!H&&(i.colorMask(Se,Se,Se,Se),se=Se)},setLocked:function(Se){H=Se},setClear:function(Se,we,He,rt,ye){ye===!0&&(Se*=rt,we*=rt,He*=rt),he.set(Se,we,He,rt),be.equals(he)===!1&&(i.clearColor(Se,we,He,rt),be.copy(he))},reset:function(){H=!1,se=null,be.set(-1,0,0,0)}}}function n(){let H=!1,he=!1,se=null,be=null,Se=null;return{setReversed:function(we){if(he!==we){const He=e.get("EXT_clip_control");we?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),he=we;const rt=Se;Se=null,this.setClear(rt)}},getReversed:function(){return he},setTest:function(we){we?pe(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(we){se!==we&&!H&&(i.depthMask(we),se=we)},setFunc:function(we){if(he&&(we=Ud[we]),be!==we){switch(we){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=we}},setLocked:function(we){H=we},setClear:function(we){Se!==we&&(Se=we,he&&(we=1-we),i.clearDepth(we))},reset:function(){H=!1,se=null,be=null,Se=null,he=!1}}}function s(){let H=!1,he=null,se=null,be=null,Se=null,we=null,He=null,rt=null,ye=null;return{setTest:function(Ke){H||(Ke?pe(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(Ke){he!==Ke&&!H&&(i.stencilMask(Ke),he=Ke)},setFunc:function(Ke,at,De){(se!==Ke||be!==at||Se!==De)&&(i.stencilFunc(Ke,at,De),se=Ke,be=at,Se=De)},setOp:function(Ke,at,De){(we!==Ke||He!==at||rt!==De)&&(i.stencilOp(Ke,at,De),we=Ke,He=at,rt=De)},setLocked:function(Ke){H=Ke},setClear:function(Ke){ye!==Ke&&(i.clearStencil(Ke),ye=Ke)},reset:function(){H=!1,he=null,se=null,be=null,Se=null,we=null,He=null,rt=null,ye=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],v=null,p=!1,m=null,S=null,b=null,x=null,A=null,E=null,M=null,y=new ve(0,0,0),N=0,L=!1,I=null,k=null,q=null,P=null,z=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(w)[1]),U=G>=1):w.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),U=G>=2);let O=null,B={};const j=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),X=new Nt().fromArray(j),oe=new Nt().fromArray(re);function ge(H,he,se,be){const Se=new Uint8Array(4),we=i.createTexture();i.bindTexture(H,we),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<se;He++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Se):i.texImage2D(he+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Se);return we}const le={};le[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Xs),de(!1),Y(nc),pe(i.CULL_FACE),fe(Di);function pe(H){h[H]!==!0&&(i.enable(H),h[H]=!0)}function xe(H){h[H]!==!1&&(i.disable(H),h[H]=!1)}function Fe(H,he){return d[H]!==he?(i.bindFramebuffer(H,he),d[H]=he,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Te(H,he){let se=g,be=!1;if(H){se=f.get(he),se===void 0&&(se=[],f.set(he,se));const Se=H.textures;if(se.length!==Se.length||se[0]!==i.COLOR_ATTACHMENT0){for(let we=0,He=Se.length;we<He;we++)se[we]=i.COLOR_ATTACHMENT0+we;se.length=Se.length,be=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,be=!0);be&&i.drawBuffers(se)}function Ie(H){return v!==H?(i.useProgram(H),v=H,!0):!1}const Ee={[ls]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};Ee[ad]=i.MIN,Ee[od]=i.MAX;const ie={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[Vh]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[Wh]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[xd]:i.ONE_MINUS_CONSTANT_COLOR,[_d]:i.CONSTANT_ALPHA,[Md]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(H,he,se,be,Se,we,He,rt,ye,Ke){if(H===Di){p===!0&&(xe(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),H!==id){if(H!==m||Ke!==L){if((S!==ls||A!==ls)&&(i.blendEquation(i.FUNC_ADD),S=ls,A=ls),Ke)switch(H){case bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Et:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",H);break}else switch(H){case bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Et:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",H);break}b=null,x=null,E=null,M=null,y.set(0,0,0),N=0,m=H,L=Ke}return}Se=Se||he,we=we||se,He=He||be,(he!==S||Se!==A)&&(i.blendEquationSeparate(Ee[he],Ee[Se]),S=he,A=Se),(se!==b||be!==x||we!==E||He!==M)&&(i.blendFuncSeparate(ie[se],ie[be],ie[we],ie[He]),b=se,x=be,E=we,M=He),(rt.equals(y)===!1||ye!==N)&&(i.blendColor(rt.r,rt.g,rt.b,ye),y.copy(rt),N=ye),m=H,L=!1}function Z(H,he){H.side===xt?xe(i.CULL_FACE):pe(i.CULL_FACE);let se=H.side===Kt;he&&(se=!se),de(se),H.blending===bi&&H.transparent===!1?fe(Di):fe(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),a.setFunc(H.depthFunc),a.setTest(H.depthTest),a.setMask(H.depthWrite),r.setMask(H.colorWrite);const be=H.stencilWrite;o.setTest(be),be&&(o.setMask(H.stencilWriteMask),o.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),o.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ae(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(H){I!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),I=H)}function Y(H){H!==ed?(pe(i.CULL_FACE),H!==k&&(H===nc?i.cullFace(i.BACK):H===td?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),k=H}function _e(H){H!==q&&(U&&i.lineWidth(H),q=H)}function Ae(H,he,se){H?(pe(i.POLYGON_OFFSET_FILL),(P!==he||z!==se)&&(P=he,z=se,a.getReversed()&&(he=-he,se=-se),i.polygonOffset(he,se))):xe(i.POLYGON_OFFSET_FILL)}function Ce(H){H?pe(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function Ve(H){H===void 0&&(H=i.TEXTURE0+D-1),O!==H&&(i.activeTexture(H),O=H)}function We(H,he,se){se===void 0&&(O===null?se=i.TEXTURE0+D-1:se=O);let be=B[se];be===void 0&&(be={type:void 0,texture:void 0},B[se]=be),(be.type!==H||be.texture!==he)&&(O!==se&&(i.activeTexture(se),O=se),i.bindTexture(H,he||le[H]),be.type=H,be.texture=he)}function V(){const H=B[O];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function je(){try{i.texSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function Me(){try{i.texSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function mt(){try{i.compressedTexSubImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function qe(){try{i.texStorage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function R(){try{i.texStorage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function _(){try{i.texImage2D(...arguments)}catch(H){gt("WebGLState:",H)}}function F(){try{i.texImage3D(...arguments)}catch(H){gt("WebGLState:",H)}}function K(H){return u[H]!==void 0?u[H]:i.getParameter(H)}function $(H,he){u[H]!==he&&(i.pixelStorei(H,he),u[H]=he)}function te(H){X.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),X.copy(H))}function ce(H){oe.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),oe.copy(H))}function Q(H,he){let se=l.get(he);se===void 0&&(se=new WeakMap,l.set(he,se));let be=se.get(H);be===void 0&&(be=i.getUniformBlockIndex(he,H.name),i.uniformBlockBinding(he,be,be),se.set(H,be))}function J(H,he,se){const Se=l.get(he).get(H);c[Se]!==se&&(i.bindBufferBase(i.UNIFORM_BUFFER,Se,se),c[Se]=se)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,B={},d={},c={},f=new WeakMap,g=[],v=null,p=!1,m=null,S=null,b=null,x=null,A=null,E=null,M=null,y=new ve(0,0,0),N=0,L=!1,I=null,k=null,q=null,P=null,z=null,X.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:xe,bindFramebuffer:Fe,drawBuffers:Te,useProgram:Ie,setBlending:fe,setMaterial:Z,setFlipSided:de,setCullFace:Y,setLineWidth:_e,setPolygonOffset:Ae,setScissorTest:Ce,activeTexture:Ve,bindTexture:We,unbindTexture:V,compressedTexImage2D:Xe,compressedTexImage3D:$e,texImage2D:_,texImage3D:F,pixelStorei:$,getParameter:K,updateUBOMapping:Q,uniformBlockBinding:J,texStorage2D:qe,texStorage3D:R,texSubImage2D:je,texSubImage3D:Me,compressedTexSubImage2D:mt,compressedTexSubImage3D:Ge,scissor:te,viewport:ce,reset:me}}function jv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u=new Set;let d;const f=new WeakMap,g=new Set,v=new FinalizationRegistry(R=>g.delete(R));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,_){return p?new OffscreenCanvas(R,_):Zs("canvas")}function S(R,_,F){let K=1;const $=qe(R);if(($.width>F||$.height>F)&&(K=F/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const te=Math.floor(K*$.width),ce=Math.floor(K*$.height);d===void 0&&(d=m(te,ce));const Q=_?m(te,ce):d;return Q.width=te,Q.height=ce,Q.getContext("2d").drawImage(R,0,0,te,ce),Je("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+te+"x"+ce+")."),Q}else return"data"in R&&Je("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),R;return R}function b(R){return R.generateMipmaps}function x(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(R,_,F,K,$,te=!1){if(R!==null){if(i[R]!==void 0)return i[R];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce;K&&(ce=e.get("EXT_texture_norm16"),ce||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===i.RED&&(F===i.FLOAT&&(Q=i.R32F),F===i.HALF_FLOAT&&(Q=i.R16F),F===i.UNSIGNED_BYTE&&(Q=i.R8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.R16_EXT),F===i.SHORT&&ce&&(Q=ce.R16_SNORM_EXT)),_===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.R8UI),F===i.UNSIGNED_SHORT&&(Q=i.R16UI),F===i.UNSIGNED_INT&&(Q=i.R32UI),F===i.BYTE&&(Q=i.R8I),F===i.SHORT&&(Q=i.R16I),F===i.INT&&(Q=i.R32I)),_===i.RG&&(F===i.FLOAT&&(Q=i.RG32F),F===i.HALF_FLOAT&&(Q=i.RG16F),F===i.UNSIGNED_BYTE&&(Q=i.RG8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RG16_EXT),F===i.SHORT&&ce&&(Q=ce.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RG8UI),F===i.UNSIGNED_SHORT&&(Q=i.RG16UI),F===i.UNSIGNED_INT&&(Q=i.RG32UI),F===i.BYTE&&(Q=i.RG8I),F===i.SHORT&&(Q=i.RG16I),F===i.INT&&(Q=i.RG32I)),_===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),F===i.UNSIGNED_INT&&(Q=i.RGB32UI),F===i.BYTE&&(Q=i.RGB8I),F===i.SHORT&&(Q=i.RGB16I),F===i.INT&&(Q=i.RGB32I)),_===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),F===i.UNSIGNED_INT&&(Q=i.RGBA32UI),F===i.BYTE&&(Q=i.RGBA8I),F===i.SHORT&&(Q=i.RGBA16I),F===i.INT&&(Q=i.RGBA32I)),_===i.RGB&&(F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RGB16_EXT),F===i.SHORT&&ce&&(Q=ce.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),_===i.RGBA){const J=te?ra:dt.getTransfer($);F===i.FLOAT&&(Q=i.RGBA32F),F===i.HALF_FLOAT&&(Q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Q=J===St?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ce&&(Q=ce.RGBA16_EXT),F===i.SHORT&&ce&&(Q=ce.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(R,_){let F;return R?_===null||_===Yn||_===ps?F=i.DEPTH24_STENCIL8:_===Dn?F=i.DEPTH32F_STENCIL8:_===Ys&&(F=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Yn||_===ps?F=i.DEPTH_COMPONENT24:_===Dn?F=i.DEPTH_COMPONENT32F:_===Ys&&(F=i.DEPTH_COMPONENT16),F}function y(R,_){return b(R)===!0||R.isFramebufferTexture&&R.minFilter!==Qt&&R.minFilter!==jt?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function N(R){const _=new WeakRef(R);n.get(R).__ref=_,g.add(_),v.register(R,_,_)}function L(R){const _=n.get(R).__ref;_!==void 0&&(g.delete(_),v.unregister(_))}function I(R){q(R.target)}function k(R){P(R.target)}function q(R){R.removeEventListener("dispose",I),L(R),D(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function P(R){R.removeEventListener("dispose",k),L(R),G(R)}function z(){for(const R of g){const _=R.deref();_!==void 0&&(_.isRenderTarget===!0?P(_):q(_))}g.clear(),u.clear()}function D(R){const _=n.get(R);if(_.__webglInit===void 0)return;const F=R.source,K=f.get(F);if(K){const $=K[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&U(R),Object.keys(K).length===0&&f.delete(F)}n.remove(R)}function U(R){const _=n.get(R);i.deleteTexture(_.__webglTexture);const F=R.source,K=f.get(F);delete K[_.__cacheKey],a.memory.textures--}function G(R){const _=n.get(R);_.__depthDisposeCallback&&_.__depthDisposeCallback();const F=R.depthTexture;if(F&&F.renderTarget===R&&q(F),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(_.__webglFramebuffer[$]))for(let te=0;te<_.__webglFramebuffer[$].length;te++)i.deleteFramebuffer(_.__webglFramebuffer[$][te]);else i.deleteFramebuffer(_.__webglFramebuffer[$]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[$])}else{if(Array.isArray(_.__webglFramebuffer))for(let $=0;$<_.__webglFramebuffer.length;$++)i.deleteFramebuffer(_.__webglFramebuffer[$]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let $=0;$<_.__webglColorRenderbuffer.length;$++)_.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[$]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const K=R.textures;for(let $=0,te=K.length;$<te;$++){const ce=n.get(K[$]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(K[$])}n.remove(R)}let w=0;function O(){w=0}function B(){return w}function j(R){w=R}function re(){const R=w;return R>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,R}function X(R){const _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.mipmapsAutoUpdate),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function oe(R,_){const F=n.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&F.__version!==R.version){const K=R.image;if(K===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,R,_);return}}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+_)}function ge(R,_){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Z(F,R,_);return}else R.isExternalTexture&&(F.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+_)}function le(R,_){const F=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&F.__version!==R.version){Z(F,R,_);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+_)}function pe(R,_){const F=n.get(R);if(R.version>0&&F.__version!==R.version){de(F,R,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+_)}const xe={[zt]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Fe={[Qt]:i.NEAREST,[bd]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[jt]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[In]:i.LINEAR_MIPMAP_LINEAR},Te={[Ad]:i.NEVER,[tu]:i.ALWAYS,[Rd]:i.LESS,[jh]:i.LEQUAL,[Cd]:i.EQUAL,[eu]:i.GEQUAL,[Pd]:i.GREATER,[Ld]:i.NOTEQUAL};function Ie(R,_){if(_.type===Dn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===jt||_.magFilter===Ea||_.magFilter===lr||_.magFilter===In||_.minFilter===jt||_.minFilter===Ea||_.minFilter===lr||_.minFilter===In)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,xe[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,xe[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,xe[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Fe[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Fe[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Qt||_.minFilter!==lr&&_.minFilter!==In||_.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ee(R,_){let F=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",I),N(_));const K=_.source;let $=f.get(K);$===void 0&&($={},f.set(K,$));const te=X(_);if(te!==R.__cacheKey){$[te]===void 0&&($[te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),$[te].usedTimes++;const ce=$[R.__cacheKey];ce!==void 0&&($[R.__cacheKey].usedTimes--,ce.usedTimes===0&&U(_)),R.__cacheKey=te,R.__webglTexture=$[te].texture}return F}function ie(R,_,F){return Math.floor(Math.floor(R/F)/_)}function fe(R,_,F,K){const te=R.updateRanges;if(te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,F,K,_.data);else{te.sort((H,he)=>H.start-he.start);let ce=0;for(let H=1;H<te.length;H++){const he=te[ce],se=te[H],be=he.start+he.count,Se=ie(se.start,_.width,4),we=ie(he.start,_.width,4);se.start<=be+1&&Se===we&&ie(se.start+se.count-1,_.width,4)===Se?he.count=Math.max(he.count,se.start+se.count-he.start):(++ce,te[ce]=se)}te.length=ce+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let H=0,he=te.length;H<he;H++){const se=te[H],be=Math.floor(se.start/4),Se=Math.ceil(se.count/4),we=be%_.width,He=Math.floor(be/_.width),rt=Se,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,we,He,rt,ye,F,K,_.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function Z(R,_,F){let K=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(K=i.TEXTURE_3D);const $=Ee(R,_),te=_.source;t.bindTexture(K,R.__webglTexture,i.TEXTURE0+F);const ce=n.get(te);if(te.version!==ce.__version||$===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const ye=dt.getPrimaries(dt.workingColorSpace),Ke=_.colorSpace===Vn?null:dt.getPrimaries(_.colorSpace),at=_.colorSpace===Vn||ye===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=S(_.image,!1,s.maxTextureSize);J=Ge(_,J);const me=r.convert(_.format,_.colorSpace),H=r.convert(_.type);let he=E(_.internalFormat,me,H,_.normalized,_.colorSpace,_.isVideoTexture);Ie(K,_);let se;const be=_.mipmaps,Se=_.isVideoTexture!==!0,we=ce.__version===void 0||$===!0,He=te.dataReady,rt=y(_,J);if(_.isDepthTexture)he=M(_.format===yi,_.type),we&&(Se?t.texStorage2D(i.TEXTURE_2D,1,he,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,he,J.width,J.height,0,me,H,null));else if(_.isDataTexture)if(be.length>0){Se&&we&&t.texStorage2D(i.TEXTURE_2D,rt,he,be[0].width,be[0].height);for(let ye=0,Ke=be.length;ye<Ke;ye++)se=be[ye],Se?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,me,H,se.data):t.texImage2D(i.TEXTURE_2D,ye,he,se.width,se.height,0,me,H,se.data);_.generateMipmaps=!1}else Se?(we&&t.texStorage2D(i.TEXTURE_2D,rt,he,J.width,J.height),He&&fe(_,J,me,H)):t.texImage2D(i.TEXTURE_2D,0,he,J.width,J.height,0,me,H,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Se&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,he,be[0].width,be[0].height,J.depth);for(let ye=0,Ke=be.length;ye<Ke;ye++)if(se=be[ye],_.format!==Xn)if(me!==null)if(Se){if(He)if(_.layerUpdates.size>0){const at=$c(se.width,se.height,_.format,_.type);for(const De of _.layerUpdates){const yt=se.data.subarray(De*at/se.data.BYTES_PER_ELEMENT,(De+1)*at/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,De,se.width,se.height,1,me,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,J.depth,me,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,he,se.width,se.height,J.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,se.width,se.height,J.depth,me,H,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,he,se.width,se.height,J.depth,0,me,H,se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Se&&we&&t.texStorage2D(i.TEXTURE_2D,rt,he,be[0].width,be[0].height);for(let ye=0,Ke=be.length;ye<Ke;ye++)se=be[ye],_.format!==Xn?me!==null?Se?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,me,se.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,he,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,se.width,se.height,me,H,se.data):t.texImage2D(i.TEXTURE_2D,ye,he,se.width,se.height,0,me,H,se.data)}else if(_.isDataArrayTexture)if(Se){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,he,J.width,J.height,J.depth),He)if(_.layerUpdates.size>0){const ye=$c(J.width,J.height,_.format,_.type);for(const Ke of _.layerUpdates){const at=J.data.subarray(Ke*ye/J.data.BYTES_PER_ELEMENT,(Ke+1)*ye/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,J.width,J.height,1,me,H,at)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,me,H,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,J.width,J.height,J.depth,0,me,H,J.data);else if(_.isData3DTexture)Se?(we&&t.texStorage3D(i.TEXTURE_3D,rt,he,J.width,J.height,J.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,me,H,J.data)):t.texImage3D(i.TEXTURE_3D,0,he,J.width,J.height,J.depth,0,me,H,J.data);else if(_.isFramebufferTexture){if(we)if(Se)t.texStorage2D(i.TEXTURE_2D,rt,he,J.width,J.height);else{let ye=J.width,Ke=J.height;for(let at=0;at<rt;at++)t.texImage2D(i.TEXTURE_2D,at,he,ye,Ke,0,me,H,null),ye>>=1,Ke>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in i){const ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),J.parentNode!==ye){ye.appendChild(J),u.add(_),ye.onpaint=Ke=>{const at=Ke.changedElements;for(const De of u)at.includes(De.image)&&(De.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{const at=i.RGBA,De=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,at,De,yt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(be.length>0){if(Se&&we){const ye=qe(be[0]);t.texStorage2D(i.TEXTURE_2D,rt,he,ye.width,ye.height)}for(let ye=0,Ke=be.length;ye<Ke;ye++)se=be[ye],Se?He&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,me,H,se):t.texImage2D(i.TEXTURE_2D,ye,he,me,H,se);_.generateMipmaps=!1}else if(Se){if(we){const ye=qe(J);t.texStorage2D(i.TEXTURE_2D,rt,he,ye.width,ye.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,H,J)}else t.texImage2D(i.TEXTURE_2D,0,he,me,H,J);b(_)&&_.mipmapsAutoUpdate===!0&&x(K),ce.__version=te.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function de(R,_,F){if(_.image.length!==6)return;const K=Ee(R,_),$=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+F);const te=n.get($);if($.version!==te.__version||K===!0){t.activeTexture(i.TEXTURE0+F);const ce=dt.getPrimaries(dt.workingColorSpace),Q=_.colorSpace===Vn?null:dt.getPrimaries(_.colorSpace),J=_.colorSpace===Vn||ce===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const me=_.isCompressedTexture||_.image[0].isCompressedTexture,H=_.image[0]&&_.image[0].isDataTexture,he=[];for(let De=0;De<6;De++)!me&&!H?he[De]=S(_.image[De],!0,s.maxCubemapSize):he[De]=H?_.image[De].image:_.image[De],he[De]=Ge(_,he[De]);const se=he[0],be=r.convert(_.format,_.colorSpace),Se=r.convert(_.type);let we=E(_.internalFormat,be,Se,_.normalized,_.colorSpace);const He=_.isVideoTexture!==!0,rt=te.__version===void 0||K===!0,ye=$.dataReady;let Ke=y(_,se);Ie(i.TEXTURE_CUBE_MAP,_);let at;if(_.isDepthTexture){if(we=M(_.format===yi,_.type),rt)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,se.width,se.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,we,se.width,se.height,0,be,Se,null)}else if(me){He&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,se.width,se.height);for(let De=0;De<6;De++){at=he[De].mipmaps;for(let yt=0;yt<at.length;yt++){const Yt=at[yt];_.format!==Xn?be!==null?He?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,Yt.width,Yt.height,be,Yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,we,Yt.width,Yt.height,0,Yt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,Yt.width,Yt.height,be,Se,Yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,we,Yt.width,Yt.height,0,be,Se,Yt.data)}}}else{if(at=_.mipmaps,He&&rt){at.length>0&&Ke++;const De=qe(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,we,De.width,De.height)}for(let De=0;De<6;De++)if(H){He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,he[De].width,he[De].height,be,Se,he[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,we,he[De].width,he[De].height,0,be,Se,he[De].data);for(let yt=0;yt<at.length;yt++){const di=at[yt].image[De].image;He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,di.width,di.height,be,Se,di.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,we,di.width,di.height,0,be,Se,di.data)}}else{He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,be,Se,he[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,we,be,Se,he[De]);for(let yt=0;yt<at.length;yt++){const Yt=at[yt];He?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,be,Se,Yt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,we,be,Se,Yt.image[De])}}}b(_)&&_.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),te.__version=$.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function Y(R,_,F,K,$,te){const ce=r.convert(F.format,F.colorSpace),Q=r.convert(F.type),J=E(F.internalFormat,ce,Q,F.normalized,F.colorSpace),me=n.get(_),H=n.get(F);if(H.__renderTarget=_,!me.__hasExternalTextures){const he=Math.max(1,_.width>>te),se=Math.max(1,_.height>>te);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,te,J,he,se,_.depth,0,ce,Q,null):t.texImage2D($,te,J,he,se,0,ce,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,$,H.__webglTexture,0,je(_)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,$,H.__webglTexture,te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(R,_,F){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){const K=_.depthTexture,$=K&&K.isDepthTexture?K.type:null,te=M(_.stencilBuffer,$),ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(_),te,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(_),te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,te,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,R)}else{const K=_.textures;for(let $=0;$<K.length;$++){const te=K[$],ce=r.convert(te.format,te.colorSpace),Q=r.convert(te.type),J=E(te.internalFormat,ce,Q,te.normalized,te.colorSpace);Me(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(_),J,_.width,_.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(R,_,F){const K=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=n.get(_.depthTexture);$.__renderTarget=_;const te=K?_.depthTexture.image[0]:_.depthTexture.image;(!$.__webglTexture||te.width!==_.width||te.height!==_.height)&&(te.width=_.width,te.height=_.height,_.depthTexture.needsUpdate=!0),K?pe(_.depthTexture,0):oe(_.depthTexture,0);const ce=$.__webglTexture,Q=je(_),J=K?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,me=_.depthTexture.format===yi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===wi)Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,J,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,me,J,ce,0);else if(_.depthTexture.format===yi)Me(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,J,ce,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,me,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ce(R){const _=n.get(R),F=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){const K=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),K){const $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=K}if(R.depthTexture&&!_.__autoAllocateDepthBuffer)if(F)for(let K=0;K<6;K++)Ae(_.__webglFramebuffer[K],R,K);else R.texture.mipmaps.length>0?Ae(_.__webglFramebuffer[0],R,0):Ae(_.__webglFramebuffer,R,0);else if(F){_.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[K]),_.__webglDepthbuffer[K]===void 0)_.__webglDepthbuffer[K]=i.createRenderbuffer(),_e(_.__webglDepthbuffer[K],R,!1);else{const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,te)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),_e(_.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,te),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(R,_,F){const K=n.get(R);_!==void 0&&Y(K.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ce(R)}function We(R){const _=R.texture,F=n.get(R),K=n.get(_);R.addEventListener("dispose",k),N(R);const $=R.textures,te=R.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=_.version,a.memory.textures++),te){F.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){F.__webglFramebuffer[Q]=[];for(let J=0;J<_.mipmaps.length;J++)F.__webglFramebuffer[Q][J]=i.createFramebuffer()}else F.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(_.mipmaps.length>0){F.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)F.__webglFramebuffer[Q]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ce)for(let Q=0,J=$.length;Q<J;Q++){const me=n.get($[Q]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Me(R)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){const J=$[Q];F.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[Q]);const me=r.convert(J.format,J.colorSpace),H=r.convert(J.type),he=E(J.internalFormat,me,H,J.normalized,J.colorSpace,R.isXRRenderTarget===!0),se=je(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,he,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,F.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),_e(F.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(te){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Y(F.__webglFramebuffer[Q][J],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,J);else Y(F.__webglFramebuffer[Q],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);b(_)?x(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Q=0,J=$.length;Q<J;Q++){const me=$[Q],H=n.get(me);let he=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(he=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,H.__webglTexture),Ie(he,me),Y(F.__webglFramebuffer,R,me,i.COLOR_ATTACHMENT0+Q,he,0),b(me)&&x(he)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,K.__webglTexture),Ie(Q,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Y(F.__webglFramebuffer[J],R,_,i.COLOR_ATTACHMENT0,Q,J);else Y(F.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,Q,0);b(_)?x(Q):_.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Ce(R)}function V(R){const _=R.textures;for(let F=0,K=_.length;F<K;F++){const $=_[F];if(b($)&&$.mipmapsAutoUpdate===!0){const te=A(R),ce=n.get($).__webglTexture;t.bindTexture(te,ce),x(te),t.unbindTexture()}}}const Xe=[];function $e(R){if(R.samples>0){if(Me(R)===!1){const _=R.textures,F=R.width,K=R.height;let $=i.COLOR_BUFFER_BIT;const te=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(R),Q=_.length>1;if(Q)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let me=0;me<_.length;me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const H=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,$,i.NEAREST),c===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xe.push(te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ce.__webglColorRenderbuffer[me]);const H=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function je(R){return Math.min(s.maxSamples,R.samples)}function Me(R){const _=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function mt(R){const _=a.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function Ge(R,_){const F=R.colorSpace,K=R.format,$=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||F!==sa&&F!==Vn&&(dt.getTransfer(F)===St?(K!==Xn||$!==_n)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",F)),_}function qe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=O,this.getTextureUnits=B,this.setTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=ge,this.setTexture3D=le,this.setTextureCube=pe,this.rebindTextures=Ve,this.setupRenderTarget=We,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=Me,this.dispose=z}function ex(i,e){function t(n,s=Vn){let r;const a=dt.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yh)return i.BYTE;if(n===$h)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Jh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Xn)return i.RGBA;if(n===wi)return i.DEPTH_COMPONENT;if(n===yi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Kr)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===xo||n===_o||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===yo||n===bo||n===wo||n===Eo||n===na||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===yo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ho||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===ia||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nx=`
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

}`;class ix{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new pu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new At({vertexShader:tx,fragmentShader:nx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sx extends Bi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new ix,m={},S=t.getContextAttributes();let b=null,x=null;const A=[],E=[],M=new ue;let y=null,N=null;const L=new wn;L.viewport=new Nt;const I=new wn;I.viewport=new Nt;const k=[L,I],q=new fp;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=A[X];return oe===void 0&&(oe=new Ia,A[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=A[X];return oe===void 0&&(oe=new Ia,A[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=A[X];return oe===void 0&&(oe=new Ia,A[X]=oe),oe.getHandSpace()};function D(X){const oe=E.indexOf(X.inputSource);if(oe===-1)return;const ge=A[oe];ge!==void 0&&(ge.update(X.inputSource,X.frame,l||a),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let X=0;X<A.length;X++){const oe=E[X];oe!==null&&(E[X]=null,A[X].disconnect(oe))}P=null,z=null,p.reset();for(const X in m)delete m[X];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,x=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(M.width,M.height,!1),N!==null){const X=N.camera;X.fov=N.fov,X.zoom=N.zoom,X.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,le=null,pe=null;S.depth&&(pe=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=S.stencil?yi:wi,le=S.stencil?ps:Yn);const xe={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(xe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new pn(d.textureWidth,d.textureHeight,{format:Xn,type:_n,depthTexture:new ms(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ge={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new pn(f.framebufferWidth,f.framebufferHeight,{format:Xn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(X){for(let oe=0;oe<X.removed.length;oe++){const ge=X.removed[oe],le=E.indexOf(ge);le>=0&&(E[le]=null,A[le].disconnect(ge))}for(let oe=0;oe<X.added.length;oe++){const ge=X.added[oe];let le=E.indexOf(ge);if(le===-1){for(let xe=0;xe<A.length;xe++)if(xe>=E.length){E.push(ge),le=xe;break}else if(E[xe]===null){E[xe]=ge,le=xe;break}if(le===-1)break}const pe=A[le];pe&&pe.connect(ge)}}function w(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let oe=X.near,ge=X.far;p.texture!==null&&(p.depthNear>0&&(oe=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),q.near=I.near=L.near=oe,q.far=I.far=L.far=ge,(P!==q.near||z!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),P=q.near,z=q.far),q.layers.mask=X.layers.mask|6,L.layers.mask=q.layers.mask&-5,I.layers.mask=q.layers.mask&-3;const le=X.parent,pe=q.cameras;w(q,le);for(let xe=0;xe<pe.length;xe++)w(pe[xe],le);q.projectionMatrix.copy(L.projectionMatrix),q.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&X.isPerspectiveCamera&&(N={camera:X,fov:X.fov,zoom:X.zoom}),O(X,q,le)};function O(X,oe,ge){ge===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ks*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(X){return m[X]};let B=null;function j(X,oe){if(h=oe.getViewerPose(l||a),g=oe,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let le=!1;ge.length!==q.cameras.length&&(q.cameras.length=0,le=!0);for(let Te=0;Te<ge.length;Te++){const Ie=ge[Te];let Ee=null;if(f!==null)Ee=f.getViewport(Ie);else{const fe=u.getViewSubImage(d,Ie);Ee=fe.viewport,Te===0&&(e.setRenderTargetTextures(x,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(x))}let ie=k[Te];ie===void 0&&(ie=new wn,ie.layers.enable(Te),ie.viewport=new Nt,k[Te]=ie),ie.matrix.fromArray(Ie.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Ie.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Te===0&&(q.matrix.copy(ie.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),le===!0&&q.cameras.push(ie)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Te=u.getDepthInformation(ge[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<ge.length;Te++){const Ie=ge[Te].camera;if(Ie){let Ee=m[Ie];Ee||(Ee=new pu,m[Ie]=Ee);const ie=u.getCameraImage(Ie);Ee.sourceTexture=ie}}}}for(let ge=0;ge<A.length;ge++){const le=E[ge],pe=A[ge];le!==null&&pe!==void 0&&pe.update(le,oe,l||a)}B&&B(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}const re=new Au;re.setAnimationLoop(j),this.setAnimationLoop=function(X){B=X},this.dispose=function(){}}}const rx=new lt,Ou=new tt;Ou.set(-1,0,0,0,1,0,0,0,1);function ax(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,bu(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,S,b,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,S,b):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),b=S.envMap,x=S.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ou),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,S,b){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=b*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,S){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,e,t,n){let s={},r={};function a(S,b){const x=b.program;n.uniformBlockBinding(S,x,s[S.id])}function o(S,b){let x=s[S.id];x===void 0&&(g(S),x=c(S),s[S.id]=x,S.addEventListener("dispose",p));const A=b.program;n.updateUBOMapping(S,A);const E=e.render.frame;r[S.id]!==E&&(l(S),r[S.id]=E)}function c(S){const b=i.createBuffer(),x=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(S){const b=s[S.id],x=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,M=x.length;E<M;E++){const y=x[E];if(Array.isArray(y))for(let N=0,L=y.length;N<L;N++)h(y[N],E,N,A);else h(y,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,b,x,A){if(d(S,b,x,A)===!0){const E=S.__offset,M=S.value;if(Array.isArray(M)){let y=0;for(let N=0;N<M.length;N++){const L=M[N],I=v(L,!0);u(L,S.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function u(S,b,x){typeof S=="number"||typeof S=="boolean"?b[x]=S:S.isMatrix3?(b[x]=S.elements[0],b[x+1]=S.elements[1],b[x+2]=S.elements[2],b[x+3]=0,b[x+4]=S.elements[3],b[x+5]=S.elements[4],b[x+6]=S.elements[5],b[x+7]=0,b[x+8]=S.elements[6],b[x+9]=S.elements[7],b[x+10]=S.elements[8],b[x+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-x),x):S.toArray(b,x)}function d(S,b,x,A){const E=S.value,M=b+"_"+x;if(Array.isArray(E)){A[M]===void 0&&(A[M]=[]);const y=A[M];let N=!1;for(let L=0;L<E.length;L++)f(E[L],y,L)===!0&&(N=!0);return N}return f(E,A,M)}function f(S,b,x){if(b[x]===void 0)return typeof S=="number"||typeof S=="boolean"?b[x]=S:ArrayBuffer.isView(S)?b[x]=S.slice():b[x]=S.clone(),!0;{const A=b[x];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return b[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function g(S){const b=S.uniforms;let x=0;const A=16;for(let M=0,y=b.length;M<y;M++){const N=Array.isArray(b[M])?b[M]:[b[M]];for(let L=0,I=N.length;L<I;L++){const k=N[L],q=Array.isArray(k.value)?k.value:[k.value],P=Array.isArray(b[M])||Array.isArray(k.value);let z=x;for(let U=0,G=q.length;U<G;U++){const w=q[U],O=v(w,P),B=x%A,j=B%O.boundary,re=B+j;x+=j,re!==0&&A-re<O.storage&&(x+=A-re),U===0&&(z=x),x+=O.storage}const D=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new D((x-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}const E=x%A;return E>0&&(x+=A-E),S.__size=x,S.__cache={},this}function v(S,b){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(S){const b=S.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(const S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}const lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zn=null;function cx(){return zn===null&&(zn=new uu(lx,16,16,Ui,fn),zn.name="DFG_LUT",zn.minFilter=jt,zn.magFilter=jt,zn.wrapS=dn,zn.wrapT=dn,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}class hx{constructor(e={}){const{canvas:t=Dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;const v=f,p=new Set([gl,ml,pl]),m=new Set([_n,Yn,Ys,ps,ul,dl]),S=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let A=null,E=null;const M=[],y=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,k=null,q=null,P=null,z=null;this._outputColorSpace=pt;let D=0,U=0,G=null,w=-1,O=null;const B=new Nt,j=new Nt;let re=null;const X=new ve(0);let oe=0,ge=t.width,le=t.height,pe=1,xe=null,Fe=null;const Te=new Nt(0,0,ge,le),Ie=new Nt(0,0,ge,le);let Ee=!1;const ie=new Js,fe=new bl;let Z=!1,de=!1;const Y=new lt,_e=new T,Ae=new Nt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function We(){return G===null?pe:1}let V=n;function Xe(C,W){return t.getContext(C,W)}let $e,je,Me,mt,Ge,qe,R,_,F,K,$,te,ce,Q,J,me,H,he,se,be,Se,we,He;try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){const W="webgl2";if(V=Xe(W,C),V===null)throw Xe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",De,!1),gt("WebGLRenderer: "+C.message),C}function rt(){$e=new fg(V),$e.init(),Se=new ex(V,$e),je=new ng(V,$e,e,Se),Me=new Qv(V,$e),je.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),q=V.createFramebuffer(),P=V.createFramebuffer(),z=V.createFramebuffer(),mt=new gg(V),Ge=new Bv,qe=new jv(V,$e,Me,Ge,je,Se,mt),R=new dg(L),_=new xp(V),we=new eg(V,_),F=new pg(V,_,mt,we),K=new xg(V,F,_,we,mt),he=new vg(V,je,qe),J=new ig(Ge),$=new Ov(L,R,$e,je,we,J),te=new ax(L,Ge),ce=new kv,Q=new qv($e),H=new jm(L,R,Me,K,g,c),me=new Jv(L,K,je),He=new ox(V,mt,je,Me),se=new tg(V,$e,mt),be=new mg(V,$e,mt),mt.programs=$.programs,L.capabilities=je,L.extensions=$e,L.properties=Ge,L.renderLists=ce,L.shadowMap=me,L.state=Me,L.info=mt}v!==_n&&(N=new Mg(v,t.width,t.height,o,s,r));const ye=new sx(L,V);this.xr=ye,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const C=$e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=$e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(C){C!==void 0&&(pe=C,this.setSize(ge,le,!1))},this.getSize=function(C){return C.set(ge,le)},this.setSize=function(C,W,ae=!0){if(ye.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=C,le=W,t.width=Math.floor(C*pe),t.height=Math.floor(W*pe),ae===!0&&(t.style.width=C+"px",t.style.height=W+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(ge*pe,le*pe).floor()},this.setDrawingBufferSize=function(C,W,ae){ge=C,le=W,pe=ae,t.width=Math.floor(C*ae),t.height=Math.floor(W*ae),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v===_n){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(Te)},this.setViewport=function(C,W,ae,ee){C.isVector4?Te.set(C.x,C.y,C.z,C.w):Te.set(C,W,ae,ee),Me.viewport(B.copy(Te).multiplyScalar(We()).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,W,ae,ee){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,W,ae,ee),Me.scissor(j.copy(Ie).multiplyScalar(We()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(C){Me.setScissorTest(Ee=C)},this.setOpaqueSort=function(C){xe=C},this.setTransparentSort=function(C){Fe=C},this.getClearColor=function(C){return C.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor(...arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,ae=!0){let ee=0;if(C){let ne=!1;if(G!==null){const Le=G.texture.format;ne=p.has(Le)}if(ne){const Le=G.texture.type,Be=m.has(Le),Pe=H.getClearColor(),Ue=H.getClearAlpha(),Ye=Pe.r,nt=Pe.g,ht=Pe.b;Be?(S[0]=Ye,S[1]=nt,S[2]=ht,S[3]=Ue,V.clearBufferuiv(V.COLOR,0,S)):(b[0]=Ye,b[1]=nt,b[2]=ht,b[3]=Ue,V.clearBufferiv(V.COLOR,0,b))}else ee|=V.COLOR_BUFFER_BIT}W&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",De,!1),H.dispose(),ce.dispose(),Q.dispose(),qe.dispose(),Ge.dispose(),R.dispose(),K.dispose(),F.dispose(),we.dispose(),He.dispose(),$.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Hl),ye.removeEventListener("sessionend",Vl),Ti.stop()};function Ke(C){C.preventDefault(),aa("WebGLRenderer: Context Lost."),I=!0}function at(){aa("WebGLRenderer: Context Restored."),I=!1;const C=mt.autoReset,W=me.enabled,ae=me.autoUpdate,ee=me.needsUpdate,ne=me.type;rt(),mt.autoReset=C,me.enabled=W,me.autoUpdate=ae,me.needsUpdate=ee,me.type=ne}function De(C){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function yt(C){const W=C.target;W.removeEventListener("dispose",yt),Yt(W)}function Yt(C){di(C),Ge.remove(C)}function di(C){const W=Ge.get(C).programs;W!==void 0&&(W.forEach(function(ae){$.releaseProgram(ae)}),C.isShaderMaterial&&$.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,ae,ee,ne,Le){W===null&&(W=Ce);const Be=ne.isMesh&&ne.matrixWorld.determinantAffine()<0,Pe=$u(C,W,ae,ee,ne);Me.setMaterial(ee,Be);let Ue=ae.index,Ye=1;if(ee.wireframe===!0){if(Ue=F.getWireframeAttribute(ae),Ue===void 0)return;Ye=2}const nt=ae.drawRange,ht=ae.attributes.position;let ze=nt.start*Ye,ut=(nt.start+nt.count)*Ye;Le!==null&&(ze=Math.max(ze,Le.start*Ye),ut=Math.min(ut,(Le.start+Le.count)*Ye)),Ue!==null?(ze=Math.max(ze,0),ut=Math.min(ut,Ue.count)):ht!=null&&(ze=Math.max(ze,0),ut=Math.min(ut,ht.count));const Gt=ut-ze;if(Gt<0||Gt===1/0)return;we.setup(ne,ee,Pe,ae,Ue);let Tt,wt=se;if(Ue!==null&&(Tt=_.get(Ue),wt=be,wt.setIndex(Tt)),ne.isMesh)ee.wireframe===!0?(Me.setLineWidth(ee.wireframeLinewidth*We()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(ne.isLine){let tn=ee.linewidth;tn===void 0&&(tn=1),Me.setLineWidth(tn*We()),ne.isLineSegments?wt.setMode(V.LINES):ne.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else ne.isPoints?wt.setMode(V.POINTS):ne.isSprite&&wt.setMode(V.TRIANGLES);if(ne.isBatchedMesh)if($e.get("WEBGL_multi_draw"))wt.renderMultiDraw(ne._multiDrawStarts,ne._multiDrawCounts,ne._multiDrawCount);else{const tn=ne._multiDrawStarts,ke=ne._multiDrawCounts,on=ne._multiDrawCount,_t=Ue?_.get(Ue).bytesPerElement:1,Ai=Ge.get(ee).currentProgram.getUniforms();for(let nn=0;nn<on;nn++)Ai.setValue(V,"_gl_DrawID",nn),wt.render(tn[nn]/_t,ke[nn])}else if(ne.isInstancedMesh)wt.renderInstances(ze,Gt,ne.count);else if(ae.isInstancedBufferGeometry){const tn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,ke=Math.min(ae.instanceCount,tn);wt.renderInstances(ze,Gt,ke)}else wt.render(ze,Gt)};function Gl(C,W,ae,ee){k!==null&&C.isNodeMaterial&&k.setObject(ee,C),Z===!0&&J.setState(C,ae,!1),C.transparent===!0&&C.side===xt&&C.forceSinglePass===!1?(C.side=Kt,C.needsUpdate=!0,bs(C,W,ee),C.side=hi,C.needsUpdate=!0,bs(C,W,ee),C.side=xt):bs(C,W,ee)}this.compile=function(C,W,ae=null){ae===null&&(ae=C),k!==null&&k.renderStart(C,W,ae),E=Q.get(ae),E.init(W),y.push(E),ae.traverseVisible(function(ne){ne.isLight&&ne.layers.test(W.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),C!==ae&&C.traverseVisible(function(ne){ne.isLight&&ne.layers.test(W.layers)&&(E.pushLight(ne),ne.castShadow&&E.pushShadow(ne))}),E.setupLights(),k!==null&&k.updateLights(E.state.lightsArray),de=this.localClippingEnabled,Z=J.init(this.clippingPlanes,de),Z===!0&&J.setGlobalState(this.clippingPlanes,W),k!==null&&me.render(E.state.shadowsArray,ae,W);const ee=new Set;return C.traverse(function(ne){if(!(ne.isMesh||ne.isPoints||ne.isLine||ne.isSprite))return;const Le=ne.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){const Pe=Le[Be];Gl(Pe,ae,W,ne),ee.add(Pe)}else Gl(Le,ae,W,ne),ee.add(Le)}),E=y.pop(),k!==null&&k.renderEnd(),ee},this.compileAsync=function(C,W,ae=null){const ee=this.compile(C,W,ae);return new Promise(ne=>{function Le(){if(ee.forEach(function(Be){const Ue=Ge.get(Be).currentProgram;(Ue===void 0||Ue.isReady())&&ee.delete(Be)}),ee.size===0){ne(C);return}setTimeout(Le,10)}$e.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Sa=null;function qu(C){Sa&&Sa(C)}function Hl(){Ti.stop()}function Vl(){Ti.start()}const Ti=new Au;Ti.setAnimationLoop(qu),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(C){Sa=C,ye.setAnimationLoop(C),C===null?Ti.stop():Ti.start()},ye.addEventListener("sessionstart",Hl),ye.addEventListener("sessionend",Vl),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;k!==null&&k.renderStart(C,W);const ae=ye.enabled===!0&&ye.isPresenting===!0,ee=N!==null&&(G===null||ae)&&N.begin(L,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(W),W=ye.getCamera()),C.isScene===!0&&C.onBeforeRender(L,C,W,G),E=Q.get(C,y.length),E.init(W),E.state.textureUnits=qe.getTextureUnits(),y.push(E),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?fe.setFromArrayCamera(W):ie.setFromProjectionMatrix(Y,Nn,W.reversedDepth),de=this.localClippingEnabled,Z=J.init(this.clippingPlanes,de),A=ce.get(C,M.length),A.init(),M.push(A),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Be=L.xr.getDepthSensingMesh();Be!==null&&ya(Be,W,-1/0,L.sortObjects)}ya(C,W,0,L.sortObjects),A.finish(),k!==null&&k.updateLights(E.state.lightsArray),L.sortObjects===!0&&A.sort(xe,Fe),Ve=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ve&&H.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),Z===!0&&J.beginShadows();const ne=E.state.shadowsArray;if(me.render(ne,C,W),Z===!0&&J.endShadows(),(ee&&N.hasRenderPass())===!1){const Be=A.opaque,Pe=A.transmissive;if(E.setupLights(),W.isArrayCamera){const Ue=W.cameras;if(Pe.length>0)for(let Ye=0,nt=Ue.length;Ye<nt;Ye++){const ht=Ue[Ye];Xl(Be,Pe,C,ht)}Ve&&H.render(C);for(let Ye=0,nt=Ue.length;Ye<nt;Ye++){const ht=Ue[Ye];Wl(A,C,ht,ht.viewport)}}else Pe.length>0&&Xl(Be,Pe,C,W),Ve&&H.render(C),Wl(A,C,W)}G!==null&&U===0&&(qe.updateMultisampleRenderTarget(G),qe.updateRenderTargetMipmap(G)),ee&&N.end(L),C.isScene===!0&&C.onAfterRender(L,C,W),we.resetDefaultState(),w=-1,O=null,y.pop(),y.length>0?(E=y[y.length-1],qe.setTextureUnits(E.state.textureUnits),Z===!0&&J.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,M.pop(),M.length>0?A=M[M.length-1]:A=null,k!==null&&k.renderEnd()};function ya(C,W,ae,ee){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const Be=W.isArrayCamera?fe:ie;if(!C.frustumCulled||C.intersectsFrustum(Be)){ee&&Ae.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Y);const Pe=K.update(C),Ue=C.material;Ue.visible&&A.push(C,Pe,Ue,ae,Ae.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){const Be=W.isArrayCamera?fe:ie;if(!C.frustumCulled||C.intersectsFrustum(Be)){const Pe=K.update(C),Ue=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ae.copy(C.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ae.copy(Pe.boundingSphere.center)),Ae.applyMatrix4(C.matrixWorld).applyMatrix4(Y)),Array.isArray(Ue)){const Ye=Pe.groups;for(let nt=0,ht=Ye.length;nt<ht;nt++){const ze=Ye[nt],ut=Ue[ze.materialIndex];ut&&ut.visible&&A.push(C,Pe,ut,ae,Ae.z,ze,W)}}else Ue.visible&&A.push(C,Pe,Ue,ae,Ae.z,null,W)}}}const Le=C.children;for(let Be=0,Pe=Le.length;Be<Pe;Be++)ya(Le[Be],W,ae,ee)}function Wl(C,W,ae,ee){const{opaque:ne,transmissive:Le,transparent:Be}=C;E.setupLightsView(ae),Z===!0&&J.setGlobalState(L.clippingPlanes,ae),ee&&Me.viewport(B.copy(ee)),ne.length>0&&ar(ne,W,ae),Le.length>0&&ar(Le,W,ae),Be.length>0&&ar(Be,W,ae),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Xl(C,W,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const ze=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new pn(1,1,{generateMipmaps:!0,type:ze?fn:_n,minFilter:In,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Le=E.state.transmissionRenderTarget[ee.id],Be=ee.viewport||B;Le.setSize(Be.z*L.transmissionResolutionScale,Be.w*L.transmissionResolutionScale);const Pe=L.getRenderTarget(),Ue=L.getActiveCubeFace(),Ye=L.getActiveMipmapLevel();L.setRenderTarget(Le),L.getClearColor(X),oe=L.getClearAlpha(),oe<1&&L.setClearColor(16777215,.5),L.clear(),Ve&&H.render(ae);const nt=L.toneMapping;L.toneMapping=oi;const ht=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),Z===!0&&J.setGlobalState(L.clippingPlanes,ee),ar(C,ae,ee),qe.updateMultisampleRenderTarget(Le),qe.updateRenderTargetMipmap(Le),$e.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let ut=0,Gt=W.length;ut<Gt;ut++){const Tt=W[ut],{object:wt,geometry:tn,material:ke,group:on}=Tt;if(ke.side===xt&&wt.layers.test(ee.layers)){const _t=ke.side;ke.side=Kt,ke.needsUpdate=!0,ql(wt,ae,ee,tn,ke,on),ke.side=_t,ke.needsUpdate=!0,ze=!0}}ze===!0&&(qe.updateMultisampleRenderTarget(Le),qe.updateRenderTargetMipmap(Le))}L.setRenderTarget(Pe,Ue,Ye),L.setClearColor(X,oe),ht!==void 0&&(ee.viewport=ht),L.toneMapping=nt}function ar(C,W,ae){const ee=W.isScene===!0?W.overrideMaterial:null;for(let ne=0,Le=C.length;ne<Le;ne++){const Be=C[ne],{object:Pe,geometry:Ue,group:Ye}=Be;let nt=Be.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Pe.layers.test(ae.layers)&&ql(Pe,W,ae,Ue,nt,Ye)}}function ql(C,W,ae,ee,ne,Le){k!==null&&ne.isNodeMaterial&&k.setObject(C,ne),C.onBeforeRender(L,W,ae,ee,ne,Le),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ne.onBeforeRender(L,W,ae,ee,C,Le),ne.transparent===!0&&ne.side===xt&&ne.forceSinglePass===!1?(ne.side=Kt,ne.needsUpdate=!0,L.renderBufferDirect(ae,W,ee,ne,C,Le),ne.side=hi,ne.needsUpdate=!0,L.renderBufferDirect(ae,W,ee,ne,C,Le),ne.side=xt):L.renderBufferDirect(ae,W,ee,ne,C,Le),C.onAfterRender(L,W,ae,ee,ne,Le)}function Yl(C){let W=0;for(const ae of C)ae.texture!==null&&W++;return W}function bs(C,W,ae){W.isScene!==!0&&(W=Ce);const ee=Ge.get(C),ne=E.state.lights,Le=E.state.shadowsArray,Be=ne.state.version,Pe=$.getParameters(C,ne.state,Le,W,ae,E.state.lightProbeGridArray),Ue=$.getProgramCacheKey(Pe);let Ye=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;const nt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=R.get(C.envMap||ee.environment,nt),ee.envMapRotation=ee.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",yt),Ye=new Map,ee.programs=Ye,ee.programVariants=new Map);let ht=Ye.get(Ue);if(ht!==void 0){if(ee.currentProgram===ht&&ee.lightsStateVersion===Be)return Zl(C,Pe),ht}else Pe.uniforms=$.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,ae,Pe),C.onBeforeCompile(Pe,L),ht=$.acquireProgram(Pe,Ue),Ye.set(Ue,ht),ee.uniforms=Pe.uniforms;const ze=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=J.uniform),Zl(C,Pe),ee.needsLights=Ku(C),ee.lightsStateVersion=Be,ee.needsLights&&(ze.ambientLightColor.value=ne.state.ambient,ze.lightProbe.value=ne.state.probe,ze.sunLights.value=ne.state.sun,ze.sunLightShadows.value=ne.state.sunShadow,ze.directionalLights.value=ne.state.directional,ze.directionalLightShadows.value=ne.state.directionalShadow,ze.spotLights.value=ne.state.spot,ze.spotLightShadows.value=ne.state.spotShadow,ze.rectAreaLights.value=ne.state.rectArea,ze.ltc_1.value=ne.state.rectAreaLTC1,ze.ltc_2.value=ne.state.rectAreaLTC2,ze.pointLights.value=ne.state.point,ze.pointLightShadows.value=ne.state.pointShadow,ze.hemisphereLights.value=ne.state.hemi,ze.sunShadowMatrix.value=ne.state.sunShadowMatrix,ze.sunShadowCascade.value=ne.state.sunShadowCascade,ze.directionalShadowMatrix.value=ne.state.directionalShadowMatrix,ze.spotLightMatrix.value=ne.state.spotLightMatrix,ze.spotLightMap.value=ne.state.spotLightMap,ze.pointShadowMatrix.value=ne.state.pointShadowMatrix),ee.numLightProbeGrids=Yl(E.state.lightProbeGridArray),ee.currentProgram=ht,ee.uniformsList=null,ht}function Yu(C,W,ae,ee,ne){const Le=Ge.get(C),Be=Le.currentProgram.id+","+ee+","+ne;let Pe=Le.programVariants.get(Be);return Pe===void 0?(Pe=bs(C,W,ae),Le.programVariants.set(Be,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=ee,Le.toneMapping=ne),Pe}function $l(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=Jr.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Zl(C,W){const ae=Ge.get(C);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function $u(C,W,ae,ee,ne){W.isScene!==!0&&(W=Ce),qe.resetTextureUnits();const Le=W.fog,Be=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,Pe=G===null?L.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:dt.workingColorSpace,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ye=R.get(ee.envMap||Be,Ue),nt=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ht=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!ae.morphAttributes.position,ut=!!ae.morphAttributes.normal,Gt=!!ae.morphAttributes.color;let Tt=oi;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Tt=L.toneMapping);const wt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,tn=wt!==void 0?wt.length:0,ke=Ge.get(ee),on=E.state.lights;if(Z===!0&&(de===!0||C!==O)){const Dt=C===O&&ee.id===w;J.setState(ee,C,Dt)}let _t=!1,Ai=!1;ee.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==on.state.version||ne.isBatchedMesh&&ke.batching===!1||!ne.isBatchedMesh&&ke.batching===!0||ne.isBatchedMesh&&ke.batchingColor===!0&&ne._colorsTexture===null||ne.isBatchedMesh&&ke.batchingColor===!1&&ne._colorsTexture!==null||ne.isInstancedMesh&&ke.instancing===!1||!ne.isInstancedMesh&&ke.instancing===!0||ne.isSkinnedMesh&&ke.skinning===!1||!ne.isSkinnedMesh&&ke.skinning===!0||ne.isInstancedMesh&&ke.instancingColor===!0&&ne.instanceColor===null||ne.isInstancedMesh&&ke.instancingColor===!1&&ne.instanceColor!==null||ne.isInstancedMesh&&ke.instancingMorph===!0&&ne.morphTexture===null||ne.isInstancedMesh&&ke.instancingMorph===!1&&ne.morphTexture!==null||ke.envMap!==Ye||ee.fog===!0&&ke.fog!==Le||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==J.numPlanes||ke.numIntersection!==J.numIntersection)||ke.vertexAlphas!==nt||ke.vertexTangents!==ht||ke.morphTargets!==ze||ke.morphNormals!==ut||ke.morphColors!==Gt||ke.morphTargetsCount!==tn||ke.numLightProbeGrids!==Yl(E.state.lightProbeGridArray)?_t=!0:(ke.outputColorSpace!==Pe||ke.toneMapping!==Tt)&&(Ai=!0):(_t=!0,ke.__version=ee.version);let nn=ke.currentProgram;(_t===!0||Ai===!0)&&(nn=Ai===!0?Yu(ee,W,ne,Pe,Tt):bs(ee,W,ne),k&&ee.isNodeMaterial&&k.onUpdateProgram(ee,nn,ke));let or=!1,fi=!1,Ri=!1;const vt=nn.getUniforms(),Jt=ke.uniforms;if(Me.useProgram(nn.program)&&(or=!0,fi=!0,Ri=!0),ee.id!==w&&(w=ee.id,fi=!0),or||O!==C){Me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),vt.setValue(V,"projectionMatrix",C.projectionMatrix),vt.setValue(V,"viewMatrix",C.matrixWorldInverse);const $t=vt.map.cameraPosition;$t!==void 0&&$t.setValue(V,_e.setFromMatrixPosition(C.matrixWorld)),je.logarithmicDepthBuffer&&vt.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&vt.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),O!==C&&(O=C,fi=!0,Ri=!0)}if(ke.needsLights&&(on.state.sunShadowMap.length>0&&vt.setValue(V,"sunShadowMap",on.state.sunShadowMap,qe),on.state.directionalShadowMap.length>0&&vt.setValue(V,"directionalShadowMap",on.state.directionalShadowMap,qe),on.state.spotShadowMap.length>0&&vt.setValue(V,"spotShadowMap",on.state.spotShadowMap,qe),on.state.pointShadowMap.length>0&&vt.setValue(V,"pointShadowMap",on.state.pointShadowMap,qe)),ne.isSkinnedMesh){vt.setOptional(V,ne,"bindMatrix"),vt.setOptional(V,ne,"bindMatrixInverse");const Dt=ne.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),vt.setValue(V,"boneTexture",Dt.boneTexture,qe))}ne.isBatchedMesh&&(vt.setOptional(V,ne,"batchingTexture"),vt.setValue(V,"batchingTexture",ne._matricesTexture,qe),vt.setOptional(V,ne,"batchingIdTexture"),vt.setValue(V,"batchingIdTexture",ne._indirectTexture,qe),vt.setOptional(V,ne,"batchingColorTexture"),ne._colorsTexture!==null&&vt.setValue(V,"batchingColorTexture",ne._colorsTexture,qe));const An=ae.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&he.update(ne,ae,nn),(fi||ke.receiveShadow!==ne.receiveShadow)&&(ke.receiveShadow=ne.receiveShadow,vt.setValue(V,"receiveShadow",ne.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(Jt.envMapIntensity.value=W.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=cx()),fi){if(vt.setValue(V,"toneMappingExposure",L.toneMappingExposure),ke.needsLights&&Zu(Jt,Ri),Le&&ee.fog===!0&&te.refreshFogUniforms(Jt,Le),te.refreshMaterialUniforms(Jt,ee,pe,le,E.state.transmissionRenderTarget[C.id]),ke.needsLights&&ke.numLightProbeGrids>0){const Dt=x;let $t=0;for(const Qn of E.state.lightProbeGridArray)Qn.texture!==null&&(Dt.textures[$t]=Qn.texture,Dt.min[$t]=Qn.boundingBox.min,Dt.max[$t]=Qn.boundingBox.max,Dt.resolution[$t]=Qn.resolution,$t++);for(const Qn in Dt)Dt[Qn].length=$t;Jt.probesSH.value=Dt.textures,Jt.probesMin.value=Dt.min,Jt.probesMax.value=Dt.max,Jt.probesResolution.value=Dt.resolution}Jr.upload(V,$l(ke),Jt,qe)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Jr.upload(V,$l(ke),Jt,qe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&vt.setValue(V,"center",ne.center),vt.setValue(V,"modelViewMatrix",ne.modelViewMatrix),vt.setValue(V,"normalMatrix",ne.normalMatrix),vt.setValue(V,"modelMatrix",ne.matrixWorld),ee.uniformsGroups!==void 0){const Dt=ee.uniformsGroups;for(let $t=0,Qn=Dt.length;$t<Qn;$t++){const Jl=Dt[$t];He.update(Jl,nn),He.bind(Jl,nn)}}return nn}function Zu(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.sunLights.needsUpdate=W,C.sunLightShadows.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Ku(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,W,ae){const ee=Ge.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ge.get(C.texture).__webglTexture=W,Ge.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){const ae=Ge.get(C);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,ae=0){G=C,D=W,U=ae;let ee=null,ne=!1,Le=!1;if(C){const Pe=Ge.get(C);if(Pe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(V.FRAMEBUFFER,Pe.__webglFramebuffer),B.copy(C.viewport),j.copy(C.scissor),re=C.scissorTest,Me.viewport(B),Me.scissor(j),Me.setScissorTest(re),w=-1;return}else if(Pe.__webglFramebuffer===void 0)qe.setupRenderTarget(C);else if(Pe.__hasExternalTextures)qe.rebindTextures(C,Ge.get(C.texture).__webglTexture,Ge.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const nt=C.depthTexture;if(Pe.__boundDepthTexture!==nt){if(nt!==null&&Ge.has(nt)&&(C.width!==nt.image.width||C.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(C)}}const Ue=C.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);const Ye=Ge.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?ee=Ye[W][ae]:ee=Ye[W],ne=!0):C.samples>0&&qe.useMultisampledRTT(C)===!1?ee=Ge.get(C).__webglMultisampledFramebuffer:Array.isArray(Ye)?ee=Ye[ae]:ee=Ye,B.copy(C.viewport),j.copy(C.scissor),re=C.scissorTest}else B.copy(Te).multiplyScalar(pe).floor(),j.copy(Ie).multiplyScalar(pe).floor(),re=Ee;if(ae!==0&&(ee=q),Me.bindFramebuffer(V.FRAMEBUFFER,ee)&&Me.drawBuffers(C,ee),Me.viewport(B),Me.scissor(j),Me.setScissorTest(re),ne){const Pe=Ge.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,ae)}else if(Le){const Pe=W;for(let Ue=0;Ue<C.textures.length;Ue++){const Ye=Ge.get(C.textures[Ue]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,ae,Pe)}}else if(C!==null&&ae!==0){const Pe=Ge.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,ae)}w=-1};function Kl(C){const W=Ge.get(C);return(W.__readFormat!==C.format||W.__readType!==C.type)&&(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=je.textureFormatReadable(C.format),W.__typeReadable=je.textureTypeReadable(C.type)),W}this.readRenderTargetPixels=function(C,W,ae,ee,ne,Le,Be,Pe=0){if(!(C&&C.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Me.bindFramebuffer(V.FRAMEBUFFER,Ue);try{const Ye=C.textures[Pe],nt=Ye.format,ht=Ye.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const ze=Kl(Ye);if(ze.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-ee&&ae>=0&&ae<=C.height-ne&&V.readPixels(W,ae,ee,ne,Se.convert(nt),Se.convert(ht),Le)}finally{const Ye=G!==null?Ge.get(G).__webglFramebuffer:null;Me.bindFramebuffer(V.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,W,ae,ee,ne,Le,Be,Pe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ge.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Be!==void 0&&(Ue=Ue[Be],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(W>=0&&W<=C.width-ee&&ae>=0&&ae<=C.height-ne){Me.bindFramebuffer(V.FRAMEBUFFER,Ue);const Ye=C.textures[Pe],nt=Ye.format,ht=Ye.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const ze=Kl(Ye);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(W,ae,ee,ne,Se.convert(nt),Se.convert(ht),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Gt=G!==null?Ge.get(G).__webglFramebuffer:null;Me.bindFramebuffer(V.FRAMEBUFFER,Gt);const Tt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Nd(V,Tt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ut),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ut),V.deleteSync(Tt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,W=null,ae=0){const ee=Math.pow(2,-ae),ne=Math.floor(C.image.width*ee),Le=Math.floor(C.image.height*ee),Be=W!==null?W.x:0,Pe=W!==null?W.y:0;qe.setTexture2D(C,0),V.copyTexSubImage2D(V.TEXTURE_2D,ae,0,0,Be,Pe,ne,Le),Me.unbindTexture()},this.copyTextureToTexture=function(C,W,ae=null,ee=null,ne=0,Le=0){let Be,Pe,Ue,Ye,nt,ht,ze,ut,Gt;const Tt=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(ae!==null)Be=ae.max.x-ae.min.x,Pe=ae.max.y-ae.min.y,Ue=ae.isBox3?ae.max.z-ae.min.z:1,Ye=ae.min.x,nt=ae.min.y,ht=ae.isBox3?ae.min.z:0;else{const vt=Math.pow(2,-ne);Be=Math.floor(Tt.width*vt),Pe=Math.floor(Tt.height*vt),C.isDataArrayTexture?Ue=Tt.depth:C.isData3DTexture?Ue=Math.floor(Tt.depth*vt):Ue=1,Ye=0,nt=0,ht=0}ee!==null?(ze=ee.x,ut=ee.y,Gt=ee.z):(ze=0,ut=0,Gt=0);const wt=Se.convert(W.format),tn=Se.convert(W.type);let ke;W.isData3DTexture?(qe.setTexture3D(W,0),ke=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(qe.setTexture2DArray(W,0),ke=V.TEXTURE_2D_ARRAY):(qe.setTexture2D(W,0),ke=V.TEXTURE_2D),Me.activeTexture(V.TEXTURE0),Me.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),Me.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Me.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);const on=Me.getParameter(V.UNPACK_ROW_LENGTH),_t=Me.getParameter(V.UNPACK_IMAGE_HEIGHT),Ai=Me.getParameter(V.UNPACK_SKIP_PIXELS),nn=Me.getParameter(V.UNPACK_SKIP_ROWS),or=Me.getParameter(V.UNPACK_SKIP_IMAGES);Me.pixelStorei(V.UNPACK_ROW_LENGTH,Tt.width),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Tt.height),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,Ye),Me.pixelStorei(V.UNPACK_SKIP_ROWS,nt),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);const fi=C.isDataArrayTexture||C.isData3DTexture,Ri=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const vt=Ge.get(C),Jt=Ge.get(W),An=Ge.get(vt.__renderTarget),Dt=Ge.get(Jt.__renderTarget);Me.bindFramebuffer(V.READ_FRAMEBUFFER,An.__webglFramebuffer),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let $t=0;$t<Ue;$t++)fi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(C).__webglTexture,ne,ht+$t),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ge.get(W).__webglTexture,Le,Gt+$t)),V.blitFramebuffer(Ye,nt,Ye+Be,nt+Pe,ze,ut,ze+Be,ut+Pe,V.DEPTH_BUFFER_BIT,V.NEAREST);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ne!==0||C.isRenderTargetTexture||Ge.has(C)){const vt=Ge.get(C),Jt=Ge.get(W);Me.bindFramebuffer(V.READ_FRAMEBUFFER,P),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let An=0;An<Ue;An++)fi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,vt.__webglTexture,ne,ht+An):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,vt.__webglTexture,ne),Ri?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Jt.__webglTexture,Le,Gt+An):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Jt.__webglTexture,Le),ne!==0?V.blitFramebuffer(Ye,nt,Ye+Be,nt+Pe,ze,ut,ze+Be,ut+Pe,V.COLOR_BUFFER_BIT,V.NEAREST):Ri?V.copyTexSubImage3D(ke,Le,ze,ut,Gt+An,Ye,nt,Be,Pe):V.copyTexSubImage2D(ke,Le,ze,ut,Ye,nt,Be,Pe);Me.bindFramebuffer(V.READ_FRAMEBUFFER,null),Me.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ri?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(ke,Le,ze,ut,Gt,Be,Pe,Ue,wt,tn,Tt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,Le,ze,ut,Gt,Be,Pe,Ue,wt,Tt.data):V.texSubImage3D(ke,Le,ze,ut,Gt,Be,Pe,Ue,wt,tn,Tt):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,ze,ut,Be,Pe,wt,tn,Tt.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,ze,ut,Tt.width,Tt.height,wt,Tt.data):V.texSubImage2D(V.TEXTURE_2D,Le,ze,ut,Be,Pe,wt,tn,Tt);Me.pixelStorei(V.UNPACK_ROW_LENGTH,on),Me.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t),Me.pixelStorei(V.UNPACK_SKIP_PIXELS,Ai),Me.pixelStorei(V.UNPACK_SKIP_ROWS,nn),Me.pixelStorei(V.UNPACK_SKIP_IMAGES,or),Le===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(ke),Me.unbindTexture()},this.initRenderTarget=function(C){Ge.get(C).__webglFramebuffer===void 0&&qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?qe.setTextureCube(C,0):C.isData3DTexture?qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?qe.setTexture2DArray(C,0):qe.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){D=0,U=0,G=null,Me.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}let ux=null;function dx(){return ux}const xn={time:{value:0},starColor:{value:new ve("#ffd6a0")},egg:{value:0},fogColor:{value:new ve("#071a22")},pixelRatio:{value:1}},Oe=(i,e,t)=>Math.min(t,Math.max(e,i)),Tn=(i,e,t)=>i+(e-i)*t,Wn=(i,e,t)=>{if(t===void 0){const s=Oe(i,0,1);return s*s*(3-2*s)}const n=Oe((t-i)/Math.max(1e-6,e-i),0,1);return n*n*(3-2*n)},fx=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Vt(i,e,t,n){return Tn(i,e,1-Math.exp(-t*n))}function px(i){let e=i>>>0;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Bt(i=1){const e=px(i);return{next:e,range:(t,n)=>t+e()*(n-t),int:(t,n)=>Math.floor(t+e()*(n-t+1)),pick:t=>t[Math.floor(e()*t.length)]}}function mx(i,e){return`${String(i+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`}class gx{constructor(e){this.camera=e,this.target=new T(0,4.45,0),this.theta=.22,this.thetaGoal=.22,this.phi=1.35,this.phiGoal=1.35,this.radius=13,this.radiusGoal=13,this.basePhi=1.35,this.baseRadius=13,this.fov=38,this.fovGoal=38,this.aspect=1,this.isMobile=!1,this.pointer=new ue,this.pointerSmooth=new ue,this.overrideWeight=0,this.overrideGoal=0,this.overridePos=new T,this.overrideTarget=new T,this.transitionFromPos=new T,this.transitionFromLook=new T,this.transitionT=0,this.transitionDuration=1.45,this.transitioning=!1,this.orbitPos=new T,this.lookTarget=new T,this.blendTarget=new T,this.autoRotate=!0,this.autoSpeed=.035,this.userActive=0,this.locked=!1}setAspect(e){this.aspect=e,this.isMobile=e<.78,this.isLandscape=e>2,this.isMobile?(this.basePhi=1.32,this.baseRadius=20.5,this.fovGoal=46,this.target.set(-.55,4.8,0)):e<1.25?(this.basePhi=1.32,this.baseRadius=17.1,this.fovGoal=46,this.target.set(0,4.5,0)):e>1.9?(this.basePhi=1.335,this.baseRadius=16.4,this.fovGoal=44,this.target.set(0,4.7,0)):(this.basePhi=1.335,this.baseRadius=16.7,this.fovGoal=40,this.target.set(0,4.55,0)),this.radiusGoal=this.baseRadius,this.phiGoal=this.basePhi}drag(e,t){this.locked||(this.userActive=1,this.thetaGoal-=e*.0042,this.phiGoal=Oe(this.phiGoal-t*.0026,1.13,1.62))}zoomBy(e){this.locked||(this.userActive=1,this.radiusGoal=Oe(this.radiusGoal*(1+e*.0012),9.4,Math.max(19.5,this.baseRadius+2.5)))}setPointer(e,t){this.pointer.set(Oe(e,-1,1),Oe(t,-1,1))}setOverride(e,t){this.overrideWeight>.35?(this.transitionFromPos.copy(this.camera.position),this.transitionFromLook.copy(this.lookTarget),this.transitionT=0,this.transitioning=!0):this.transitioning=!1,this.overridePos.copy(e),this.overrideTarget.copy(t),this.overrideGoal=1}clearOverride(){this.overrideGoal=0,this.transitioning=!1}update(e,t){this.userActive=Math.max(0,this.userActive-e*.8),!this.locked&&this.autoRotate&&this.userActive<.25&&this.overrideGoal<.5&&(this.thetaGoal+=this.autoSpeed*e);const n=1-Oe(this.overrideWeight,0,1);this.theta=Vt(this.theta,this.thetaGoal,4.2,e),this.phi=Vt(this.phi,this.phiGoal,4.2,e),this.radius=Vt(this.radius,this.radiusGoal,4,e),this.fov=Vt(this.fov,this.fovGoal,4,e),this.overrideWeight=Vt(this.overrideWeight,this.overrideGoal,2.8,e),this.pointerSmooth.x=Vt(this.pointerSmooth.x,this.pointer.x,3,e),this.pointerSmooth.y=Vt(this.pointerSmooth.y,this.pointer.y,3,e);const s=this.theta+this.pointerSmooth.x*.075*n,r=Oe(this.phi+this.pointerSmooth.y*.035*n,1.1,1.68),a=this.radius;if(this.orbitPos.set(this.target.x+a*Math.sin(r)*Math.sin(s),this.target.y+a*Math.cos(r),this.target.z+a*Math.sin(r)*Math.cos(s)),this.lookTarget.copy(this.target),this.overrideWeight>5e-4&&(this.orbitPos.lerp(this.overridePos,this.overrideWeight),this.lookTarget.lerp(this.overrideTarget,this.overrideWeight)),this.transitioning){this.transitionT=Math.min(this.transitionDuration,this.transitionT+e);const c=fx(this.transitionT/this.transitionDuration);this.camera.position.copy(this.transitionFromPos).lerp(this.orbitPos,c),this.blendTarget.copy(this.transitionFromLook).lerp(this.lookTarget,c),this.lookTarget.copy(this.blendTarget),this.transitionT>=this.transitionDuration&&(this.transitioning=!1)}else this.camera.position.copy(this.orbitPos);this.camera.lookAt(this.lookTarget);const o=this.fov;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}class vx{constructor(e,t={}){this.canvas=e,this.handlers=t,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.pressX=0,this.pressY=0,this.lastX=0,this.lastY=0,this.pointerNorm=new ue,this.suppressTap=!1,this.abort=new AbortController,this.bind()}bind(){const e=this.abort.signal,t=this.canvas;t.addEventListener("pointerdown",s=>{if(!(s.pointerType==="mouse"&&s.button!==0))if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.suppressTap=!1,this.pointers.size===1){this.dragging=!0,this.pressX=s.clientX,this.pressY=s.clientY,this.lastX=s.clientX,this.lastY=s.clientY;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("is-dragging"),this.handlers.onPointerDown?.()}else this.pointers.size===2&&(this.dragging=!1,this.suppressTap=!0,this.pinchDistance=this.distanceBetweenPointers())},{signal:e}),t.addEventListener("pointermove",s=>{const r=t.getBoundingClientRect();if(this.pointerNorm.set((s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1),this.handlers.onPointerMove?.(this.pointerNorm.x,this.pointerNorm.y,s.clientX,s.clientY,s.pointerType),!this.pointers.has(s.pointerId))return;if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.pointers.size===2){const l=this.distanceBetweenPointers();this.pinchDistance>0&&this.handlers.onZoom?.(this.pinchDistance-l),this.pinchDistance=l;return}if(!this.dragging)return;const a=s.clientX-this.lastX,o=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY;const c=Math.hypot(s.clientX-this.pressX,s.clientY-this.pressY);c>7&&(this.suppressTap=!0),c>2&&this.handlers.onDrag?.(a,o)},{signal:e});const n=s=>{const r=this.pointers.has(s.pointerId);this.pointers.delete(s.pointerId);try{t.releasePointerCapture(s.pointerId)}catch{}if(this.pointers.size===0){t.classList.remove("is-dragging");const a=this.dragging;this.dragging=!1,r&&!this.suppressTap&&a&&this.handlers.onTap?.(s.clientX,s.clientY),this.handlers.onPointerUp?.()}else if(this.pointers.size===1){const a=this.pointers.values().next().value;this.lastX=a.x,this.lastY=a.y,this.pressX=a.x,this.pressY=a.y,this.dragging=!0}this.pinchDistance=0};t.addEventListener("pointerup",n,{signal:e}),t.addEventListener("pointercancel",n,{signal:e}),t.addEventListener("pointerleave",()=>{this.handlers.onPointerLeave?.()},{signal:e}),t.addEventListener("wheel",s=>{s.preventDefault(),this.handlers.onZoom?.(s.deltaY*.9)},{passive:!1,signal:e}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:e})}distanceBetweenPointers(){const e=Array.from(this.pointers.values());return e.length<2?0:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}destroy(){this.abort.abort(),this.canvas.classList.remove("is-dragging"),this.pointers.clear()}}const Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const xx=new Il(-1,1,1,-1,0,1);class _x extends ft{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const Mx=new _x;class Nl{constructor(e){this._mesh=new Re(Mx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,xx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Bu extends ys{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ir.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gh extends ys{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class Sx extends ys{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bu(Qr),this.copyPass.material.blending=Di,this.timer=new pp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gh!==void 0&&(a instanceof gh?n=!0:a instanceof Sx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bx extends ys{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const wx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _s extends ys{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,a,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new pn(r,a,{type:fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new pn(r,a,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=wx;this.highPassUniforms=ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ir.clone(Qr.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,premultipliedAlpha:!0,blending:Et,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new Lt,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=_s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=_s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new At({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}_s.BlurDirectionX=new ue(1,0);_s.BlurDirectionY=new ue(0,1);const Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ex extends ys{constructor(){super(),this.isOutputPass=!0,this.uniforms=ir.clone(Vr.uniforms),this.material=new wu({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new Nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Tx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new ue(1,1)},uVignette:{value:.5},uGrain:{value:.05},uCA:{value:.0016},uFocus:{value:0},uFocusCenter:{value:new ue(.5,.47)},uFocusHalf:{value:new ue(.16,.3)},uAspect:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    precision highp float;

    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uVignette;
    uniform float uGrain;
    uniform float uCA;
    uniform float uFocus;
    uniform vec2 uFocusCenter;
    uniform vec2 uFocusHalf;
    uniform float uAspect;

    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }

    void main() {
      vec2 uv = vUv;
      vec2 center = uv - 0.5;
      float radius = length(center);

      float ca = uCA * smoothstep(0.2, 0.8, radius);
      vec3 color;
      color.r = texture2D(tDiffuse, uv + center * ca).r;
      color.g = texture2D(tDiffuse, uv).g;
      color.b = texture2D(tDiffuse, uv - center * ca).b;

      // A screen-space photographic falloff: keep the focused print crisp,
      // then dissolve the close-up foliage into a soft bokeh halo outside it.
      if (uFocus > 0.001) {
        vec2 q = abs(uv - uFocusCenter);
        vec2 outside = max(q - uFocusHalf, vec2(0.0));
        vec2 margin = vec2(0.12, 0.15);
        float d = length(outside / margin);
        float blurMask = smoothstep(0.0, 1.0, d) * uFocus;
        if (blurMask > 0.001) {
          float radius = 0.005 + 0.009 * blurMask;
          vec3 blurred = vec3(0.0);
          for (int i = 0; i < 24; i += 1) {
            float t = (float(i) + 0.5) / 24.0;
            float rr = sqrt(t);
            float a = float(i) * 2.3999632;
            vec2 off = vec2(cos(a) / uAspect, sin(a)) * radius * rr;
            blurred += texture2D(tDiffuse, uv + off).rgb;
          }
          blurred /= 24.0;
          color = mix(color, blurred, blurMask * 0.78);
        }
      }

      float vignette = 1.0 - smoothstep(0.18, 0.92, radius);
      color *= mix(1.0, vignette, uVignette);

      float grain = hash(uv * uResolution + fract(uTime) * 60.0) - 0.5;
      color += grain * uGrain;

      color += vec3(0.0025, 0.003, 0.0045);
      gl_FragColor = vec4(max(color, 0.0), 1.0);
    }
  `};class Ax{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.camera=n,this.mobile=s.mobile??!1;const r=e.getSize(new ue),a=e.getDrawingBufferSize(new ue);this.composer=new yx(e),this.composer.renderTarget1.samples=this.mobile?0:4,this.composer.renderTarget2.samples=this.mobile?0:4,this.renderPass=new bx(t,n),this.composer.addPass(this.renderPass);const o=new ue(Math.max(1,Math.round(a.x*.5)),Math.max(1,Math.round(a.y*.5)));this.bloomPass=new _s(o,.3,.55,1.15),this.composer.addPass(this.bloomPass),this.gradePass=new Bu(Tx);const c=s.grain||"light";this.gradePass.uniforms.uGrain.value=c==="0"||c==="off"?0:c==="original"?this.mobile?.02:.016:this.mobile?.0025:.003,this.gradePass.uniforms.uVignette.value=.52,this.composer.addPass(this.gradePass),this.outputPass=new Ex,this.composer.addPass(this.outputPass),this.focus=0,this.focusTarget=0,this.direct=!1,this.baseExposure=e.toneMappingExposure,this.composer.setSize(r.x,r.y),this.time=0}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);const n=this.renderer.getDrawingBufferSize(new ue);this.gradePass.uniforms.uResolution.value.copy(n),this.gradePass.uniforms.uAspect.value=n.x/Math.max(1,n.y)}setFocus(e,t,n,s,r){this.focusTarget=e?1:0,Number.isFinite(t)&&Number.isFinite(n)&&this.gradePass.uniforms.uFocusCenter.value.set(t,n),Number.isFinite(s)&&Number.isFinite(r)&&this.gradePass.uniforms.uFocusHalf.value.set(Math.max(.05,s),Math.max(.06,r))}updateFocus(e){this.focus=Vt(this.focus,this.focusTarget,4.2,e),this.gradePass.uniforms.uFocus.value=this.focus}setQuality(e){this.direct=e>=3,this.renderer.toneMappingExposure=this.direct?this.baseExposure*1.42:this.baseExposure,this.bloomPass.enabled=e<3,e<=1?(this.bloomPass.strength=this.mobile?.38:.44,this.bloomPass.radius=.72,this.bloomPass.threshold=.82,this.gradePass.uniforms.uCA.value=.0016):e===2?(this.bloomPass.strength=.34,this.bloomPass.radius=.62,this.bloomPass.threshold=.88,this.gradePass.uniforms.uCA.value=.001):(this.bloomPass.strength=.3,this.bloomPass.radius=.58,this.bloomPass.threshold=.95,this.gradePass.uniforms.uCA.value=6e-4)}render(e){if(this.time+=e,this.direct){this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.gradePass.uniforms.uTime.value=this.time,this.composer.render(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose?.()}}function zu({mobile:i,forced:e}){if(e==="low"||e==="compat")return 3;if(e==="medium"||e==="balanced")return 2;if(e==="high"||e==="cinema")return 1;const t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return i?3:t<=4||n<=4?2:1}class Rx{constructor(e=3.2,{maxSamples:t=4096,ignoreAbove:n=1.5,longFrameMs:s=50,severeFrameMs:r=200}={}){this.window=e,this.maxSamples=t,this.ignoreAbove=n,this.longFrameMs=s,this.severeFrameMs=r,this.elapsed=0,this.frames=0,this.duration=0,this.average=60,this.settled=!1,this.samples=[],this.frameTimes=[],this.longFrames=0,this.severeFrames=0,this.severeMs=0,this.ignored=0}feed(e){const t=Number(e);if(!(t>0))return this.average;if(t>this.ignoreAbove)return this.ignored+=1,this.average;this.elapsed+=t,this.frames+=1,this.duration+=t,this.elapsed>=this.window&&(this.average=this.frames/this.elapsed,this.samples.push(this.average),this.samples.length>12&&this.samples.shift(),this.elapsed=0,this.frames=0,this.duration=0,this.settled=!0);const n=t*1e3;return this.frameTimes.push(n),this.frameTimes.length>this.maxSamples&&this.frameTimes.shift(),n>=this.longFrameMs&&(this.longFrames+=1),n>=this.severeFrameMs&&(this.severeFrames+=1,this.severeMs+=n),this.average}percentileMs(e=.5){if(!this.frameTimes.length)return 1e3/Math.max(1,this.average);const t=[...this.frameTimes].sort((s,r)=>s-r),n=Math.min(t.length-1,Math.max(0,Math.ceil((t.length-1)*e)));return t[n]}lenientPercentile(e=.5){if(!this.samples.length)return this.average;const t=[...this.samples].sort((n,s)=>n-s);return t[Math.min(t.length-1,Math.max(0,Math.round((t.length-1)*e)))]}}class Cx{constructor({renderer:e,post:t,onLevelChange:n,onCompatibility:s,forced:r,mobile:a}={}){this.renderer=e,this.post=t,this.onLevelChange=n,this.onCompatibility=s,this.mobile=a??(matchMedia("(pointer: coarse)").matches||window.innerWidth<780),this.level=zu({mobile:this.mobile,forced:r}),this.initialLevel=this.level,this.maxDpr=this.mobile?2:1.75,this.minDpr=this.mobile?1.5:1.25,this.dpr=Oe(window.devicePixelRatio||1,this.minDpr,this.maxDpr),this.frames=new Rx(3.2),this.cooldown=5,this.degraded=0,this.recovered=0,this.locked=!1,this.manual=!!r,this.manualLevel=this.level,this.manualUntil=0,this.lowSince=0,this.compatSuggested=!1,this.lastAdvice="",this.reason=r?`手动选择 ${r}`:this.mobile?"移动端轻几何 + 全分辨率画布":"桌面自适应"}apply(){this.renderer.setPixelRatio(this.dpr),this.post?.setQuality(this.level),this.onLevelChange?.(this.level,this.dpr)}setLocked(e){this.locked=!!e}setLevel(e,t="手动切换"){const n=Oe(Number(e)||3,1,3);this.level=n,this.reason=t,this.frames.settled=!1,this.cooldown=8,this.lowSince=0,this.apply()}setUserLevel(e){this.manual=!0,this.manualLevel=Oe(Number(e)||3,1,3),this.dpr=this.maxDpr,this.locked=!1,this.setLevel(this.manualLevel,`手动选择 ${e===1?"高清":e===2?"均衡":"流畅"}`),this.cooldown=10,this.manualUntil=performance.now()+12e3}tick(e){const t=Number(e);if(!(t>0))return;this.cooldown-=t;const n=this.frames.feed(t);if(this.manualUntil&&performance.now()<this.manualUntil||!this.frames.settled||this.cooldown>0||this.locked)return;if(n<38&&this.level<3){this.level+=1,this.reason=`帧率 ${n.toFixed(1)} FPS，先降几何档`,this.frames.settled=!1,this.cooldown=8,this.degraded+=1,console.info(`[evergreen] quality -> ${this.level} (fps ${n.toFixed(1)})`),this.apply();return}if(n<30&&this.dpr>this.minDpr+.01){this.dpr=Math.max(this.minDpr,this.dpr-.12),this.reason=`帧率 ${n.toFixed(1)} FPS，画布密度降至 ${this.dpr.toFixed(2)}x`,this.frames.settled=!1,this.cooldown=10,this.degraded+=1,this.apply();return}if(this.frames.samples.length>=4&&this.frames.samples.slice(-3).every(r=>r>52)&&this.dpr<this.maxDpr-.01){this.dpr=Math.min(this.maxDpr,this.dpr+.12),this.reason=`连续稳定，画布密度恢复至 ${this.dpr.toFixed(2)}x`,this.cooldown=12,this.recovered+=1,this.apply();return}this.level===3&&this.dpr<=this.minDpr+.011&&n<18?(this.lowSince+=t,this.lowSince>=12&&!this.compatSuggested&&(this.compatSuggested=!0,this.lastAdvice=`连续 ${this.lowSince.toFixed(1)} 秒低于 18 FPS`,this.onCompatibility?.(this.lastAdvice))):n>=22&&(this.lowSince=Math.max(0,this.lowSince-t*.5))}clampDpr(e){return Oe(e,this.minDpr,this.maxDpr)}snapshot(){const e=this.renderer?.domElement;return{level:this.level,levelName:["cinema","balanced","light"][this.level-1]||"light",dpr:Number(this.dpr.toFixed(2)),maxDpr:this.maxDpr,minDpr:this.minDpr,css:e?{width:e.clientWidth,height:e.clientHeight}:null,buffer:e?{width:e.width,height:e.height}:null,avgFps:Number(this.frames.average.toFixed(1)),measuredFps:Number((this.frames.duration>=1?this.frames.frames/this.frames.duration:this.frames.average).toFixed(1)),fpsP50:Number(this.frames.lenientPercentile(.5).toFixed(1)),fpsP10:Number(this.frames.lenientPercentile(.1).toFixed(1)),frameMsP50:Number(this.frames.percentileMs(.5).toFixed(1)),frameMsP95:Number(this.frames.percentileMs(.95).toFixed(1)),frameMsP99:Number(this.frames.percentileMs(.99).toFixed(1)),longFrames:this.frames.longFrames,severeFrames:this.frames.severeFrames,severeMs:Math.round(this.frames.severeMs),ignoredResumeSamples:this.frames.ignored,lowSince:Number(this.lowSince.toFixed(1)),compatSuggested:this.compatSuggested,compatibilityReason:this.lastAdvice,degraded:this.degraded,recovered:this.recovered,reason:this.reason,locked:this.locked,manual:this.manual,manualLevel:this.manualLevel}}}const Us=()=>typeof performance<"u"?performance.now():Date.now();function Px(i){return new Promise(e=>setTimeout(e,i))}class Lx{constructor({renderer:e=null,health:t=null,retries:n=2,timeout:s=8500}={}){this.renderer=e,this.health=t,this.retries=n,this.timeout=s,this.records=new Map,this.startedAt=Us()}record(e,t={}){const s={...this.records.get(e)||{name:e,status:"pending",attempts:0,startedAt:Us(),finishedAt:null,error:null,width:0,height:0,fallback:!1},...t};return this.records.set(e,s),s}loadTexture(e,t,{fallback:n=null,anisotropy:s=8,colorSpace:r=pt,retries:a=this.retries,timeout:o=this.timeout,onStatus:c=null}={}){const l=this.record(e,{url:t,status:"loading",fallback:!!n,error:null,startedAt:Us()}),h=(async()=>{for(let u=1;u<=a+1;u+=1){l.attempts=u,c?.({...l,status:"loading"});try{const d=await this.loadOnce(t,o);return d.colorSpace=r,d.anisotropy=s,d.minFilter=In,d.magFilter=jt,d.needsUpdate=!0,this.renderer?.initTexture&&this.renderer.initTexture(d),l.status="ready",l.finishedAt=Us(),l.width=d.image?.width||0,l.height=d.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-ready",{name:e,attempt:u,ms:l.ms}),d}catch(d){l.error=String(d?.message||d||"texture load failed"),this.health?.record("texture-error",{name:e,attempt:u,error:l.error}),u<=a&&await Px(260*u)}}return l.status="fallback",l.finishedAt=Us(),l.fallbackUsed=!0,l.width=n?.image?.width||0,l.height=n?.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-fallback",{name:e,error:l.error,attempts:l.attempts}),n})();return l.promise=h,h}loadOnce(e,t){return new Promise((n,s)=>{let r=!1;const a=setTimeout(()=>{r||(r=!0,s(new Error(`texture timeout after ${t}ms`)))},t);new xa().load(e,c=>{if(r){c.dispose?.();return}r=!0,clearTimeout(a);const l=c.image;if(!l||!l.width||!l.height){c.dispose?.(),s(new Error("texture decoded to an empty image"));return}n(c)},void 0,c=>{r||(r=!0,clearTimeout(a),s(new Error(c?.message||"texture network/decode error")))})})}get ready(){return Promise.all([...this.records.values()].map(e=>e.promise).filter(Boolean))}get progress(){const e=[...this.records.values()];return e.length===0?0:e.filter(n=>n.status!=="loading"&&n.status!=="pending").length/e.length}snapshot(){return{progress:Number(this.progress.toFixed(3)),records:[...this.records.values()].map(e=>({name:e.name,status:e.status,attempts:e.attempts,error:e.error,width:e.width,height:e.height,ms:e.ms||0,fallbackUsed:!!e.fallbackUsed}))}}}class Ix{constructor({ui:e=null,health:t=null,marks:n=null}={}){this.ui=e,this.health=t,this.marks=n,this.progress=0,this.detail="",this.state="BOOT",this.history=[],this.lastWait=null}transition(e,t=""){this.state=e;const n={state:e,detail:t,at:Math.round(performance.now())};return this.history.push(n),this.history.length>40&&this.history.shift(),this.health?.record("boot-state",n),e}mark(e){this.marks?.(e)}set(e,t=""){const n=Math.max(this.progress,Math.min(1,Number(e)||0));return this.progress=n,this.detail=t,this.ui?.setLoading(n),this.ui?.setLoadingDetail?.(t),n}async wait(e,{timeout:t=9e3,fallback:n=null,label:s="",weight:r=.2}={}){const a=this.progress;this.set(a,s);let o=0,c=!1,l=!1;const h=await Promise.race([Promise.resolve(e).catch(u=>(l=!0,this.health?.record("boot-wait-error",{label:s,error:String(u?.message||u)}),n)),new Promise(u=>{o=setTimeout(()=>{c=!0,this.health?.record("boot-wait-timeout",{label:s,timeout:t}),u(n)},t)})]);return clearTimeout(o),this.lastWait={label:s,timedOut:c,rejected:l,value:h,ok:h!==n||n!==null&&h===n},this.set(this.progress+r,s),h}finish(e=""){this.set(1,e)}}class Dx{constructor(){this.startedAt=performance.now(),this.events=[],this.firstFrameAt=null,this.contextLostCount=0,this.contextRestoredCount=0,this.textureFallbacks=0,this.shaderErrors=0,this.photoErrors=0}record(e,t={}){const n={type:e,at:Math.round(performance.now()-this.startedAt),...t};return this.events.push(n),n.type==="texture-fallback"&&(this.textureFallbacks+=1),n.type==="shader-error"&&(this.shaderErrors+=1),n.type==="context-lost"&&(this.contextLostCount+=1),n.type==="context-restored"&&(this.contextRestoredCount+=1),n.type==="photo-error"&&(this.photoErrors+=1),n.type==="first-frame"&&this.firstFrameAt==null&&(this.firstFrameAt=n.at),this.events.length>160&&this.events.splice(0,this.events.length-160),n}snapshot(){return{firstFrameAt:this.firstFrameAt,contextLostCount:this.contextLostCount,contextRestoredCount:this.contextRestoredCount,textureFallbacks:this.textureFallbacks,shaderErrors:this.shaderErrors,photoErrors:this.photoErrors,events:this.events.slice(-60)}}}function Nx(i){const e=new ou,t=[],n=[],s=new Pt(18,32,16),r=new Lt({color:new ve("#0a2028"),side:Kt});t.push(s),n.push(r),e.add(new Re(s,r));const a=new Ot(8,4);t.push(a);const o=[{color:"#ffcf9a",position:[-6,7,-4],scale:1.4},{color:"#8fd9cf",position:[8,3,2],scale:1},{color:"#fff2da",position:[0,2,10],scale:1.2},{color:"#7a4b2a",position:[0,-2,-8],scale:1.6}];for(const u of o){const d=new Lt({color:new ve(u.color),side:xt});n.push(d);const f=new Re(a,d);f.position.set(...u.position),f.lookAt(0,2,0),f.scale.setScalar(u.scale),e.add(f)}const c=new sr(i);c.compileCubemapShader();const h=c.fromScene(e,.04).texture;for(const u of t)u.dispose();for(const u of n)u.dispose();return c.dispose(),{texture:h,dispose(){h.dispose()}}}function Ux(){const e=[];for(let n=0;n<6;n+=1){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0a2028"),a.addColorStop(.55,"#17302f"),a.addColorStop(1,"#2a2018"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=r.createRadialGradient(64*.62,64*.45,2,64*.62,64*.45,64*.42);o.addColorStop(0,"rgba(255, 214, 166, 0.95)"),o.addColorStop(.45,"rgba(255, 178, 108, 0.38)"),o.addColorStop(1,"rgba(255, 150, 80, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const c=r.createRadialGradient(64*.18,64*.72,1,64*.18,64*.72,64*.38);c.addColorStop(0,"rgba(150, 226, 210, 0.55)"),c.addColorStop(1,"rgba(120, 200, 190, 0)"),r.fillStyle=c,r.fillRect(0,0,64,64),e.push(s)}const t=new El(e);return t.colorSpace=pt,t.needsUpdate=!0,{texture:t,dispose(){t.dispose()}}}function ku(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=Bt(97),s=i*.5,r=i*.975,a=i*.035,o=(h,u,d,f,g,v,p)=>{const m=d-h,S=f-u,b=Math.hypot(m,S)||1,x=-S/b,A=m/b;t.fillStyle=`rgba(255,255,255,${p})`,t.beginPath(),t.moveTo(h+x*g*.5,u+A*g*.5),t.lineTo(d+x*v*.5,f+A*v*.5),t.lineTo(d-x*v*.5,f-A*v*.5),t.lineTo(h-x*g*.5,u-A*g*.5),t.closePath(),t.fill()};t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=i*.022,t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+i*.012,i*.52,s,a),t.stroke();const c=11;for(let h=0;h<c;h+=1){const u=h/(c-1),d=i*(.86-u*.72),f=i*(.17+(1-u)*.14)*n.range(.85,1.1);for(const g of[-1,1]){const v=Math.PI*(.24+n.range(-.03,.06)),p=s+g*Math.sin(v)*f,m=d-Math.cos(v)*f,S=s+g*i*.012,b=d;o(S,b,p,m,i*.014,i*.004,.88);const x=7;for(let A=0;A<x;A+=1){const E=.16+A/x*.82,M=S+(p-S)*E,y=b+(m-b)*E,N=f*(.42+(1-E)*.1);for(const L of[-1,1]){const I=v*L*.9+(L===1?.28:-.28),k=M+Math.sin(I)*N*L*.55+i*.006*L,q=y-Math.cos(I)*N*.55;o(M,y,k,q,i*.011,i*.002,n.range(.55,.92))}}}}for(let h=0;h<9;h+=1){const u=(h/8-.5)*1.5,d=i*(.12+n.next()*.06);o(s,i*.045,s+Math.sin(u)*d,i*.045-Math.cos(u)*d,i*.01,i*.002,.88)}const l=new Ft(e);return l.colorSpace=pt,l.anisotropy=8,l.needsUpdate=!0,l}function vh(i=0){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512);const s=ku(512).image,r=512*.5,a=512*.96,o=i%2===0?[-.52,-.18,.2,.54]:[-.42,-.06,.3,.6];for(let u=0;u<o.length;u+=1)n.save(),n.globalAlpha=.78+u%2*.14,n.translate(r,a),n.rotate(o[u]),n.drawImage(s,-r,-512,512,512),u<2&&(n.globalAlpha=.34,n.drawImage(s,-r+(u===0?-512*.06:512*.06),-512*.92,512,512)),n.restore();n.globalCompositeOperation="source-atop";const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(30, 76, 48, 0.66)"),c.addColorStop(.55,"rgba(42, 94, 58, 0.56)"),c.addColorStop(1,"rgba(16, 56, 34, 0.72)"),n.fillStyle=c,n.fillRect(0,0,512,512);const l=n.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(205,232,220,0.12)"),l.addColorStop(.55,"rgba(255,255,255,0.02)"),l.addColorStop(1,"rgba(120,190,160,0.1)"),n.fillStyle=l,n.fillRect(0,0,512,512),n.globalCompositeOperation="source-over";const h=new Ft(t);return h.colorSpace=pt,h.anisotropy=4,h.needsUpdate=!0,h}function On(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,244,224,0.72)"),s.addColorStop(.45,"rgba(255,214,160,0.22)"),s.addColorStop(.78,"rgba(255,190,120,0.05)"),s.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new Ft(e);return r.colorSpace=pt,r}function Gu(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2;t.clearRect(0,0,i,i);const s=(o,c,l,h)=>{t.save(),t.translate(n,n),t.rotate(o);const u=t.createLinearGradient(-c,0,c,0);u.addColorStop(0,"rgba(255,225,170,0)"),u.addColorStop(.35,`rgba(255,230,185,${h*.5})`),u.addColorStop(.5,`rgba(255,248,225,${h})`),u.addColorStop(.65,`rgba(255,230,185,${h*.5})`),u.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=u,t.fillRect(-c,-l/2,c*2,l),t.restore()};s(0,n*.96,i*.012,.9),s(Math.PI/2,n*.7,i*.01,.75),s(Math.PI/4,n*.34,i*.006,.35),s(-Math.PI/4,n*.34,i*.006,.35);const r=t.createRadialGradient(n,n,0,n,n,n*.2);r.addColorStop(0,"rgba(255,252,240,0.95)"),r.addColorStop(.4,"rgba(255,226,170,0.35)"),r.addColorStop(1,"rgba(255,210,140,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);const a=new Ft(e);return a.colorSpace=pt,a}function Ul(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(0,0,0,0.72)"),s.addColorStop(.42,"rgba(0,0,0,0.36)"),s.addColorStop(.72,"rgba(0,0,0,0.1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,i,i),new Ft(e)}function Fx(i,e=8,t=256){const n=t,s=Math.round(t*1.22),r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createRadialGradient(n*.5,s*.36,n*.05,n*.5,s*.55,n*.8);o.addColorStop(0,"#17453a"),o.addColorStop(.55,"#0c2a23"),o.addColorStop(1,"#061611"),a.fillStyle=o,a.fillRect(0,0,n,s);const c=Bt(31+i);for(let p=0;p<900;p+=1){const m=c.range(.02,.07);a.fillStyle=`rgba(220,240,225,${m})`,a.fillRect(c.range(0,n),c.range(0,s),1,1)}const l=n*.085;a.strokeStyle="rgba(201,164,92,0.72)",a.lineWidth=2,a.strokeRect(l,l,n-l*2,s-l*2),a.strokeStyle="rgba(201,164,92,0.24)",a.lineWidth=1,a.strokeRect(l+6,l+6,n-l*2-12,s-l*2-12);const h=n*.5,u=s*.38,d=n*.115,f=d*.16;a.beginPath();for(let p=0;p<8;p+=1){const m=p/8*Math.PI*2-Math.PI/2,S=p%2===0?d:f,b=h+Math.cos(m)*S,x=u+Math.sin(m)*S;p===0?a.moveTo(b,x):a.lineTo(b,x)}a.closePath(),a.fillStyle="rgba(224,190,120,0.92)",a.fill(),a.textAlign="center",a.fillStyle="rgba(232,219,190,0.9)",a.font=`600 ${Math.round(n*.072)}px Georgia, 'Times New Roman', serif`,a.fillText("EVERGREEN",h,s*.68),a.fillStyle="rgba(201,164,92,0.78)",a.font=`500 ${Math.round(n*.05)}px Georgia, 'Times New Roman', serif`,a.fillText("A QUIET ARCHIVE",h,s*.745);const g=String(i+1).padStart(2,"0");a.fillStyle="rgba(232,219,190,0.62)",a.font=`500 ${Math.round(n*.045)}px Georgia, 'Times New Roman', serif`,a.fillText(`NO. ${g} / ${String(e).padStart(2,"0")}`,h,s*.86);const v=new Ft(r);return v.colorSpace=pt,v.anisotropy=4,v.needsUpdate=!0,v}const Mt={height:8.85,baseY:.12,baseRadius:3.22,topRadius:.08,tiers:27};function Ct(i){const e=Oe(i,0,1),t=1-Math.pow(e,1.18),n=1+.028*Math.cos(e*Math.PI*7.2)+.012*Math.sin(e*Math.PI*17);return Mt.topRadius+(Mt.baseRadius-Mt.topRadius)*t*n}function Wt(i){return Mt.baseY+Oe(i,0,1)*Mt.height}function Ox(i){return Ct((i-Mt.baseY)/Mt.height)}const ua=Math.PI*2,xh=new T(0,1,0),Bx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,zx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.0095 * smoothstep( 0.0, 3.2, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.72 + treePos.y * 0.52 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp + sin( swayPhase * 2.3 + 1.7 ) * swayAmp * 0.3;
  treePos.z += cos( swayPhase * 0.83 ) * swayAmp * 0.8;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,kx=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,Gx=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.62;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.60, 0.26 ) * diffuseColor.rgb * wave * 3.4;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.30;
  }
`,Hx=ot.normal_fragment_begin.replace("normal *= faceDirection;","");function Vx(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#0a1a12",t.fillRect(0,0,i,i);let n=20261225;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=4+s()*12,h=s()*.5,u=.1+s()*.32;t.strokeStyle=`rgba(${Math.round(18+u*40)},${Math.round(42+u*72)},${Math.round(30+u*46)},${.35+h*.4})`,t.lineWidth=1,t.beginPath(),t.moveTo(o,c),t.lineTo(o+(s()-.5)*3,c+l),t.stroke()}const r=new Ft(e);return r.colorSpace=pt,r.wrapS=zt,r.wrapT=zt,r.repeat.set(3,5),r.anisotropy=4,r}function Wx(){const i=[],e=[],t=[],n=[];for(let a=0;a<7;a+=1){const o=a/7*Math.PI*2+a%2*.22,c=Math.sin(o),l=Math.cos(o),h=Math.cos(o)*.085,u=-Math.sin(o)*.085,d=.22+a%3*.05,f=.86+a%2*.14,g=i.length/3;i.push(-h,0,-u,h,0,u,c*f*.55-h*.55,f*.48-d*.3,l*f*.55-u*.55,c*f*.55+h*.55,f*.48-d*.3,l*f*.55+u*.55,c*f,f-d,l*f);for(let v=0;v<5;v+=1)e.push(0,1,0);t.push(0,0,1,0,.25,.5,.75,.5,.5,1),n.push(g,g+1,g+2,g+1,g+3,g+2,g+2,g+3,g+4)}const r=new ft;return r.setAttribute("position",new Ze(i,3)),r.setAttribute("normal",new Ze(e,3)),r.setAttribute("uv",new Ze(t,2)),r.setIndex(n),r}function _h(i){const e=[0];for(let t=1;t<i.length;t+=1)e.push(e[t-1]+i[t].distanceTo(i[t-1]));return{cumulative:e,length:e[e.length-1]}}function Xx(i,e,t){const n=Oe(t,0,1)*e[e.length-1];let s=0;for(;s<i.length-2&&e[s+1]<n;)s+=1;const r=e[s],a=e[s+1],o=a>r?(n-r)/(a-r):0;return i[s].clone().lerp(i[s+1],o)}function qx(i,e,t,n){const s=Oe(e,0,1)*i.length,{points:r,cumulative:a}=i;let o=0;for(;o<r.length-2&&a[o+1]<s;)o+=1;const c=r[o],l=r[o+1],h=a[o],u=a[o+1],d=u>h?(s-h)/(u-h):0;t.copy(c).lerp(l,d),n.copy(l).sub(c).normalize()}function Mh(i,e,t){const n=new T(e.x*Math.cos(t),Math.sin(t),e.z*Math.cos(t));return new T().crossVectors(i,n).normalize().addScaledVector(e,.3).normalize()}function Hu(i=20261225){const e=Bt(i),t=[],n=[],s=15;for(let r=0;r<s;r+=1){const a=(r+.32)/(s+.1),o=Wt(a),c=Ct(a)*1.015,l=Math.max(4,Math.round(Tn(14,5,Math.pow(a,.82)))),h=e.range(0,ua);for(let u=0;u<l;u+=1){const d=h+u/l*ua+e.range(-.1,.1),f=c*e.range(.9,1.05);if(f<.09)continue;const g=e.range(.13,.23),v=e.range(.38,.5),p=new T(Math.cos(d),0,Math.sin(d)),m=new T(-Math.sin(d),0,Math.cos(d)),S=[],b=14;for(let y=0;y<=b;y+=1){const N=y/b,L=f*(1.04*N-.04*N*N),I=o+f*(g*N-v*N*N);S.push(new T(p.x*L,I,p.z*L))}const x=Math.atan((g-v)/1),A={points:S,..._h(S),up:Mh(m,p,x),s:a,isMain:!0,scale:1};t.push(A);const E=S[S.length-1];n.push({position:E.clone(),direction:p.clone(),s:a,t:a});const M=Math.min(8,Math.max(2,Math.round(f*1.55)));for(let y=0;y<=M;y+=1){const N=.14+y/M*.82,L=Xx(A.points,A.cumulative,N),k=(y%2===0?1:-1)*(.98-.36*N)+e.range(-.08,.08),q=f*.42*Math.pow(1-N,.72)+.06+e.range(0,.03);if(q<.07)continue;const P=p.clone().applyAxisAngle(xh,k),z=m.clone().applyAxisAngle(xh,k),D=[],U=6;for(let G=0;G<=U;G+=1){const w=G/U,O=q*w,B=L.y-q*(.06*w+.24*w*w);D.push(new T(L.x+P.x*O,B,L.z+P.z*O))}t.push({points:D,..._h(D),up:Mh(z,P,-.26),s:a,isMain:!1,scale:.74})}}}return{branches:t,tips:n}}function Yx(i={}){const e=Math.max(6e3,Math.round(i.count??64e3)),t=Bt(i.seed??20261225),{branches:n,tips:s}=Hu(i.seed??20261225),r=n.reduce((Y,_e)=>Y+_e.length,0),a=n.map(Y=>Y.length/r*e),o=a.map(Y=>Math.floor(Y));let c=e-o.reduce((Y,_e)=>Y+_e,0);const l=a.map((Y,_e)=>({i:_e,fraction:Y-Math.floor(Y)})).sort((Y,_e)=>_e.fraction-Y.fraction);for(let Y=0;Y<l.length&&c>0;Y+=1)o[l[Y].i]+=1,c-=1;const h=new Float32Array(e*16),u=new Float32Array(e*3),d=new Float32Array(e*4),f=new ve(et.theme.treeDeep),g=new ve(et.theme.treeMid),v=new ve(et.theme.treeLight),p=new ve(et.theme.frost),m=new ve,S=new lt,b=new T,x=new T,A=new T,E=new T,M=new T,y=new T,N=new T,L=new T;let I=0;n.forEach((Y,_e)=>{const Ae=o[_e];for(let Ce=0;Ce<Ae;Ce+=1){const Ve=Y.isMain?t.range(.24,1):t.range(.04,1);qx(Y,Ve,b,x),A.crossVectors(x,Y.up),A.lengthSq()<1e-6&&A.set(1,0,0),A.normalize();const We=t.range(0,ua);E.copy(A).multiplyScalar(Math.cos(We)).addScaledVector(Y.up,Math.sin(We)*.55).normalize();const V=t.range(.58,1.16);M.copy(x).multiplyScalar(Math.cos(V)).addScaledVector(E,Math.sin(V)).normalize();const Xe=Y.scale*t.range(.115,.185),$e=Xe*t.range(.09,.125);y.crossVectors(M,Y.up),y.lengthSq()<1e-6&&y.set(1,0,0),y.normalize(),N.crossVectors(M,y).normalize(),L.copy(b).addScaledVector(E,.004),S.makeBasis(y.multiplyScalar($e),M.multiplyScalar(Xe),N),S.setPosition(L),S.toArray(h,I*16);const je=Math.hypot(b.x,b.z),Me=Math.max(Ct(Y.s),.05),mt=Oe(je/Me,0,1.1),Ge=Tn(.42,1,Wn(.06,.72,mt));m.copy(f).lerp(g,Wn(.1,.62,mt)),m.lerp(v,Wn(.5,1.04,mt)*t.range(.2,.62)),m.multiplyScalar(Ge*t.range(.82,1.14));const qe=Oe(N.y*.82+.5,0,1),R=.3*Wn(.55,1.05,mt)*Math.pow(t.next(),2.4)*qe;m.lerp(p,Oe(R,0,.62)),u[I*3]=m.r,u[I*3+1]=m.g,u[I*3+2]=m.b,d[I*4]=t.next(),d[I*4+1]=t.next(),d[I*4+2]=Y.s,d[I*4+3]=t.next(),I+=1}});const k=Array.from({length:e},(Y,_e)=>_e);for(let Y=e-1;Y>0;Y-=1){const _e=Math.floor(t.next()*(Y+1));[k[Y],k[_e]]=[k[_e],k[Y]]}const q=new Float32Array(e*16),P=new Float32Array(e*3),z=new Float32Array(e*4);for(let Y=0;Y<e;Y+=1){const _e=k[Y];q.set(h.subarray(_e*16,_e*16+16),Y*16),P.set(u.subarray(_e*3,_e*3+3),Y*3),z.set(d.subarray(_e*4,_e*4+4),Y*4)}const D=new ft;D.setAttribute("position",new st(new Float32Array([-.5,0,0,.5,0,0,.17,1,0,-.17,1,0]),3)),D.setAttribute("normal",new st(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),D.setIndex([0,1,2,0,2,3]),D.setAttribute("aSeed",new Ni(z,4));const U={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}},G=new Qe({color:"#ffffff",roughness:.76,metalness:.02,side:xt,envMapIntensity:.56,emissive:new ve("#0a2417"),emissiveIntensity:.8});G.onBeforeCompile=Y=>{Object.assign(Y.uniforms,U),Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
${Bx}`).replace("#include <project_vertex>",zx),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
${kx}`).replace("#include <normal_fragment_begin>",Hx).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Gx}`)},G.customProgramCacheKey=()=>"evergreen-v3-needles";const w=new kt(D,G,e);w.instanceMatrix=new Ni(q,16),w.instanceColor=new Ni(P,3),w.frustumCulled=!1,w.name="foliage";const O=[],B=30;for(let Y=0;Y<=B;Y+=1){const _e=Y/B;O.push(new ue(Math.max(.015,Ct(_e)*.34),Wt(_e)-.02))}const j=new Gi(O,24),re=Vx(),X=new Qe({color:"#0b2418",map:re,bumpMap:re,bumpScale:.12,roughness:1,metalness:0,side:xt,emissive:"#04150e",emissiveIntensity:.4}),oe=new Re(j,X);oe.name="tree-core";const ge=1.9,le=new bt(.1,.34,ge,12,1),pe=new Qe({color:"#160f0a",roughness:.97,metalness:0}),xe=new Re(le,pe);xe.position.y=ge*.5-.18,xe.name="tree-trunk";const Fe=Math.max(900,Math.round(e*.03)),Te=Wx(),Ie=new Qe({color:"#ffffff",roughness:.98,metalness:0,side:xt,emissive:"#061711",emissiveIntensity:.5}),Ee=new kt(Te,Ie,Fe);Ee.name="inner-foliage",Ee.frustumCulled=!1;const ie=new Rt,fe=new ve,Z=Bt((i.seed??20261225)+17);for(let Y=0;Y<Fe;Y+=1){const _e=Z.range(.012,.955),Ae=Z.range(0,ua),Ce=Ct(_e)*Z.range(.06,.5),Ve=Wt(_e)+Z.range(-.16,.16);ie.position.set(Math.sin(Ae)*Ce,Ve,Math.cos(Ae)*Ce),ie.rotation.set(0,Ae,0),ie.rotateX(Math.PI*.5+Z.range(-.32,.1));const We=Z.range(.24,.44);ie.scale.set(We,We,We),ie.updateMatrix(),Ee.setMatrixAt(Y,ie.matrix),fe.setHSL(.33,Z.range(.26,.42),Z.range(.05,.09)),Ee.setColorAt(Y,fe)}Ee.instanceMatrix.needsUpdate=!0,Ee.instanceColor.needsUpdate=!0;const de=new It;return de.name="tree",de.add(w,oe,Ee,xe),{group:de,foliage:w,core:oe,trunk:xe,uniforms:U,branches:n,tips:s,needleCount:e,setNeedleRatio(Y){w.count=Math.max(2e3,Math.floor(e*Oe(Y,.15,1)))},setWave(Y,_e){U.uWave.value=Y,U.uWaveStrength.value=_e},setWarm(Y){U.uWarm.value=Oe(Y,0,1)},update(Y){U.uTime.value=Y},dispose(){D.dispose(),G.dispose(),j.dispose(),X.dispose(),re.dispose(),Te.dispose(),Ie.dispose(),le.dispose(),pe.dispose()}}}const $x=""+new URL("fir-cluster-a-DCttN715.webp",import.meta.url).href,Zx=""+new URL("fir-cluster-b-Du7aFQDy.webp",import.meta.url).href,_i=Math.PI*2,Kx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,Jx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.011 * smoothstep( 0.45, 3.4, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.62 + treePos.y * 0.48 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.87 + 1.4 ) * swayAmp * 0.78;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,Qx=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,jx=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.58;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.28 ) * diffuseColor.rgb * wave * 3.2;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.20;
  }
`;function e_(){return new Ot(1,1,1,1)}function Ln(i,{position:e,normal:t,tangent:n,width:s,height:r,tint:a,roll:o=0,seed:c=0,flip:l=!1}){const h=t.clone().normalize(),u=n.clone().sub(h.clone().multiplyScalar(n.dot(h)));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new T().crossVectors(h,u).normalize();o&&(u.applyAxisAngle(h,o),d.applyAxisAngle(h,o)),l&&u.multiplyScalar(-1);const f=new lt().makeBasis(u.multiplyScalar(s),d.multiplyScalar(r),h);f.setPosition(e),i.push({matrix:f,color:a,seed:c})}function kn(i,e,t=!1){const n=new ve;return t?n.setHSL(.335+e.range(-.012,.012),.16,e.range(.34,.48)):n.setHSL(.335+e.range(-.018,.02),.13,e.range(.7,.92)),i>.55&&n.offsetHSL(0,0,(i-.55)*.08),n}function t_(i={}){const e=Oe(i.density??1,.6,1.2),t=Bt(i.seed??20261225),{tips:n}=Hu(i.seed??20261225),s=[],r=[],a=31;for(let G=0;G<a;G+=1){const w=(G+.55)/a,O=Wt(w),B=Ct(w),j=Math.max(11,Math.round(Tn(38,15,Math.pow(w,.72))*e)),re=G*2.399963+t.range(-.18,.18),X=.78+Math.min(.2,B*.06);for(let oe=0;oe<j;oe+=1){const ge=re+oe/j*_i+t.range(-.08,.08),le=new T(Math.sin(ge),0,Math.cos(ge)),pe=new T(Math.cos(ge),0,-Math.sin(ge));for(let xe=0;xe<2;xe+=1){const Fe=B*(xe===0?t.range(.92,1.04):t.range(.72,.9)),Te=O+t.range(-.4,.4)-(1-Fe/Math.max(B,.05))*.05,Ie=X*t.range(.84,1.14),Ee=new T(le.x*t.range(.12,.3),t.range(.78,1),le.z*t.range(.12,.3)).normalize(),ie=le.clone().applyAxisAngle(new T(0,1,0),t.range(-.22,.22)),fe=kn(w,t);if(Ln(s,{position:new T(le.x*Fe,Te,le.z*Fe),normal:Ee,tangent:ie,width:Ie,height:Ie*t.range(.5,.64),tint:fe,roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5}),t.next()<.46){const Z=t.range(-.5,.5);Ln(s,{position:new T(le.x*Fe*1.01,Te+t.range(-.1,.06),le.z*Fe*1.01),normal:new T(le.x,t.range(-.22,.22),le.z).normalize(),tangent:pe.clone().applyAxisAngle(new T(0,1,0),Z),width:Ie*t.range(.48,.68),height:Ie*t.range(.46,.58),tint:fe.clone().multiplyScalar(t.range(.8,.96)),roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5})}}for(let xe=0;xe<2;xe+=1){if(t.next()>.64)continue;const Fe=B*t.range(.36,.86),Te=new T(le.x*t.range(.18,.42),t.range(.55,.9),le.z*t.range(.18,.42)).normalize(),Ie=X*t.range(.86,1.06);Ln(s,{position:new T(le.x*Fe,O+t.range(-.3,.06),le.z*Fe),normal:Te,tangent:le.clone().applyAxisAngle(new T(0,1,0),t.range(-.3,.3)),width:Ie,height:Ie*t.range(.5,.64),tint:kn(w,t,!0).multiplyScalar(1.55),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}if(t.next()<.9){const xe=B*t.range(.9,1.07),Fe=t.range(.28,.46);Ln(r,{position:new T(le.x*xe,O-t.range(.02,.14),le.z*xe),normal:new T(le.x,t.range(-.4,.4),le.z).normalize(),tangent:pe.clone().applyAxisAngle(new T(0,1,0),t.range(-.6,.6)),width:Fe,height:Fe*t.range(.58,.8),tint:kn(w,t).multiplyScalar(t.range(.86,1.05)),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}}}for(let G=0;G<24;G+=1){const w=G/24*_i+t.range(-.09,.09),O=t.range(1.7,2.35),B=t.range(.95,1.35);Ln(s,{position:new T(Math.sin(w)*O,t.range(.3,.68),Math.cos(w)*O),normal:new T(Math.sin(w)*.2,1,Math.cos(w)*.2).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:B,height:B*t.range(.46,.6),tint:kn(.05,t).multiplyScalar(.9),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}for(let G=0;G<20;G+=1){const w=G/20*_i+t.range(-.12,.12),O=t.range(1.35,2.35),B=t.range(1,1.4);Ln(s,{position:new T(Math.sin(w)*O,t.range(.1,.3),Math.cos(w)*O),normal:new T(Math.sin(w)*.16,1,Math.cos(w)*.16).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:B,height:B*t.range(.44,.56),tint:kn(.02,t,!0).multiplyScalar(1.05),roll:t.range(-.35,.35),seed:t.next(),flip:t.next()<.5})}for(let G=0;G<190;G+=1){const w=t.range(.03,.93),O=Ct(w),B=t.range(0,_i),j=O*t.range(1,1.16),re=t.range(.3,.52);Ln(r,{position:new T(Math.sin(B)*j,Wt(w)+t.range(-.2,.16),Math.cos(B)*j),normal:new T(Math.sin(B),t.range(-.45,.35),Math.cos(B)).normalize(),tangent:new T(Math.cos(B),0,-Math.sin(B)),width:re,height:re*t.range(.52,.76),tint:kn(w,t).multiplyScalar(t.range(.9,1.08)),roll:t.range(-.7,.7),seed:t.next(),flip:t.next()<.5})}for(let G=0;G<380;G+=1){const w=t.range(.02,.94),O=Ct(w),B=t.range(0,_i),j=O*t.range(.82,1),re=t.range(.5,.82)*(.75+Math.min(.25,O*.06));Ln(s,{position:new T(Math.sin(B)*j,Wt(w)+t.range(-.52,.52),Math.cos(B)*j),normal:new T(Math.sin(B),t.range(-.4,.45),Math.cos(B)).normalize(),tangent:new T(Math.cos(B),0,-Math.sin(B)),width:re,height:re*t.range(.46,.64),tint:kn(w,t),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}for(let G=0;G<52;G+=1){const w=t.range(.07,.88),O=Ct(w),B=t.range(0,_i),j=new T(Math.sin(B),0,Math.cos(B)),re=new T(Math.cos(B),0,-Math.sin(B)),X=t.range(.9,1.5)*(.7+Math.min(.45,O*.13));Ln(r,{position:new T(j.x*(O*.98+X*.3),Wt(w)-t.range(.08,.28),j.z*(O*.98+X*.3)),normal:new T(re.x,t.range(-.1,.2),re.z).normalize(),tangent:j,width:X,height:X*t.range(.3,.45),tint:kn(w,t).multiplyScalar(t.range(.88,1.02)),roll:t.range(-.16,.16),seed:t.next(),flip:t.next()<.5})}const o=Math.round(420*e);for(let G=0;G<o;G+=1){const w=t.range(.02,.93),O=Ct(w),B=t.range(0,_i),j=O*t.range(.08,.6),re=t.range(.45,.78);Ln(s,{position:new T(Math.sin(B)*j,Wt(w)+t.range(-.18,.18),Math.cos(B)*j),normal:new T(Math.sin(B)*t.range(.4,1),t.range(-.6,.6),Math.cos(B)*t.range(.4,1)).normalize(),tangent:new T(Math.cos(B),0,-Math.sin(B)),width:re,height:re*t.range(.55,.75),tint:kn(w,t,!0),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}for(let G=0;G<34;G+=1){const w=t.range(0,_i),O=t.range(.01,.1),B=t.range(.16,.3);Ln(r,{position:new T(Math.sin(w)*O,Mt.baseY+Mt.height-t.range(.05,.6),Math.cos(w)*O),normal:new T(Math.sin(w),t.range(.2,.8),Math.cos(w)).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:B,height:B*t.range(.7,1),tint:kn(.9,t).multiplyScalar(1.06),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}const c=new It;c.name="tree";const l=G=>{const w=new xa().load(new URL(Object.assign({"../assets/v4/fir-cluster-a.webp":$x,"../assets/v4/fir-cluster-b.webp":Zx})[`../assets/v4/${G}`],import.meta.url).href);return w.colorSpace=pt,w.anisotropy=8,w},h=l("fir-cluster-a.webp"),u=l("fir-cluster-b.webp"),d={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}};function f(G,w){const O=new Qe({map:G,color:"#ffffff",alphaTest:.34,alphaToCoverage:!1,transparent:!1,side:xt,roughness:.82,metalness:.01,envMapIntensity:.55,emissive:new ve("#123522"),emissiveIntensity:.7});return O.onBeforeCompile=B=>{Object.assign(B.uniforms,d),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
${Kx}`).replace("#include <project_vertex>",Jx),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
${Qx}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${jx}`)},O.customProgramCacheKey=()=>`evergreen-v4-${w}`,O}const g=f(h,"a"),v=f(u,"b");function p(G,w,O){const B=e_(),j=new kt(B,O,G.length),re=new Float32Array(G.length*4);return G.forEach((X,oe)=>{j.setMatrixAt(oe,X.matrix),j.setColorAt(oe,X.color),re[oe*4]=X.seed,re[oe*4+1]=t.next(),re[oe*4+2]=.5,re[oe*4+3]=t.next()}),B.setAttribute("aSeed",new Ni(re,4)),j.instanceMatrix.needsUpdate=!0,j.instanceColor.needsUpdate=!0,j.frustumCulled=!1,j.name=w,j.castShadow=!1,j.receiveShadow=!1,j}const m=s.filter((G,w)=>w%2===0),S=s.filter((G,w)=>w%2===1),b=r.filter((G,w)=>w%2===0),x=r.filter((G,w)=>w%2===1),A=p(m,"foliage-a",g),E=p(S,"foliage-b",v),M=p(b,"fine-foliage-a",g),y=p(x,"fine-foliage-b",v);c.add(A,E,M,y);const N=[],L=28;for(let G=0;G<=L;G+=1){const w=G/L;N.push(new ue(Math.max(.015,Ct(w)*.5),Math.max(.62,Wt(w)-.04)))}const I=new Gi(N,20),k=new Qe({color:"#123123",roughness:.98,metalness:0,side:xt,emissive:"#071a10",emissiveIntensity:.55}),q=new Re(I,k);q.name="tree-core",c.add(q);const P=.95,z=new bt(.16,.26,P,10,3),D=new Qe({color:"#1a120c",roughness:.96,metalness:0}),U=new Re(z,D);return U.position.y=Mt.baseY+P*.5-.08,U.name="tree-trunk",c.add(U),{group:c,foliage:A,fineFoliage:M,core:q,trunk:U,uniforms:d,tips:n,scheme:"v4",cardCount:s.length+r.length,setNeedleRatio(G){const w=Oe(G,.65,1);M.count=Math.max(20,Math.floor(b.length*w)),y.count=Math.max(20,Math.floor(x.length*w))},setWave(G,w){d.uWave.value=G,d.uWaveStrength.value=w},setWarm(G){d.uWarm.value=Oe(G,0,1)},update(G){d.uTime.value=G},dispose(){[A,E,M,y].forEach(G=>G.geometry.dispose()),g.dispose(),v.dispose(),h.dispose(),u.dispose(),I.dispose(),k.dispose(),z.dispose(),D.dispose()}}}const hn=Math.PI*2,da=new T(0,1,0),n_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,i_=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.006 * smoothstep( 0.4, 3.6, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.48 + treePos.y * 0.34 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.83 + 1.1 ) * swayAmp * 0.7;
  float waveBand = exp( -pow( ( treePos.y - uWaveY ) / 0.52, 2.0 ) ) * uWaveStrength;
  treePos.xz *= 1.0 + waveBand * 0.012;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,s_=`
  uniform float uWarm;
  uniform float uWaveY;
  uniform float uWaveStrength;
  uniform float uBulbWarm;
  uniform float uTime;
  varying vec3 vTreePos;
`,r_=`
  {
    float warmHeight = smoothstep( 0.4, 3.0, vTreePos.y );
    float waveBand = exp( -pow( ( vTreePos.y - uWaveY ) / 0.52, 2.0 ) ) * uWaveStrength;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.055 * warmHeight;
    // A small standing warmth keeps the green readable at night. It is tinted
    // by the needle texture, not a flat yellow wash, and is deliberately
    // weaker than the local bulb pools below.
    totalEmissiveRadiance += diffuseColor.rgb * warmHeight * 0.024;
    totalEmissiveRadiance += vec3( 1.0, 0.58, 0.22 ) * waveBand * 0.12;

    // Local bulb influence. The tree is a cone; bulbs sit on its outer envelope.
    // A narrow radial falloff plus a slow diagonal band keeps the warmth in
    // patches around the strings instead of washing the whole crown yellow.
    float h = clamp( vTreePos.y, 0.0, 7.4 );
    float radial = length( vTreePos.xz );
    float t = clamp( ( h - 0.12 ) / 8.85, 0.0, 1.0 );
    float surfaceR = 0.08 + ( 3.22 - 0.08 ) * ( 1.0 - pow( t, 1.18 ) );
    float edge = 1.0 - smoothstep( 0.35, 1.65, abs( radial - surfaceR ) );
    float angle = atan( vTreePos.z, vTreePos.x );
    float band = 0.5 + 0.5 * sin( angle * 4.0 + h * 4.6 + 1.7 );
    band = pow( band, 3.2 );
    float heightFade = smoothstep( 0.25, 1.15, h ) * ( 1.0 - smoothstep( 6.5, 7.35, h ) );
    float breathe = 0.9 + 0.1 * sin( uTime * 0.62 + h * 1.9 );
    float localWarm = edge * band * heightFade * breathe * uBulbWarm;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.3 ) * localWarm * 0.07;
    totalEmissiveRadiance += diffuseColor.rgb * localWarm * 0.036;
  }
`;function el(i,e=new T){const t=Math.abs(i.y)<.86?da:new T(1,0,0);return e.crossVectors(i,t).normalize()}function a_(i,{position:e,tangent:t,normal:n,width:s,height:r,tint:a,seed:o}){const c=n.clone().normalize(),l=t.clone().normalize(),h=new T().crossVectors(l,c);if(h.lengthSq()<1e-6)return;h.normalize(),l.crossVectors(c,h).normalize();const u=new lt().makeBasis(h.multiplyScalar(s*.46),l.multiplyScalar(r*1.85),c);u.setPosition(e),i.push({matrix:u,color:a,seed:o})}function Gn(i,e,t=!1){const n=new ve;return t?n.setHSL(.335+e.range(-.014,.016),.3,e.range(.16,.3)):(n.setHSL(.335+e.range(-.02,.02),.34,e.range(.46,.76)),i<.12&&n.offsetHSL(0,.02,-.05),i>.72&&n.offsetHSL(0,0,(i-.72)*.1)),n}function as(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=el(n);for(let c=0;c<4;c+=1){const l=n.clone().addScaledVector(o,e.range(-.16,.16)).add(new T(0,e.range(-.12,.12),0)).normalize(),h=el(l).applyAxisAngle(l,e.range(0,hn)+c*1.57),u=s*e.range(.78,1.12);a_(i,{position:t.clone().add(new T(e.range(-.04,.04),e.range(-.04,.04),e.range(-.04,.04))),tangent:l,normal:h,width:u,height:u*e.range(.66,.76),tint:r.clone().multiplyScalar(e.range(.88,1.08)),seed:e.next()})}}function o_(i=10){const e=[],t=[],n=[];let s=0;for(let a=0;a<i;a+=1){const o=(a+.5)/i,c=.035+o*.93,l=4;for(let h=0;h<l;h+=1){const u=h/l*hn+a*.62,d=new T(Math.cos(u),0,Math.sin(u)),f=.2-o*.44,g=d.clone().add(new T(0,f,0)).normalize(),v=.125*(.76+.24*Math.sin(a*1.7+h*2.3))*(1-o*.12),p=d.clone().multiplyScalar(.007).add(new T(0,c,0)),m=p.clone().addScaledVector(g,v);m.y-=v*.16;const S=new T().crossVectors(g,da);S.lengthSq()<1e-5&&S.set(1,0,0),S.normalize().multiplyScalar(.0062),e.push(p.x-S.x,p.y-S.y,p.z-S.z,p.x+S.x,p.y+S.y,p.z+S.z,m.x,m.y,m.z);const b=.82+.24*((a*7+h*3)%5)/4;t.push(b,b,b,b,b,b,b,b,b),n.push(s,s+1,s+2),s+=3}}const r=new ft;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function Wr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=n.clone().normalize(),c=el(o),l=new T().crossVectors(c,o).normalize(),h=e.range(0,hn);c.applyAxisAngle(o,h),l.applyAxisAngle(o,h);const u=new lt().makeBasis(c.multiplyScalar(s*.72),o.multiplyScalar(s),l.multiplyScalar(s*.72));u.setPosition(t),i.push({matrix:u,color:r,seed:a})}function l_(i={}){const e=Oe(i.density??1,.64,1.2),t=Bt(i.seed??20261225),n=[],s=[],r=[],a=[],o=[],c=[],l=31;function h({start:_,end:F,radiusStart:K,radiusEnd:$,segments:te=6}){const ce=_.clone().lerp(F,.58);ce.y+=(F.y-_.y)*.18+.06;const Q=new va(_,ce,F);let J=Q.getPoint(0);for(let me=1;me<=te;me+=1){const H=Q.getPoint(me/te),he=J.clone().add(H).multiplyScalar(.5),se=H.clone().sub(J),be=se.length();if(be>1e-4){se.normalize();const Se=new $n().setFromUnitVectors(da,se),we=Tn(K,$,me/te)*.62,He=new lt().compose(he,Se,new T(we,be*1.03,we));c.push({matrix:He,color:new ve("#2a3623")})}J=H}return Q}function u(_,F,K,$=!0){const te=Math.max(12,Math.round(Tn(22,16,K)*($?1:.82)*e));for(let J=0;J<te;J+=1){const me=Oe(.12+(J+t.range(.04,.92))/te*.88,.1,.995),H=_.getPoint(me),he=_.getTangent(me).normalize(),se=new T(H.x,0,H.z);se.lengthSq()<1e-5&&se.copy(he),se.normalize();const be=me>.58;$&&be&&J%3===1&&o.push({position:H.clone().addScaledVector(se,.07).add(new T(0,.04,0))});const Se=($?.48:.35)*(.86+Math.min(.28,F*.07))*t.range(.82,1.14);if(as(n,t,{position:H.clone().addScaledVector(se,t.range(-.02,.06)),tangent:he,scale:Se,tint:Gn(K,t,!be).multiplyScalar(t.range(.9,1.06)),seed:t.next()}),$&&(J%3===0||be)&&Wr(r,t,{position:H.clone().addScaledVector(se,t.range(.05,.16)),tangent:he,scale:Se*t.range(.62,.86),tint:Gn(K,t,!1).multiplyScalar(t.range(.88,1.06)),seed:t.next()}),$&&J%3===1){const we=he.clone().applyAxisAngle(da,t.range(.32,.72)*(t.next()<.5?-1:1));we.y-=t.range(.04,.18),we.normalize();const He=F*t.range(.24,.42),rt=H.clone().addScaledVector(we,He);rt.y-=t.range(.03,.15);const ye=h({start:H.clone(),end:rt,radiusStart:.009,radiusEnd:.003,segments:3});u(ye,He,K,!1)}}const ce=_.getPoint(t.range(.9,1)),Q=_.getTangent(1).normalize();as(n,t,{position:ce,tangent:Q,scale:.26*t.range(.8,1.2),tint:Gn(K,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),Wr(r,t,{position:ce.clone().addScaledVector(Q,.03),tangent:Q,scale:.4*t.range(.8,1.2),tint:Gn(K,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),a.push({position:ce.clone(),t:K,angle:Math.atan2(ce.z,ce.x)})}for(let _=0;_<l;_+=1){const F=.06+_/(l-1)*.94,K=Wt(F),$=Ct(F),te=Math.max(8,Math.round(Tn(16,8,Math.pow(F,.58))*e)),ce=_*2.399963+t.range(-.16,.16);for(let Q=0;Q<te;Q+=1){const J=ce+Q/te*hn+t.range(-.16,.16),me=new T(Math.sin(J),0,Math.cos(J)),H=$*t.range(.8,1.16);if(H<.08)continue;const he=new T(me.x*.08,K+t.range(-.34,.34),me.z*.08),se=Math.min(H*t.range(.2,.5),Math.max(.06,K-.2)),be=new T(me.x*H,K-se-(F<.12?.02:0),me.z*H),Se=h({start:he,end:be,radiusStart:.018+$*.004,radiusEnd:.004,segments:6});u(Se,H,F,!0)}for(let Q=0;Q<3;Q+=1){const J=t.range(0,hn);as(n,t,{position:new T(Math.cos(J)*t.range(.02,.1),K+t.range(-.12,.12),Math.sin(J)*t.range(.02,.1)),tangent:new T(Math.cos(J),t.range(.15,.5),Math.sin(J)).normalize(),scale:t.range(.3,.42),tint:Gn(F,t,!1).multiplyScalar(.84),seed:t.next()})}}const d=Bt(31415926),f=Math.round(2400*e);for(let _=0;_<f;_+=1){const F=d.range(.06,.9),K=Ct(F),$=d.range(0,hn),te=new T(Math.sin($),0,Math.cos($)),ce=te.clone();ce.y=d.range(-.28,-.06),ce.normalize(),as(s,d,{position:new T(te.x*K*d.range(.62,.99),Wt(F)+d.range(-.22,.18),te.z*K*d.range(.62,.99)),tangent:ce,scale:d.range(.19,.32),tint:Gn(F,d,!1).multiplyScalar(d.range(.82,.98)),seed:d.next()})}const g=[],v=Bt(8675309),p=Math.round(1500*e);for(let _=0;_<p;_+=1){const F=v.range(.025,.24),K=Ct(F),$=v.range(0,hn),te=new T(Math.sin($),0,Math.cos($)),ce=te.clone();ce.y=v.range(-.34,-.08),ce.normalize(),as(g,v,{position:new T(te.x*K*v.range(.82,1.06),Wt(F)+v.range(-.18,.14),te.z*K*v.range(.82,1.06)),tangent:ce,scale:v.range(.25,.4),tint:Gn(F,v,!1).multiplyScalar(v.range(.86,1.04)),seed:v.next()})}for(let _=0;_<Math.round(1200*e);_+=1){const F=t.range(.02,.94),K=Ct(F),$=t.range(0,hn),te=K*t.range(.12,.86),ce=new T(Math.cos($),t.range(-.5,.5),-Math.sin($)).normalize();as(s,t,{position:new T(Math.sin($)*te,Wt(F)+t.range(-.24,.24),Math.cos($)*te),tangent:ce,scale:t.range(.3,.52),tint:Gn(F,t,!0).multiplyScalar(t.range(.7,.9)),seed:t.next()})}for(let _=0;_<Math.round(2e3*e);_+=1){const F=t.range(.02,.94),K=Ct(F),$=t.range(0,hn),te=K*t.range(.22,.96),ce=new T(Math.cos($),t.range(-.6,.3),-Math.sin($)).normalize();Wr(r,t,{position:new T(Math.sin($)*te,Wt(F)+t.range(-.24,.24),Math.cos($)*te),tangent:ce,scale:t.range(.34,.52),tint:Gn(F,t,!1).multiplyScalar(t.range(.74,.96)),seed:t.next()})}for(let _=0;_<32;_+=1){const F=t.range(0,hn),K=new T(Math.sin(F)*t.range(.01,.12),Mt.baseY+Mt.height-t.range(.02,.62),Math.cos(F)*t.range(.01,.12));Wr(r,t,{position:K,tangent:new T(Math.sin(F),.55,Math.cos(F)).normalize(),scale:t.range(.26,.4),tint:Gn(.92,t).multiplyScalar(1.08),seed:t.next()})}const m=[],S=4;for(let _=0;_<S;_+=1){const F=_/S*hn+t.range(-.18,.18),K=68;for(let $=0;$<K;$+=1){const ce=.07+($+.5)/K*.9,Q=Wt(ce),J=F+ce*hn*3.15+Math.sin(ce*7.2+_*1.7)*.08,me=Math.max(.16,Ct(ce)*1.055+.05+t.range(-.03,.04));m.push({position:new T(Math.cos(J)*me,Q+t.range(-.07,.07),Math.sin(J)*me),phase:t.range(0,hn),speed:t.range(.22,2.15),warm:t.next(),strand:_,index:$})}}for(let _=0;_<100;_+=1){const F=a[t.int(0,a.length-1)];if(!F)break;const K=new T(F.position.x,0,F.position.z).normalize();m.push({position:F.position.clone().addScaledVector(K,.03).add(new T(0,t.range(-.12,-.03),0)),phase:t.range(0,hn),speed:t.range(.22,2.3),warm:t.next()})}const b=new It;b.name="tree";const x=i.assets||null,A=vh(0),E=vh(1);let M=A,y=E;const N=new URL(""+new URL("fir-tuft-a-slim-Dw00bG6k.webp",import.meta.url).href,import.meta.url).href,L=new URL(""+new URL("fir-tuft-b-slim-G2hk1n3G.webp",import.meta.url).href,import.meta.url).href,I=(_,F,K)=>{if(!x){const $=new xa;return new Promise(te=>{$.load(_,ce=>{ce.colorSpace=pt,ce.anisotropy=8,ce.minFilter=In,ce.magFilter=jt,K(ce),te(ce)},void 0,()=>te(F))})}return x.loadTexture(_===N?"fir-tuft-a":"fir-tuft-b",_,{fallback:F,anisotropy:8,timeout:8500,retries:2}).then($=>(K($),$))},k={uTime:{value:0},uSway:{value:1},uWarm:{value:0},uWaveY:{value:-20},uWaveStrength:{value:0},uBulbWarm:{value:1}};function q(_,F){const K=new Qe({map:_,color:"#ffffff",alphaTest:.16,transparent:!1,side:xt,roughness:.72,metalness:.01,envMapIntensity:.38,emissive:new ve("#14351f"),emissiveIntensity:.48});return K.onBeforeCompile=$=>{Object.assign($.uniforms,k),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
${n_}`).replace("#include <project_vertex>",i_),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
${s_}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${r_}`)},K.customProgramCacheKey=()=>`evergreen-v5-${F}`,K}const P=q(M,"a"),z=q(y,"b");let D;const U=new Promise(_=>{D=_});let G=0;const w=()=>{G+=1,!(G<2)&&(M===A&&y!==E?(M=y,P.map=y,P.needsUpdate=!0):y===E&&M!==A&&(y=M,z.map=M,z.needsUpdate=!0),D({a:M,b:y,fallbackA:M===A,fallbackB:y===E}))},O=I(N,A,_=>{M=_||A,M!==A&&(P.map=M,P.needsUpdate=!0)}).finally(w),B=I(L,E,_=>{y=_||E,y!==E&&(z.map=y,z.needsUpdate=!0)}).finally(w);for(let _=r.length-1;_>0;_-=1){const F=t.int(0,_);[r[_],r[F]]=[r[F],r[_]]}const j=Oe(Math.round(i.needleTiers??10),6,10),re=o_(j),X=new Qe({color:"#ffffff",vertexColors:!0,roughness:.76,metalness:0,side:xt,emissive:new ve("#0a2416"),emissiveIntensity:.42,envMapIntensity:.32}),oe=new kt(re,X,Math.max(1,r.length));r.forEach((_,F)=>{oe.setMatrixAt(F,_.matrix),oe.setColorAt(F,_.color)}),r.length===0&&(oe.count=0),oe.instanceMatrix.needsUpdate=!0,oe.instanceColor&&(oe.instanceColor.needsUpdate=!0),oe.frustumCulled=!1,oe.name="v5-needles",b.add(oe);function ge(_,F,K){const $=new Ot(1,1,1,1),te=new kt($,K,Math.max(1,_.length)),ce=new Float32Array(Math.max(1,_.length)*4);return _.forEach((Q,J)=>{te.setMatrixAt(J,Q.matrix),te.setColorAt(J,Q.color),ce[J*4]=Q.seed,ce[J*4+1]=t.next(),ce[J*4+2]=.5,ce[J*4+3]=t.next()}),_.length===0&&(te.count=0),$.setAttribute("aSeed",new Ni(ce,4)),te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0),te.frustumCulled=!1,te.name=F,te}for(const _ of[n,s])for(let F=_.length-1;F>0;F-=1){const K=t.int(0,F);[_[F],_[K]]=[_[K],_[F]]}const le=n.filter((_,F)=>F%2===0),pe=n.filter((_,F)=>F%2===1),xe=s.filter((_,F)=>F%2===0),Fe=s.filter((_,F)=>F%2===1),Te=g.filter((_,F)=>F%2===0),Ie=g.filter((_,F)=>F%2===1),Ee=ge(le,"v5-foliage-a",P),ie=ge(pe,"v5-foliage-b",z),fe=ge(xe,"v5-fine-a",P),Z=ge(Fe,"v5-fine-b",z),de=ge(Te,"v5-skirt-a",P),Y=ge(Ie,"v5-skirt-b",z);b.add(Ee,ie,fe,Z,de,Y);const _e=new bt(1,1,1,5,1,!0),Ae=new Qe({color:"#1c2118",roughness:.96,metalness:0}),Ce=new kt(_e,Ae,c.length);c.forEach((_,F)=>{Ce.setMatrixAt(F,_.matrix),Ce.setColorAt(F,_.color)}),Ce.instanceMatrix.needsUpdate=!0,Ce.instanceColor&&(Ce.instanceColor.needsUpdate=!0),Ce.frustumCulled=!1,Ce.name="v5-branches",b.add(Ce);const Ve=[];for(let _=0;_<=22;_+=1){const F=_/22;Ve.push(new ue(Math.max(.012,Ct(F)*.42),Math.max(.58,Wt(F)-.03)))}const We=new Gi(Ve,18),V=new Qe({color:"#1d3824",roughness:.96,metalness:0,side:xt,emissive:"#102b1a",emissiveIntensity:.55}),Xe=new Re(We,V);Xe.name="v5-core",b.add(Xe);const $e=new bt(.14,.3,.78,10,2),je=new Qe({color:"#21160e",roughness:.97,metalness:0}),Me=new Re($e,je);Me.position.y=Mt.baseY+.34,Me.name="v5-trunk",b.add(Me);const mt=new Pt(1,6,4),Ge=new Qe({color:"#e6f2f1",roughness:.9,metalness:0,emissive:"#375355",emissiveIntensity:.26,flatShading:!0}),qe=Math.round(140*e),R=new kt(mt,Ge,Math.max(1,qe));for(let _=0;_<qe;_+=1){const F=o.length?o[t.int(0,o.length-1)]:{position:a[t.int(0,a.length-1)].position},K=t.range(.055,.105),$=new lt().compose(F.position.clone().add(new T(t.range(-.06,.06),t.range(.015,.045),t.range(-.06,.06))),new $n().setFromEuler(new Zn(0,t.range(0,hn),0)),new T(K,K*t.range(.2,.34),K*t.range(1,1.65)));R.setMatrixAt(_,$)}return qe===0&&(R.count=0),R.instanceMatrix.needsUpdate=!0,R.name="v5-snow-caps",b.add(R),{group:b,foliage:Ee,fineFoliage:fe,branches:Ce,core:Xe,trunk:Me,uniforms:k,tips:a,lightPoints:m,branchCount:c.length,cardCount:n.length+s.length,sprayCount:r.length,getInstanceStats(){return{foliageCards:{visible:Ee.count+ie.count,total:le.length+pe.length},fineCards:{visible:fe.count+Z.count,total:xe.length+Fe.length},skirtCards:{visible:de.count+Y.count,total:Te.length+Ie.length},needles:{visible:oe.count,total:r.length},branches:{visible:Ce.count,total:c.length}}},scheme:"v5",ready:U,texturePromise:Promise.all([O,B]),get textureState(){return{a:{ready:M!==A,fallback:M===A,width:M?.image?.width||0},b:{ready:y!==E,fallback:y===E,width:y?.image?.width||0}}},getTextureSnapshot(){return[{name:"fir-tuft-a",map:P.map,fallback:M===A},{name:"fir-tuft-b",map:z.map,fallback:y===E}].map(_=>({name:_.name,fallback:_.fallback,width:_.map?.image?.width||0,height:_.map?.image?.height||0,complete:_.map?.image?.complete??null}))},setNeedleRatio(_,F=null){const K=Oe(_,.55,1),$=F==null?K<.95?K:1:Oe(F,.45,1);Ee.count=Math.max(4e3,Math.floor(le.length*$)),ie.count=Math.max(4e3,Math.floor(pe.length*$)),oe.count=Math.max(200,Math.floor(r.length*K)),Ce.count=Math.max(1200,Math.floor(c.length*(.62+.38*K)));const te=.6+.4*K;fe.count=Math.max(1800,Math.floor(xe.length*te)),Z.count=Math.max(1800,Math.floor(Fe.length*te)),de.count=Math.max(10,Math.floor(Te.length*Math.max(.92,K))),Y.count=Math.max(10,Math.floor(Ie.length*Math.max(.92,K))),R.count=Math.min(qe,Math.max(12,Math.floor(qe*(.55+.45*K))))},setWave(_=-20,F=0){k.uWaveY.value=Number.isFinite(_)?_:-20,k.uWaveStrength.value=Oe(Number(F)||0,0,2.2)},setWarm(_){k.uWarm.value=Oe(_,0,1)},setBulbWarm(_){k.uBulbWarm.value=Oe(Number(_)||0,0,1.6)},update(_){k.uTime.value=_},dispose(){[Ee,ie,fe,Z,de,Y,Ce,R].forEach(F=>F.geometry.dispose()),re.dispose(),X.dispose(),P.dispose(),z.dispose();const _=new Set([M,y,A,E]);for(const F of _)F?.dispose?.();Ae.dispose(),We.dispose(),V.dispose(),$e.dispose(),je.dispose(),Ge.dispose()}}}function Fs(i,e,t,n,s,r,a,o,c=0){const l=new T().crossVectors(t,n).normalize(),h=t.clone().multiplyScalar(s*.5),u=n.clone().multiplyScalar(r*.5),d=[e.clone().sub(h).sub(u),e.clone().add(h).sub(u),e.clone().add(h).add(u),e.clone().sub(h).add(u)],f=[[0,0],[1,0],[1,1],[0,1]],g=Oe(.3+.7*o,0,1),v=[0,1,2,0,2,3];for(const p of v)i.position.push(d[p].x,d[p].y,d[p].z),i.normal.push(l.x,l.y,l.z),i.uv.push(f[p][0],f[p][1]),i.color.push(a.r*g,a.g*g,a.b*g),i.phase.push(c)}function Fl(i,e=1.03){const t=[];for(let r=0;r<3;r+=1){const a=r/3*Math.PI*2;for(let o=0;o<268;o+=1){const c=o/267,l=.52+c*(Mt.height-.62),u=a+c*Math.PI*2*2.9+Math.sin(c*7.4+r*1.7)*.09+i.range(-.05,.05),d=Ox(l)*e+.04+i.range(-.05,.06);t.push({position:new T(Math.cos(u)*d,l+i.range(-.07,.07),Math.sin(u)*d),phase:i.range(0,Math.PI*2),speed:i.range(.35,1.5),warm:i.next()})}}return t}function c_(i={}){const e=Oe(i.density??1,.5,1.2),t=Bt(11),n=new It;n.name="tree";const s={position:[],normal:[],uv:[],color:[],phase:[]},r=new ve(et.theme.treeDeep),a=new ve(et.theme.treeMid),o=new ve(et.theme.treeLight),c=new ve(et.theme.frost),l=new ve("#7b4a26"),h=[],u=[],d=Math.max(20,Math.round(Mt.tiers*(.82+e*.18)));for(let L=0;L<d;L+=1){const I=L/(d-1),k=Wt(I),q=Ct(I),P=Math.max(5,Math.round(Tn(22,6,Math.pow(I,.68))*e)),z=L*2.399963+t.range(-.3,.3);for(let D=0;D<P;D+=1){const U=z+D/P*Math.PI*2+t.range(-.09,.09),G=new T(Math.cos(U),0,Math.sin(U)),w=q*t.range(.9,1.05)*(L<3?1.08:1);if(w<.1)continue;const O=w*t.range(.1,.24)+(L<4?.08:0),B=new T(G.x*.1,k+t.range(-.04,.04),G.z*.1),j=new T(G.x*w*.62,k+w*.12-O*.08,G.z*w*.62),re=new T(G.x*w,k-O,G.z*w),X=new va(B,j,re),oe=Math.max(12,Math.round(Tn(22,32,Oe(w/Mt.baseRadius,0,1))*t.range(.9,1.1)));for(let le=0;le<oe;le+=1){const pe=Oe(.2+(le+t.range(-.3,.3))/oe*.82,.16,1),xe=X.getPoint(pe),Fe=X.getTangent(pe).normalize(),Te=new T(xe.x,0,xe.z);Te.lengthSq()<1e-5&&Te.copy(G),Te.normalize();const Ie=t.range(-.9,.9),Ee=Te.clone().applyAxisAngle(Fe,Ie),ie=new T().crossVectors(Fe,Ee).normalize(),fe=new T().crossVectors(Ee,ie).normalize(),de=(.56+w/Mt.baseRadius*.3)*t.range(.88,1.18)*(.86+Math.sin(pe*Math.PI)*.2);let Y=r.clone().lerp(a,t.range(.35,.95));pe>.7&&Y.lerp(o,t.range(.08,.42)),pe<.32&&Y.lerp(l,t.range(.02,.1)),Y.multiplyScalar(t.range(.86,1.12));const _e=Oe(.32+Math.pow(pe,.7)*.7,0,1)*t.range(.9,1),Ae=t.range(0,Math.PI*2);Fs(s,xe,ie,fe,de*1.02,de*1.08,Y,_e,Ae);const Ce=Ie+t.range(1.15,1.75),Ve=Te.clone().applyAxisAngle(Fe,Ce),We=new T().crossVectors(Fe,Ve).normalize(),V=new T().crossVectors(Ve,We).normalize(),Xe=Y.clone().multiplyScalar(t.range(.78,.96));if(Fs(s,xe,We,V,de*.94,de,Xe,_e*.92,Ae+1.7),pe>.8&&t.next()<.12){const $e=Y.clone().lerp(c,t.range(.34,.62));Fs(s,xe.clone().add(new T(0,.03,0)),ie,fe,de*.62,de*.44,$e,_e,Ae)}}for(let le=0;le<3;le+=1){const pe=.88+le*.045,xe=X.getPoint(pe),Fe=X.getTangent(pe).normalize(),Ie=new T(xe.x,0,xe.z).normalize().clone().applyAxisAngle(Fe,t.range(-.5,.5)),Ee=new T().crossVectors(Fe,Ie).normalize(),ie=new T().crossVectors(Ie,Ee).normalize(),fe=(.76+w/Mt.baseRadius*.34)*t.range(.95,1.2),Z=a.clone().lerp(o,t.range(.25,.55));Fs(s,xe,Ee,ie,fe*1.05,fe*1.12,Z,.92,t.range(0,6.2))}h.push({curve:X,t:I,angle:U,length:w});const ge=X.getPoint(t.range(.84,.98));u.push({position:ge,t:I,angle:U})}}for(let L=0;L<12;L+=1){const I=L/12*Math.PI*2,k=new T(Math.cos(I),0,Math.sin(I)),q=new T(k.x*.06,Mt.baseY+Mt.height+t.range(-.06,.16),k.z*.06),P=k.clone(),z=new T().crossVectors(new T(0,1,0),P).normalize(),D=new T().crossVectors(P,z).normalize();Fs(s,q,z,D,.34,.78,a.clone().lerp(o,.4),.86,t.range(0,6.28))}const f=Fl(t);for(let L=0;L<150;L+=1){const I=u[t.int(0,u.length-1)];if(!I)break;f.push({position:I.position.clone().add(new T(t.range(-.05,.05),t.range(-.16,-.04),t.range(-.05,.05))),phase:t.range(0,Math.PI*2),speed:t.range(.5,1.5),warm:t.next()})}const g=new ft;g.setAttribute("position",new Ze(s.position,3)),g.setAttribute("normal",new Ze(s.normal,3)),g.setAttribute("uv",new Ze(s.uv,2)),g.setAttribute("color",new Ze(s.color,3)),g.computeBoundingSphere();const v=ku(512);v.wrapS=dn,v.wrapT=dn;const p=new Qe({map:v,color:"#ffffff",vertexColors:!0,alphaTest:.28,transparent:!1,side:xt,roughness:.74,metalness:.02,emissive:new ve("#0a2419"),emissiveIntensity:.38,envMapIntensity:.32}),m=new Re(g,p);m.name="foliage",n.add(m);const S=[],b=16;for(let L=0;L<=b;L+=1){const I=L/b;S.push(new ue(Math.max(.02,Ct(I)*.5),Wt(I)))}const x=new Gi(S,24),A=new Qe({color:"#06140f",roughness:1,metalness:0,side:xt}),E=new Re(x,A);E.name="tree-core",n.add(E);const M=new bt(.09,.34,2.2,12,1),y=new Qe({color:"#1a110b",roughness:.98,metalness:0}),N=new Re(M,y);return N.position.y=1.05,n.add(N),{group:n,foliage:m,core:E,trunk:N,branches:h,tips:u,lightPoints:f,scheme:"card",setNeedleRatio(){},setWave(){},setWarm(){},update(){},dispose(){g.dispose(),x.dispose(),M.dispose(),p.dispose(),A.dispose(),y.dispose(),v.dispose()}}}function h_(i={}){const e=Bt(11),t=Oe(i.density??1,.4,1.2),n=i.needleCount??62e3,s=Yx({count:Math.round(n*t),seed:i.seed??20261225}),r=Fl(e,1.08);for(let a=0;a<150;a+=1){const o=s.tips[e.int(0,s.tips.length-1)];if(!o)break;r.push({position:o.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...s,lightPoints:r,branches:s.branches,scheme:"needle"}}function u_(i={}){const e=Bt(11),t=Oe(i.density??1,.55,1.2),n=t_({density:t,style:i.style==="cluster"?"cluster":"photo",seed:i.seed??20261225}),s=Fl(e,1.08);for(let r=0;r<150;r+=1){const a=n.tips[e.int(0,n.tips.length-1)];if(!a)break;s.push({position:a.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...n,lightPoints:s,scheme:"v4"}}function d_(i={}){return{...l_({density:Oe(i.density??1,.6,1.2),seed:i.seed??20261225,assets:i.assets,needleTiers:i.needleTiers}),scheme:"v5"}}function f_(i={}){return i.scheme==="card"?c_(i):i.scheme==="needle"?h_(i):i.scheme==="v4"?u_(i):d_(i)}function Kn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ft;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,g,h),l+=g}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Sh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const g=Sh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Sh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new st(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const v=h.getComponent(d,g);o.setComponent(d+u,g,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function p_(i,e,t=8.85){const s=(.12+t*i-e)/.7;return Math.exp(-s*s)}const m_=`
  attribute float aPhase;
  attribute float aSpeed;
  attribute float aSize;
  attribute vec3 aColor;

  uniform float uTime;
  uniform float uViewScale;
  uniform float uSizeMul;
  uniform float uOpacity;
  uniform float uWaveY;
  uniform float uWaveStrength;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float waveBand = exp(-pow((position.y - uWaveY) / 0.48, 2.0)) * uWaveStrength;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * aSpeed + aPhase);
    gl_PointSize = clamp(aSize * uSizeMul * uViewScale / max(1.0, -mv.z), 2.0, 24.0) * (1.0 + waveBand * 0.12);
    vAlpha = clamp(uOpacity * (0.25 + 0.75 * twinkle) + waveBand * 0.04, 0.0, uOpacity * 1.12 + 0.02);
    vColor = mix(aColor, vec3(1.0, 0.88, 0.62), min(1.0, waveBand * 0.32));
    gl_Position = projectionMatrix * mv;
  }
`,g_=`
  precision highp float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float d = length(p);
    if (d > 0.5) discard;
    float core = exp(-d * 10.0);
    float halo = exp(-d * 4.2);
    gl_FragColor = vec4(vColor * (0.75 + 1.5 * core), (core * 0.9 + halo * 0.22) * vAlpha);
  }
`,v_={gold:{color:"#d8a63e",metalness:1,roughness:.17,clearcoat:.4,envMapIntensity:1.6},glass:{color:"#14614c",metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.3},pearl:{color:"#d8c6a4",metalness:.22,roughness:.42,clearcoat:.5,envMapIntensity:1.2},wine:{color:"#6e2430",metalness:.38,roughness:.15,clearcoat:.9,envMapIntensity:1.7}};function x_(i=.11,e=.045){const t=new qn;for(let n=0;n<10;n+=1){const s=n%2===0?i:e,r=n/10*Math.PI*2-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}function __(){const i=[new ue(.01,0),new ue(.065,.012),new ue(.085,.07),new ue(.055,.12),new ue(.022,.14)],e=new Gi(i,14),t=new ai(.022,.0065,4,10);t.translate(0,.155,0);const n=new Pt(.024,8,6);n.translate(0,.035,0);const s=Kn([e,t,n].map(r=>r.toNonIndexed()),!1);return e.dispose(),t.dispose(),n.dispose(),s.computeVertexNormals(),s}function M_(){const i=[],e=new Pt(.15,9,8);e.scale(1,1.55,1),i.push(e);const t=new T,n=new $n,s=new lt,r=new T(0,1,0);for(let c=0;c<4;c+=1){const l=-.17+c*.115,h=.145-Math.abs(l+.02)*.16,u=7+c%2;for(let d=0;d<u;d+=1){const f=d/u*Math.PI*2+c*.55;t.set(Math.cos(f)*.92,-.28,Math.sin(f)*.92).normalize();const g=new Fi(.034,.085,3,1);g.translate(0,.038,0),n.setFromUnitVectors(r,t),s.compose(new T(Math.cos(f)*h,l,Math.sin(f)*h),n,new T(1,1,1)),g.applyMatrix4(s),i.push(g)}}const a=new bt(.022,.028,.08,5);a.translate(0,.26,0),i.push(a);const o=Kn(i.map(c=>c.toNonIndexed()),!1);return i.forEach(c=>c.dispose()),o.scale(3.4,3.4,3.4),o.computeVertexNormals(),o}function S_({low:i=!1}={}){const e=[],t=i?7:24,n=i?1:2;for(const c of[-1,1])for(let l=0;l<2;l+=1){const h=l===0?1:.82,u=new qn;if(u.absellipse(0,0,.19*h,.115*h,0,Math.PI*2,!1,0),!i){const f=new js;f.absellipse(0,0,.125*h,.06*h,0,Math.PI*2,!0,0),u.holes.push(f)}const d=new ci(u,{depth:.024,bevelEnabled:!i,bevelSize:.006,bevelThickness:.005,bevelSegments:n,curveSegments:t,steps:1});d.translate(0,0,-.012),d.rotateZ(c*(.18+l*.28)),d.rotateY(c*(l===0?-.38:.28)),d.rotateX(-.16-l*.08),d.translate(c*(.115+l*.025),.04+l*.028,l===0?.015:-.012),e.push(d)}const s=new Pt(1,i?10:18,i?7:12);s.scale(.082,.058,.055),s.translate(0,.045,.02),e.push(s);const r=new qn;r.moveTo(-.045,0),r.lineTo(.045,0),r.lineTo(.062,-.26),r.lineTo(.018,-.225),r.lineTo(0,-.285),r.lineTo(-.018,-.225),r.lineTo(-.062,-.26),r.closePath();for(const c of[-1,1]){const l=new ci(r,{depth:.02,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:4,steps:1});l.translate(0,0,-.01),l.rotateZ(c*.26),l.rotateY(c*.16),l.translate(c*.065,-.015,0),e.push(l)}const a=e.map(c=>{if(!c.index)return c;const l=c.toNonIndexed();return c.dispose(),l}),o=Kn(a,!1);return a.forEach(c=>c.dispose()),o}function y_(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,"rgba(255,196,128,0.62)"),t.addColorStop(.3,"rgba(255,168,92,0.3)"),t.addColorStop(.62,"rgba(255,142,70,0.08)"),t.addColorStop(1,"rgba(255,142,70,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new Ft(i);return n.colorSpace=pt,n}function b_(i,{mobile:e=!1}={}){const t=new It;t.name="decor-v5";const n=Bt(2301),s=i.lightPoints??[],r=[];let a=-20,o=0;const c=[],l=[],h=[],u=[],d=[],f=[],g=[],v=["#ffd7a1","#ffc46b","#ff9f58","#ffe6bb","#bcefe6"];s.forEach((R,_)=>{const F=n.next(),K=new ve(v[F<.4?0:F<.7?1:F<.88?2:F<.96?3:4]);c.push(R.position.x,R.position.y,R.position.z),l.push(K.r,K.g,K.b),h.push(R.phase),u.push(R.speed),d.push(n.range(.07,.13));const $=n.range(.016,.032),te=new lt().compose(R.position.clone(),new $n().setFromEuler(new Zn(n.range(-.35,.35),n.range(0,Math.PI*2),n.range(-.35,.35))),new T($,$*n.range(1,1.5),$));f.push(te),g.push(K)});const p=new ft;p.setAttribute("position",new Ze(c,3)),p.setAttribute("aColor",new Ze(l,3)),p.setAttribute("aPhase",new Ze(h,1)),p.setAttribute("aSpeed",new Ze(u,1)),p.setAttribute("aSize",new Ze(d,1));const m=(R,_)=>new At({uniforms:{uTime:xn.time,uViewScale:{value:1e3},uSizeMul:{value:R},uOpacity:{value:_},uWaveY:{value:-20},uWaveStrength:{value:0}},vertexShader:m_,fragmentShader:g_,transparent:!0,depthWrite:!1,depthTest:!0,blending:Et}),S=m(1.12,.1),b=m(.4,.36),x=new Un(p,S);x.name="v5-lights-halo",x.frustumCulled=!1;const A=new Un(p,b);A.name="v5-lights-core",A.frustumCulled=!1,t.add(x,A);const E=new Qe({color:"#6d4a24",emissive:"#c07a35",emissiveIntensity:.45,roughness:.52,metalness:.35,toneMapped:!0}),M=[];for(let R=0;R<4;R+=1){const _=s.filter(te=>te.strand===R).sort((te,ce)=>(te.index??0)-(ce.index??0)).map((te,ce,Q)=>{const J=te.position.clone(),me=Q.length>1?ce/(Q.length-1):0;return J.y-=Math.sin(me*Math.PI)*.032,J});if(_.length<3)continue;const F=new Qs(_,!1,"catmullrom",.08),K=new vs(F,_.length*2,.006,5,!1),$=new Re(K,E);$.name=`v5-light-wire-${R}`,$.frustumCulled=!1,M.push($),t.add($)}const y=new Pt(1,e?6:8,e?4:6),N=new Qe({color:"#ffe0ad",emissive:"#ffb15c",emissiveIntensity:1.12,roughness:.28,metalness:.08,toneMapped:!1}),L=new kt(y,N,f.length);f.forEach((R,_)=>{L.setMatrixAt(_,R),L.setColorAt(_,g[_])}),L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.name="v5-bulbs",L.frustumCulled=!1,t.add(L);const I=new an("#ffbd72",0,5.2,2);I.name="v5-wave-light",I.position.set(0,5.5,5.8),e||t.add(I);const k=[];(e?[.18,.5,.84]:[.14,.3,.47,.64,.81,.93]).forEach((R,_)=>{const F=_%4,K=.12+8.85*R,$=_*2.3999632+.35;let te=null,ce=1/0;for(const J of s){if(J.strand!==void 0&&J.strand!==F)continue;const me=Math.atan2(J.position.z,J.position.x),H=Math.abs(Math.atan2(Math.sin(me-$),Math.cos(me-$))),he=Math.abs(J.position.y-K)+H*1.35;he<ce&&(ce=he,te=J)}if(!te)return;const Q=new an("#ffc178",0,5.2,1.8);Q.name=`v8-bulb-light-${_}`,Q.position.copy(te.position),Q.position.multiplyScalar(1.035),Q.userData.baseIntensity=2.35+R*.9,Q.userData.phase=R*5.1,Q.userData.band=R,t.add(Q),k.push(Q)});const P=new an("#ff9d54",1.45,5.4,1.75);P.name="v8-inner-ember",P.position.set(.1,4.35,.2),e||t.add(P);const z=new an("#ffb066",.78,7.2,2);z.name="v8-ground-warm",z.position.set(.3,1.78,2.82),t.add(z);const D=y_(),U=new Re(new Ot(9.6,9.6),new Lt({map:D,color:"#ffb36e",transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Et}));U.name="v8-warm-pool",U.rotation.x=-Math.PI/2,U.position.set(0,.16,.4),U.renderOrder=2,t.add(U);let G=!0;const w=2.8,O=[...i.tips??[]].filter(R=>R.t<.93&&R.position.y>.72&&Math.hypot(R.position.x,R.position.z)<=w).map(R=>({...R,score:n.next()})).sort((R,_)=>R.score-_.score),B=[];for(const R of O){if(B.length>=68)break;const _=R.position;let F=!1;for(const Q of B)if(Q.position.distanceToSquared(_)<.52*.52){F=!0;break}if(F)continue;const K=new T(_.x,0,_.z);K.lengthSq()<1e-4&&K.set(0,0,1),K.normalize();const $=Oe(.12+n.next()*.095,.12,.215),te=n.next(),ce=te<.4?"gold":te<.68?"wine":te<.88?"glass":"pearl";B.push({position:_.clone().addScaledVector(K,.13).add(new T(0,-$*1.15,0)),anchor:_.clone(),radius:$,family:ce})}const j=new Pt(1,e?12:20,e?8:14),re=new bt(.2,.26,.2,8),X=new un({color:"#c9a45c",metalness:1,roughness:.26,envMapIntensity:1.4}),oe=new kt(re,X,B.length);oe.name="v5-ornament-caps";const ge=[],le=new Rt;let pe=0;for(const[R,_]of Object.entries(v_)){const F=B.filter(te=>te.family===R);if(F.length===0)continue;const K=new un({color:_.color,metalness:_.metalness,roughness:_.roughness,clearcoat:_.clearcoat,clearcoatRoughness:.08,envMapIntensity:_.envMapIntensity,emissive:new ve(_.color).multiplyScalar(.08),emissiveIntensity:.16}),$=new kt(j,K,F.length);$.name=`v5-ornaments-${R}`,F.forEach((te,ce)=>{le.position.copy(te.position),le.scale.setScalar(te.radius),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),$.setMatrixAt(ce,le.matrix),le.position.copy(te.position).add(new T(0,te.radius*.92,0)),le.scale.setScalar(te.radius),le.rotation.set(0,0,0),le.updateMatrix(),oe.setMatrixAt(pe,le.matrix),pe+=1,ge.push(te.anchor.x,te.anchor.y-.03,te.anchor.z),ge.push(te.position.x,te.position.y+te.radius*1.1,te.position.z)}),$.instanceMatrix.needsUpdate=!0,r.push($),t.add($)}oe.instanceMatrix.needsUpdate=!0,t.add(oe);const xe=new ft;xe.setAttribute("position",new Ze(ge,3));const Fe=new wl({color:"#b99758",transparent:!0,opacity:.42,depthWrite:!1}),Te=new du(xe,Fe);Te.name="v5-ornament-hangers",t.add(Te);const Ie=M_(),Ee=new Qe({color:"#5a3a24",roughness:.9,metalness:0,flatShading:!0}),ie=(i.tips??[]).filter(R=>R.position.z>.12&&R.position.y>1.1),fe=36,Z=new kt(Ie,Ee,fe);for(let R=0;R<fe;R+=1){const _=ie[n.int(0,Math.max(0,ie.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},F=new T(_.position.x,0,_.position.z);F.lengthSq()<1e-4&&F.set(0,0,1),F.normalize();const K=n.range(.09,.14);le.position.copy(_.position).addScaledVector(F,.22).add(new T(n.range(-.04,.04),-K*1.6,n.range(-.04,.04))),le.scale.set(K*.7,K*1.05,K*.7),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),Z.setMatrixAt(R,le.matrix)}Z.instanceMatrix.needsUpdate=!0,Z.name="v5-pinecones",t.add(Z);const de=__(),Y=new un({color:"#c9a45c",metalness:1,roughness:.24,clearcoat:.35,envMapIntensity:1.4}),_e=18,Ae=new kt(de,Y,_e);for(let R=0;R<_e;R+=1){const _=ie[n.int(0,Math.max(0,ie.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},F=new T(_.position.x,0,_.position.z);F.lengthSq()<1e-4&&F.set(0,0,1),F.normalize();const K=n.range(1.4,1.9);le.position.copy(_.position).addScaledVector(F,.2).add(new T(n.range(-.06,.06),-.24,n.range(-.06,.06))),le.scale.setScalar(K),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),Ae.setMatrixAt(R,le.matrix)}Ae.instanceMatrix.needsUpdate=!0,Ae.name="v5-bells",t.add(Ae);const Ce=new Qs([new T(0,-.14,0),new T(.015,.02,0),new T(.04,.14,0),new T(.11,.18,0),new T(.16,.12,0)]),Ve=new vs(Ce,12,.018,5,!1),We=new un({color:"#7c2638",roughness:.3,metalness:.05,clearcoat:.5,clearcoatRoughness:.15,sheen:.7,sheenColor:new ve("#d98c9a")}),V=new kt(Ve,We,10);for(let R=0;R<10;R+=1){const _=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(_.position).add(new T(n.range(-.1,.1),-.16,n.range(-.1,.1))),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(0,n.range(0,Math.PI*2),n.range(-.2,.2)),le.updateMatrix(),V.setMatrixAt(R,le.matrix)}V.instanceMatrix.needsUpdate=!0,V.name="v5-candy-canes",t.add(V);const Xe=new Cl(x_(.1,.042)),$e=new un({color:"#d8b06a",metalness:.9,roughness:.24,clearcoat:.3,side:xt,envMapIntensity:1.4}),je=new kt(Xe,$e,10);for(let R=0;R<10;R+=1){const _=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(_.position).add(new T(n.range(-.06,.06),-.18,n.range(-.06,.06))),le.scale.setScalar(n.range(.75,1.1)),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),je.setMatrixAt(R,le.matrix)}je.instanceMatrix.needsUpdate=!0,je.name="v5-little-stars",t.add(je);const Me=S_({low:e}),mt=new un({color:"#6e1f2f",roughness:.52,metalness:0,clearcoat:.18,clearcoatRoughness:.5,sheen:1,sheenRoughness:.58,sheenColor:new ve("#d78a98"),side:xt}),Ge=(i.tips??[]).filter(R=>R.t>.28&&R.t<.78),qe=new kt(Me,mt,12);for(let R=0;R<12;R+=1){const _=Ge.length?Ge[n.int(0,Ge.length-1)]:{position:new T(0,3,0)},F=new T(_.position.x,0,_.position.z).normalize();le.position.copy(_.position).addScaledVector(F,.2),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),qe.setMatrixAt(R,le.matrix)}return qe.instanceMatrix.needsUpdate=!0,qe.name="v5-velvet-bows",t.add(qe),{group:t,ornamentMeshes:r,bulbs:L,corePoints:A,haloPoints:x,setEnvironment(R){N.envMap=R,N.needsUpdate=!0;for(const _ of r)_.material.envMap=R,_.material.needsUpdate=!0;X.envMap=R,X.needsUpdate=!0,Y.envMap=R,Y.needsUpdate=!0,$e.envMap=R,$e.needsUpdate=!0,mt.envMap=R,mt.needsUpdate=!0},setWave(R=-20,_=0){a=Number.isFinite(R)?R:-20,o=Oe(Number(_)||0,0,2.2),S.uniforms.uWaveY.value=a,S.uniforms.uWaveStrength.value=o,b.uniforms.uWaveY.value=a,b.uniforms.uWaveStrength.value=o,I.position.y=a,I.intensity=o*.16},setBulbLighting(R){G=!!R;for(const _ of k)_.visible=G;P.visible=G,z.visible=G,U.visible=G,N.emissiveIntensity=G?1.12:.18,S.uniforms.uOpacity.value=G?.085:0,b.uniforms.uOpacity.value=G?.36:0,i.setBulbWarm?.(G?1:0)},update(R,_,F=0){const K=vn.degToRad(R.fov),$=_/(2*Math.tan(K/2));if(S.uniforms.uViewScale.value=$,b.uniforms.uViewScale.value=$,S.uniforms.uOpacity.value=G?.085+F*.028+o*.008:0,b.uniforms.uOpacity.value=G?.36+F*.08+o*.05:0,N.emissiveIntensity=G?1.02+Math.sin(xn.time.value*1.8)*.06+o*.15:.16,I.position.z=5.8+Math.sin(xn.time.value*2.2)*.2,G){for(let te=0;te<k.length;te+=1){const ce=k[te],Q=.92+Math.sin(xn.time.value*.62+ce.userData.phase)*.07,J=p_(ce.userData.band,a,8.85)*o;ce.intensity=ce.userData.baseIntensity*Q*(1+J*.55)+J*1.8}P.intensity=1.35+Math.sin(xn.time.value*.43)*.1+F*.28,z.intensity=.7+F*.28,z.position.z=2.82+Math.sin(xn.time.value*.8)*.08}},dispose(){p.dispose(),S.dispose(),b.dispose(),y.dispose(),N.dispose(),E.dispose();for(const R of M)R.geometry.dispose();j.dispose(),re.dispose(),X.dispose();for(const R of r)R.material.dispose();xe.dispose(),Fe.dispose(),Ie.dispose(),Ee.dispose(),de.dispose(),Y.dispose(),Ve.dispose(),We.dispose(),Xe.dispose(),$e.dispose(),Me.dispose(),mt.dispose()}}}const w_=new ve("#f4c66d"),E_=new ve("#a8761f");function T_(i=.49,e=.194,t=.15){const n=new qn;for(let r=0;r<10;r+=1){const a=r%2===0?i:e,o=Math.PI/2+r/10*Math.PI*2,c=Math.cos(o)*a,l=Math.sin(o)*a;r===0?n.moveTo(c,l):n.lineTo(c,l)}n.closePath();const s=new ci(n,{depth:t,bevelEnabled:!0,bevelThickness:.026,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:2});return s.center(),s}const A_=`
  attribute float aPhase;
  attribute float aRadius;
  attribute float aSpeed;
  attribute float aSize;
  uniform float uTime;
  uniform float uScale;
  varying float vAlpha;

  void main() {
    float a = uTime * aSpeed + aPhase;
    vec3 p = vec3(cos(a) * aRadius, sin(a * 1.7) * aRadius * 0.34, sin(a) * aRadius);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 1.0, 22.0);
    vAlpha = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(a * 3.1), 2.0);
    gl_Position = projectionMatrix * mv;
  }
`,R_=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (0.8 + 1.4 * core), core * vAlpha);
  }
`;function C_(i={}){const e=new It;e.name="top-star";const t=i.touch??!1,n=Mt.baseY+Mt.height+.52;e.position.set(0,n,0);const s=T_(),r=new un({color:"#d9a44f",metalness:.72,roughness:.34,clearcoat:.18,clearcoatRoughness:.3,envMapIntensity:1,emissive:"#c98534",emissiveIntensity:.16,flatShading:!0}),a=new Re(s,r);a.name="star-solid",e.add(a);const o=new bf(s,34),c=new wl({color:"#ffe1a1",transparent:!0,opacity:.26,depthWrite:!1,blending:Et,toneMapped:!1}),l=new du(o,c);l.name="star-edge",l.scale.setScalar(1.002),l.renderOrder=2,a.add(l);const h=new Sn({map:On(128),color:"#ffe9bf",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Et}),u=new En(h);u.scale.set(.62,.62,1),u.position.z=.12,e.add(u);const d=new Sn({map:On(128),color:"#ffcf8d",transparent:!0,opacity:.035,depthWrite:!1,depthTest:!0,blending:Et}),f=new En(d);f.scale.set(1.05,1.05,1),e.add(f);const g=Gu(256),v=new Sn({map:g,color:"#ffe2b0",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Et}),p=new En(v);p.scale.set(1.3,1.3,1),e.add(p);const m=new Pt(t?1.08:.82,12,8),S=new Lt({visible:!1}),b=new Re(m,S);b.name="star-hit",e.add(b);const x=new ai(.74,.009,6,72),A=new Lt({color:"#ffd79a",transparent:!0,opacity:0,depthWrite:!1,blending:Et}),E=new Re(x,A);E.name="star-ring",e.add(E);const M=26,y=new ft,N=new Float32Array(M),L=new Float32Array(M),I=new Float32Array(M),k=new Float32Array(M),q=new Float32Array(M*3);for(let w=0;w<M;w+=1)N[w]=Math.random()*Math.PI*2,L[w]=.72+Math.random()*.5,I[w]=.35+Math.random()*.5,k[w]=.035+Math.random()*.03;y.setAttribute("position",new st(q,3)),y.setAttribute("aPhase",new st(N,1)),y.setAttribute("aRadius",new st(L,1)),y.setAttribute("aSpeed",new st(I,1)),y.setAttribute("aSize",new st(k,1));const P=new At({uniforms:{uTime:{value:0},uScale:{value:1e3}},vertexShader:A_,fragmentShader:R_,transparent:!0,depthWrite:!1,blending:Et}),z=new Un(y,P);z.name="star-sparkles",e.add(z);const D=new an("#ffc27a",0,11,2);D.position.set(0,.05,.55),e.add(D);const U={flash:0,hover:0,egg:0,pulse:0,charge:0,chargeTarget:0},G=1;return{group:e,mesh:a,glow:f,flare:p,light:D,hit:b,material:r,ring:E,get position(){return e.position},get pulse(){return U.pulse},update(w,O,B=1/60){w&&(e.rotation.y=Math.atan2(w.position.x-e.position.x,w.position.z-e.position.z)),a.rotation.y=Math.sin(O*.42)*.24,a.rotation.z=Math.sin(O*.27)*.03,U.flash=Vt(U.flash,0,1.9,B),U.hover=Vt(U.hover,i.hovered?1:0,6,B),U.charge=Vt(U.charge,U.chargeTarget||0,8,B);const j=.5+.5*Math.sin(O*1.1);U.pulse=j;const re=U.flash,X=U.charge;r.emissiveIntensity=.16+j*.04+re*.7+X*.55,r.emissive.lerpColors(E_,w_,Oe(.55+re+X*.2,0,1)),c.opacity=.2+j*.05+re*.18+X*.24;const oe=1+j*.012+re*.1-X*.055;a.scale.setScalar(G*oe),a.rotation.z=Math.sin(O*.27)*.03+Math.sin(O*15)*X*.018,d.opacity=.028+j*.012+re*.1+X*.12,f.scale.setScalar(1.04+j*.04+re*.3-X*.12),h.opacity=j*.008+re*.05+X*.08,u.scale.setScalar(.5+j*.02+re*.1-X*.06),v.opacity=re*.08+X*.04,p.scale.setScalar(1.15+j*.06+re*.35-X*.2),A.opacity=U.hover*.18+re*.1+X*.12,E.scale.setScalar(1+U.hover*.04+j*.008-X*.08),E.quaternion.copy(w.quaternion),D.intensity=.28+j*.1+re*1.8+X*1.4,D.distance=10+re*6+X*2,P.uniforms.uTime.value=O,P.uniforms.uScale.value=(w.userData.viewScale??900)*1,e.updateMatrixWorld()},setHovered(w){i.hovered=!!w},setEgg(w){U.egg=Oe(w,0,1)},setCharge(w){U.chargeTarget=Oe(Number(w)||0,0,1)},flash(w=1){U.flash=Math.min(2.2,U.flash+w)},dispose(){s.dispose(),r.dispose(),o.dispose(),c.dispose(),h.map?.dispose(),h.dispose(),d.map?.dispose(),d.dispose(),g.dispose(),v.dispose(),m.dispose(),S.dispose(),x.dispose(),A.dispose(),y.dispose(),P.dispose()}}}const yh={desktop:{tStart:.15,tEnd:.9,turns:1.18,startAngle:.26,radiusScale:1,radiusPad:1.12,cardWidth:.9,maxHeight:1.24,minHeight:.62,roll:.16},compact:{tStart:.17,tEnd:.88,turns:1.4,startAngle:.26,radiusScale:.9,radiusPad:1,cardWidth:.74,maxHeight:1,minHeight:.56,roll:.14},landscape:{tStart:.16,tEnd:.88,turns:1.42,startAngle:.26,radiusScale:1,radiusPad:1.24,cardWidth:.8,maxHeight:1.14,minHeight:.6,roll:.15}};function tl(i,e=1){const t=i/Math.max(1,e);return i<780&&t<.85?"compact":t>1.95?"landscape":"desktop"}function bh({count:i,aspects:e=[],preset:t="desktop"}){const n=yh[t]||yh.desktop,s=Math.max(1,i),r=n.tEnd-n.tStart,a=Math.pow(12/s,.34),o=s<=2?Math.max(n.turns,1.25):Math.max(2.15,Math.min(3,.95+s*.082)),c=n.cardWidth*Math.max(.66,Math.min(1.12,a)),l=Math.max(.09,Math.min(.18,1.5/s)),h=.18,u=.52,d=[];for(let p=0;p<s;p+=1){const m=s===1?.5:p/(s-1),S=n.tStart+r*m,b=Wt(S),x=Ct(S)*n.radiusScale+n.radiusPad,A=n.startAngle+o*Math.PI*2*S,E=Math.sin(A)*x,M=Math.cos(A)*x,y={x:Math.sin(A),y:0,z:Math.cos(A)},N={x:Math.cos(A),y:0,z:-Math.sin(A)},L=e[p]??.8,I=Math.min(1.8,Math.max(.55,L)),k=c,q=Math.min(n.maxHeight,Math.max(n.minHeight,k/I));d.push({index:p,t:S,y:b,angle:A,radius:x,position:{x:E,y:b,z:M},outward:y,tangent:N,width:k,height:q,aspect:I,roll:Math.sin(A*1.7)*n.roll,revealOrder:p,revealDelay:p*l})}const f=h+(s-1)*l+u,g=Math.max(2.05,f+.12),v=Math.max(2.55,g+.45);return{preset:t,items:d,startT:n.tStart,endT:n.tEnd,turns:o,startAngle:n.startAngle,cardWidth:c,radiusPad:n.radiusPad,radiusScale:n.radiusScale,revealStep:l,revealDuration:u,leadIn:h,revealTiming:{count:s,leadIn:h,step:l,duration:u,lastRevealEnd:f,panelAt:g,done:v}}}function wh(i,e){const t=i.startAngle+i.turns*Math.PI*2*e,n=Ct(e)*(i.radiusScale??1)+(i.radiusPad??.52);return{x:Math.sin(t)*n,y:Wt(e)+.02,z:Math.cos(t)*n,angle:t,radius:n}}const P_=[24,24,480,480],L_=`
  uniform float uProgress;
  uniform float uReveal;
  uniform float uTime;
  attribute float aT;
  varying vec2 vUv;
  varying float vRipple;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    float d = aT - uProgress;
    vRipple = exp(-(d * d) / 0.0016) * uReveal;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,I_=`
  precision highp float;
  uniform vec3 uWine;
  uniform vec3 uWineDeep;
  uniform vec3 uGold;
  uniform float uOpacity;
  uniform float uReveal;
  uniform float uMagic;
  uniform float uTime;
  varying vec2 vUv;
  varying float vRipple;
  varying vec3 vNormalW;
  varying vec3 vViewDir;

  void main() {
    float edge = smoothstep(0.34, 0.5, abs(vUv.y - 0.5));
    float facing = clamp(dot(normalize(vNormalW), normalize(vViewDir)), 0.0, 1.0);
    vec3 velvet = mix(uWineDeep, uWine, 0.32 + 0.68 * facing);
    float weave = 0.94 + 0.06 * sin((vUv.x * 240.0 + vUv.y * 26.0));
    velvet *= weave;
    vec3 color = mix(velvet, uGold, edge * 0.62);
    color += uGold * vRipple * 0.55;
    color = mix(color, uGold * (0.52 + 0.2 * facing), uMagic * 0.9);
    float alpha = uOpacity * (1.0 - smoothstep(0.46, 0.5, abs(vUv.y - 0.5)) * 0.1);
    gl_FragColor = vec4(color, alpha * 0.86);
  }
`;function Eh(i){const t=[],n=[],s=[],r=[],a=[];for(let c=0;c<620;c+=1){const l=.1+c/619*.8,h=wh(i,l),u=wh(i,Math.min(.905,l+.004));new T(u.x-h.x,u.y-h.y,u.z-h.z).normalize();const d=new T(Math.sin(h.angle),0,Math.cos(h.angle)),f=l>.86?Math.max(.08,1-(l-.86)/.045):1,g=(.24+.05*Math.sin(l*Math.PI)+(l<.14?(.14-l)*3.2:0))*f;for(const v of[-1,1]){const p=new T(h.x-d.x*.012,h.y+v*g*.5,h.z-d.z*.012);t.push(p.x,p.y,p.z),s.push(d.x,.25,d.z),n.push(c/619,v<0?0:1),r.push(l)}if(c>0){const v=(c-1)*2;a.push(v,v+1,v+2,v+1,v+3,v+2)}}const o=new ft;return o.setAttribute("position",new Ze(t,3)),o.setAttribute("normal",new Ze(s,3)),o.setAttribute("uv",new Ze(n,2)),o.setAttribute("aT",new Ze(r,1)),o.setIndex(a),o.computeBoundingSphere(),o}function D_(){const i=new Fn(.145,.026,.014);i.translate(0,.012,0);const e=new Fn(.012,.082,.014);e.translate(-.062,-.026,0);const t=new Fn(.012,.082,.014);t.translate(.062,-.026,0);const n=Kn([i,e,t],!1);return i.dispose(),e.dispose(),t.dispose(),n}function N_(){const i=document.createElement("canvas");i.width=528,i.height=608;const e=i.getContext("2d");e.fillStyle="#efe1c9",e.fillRect(0,0,528,608),e.clearRect(24,24,480,480),e.strokeStyle="rgba(150, 112, 68, 0.24)",e.lineWidth=2,e.strokeRect(23,23,482,562),e.fillStyle="rgba(120, 88, 52, 0.42)",e.font="500 18px Georgia, serif",e.textAlign="center",e.fillText("EVERGREEN NOCTURNE",264,564);const t=new Ft(i);return t.colorSpace=pt,t.anisotropy=4,t}function U_(i){const e=document.createElement("canvas");e.width=480,e.height=480;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,480,480);n.addColorStop(0,"#173d3b"),n.addColorStop(1,"#07171a"),t.fillStyle=n,t.fillRect(0,0,480,480),t.strokeStyle="rgba(217, 183, 118, 0.5)",t.lineWidth=2,t.strokeRect(28,28,424,424),t.fillStyle="rgba(240, 224, 196, 0.86)",t.font="300 68px Georgia, serif",t.textAlign="center",t.fillText(String(i+1).padStart(2,"0"),240,256),t.font="400 15px Georgia, serif",t.fillStyle="rgba(217, 183, 118, 0.72)",t.fillText("MEMORY",240,296);const s=new Ft(e);return s.colorSpace=pt,s.anisotropy=4,s}function Th(i,e,t){return new Promise(n=>{if(!e){n(null);return}i.load(e,s=>{s.colorSpace=pt,s.anisotropy=t,s.minFilter=In,s.magFilter=jt,n(s)},void 0,()=>n(null))})}function Ah(i){const e=Array.isArray(i?.frame?.aperture)?i.frame.aperture:P_,t=Number(i?.frame?.width)||528,n=Number(i?.frame?.height)||608,[s,r,a,o]=e.map(Number);return{fw:t,fh:n,ax:Number.isFinite(s)?s:24,ay:Number.isFinite(r)?r:24,aw:Number.isFinite(a)?a:480,ah:Number.isFinite(o)?o:480}}function F_(i,e={}){if(!Array.isArray(i)||i.length!==12)throw new Error("V10 丝带必须严格为 12 个月份封面");const t=i.map(w=>{const O=Ah(w);return O.fw/O.fh});let n=bh({count:12,aspects:t,preset:e.preset??"desktop"});const s=new It;s.name="ribbon";const r=[];let a=null,o=null;const c=new Set,l=new Set,h=new Set,u=Eh(n),d={uProgress:{value:-1},uReveal:{value:0},uOpacity:{value:0},uWine:{value:new ve("#511722")},uWineDeep:{value:new ve("#1d060b")},uGold:{value:new ve("#c9a45c")},uMagic:{value:0},uTime:{value:0}},f=new At({uniforms:d,vertexShader:L_,fragmentShader:I_,transparent:!0,depthWrite:!1,side:xt}),g=new Re(u,f);g.name="ribbon-band",g.renderOrder=0,s.add(g);const v=On(128),p=N_(),m=i.map((w,O)=>U_(O)),S=new xa,b=e.anisotropy??8;i.forEach((w,O)=>{const B=n.items[O],j=Ah(w),re=new It;re.name=`month-${String(O+1).padStart(2,"0")}`,re.position.set(B.position.x,B.position.y,B.position.z);const X=new Lt({map:p,color:"#ffffff",transparent:!0,opacity:0,alphaTest:.015,depthWrite:!1,side:xt,toneMapped:!1}),oe=new Lt({color:"#e7d4b4",transparent:!0,opacity:0,depthWrite:!1,side:xt,toneMapped:!1}),ge=new Lt({map:m[O],color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,side:hi,toneMapped:!1}),le=new Lt({map:Fx(O,12,512),color:"#ffffff",transparent:!0,opacity:0,depthWrite:!1,side:Kt,toneMapped:!1}),pe=new Sn({map:v,color:"#ffbf76",transparent:!0,opacity:0,depthWrite:!1,blending:Et}),xe=new Lt({visible:!1,side:hi}),Fe=new Re(new Ot(B.width,B.height),X);Fe.renderOrder=4,Fe.name="frame";const Te=new Re(new Ot(B.width,B.height),oe);Te.position.z=-.008,Te.renderOrder=2,Te.name="frame-backing";const Ie=new Re(new Ot(Rh(B,j),Ch(B,j)),ge);Ie.position.set(0,Ph(B,j),.012),Ie.renderOrder=3,Ie.name="photo-surface";const Ee=new Re(new Ot(B.width,B.height),le);Ee.position.z=-.03,Ee.rotation.y=Math.PI,Ee.renderOrder=1,Ee.name="photo-back";const ie=new En(pe);ie.scale.set(B.width*2.5,B.height*2.1,1),ie.position.z=-.06;const fe=new Re(new Ot(B.width*1.08,B.height*1.06),xe);fe.position.z=.04,fe.name="hit",fe.userData.index=O,fe.userData.month=O+1,a||(a=D_(),h.add(a)),o||(o=new Qe({color:"#c69a5b",roughness:.32,metalness:.8,envMapIntensity:.5,emissive:"#6f4c22",emissiveIntensity:.22,transparent:!0,opacity:0}),l.add(o));const Z=o.clone();l.add(Z);const de=new Re(a,Z);de.position.set(0,B.height/2-.018,.03),de.renderOrder=5,de.name="photo-clip",de.rotation.z=(O%3-1)*.03,re.add(ie,Ee,Te,Ie,Fe,fe,de),s.add(re);for(const Ce of[X,oe,ge,le,pe,xe])l.add(Ce);le.map&&c.add(le.map);for(const Ce of[Fe,Te,Ie,Ee,fe])h.add(Ce.geometry);const Y={index:O,month:O+1,group:re,frame:Fe,backing:Te,photo:Ie,back:Ee,glow:ie,hit:fe,clip:de,layout:B,width:B.width,height:B.height,aperture:j,reveal:0,revealTarget:0,opacity:0,frontFactor:1,basePosition:new T(B.position.x,B.position.y,B.position.z),focusAmount:0,haloPosition:new T,haloOutward:new T(B.outward.x,0,B.outward.z),outward:new T(B.outward.x,0,B.outward.z),loaded:!1,coverFailed:!1,frameFailed:!1,coverReady:!1,coverSrc:w.src,frameSrc:w.frame?.src||"",photoData:w},_e=e.preset==="compact"?3:4.05,Ae=O/12*Math.PI*2+.25;Y.haloPosition.set(Math.sin(Ae)*_e,Mt.baseY+Mt.height*.56+Math.sin(O*1.7)*.12,Math.cos(Ae)*_e*.62),Y.haloOutward.set(Math.sin(Ae),0,Math.cos(Ae)),Th(S,Y.frameSrc,b).then(Ce=>{Ce?(X.map=Ce,X.needsUpdate=!0,c.add(Ce)):(Y.frameFailed=!0,e.onFrameError?.(O))}),Th(S,Y.coverSrc,b).then(Ce=>{Ce?(ge.map=Ce,ge.needsUpdate=!0,c.add(Ce),Y.coverReady=!0,e.onPhotoReady?.(O)):(Y.coverFailed=!0,e.onPhotoError?.(O,new Error(`cover ${O+1} failed`))),Y.loaded=!0}),r.push(Y)});const x={preset:n.preset,revealed:!1,revealing:!1,revealClock:0,revealDelay:0,collapsing:!1,collapseClock:0,visibleCount:0,focusIndex:-1,orbit:0,haloMode:!1,haloAmount:0,haloMixTarget:0,hoverIndex:-1,frozen:!1},A=new T,E=new T,M=new T;let y=1,N=1;const L=new T,I=new T,k=new T;function q(w,O){const B=A;x.haloAmount>.001?B.copy(w.basePosition).lerp(w.haloPosition,x.haloAmount):B.copy(w.basePosition);const j=w.reveal,re=w.focusAmount,X=w.outward;w.group.position.copy(B);const oe=(.58+.42*j)*(1+re*.24);w.group.scale.setScalar(Math.max(.001,oe));const ge=E.copy(B).addScaledVector(X,.32).lerp(O.position,.86);w.group.lookAt(ge),w.group.rotateZ(w.layout.roll*(1-re*.85)*(1-x.haloAmount*.6)),w.group.translateZ(.06);const le=w.outward.dot(M.copy(O.position).sub(B).normalize()),pe=Wn(-.42,.12,le),xe=x.haloAmount>.01?Wn(-.3,.2,w.haloOutward.dot(M)):1;w.frontFactor=Tn(pe,xe,x.haloAmount);const Fe=j*(.72+.28*w.frontFactor),Te=x.focusIndex===-1||x.focusIndex===w.index?1:1-re*.92,Ie=x.focusIndex===w.index;w.opacity=Ie?1:Fe*Te*(1-x.haloAmount*.1),w.frame.material.opacity=Math.min(1,w.opacity*1.25),w.backing.material.opacity=Math.min(1,w.opacity*1),w.back.material.opacity=Math.min(1,w.opacity*.92),w.clip.material.opacity=Math.min(1,w.opacity*1.15);const Ee=Wn(.06,.72,j);w.photo.material.opacity=w.opacity*Ee,w.glow.material.opacity=w.opacity*(.08+re*.2)+j*(1-j)*.5,w.group.visible=Ie||w.reveal>.006&&w.opacity>.004&&w.frontFactor>.38}function P(w){if(x.preset!=="compact"||x.focusIndex!==-1||x.haloMode)return;const O=Math.max(1,y),B=Math.max(1,N);k.setFromMatrixColumn(w.matrixWorld,0);const j=[],re=r.filter(X=>X.group.visible&&X.frontFactor>.32).sort((X,oe)=>oe.frontFactor-X.frontFactor);for(const X of re){X.group.getWorldPosition(L),L.project(w),X.group.getWorldPosition(I),I.addScaledVector(k,X.width*.5).project(w);const oe=Math.hypot((I.x-L.x)*O*.5,(I.y-L.y)*B*.5),ge=(L.x*.5+.5)*O,le=(-L.y*.5+.5)*B;j.some(xe=>Math.hypot(ge-xe.x,le-xe.y)<(oe+xe.radius)*1.02)?X.group.visible=!1:j.push({x:ge,y:le,radius:oe})}}function z(w){if(x.revealed){x.revealClock+=w;const O=n.leadIn+11*n.revealStep+n.revealDuration;x.revealClock>=O&&(x.revealClock=O,x.revealing=!1)}else x.collapsing&&(x.collapseClock+=w);r.forEach((O,B)=>{if(x.revealed){const re=Oe((x.revealClock-n.leadIn-B*n.revealStep)/n.revealDuration,0,1);O.revealTarget=re}else if(x.collapsing){const re=(11-B)*.055;O.revealTarget=1-Oe((x.collapseClock-re)/.46,0,1)}else O.revealTarget=0;const j=x.revealed?6.5:7.5;O.reveal=Vt(O.reveal,O.revealTarget,j,w),O.focusAmount=Vt(O.focusAmount,x.focusIndex===B?1:0,5.2,w),O.haloMix=Vt(O.haloMix??0,x.haloMixTarget,3.4,w)}),x.visibleCount=r.filter(O=>O.group.visible&&O.reveal>.06).length,x.haloAmount=x.haloMixTarget===1?Vt(x.haloAmount,1,3.4,w):Vt(x.haloAmount,0,3.4,w)}function D(w,O){d.uTime.value=O;const B=x.revealed?x.revealClock:-1;d.uProgress.value=Tn(d.uProgress.value,B,1-Math.exp(-6*w)),d.uReveal.value=Vt(d.uReveal.value,x.revealed?1:0,2.2,w);const j=x.revealed&&x.revealClock>=0,re=x.revealed?Wn(n.leadIn+.55,n.leadIn+1.05,x.revealClock):0,X=j?(x.focusIndex>=0?.42:.66)*re:0;d.uOpacity.value=Vt(d.uOpacity.value,X,3,w);const oe=1-Wn(n.leadIn+.55,n.leadIn+1.5,x.revealClock);d.uMagic.value=Vt(d.uMagic.value,oe,2.6,w)}function U(w,O){const B=(re,X,oe)=>{const ge=new Ot(X,oe),le=re.geometry;re.geometry=ge,h.add(ge),h.delete(le),le.dispose()};w.layout=O,w.width=O.width,w.height=O.height,w.basePosition.set(O.position.x,O.position.y,O.position.z);const j=w.aperture;B(w.frame,O.width,O.height),B(w.backing,O.width,O.height),B(w.back,O.width,O.height),B(w.photo,Rh(O,j),Ch(O,j)),w.photo.position.set(0,Ph(O,j),.012),B(w.hit,O.width*1.08,O.height*1.06),w.clip.position.y=O.height/2-.018,w.glow.scale.set(O.width*2.5,O.height*2.1,1)}const G={group:s,items:r,layout:n,state:x,preset:n.preset,pendingPreset:null,get baseScale(){return 1},get visibleCount(){return x.visibleCount},get revealed(){return x.revealed},get frozen(){return x.frozen},get hoverIndex(){return x.hoverIndex},get revealTiming(){return n.revealTiming},setViewport(w,O){y=w,N=O;const B=tl(w,O);B!==x.preset&&(G.pendingPreset=B)},setEnvironment(){},setHaloMode(w){x.haloMode=!!w,x.haloMixTarget=x.haloMode?1:0,x.haloMode&&G.setRevealed(!0)},setFrozen(w){x.frozen=!!w},setRevealed(w,{delay:O=0}={}){const B=!!w;B!==x.revealed&&(B?(x.revealed=!0,x.revealing=!0,x.revealDelay=Math.max(0,Number(O)||0),x.revealClock=-x.revealDelay,x.collapsing=!1,x.focusIndex=-1):(x.revealed=!1,x.revealing=!1,x.collapsing=!0,x.revealDelay=0,x.collapseClock=0,x.revealClock=0,x.focusIndex=-1))},completeReveal(){x.revealed=!0,x.revealing=!1,x.collapsing=!1,x.revealDelay=0,x.revealClock=n.leadIn+11*n.revealStep+n.revealDuration;for(const w of r)w.reveal=1,w.revealTarget=1;x.visibleCount=r.length},setFocus(w){x.focusIndex=w,g.visible=w<0},setHover(w){x.hoverIndex=w;for(const O of r)O.hoverAmount=O.index===w?1:0},photoWorldPosition(w){return r[w]?.group.position??null},update(w,O,B){if(!x.frozen){const j=x.focusIndex>=0?x.orbit:Math.sin(O*.057)*(x.hoverIndex>=0?.035:.18);x.orbit=Vt(x.orbit,j,x.focusIndex>=0?3:.55,w),z(w),D(w,O)}s.rotation.y=x.orbit;for(const j of r)(j.group.visible||j.revealTarget>.001)&&q(j,B);P(B)},relayout(w){if(w===x.preset)return!1;const O=bh({count:12,aspects:t,preset:w});n=O,G.layout=O,G.preset=w,x.preset=w;const B=g.geometry;return g.geometry=Eh(O),h.add(g.geometry),B.dispose(),h.delete(B),r.forEach((j,re)=>{U(j,O.items[re]);const X=w==="compact"?3:4.05,oe=re/12*Math.PI*2+.25;j.haloPosition.set(Math.sin(oe)*X,Mt.baseY+Mt.height*.56+Math.sin(re*1.7)*.12,Math.cos(oe)*X*.62),j.outward.set(O.items[re].outward.x,0,O.items[re].outward.z),j.haloOutward.set(Math.sin(oe),0,Math.cos(oe))}),!0},dispose(){u.dispose(),f.dispose(),v.dispose(),p.dispose();for(const w of m)w.dispose();for(const w of c)w.dispose();for(const w of h)w.dispose();for(const w of l)w.dispose();a?.dispose(),o?.dispose()}};for(const w of r)w.group.visible=!1;return G}function Rh(i,e){return i.width*(e.aw/e.fw)}function Ch(i,e){return i.height*(e.ah/e.fh)}function Ph(i,e){return i.height*(.5-(e.ay+e.ah/2)/e.fh)}const O_=`
  attribute float aSpeed;
  attribute float aPhase;
  attribute float aSize;
  attribute float aOpacity;
  attribute float aWarm;
  attribute vec3 aTint;

  uniform float uTime;
  uniform float uViewScale;
  uniform float uSizeMul;
  uniform float uOpacity;
  uniform float uWarm;
  uniform float uMaxSize;

  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    float span = 16.0;
    float fall = mod(position.y - uTime * aSpeed, span);
    vec3 p = position;
    p.y = fall;
    p.x += sin(uTime * 0.21 + aPhase) * 0.42 + sin(uTime * 0.07 + aPhase * 2.0) * 0.3;
    p.z += cos(uTime * 0.16 + aPhase * 1.27) * 0.34;
    p.x += sin(uTime * 0.55 + p.y * 0.6 + aPhase) * 0.06;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float depth = max(1.0, -mv.z);
    gl_PointSize = clamp(aSize * uSizeMul * uViewScale / depth, 1.0, uMaxSize);
    float nearFade = smoothstep(1.2, 3.2, depth);
    float farFade = 1.0 - smoothstep(30.0, 48.0, depth);
    float topFade = smoothstep(0.0, 1.1, fall) * (1.0 - smoothstep(span - 2.3, span, fall));
    vAlpha = aOpacity * uOpacity * nearFade * farFade * topFade;
    vTint = mix(aTint, vec3(1.0, 0.72, 0.43), aWarm * uWarm);
    gl_Position = projectionMatrix * mv;
  }
`,B_=`
  precision highp float;

  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    vec2 p = gl_PointCoord - 0.5;
    float d = length(p);
    if (d > 0.5) discard;
    float soft = 1.0 - smoothstep(0.03, 0.5, d);
    float core = exp(-d * 8.0);
    gl_FragColor = vec4(vTint * (0.82 + core * 0.35), soft * vAlpha);
  }
`;function so(i,e,{near:t=!1,far:n=!1}={}){const s=Bt(e),r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i*3);for(let f=0;f<i;f+=1){const g=n?s.range(18,58):t?s.range(1.2,4.2):s.range(3.6,18),v=s.range(0,Math.PI*2);r[f*3]=Math.cos(v)*g,r[f*3+1]=s.range(0,16),r[f*3+2]=Math.sin(v)*g-2,a[f]=n?s.range(.35,.72):t?s.range(.12,.28):s.range(.42,.95),o[f]=s.range(0,Math.PI*2),c[f]=n?s.range(.03,.055):t?s.range(.03,.058):s.range(.03,.062),l[f]=n?s.range(.24,.48):t?s.range(.1,.2):s.range(.22,.42);const m=new ve(n?"#b8d4da":"#edf7f6").clone().lerp(new ve("#fff0da"),t?.2:s.range(0,.08));u[f*3]=m.r,u[f*3+1]=m.g,u[f*3+2]=m.b;const S=Math.hypot(r[f*3],r[f*3+2]);h[f]=n?0:Math.max(0,1-S/15)*s.range(.2,.9)}const d=new ft;return d.setAttribute("position",new st(r,3)),d.setAttribute("aSpeed",new st(a,1)),d.setAttribute("aPhase",new st(o,1)),d.setAttribute("aSize",new st(c,1)),d.setAttribute("aOpacity",new st(l,1)),d.setAttribute("aWarm",new st(h,1)),d.setAttribute("aTint",new st(u,3)),d}function z_(i=1){const e=new It;e.name="snow-v5";const t=Math.min(1.15,Math.max(.45,i)),n={far:Math.round(1900*t),mid:Math.round(1150*t),near:Math.round(48*t)},s=so(n.far,61,{far:!0}),r=so(n.mid,89,{}),a=so(n.near,137,{near:!0}),o={value:0},c=(v,p,m,S)=>new At({uniforms:{uTime:o,uViewScale:{value:1e3},uSizeMul:{value:p},uOpacity:{value:v},uWarm:{value:m},uMaxSize:{value:S}},vertexShader:O_,fragmentShader:B_,transparent:!0,depthWrite:!1,blending:bi}),l=c(.72,.86,0,3.2),h=c(.58,.78,.3,4.8),u=c(.4,1,.3,10),d=new Un(s,l);d.name="snow-far",d.frustumCulled=!1;const f=new Un(r,h);f.name="snow-mid",f.frustumCulled=!1;const g=new Un(a,u);return g.name="snow-near",g.frustumCulled=!1,e.add(d,f,g),{group:e,far:d,mid:f,near:g,count:n.far+n.mid+n.near,nearCount:n.near,rate:1,targetRate:1,setDensity(v){const p=Math.min(1,Math.max(.2,v));s.setDrawRange(0,Math.max(1,Math.floor(n.far*p))),r.setDrawRange(0,Math.max(1,Math.floor(n.mid*p))),a.setDrawRange(0,Math.max(1,Math.floor(n.near*Math.max(.55,p))))},update(v,p,m,S=1){this.rate+=(this.targetRate-this.rate)*Math.min(1,v*2.2),o.value+=v*S*this.rate;const b=vn.degToRad(p.fov),x=m/(2*Math.tan(b/2));for(const A of[l,h,u])A.uniforms.uViewScale.value=x;g.position.set(p.position.x,0,p.position.z),h.uniforms.uOpacity.value=.92+Math.sin(o.value*.7)*.05},setRate(v){this.targetRate=Math.min(1.6,Math.max(.05,v))},dispose(){s.dispose(),r.dispose(),a.dispose(),l.dispose(),h.dispose(),u.dispose()}}}const k_=`
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,G_=`
  precision highp float;

  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uHaze;
  uniform vec3 uWarm;
  uniform vec3 uCool;
  uniform float uTime;
  uniform float uEgg;

  varying vec3 vDir;

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 dir = normalize(vDir);
    float height = dir.y;

    vec3 color = mix(uHorizon, uTop, smoothstep(-0.08, 0.62, height));

    // haze sitting on the horizon, as if a town were buried in fog
    float haze = exp(-abs(height) * 8.0);
    color += uHaze * haze * 0.45;

    // slow aurora curtains
    float azimuth = atan(dir.z, dir.x);
    float band = 0.5 + 0.5 * sin(azimuth * 3.0 + uTime * 0.018);
    float curtain = smoothstep(0.16, 0.46, height) * (1.0 - smoothstep(0.5, 0.86, height));
    color += uCool * pow(band, 3.0) * curtain * (0.035 + uEgg * 0.05);

    // cold pin stars
    vec2 sphereUv = vec2(azimuth / 6.28318, asin(clamp(height, -1.0, 1.0)) / 3.14159);
    vec2 grid = sphereUv * vec2(190.0, 96.0);
    vec2 id = floor(grid);
    vec2 local = fract(grid) - 0.5;
    float rnd = hash(id);
    float star = step(0.9885, rnd) * (1.0 - smoothstep(0.0, 0.5, length(local)));
    float twinkle = 0.6 + 0.4 * sin(uTime * 1.1 + rnd * 19.0);
    color += vec3(0.82, 0.9, 1.0) * star * twinkle * smoothstep(-0.02, 0.2, height) * 0.85;

    // a low winter moon, mostly a soft halo; placed to balance the title
    vec3 moonDir = normalize(vec3(0.52, 0.36, -0.78));
    float moonDot = max(dot(dir, moonDir), 0.0);
    float moonHalo = pow(moonDot, 12.0);
    float moonDisc = smoothstep(0.99990, 0.99998, moonDot);
    color += vec3(0.84, 0.9, 0.95) * (moonDisc * 0.58 + moonHalo * 0.075);

    gl_FragColor = vec4(color, 1.0);
  }
`;function H_(){const i=new Pt(70,48,32),e=new At({uniforms:{uTop:{value:new ve(et.theme.skyTop)},uHorizon:{value:new ve(et.theme.skyHorizon)},uHaze:{value:new ve(et.theme.haze)},uWarm:{value:new ve(et.theme.warm)},uCool:{value:new ve(et.theme.cool)},uTime:xn.time,uEgg:xn.egg},vertexShader:k_,fragmentShader:G_,side:Kt,depthWrite:!1,depthTest:!1}),t=new Re(i,e);t.name="sky",t.renderOrder=-10,t.frustumCulled=!1;const n=150,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let l=0;l<n;l+=1){const h=Math.random()*Math.PI*2,u=22+Math.random()*18;s[l*3]=Math.cos(h)*u,s[l*3+1]=-.4+Math.random()*3.4,s[l*3+2]=Math.sin(h)*u;const d=new ve(et.theme.warm).multiplyScalar(.8+Math.random()*.5);r[l*3]=d.r,r[l*3+1]=d.g,r[l*3+2]=d.b}const a=new ft;a.setAttribute("position",new st(s,3)),a.setAttribute("aColor",new st(r,3));const o=new At({uniforms:{uPixelRatio:xn.pixelRatio,uTime:xn.time},vertexShader:`
      attribute vec3 aColor;
      uniform float uPixelRatio;
      uniform float uTime;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((1.6 + 1.2 * sin(uTime * 0.2 + position.x)) * uPixelRatio, 1.0, 5.0);
        vColor = aColor;
        vAlpha = 0.25 + 0.2 * sin(uTime * 0.3 + position.z);
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        if (d > 0.5) discard;
        gl_FragColor = vec4(vColor, 1.0 - smoothstep(0.0, 0.5, d) * vAlpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Et}),c=new Un(a,o);return c.name="horizon-lights",c.frustumCulled=!1,{mesh:t,dots:c,dispose(){i.dispose(),e.dispose(),a.dispose(),o.dispose()}}}function cs(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function ro(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=cs(t,n),l=cs(t+1,n),h=cs(t,n+1),u=cs(t+1,n+1);return c*(1-a)*(1-o)+l*a*(1-o)+h*(1-a)*o+u*a*o}function Ms(i,e){return ro(i,e)*.55+ro(i*2.02+4.2,e*2.02-1.7)*.28+ro(i*4.13-9.1,e*4.13+6.4)*.17}function V_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Bt(8841),s=t.createImageData(512,512);for(let a=0;a<512;a+=1)for(let o=0;o<512;o+=1){const c=o/512,l=a/512,h=Ms(c*5,l*5),u=cs(o*1.7,a*1.9),d=126+h*42+(u-.5)*20,f=(a*512+o)*4;s.data[f]=d,s.data[f+1]=d,s.data[f+2]=d,s.data[f+3]=255}t.putImageData(s,0,0);for(let a=0;a<760;a+=1){const o=n.range(0,512),c=n.range(0,512);t.fillStyle=`rgba(255,255,255,${n.range(.14,.34)})`,t.beginPath(),t.arc(o,c,n.range(.45,1),0,Math.PI*2),t.fill()}const r=new Ft(e);return r.wrapS=zt,r.wrapT=zt,r.repeat.set(8,8),r.colorSpace=Vn,r}function W_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512);for(let r=0;r<512;r+=1)for(let a=0;a<512;a+=1){const o=a/512,c=r/512,l=Ms(o*4.2+3.1,c*4.2-5.8),h=Ms(o*13-2,c*13+7.4),u=214+(l-.5)*34+(h-.5)*18,d=(r*512+a)*4;n.data[d]=u+4,n.data[d+1]=u+5,n.data[d+2]=u+3,n.data[d+3]=255}t.putImageData(n,0,0);const s=new Ft(e);return s.colorSpace=pt,s.wrapS=zt,s.wrapT=zt,s.repeat.set(7,7),s}function X_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512),s=(o,c,l)=>{const h=o*l,u=c*l,d=Math.floor(h),f=Math.floor(u),g=h-d,v=u-f,p=g*g*(3-2*g),m=v*v*(3-2*v),S=y=>(y%l+l)%l,b=(y,N)=>cs(S(y),S(N)),x=b(d,f),A=b(d+1,f),E=b(d,f+1),M=b(d+1,f+1);return x*(1-p)*(1-m)+A*p*(1-m)+E*(1-p)*m+M*p*m},r=(o,c)=>{const l=o/512,h=c/512;return s(l,h,5)*.55+s(l,h,11)*.3+s(l,h,23)*.15};for(let o=0;o<512;o+=1)for(let c=0;c<512;c+=1){const l=(r(c+1,o)-r(c-1,o))*3.2,h=(r(c,o+1)-r(c,o-1))*3.2,u=Math.hypot(l,h,1),d=(o*512+c)*4;n.data[d]=Math.round((-l/u*.5+.5)*255),n.data[d+1]=Math.round((-h/u*.5+.5)*255),n.data[d+2]=Math.round((1/u*.5+.5)*255),n.data[d+3]=255}t.putImageData(n,0,0);const a=new Ft(e);return a.wrapS=zt,a.wrapT=zt,a.repeat.set(12,12),a.colorSpace=Vn,a}function ao(i,e){const t=Math.hypot(i,e),n=vn.smoothstep(t,2.2,10.5),s=Ms(i*.09+2.1,e*.09-4.3),r=Ms(i*.34-7.2,e*.34+3.8);let a=(s-.42)*.62+(r-.5)*.14;a*=n;const o=Math.sin(i*.72+Math.sin(e*.22)*2.1+e*.34)*.5+Math.sin(i*1.63-e*.87+1.7)*.24;a+=o*.11*vn.smoothstep(t,3.2,10);const c=Math.sin(i*2.7+e*1.9)*Math.sin(e*2.3-i*.8);a+=c*.028*vn.smoothstep(t,3,10);const l=[[7,-6,2.8,.2],[-9,-2,3.2,.16],[10,4,2.4,.14],[-4,-10,3.6,.13],[2,-18,4.2,.11],[-16.4,-5.4,3.6,.44],[13.2,-11,3.1,.36],[7.8,8.6,2.8,.3],[-6.8,10.2,3.4,.32],[18.5,-21,4.4,.5],[-22,-14,4,.42],[11,-27,5,.46]];for(const[f,g,v,p]of l){const m=((i-f)*(i-f)+(e-g)*(e-g))/(v*v);a+=p*Math.exp(-m)}{const f=Math.abs(i+12.4)-3.15,g=Math.abs(e+18.2)-2.05,v=Math.max(f,g),p=vn.smoothstep(v,-.35,-.02)*(1-vn.smoothstep(v,.05,1.25));a+=p*.16}a+=Math.exp(-Math.pow(t/2.6,2))*.008;const h=vn.clamp((-e-3.2)/11.8,0,1),u=-2.2-h*9.3+Math.sin(h*Math.PI)*.35,d=Math.exp(-Math.pow((i-u)/1.75,2))*vn.smoothstep(-e,2.4,3.8)*(1-vn.smoothstep(-e,15,17.2));return a-=d*.055,a}function q_({mobile:i=!1}={}){const e=new It;e.name="ground-v5";const t=i?96:220,n=new Ot(150,150,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=new ve("#dfe9e4"),o=new ve("#efe7d6"),c=new ve("#9bb2b8");for(let b=0;b<s.count;b+=1){const x=s.getX(b),A=s.getZ(b),E=ao(x,A);s.setY(b,E);const M=.585+(Ms(x*.3,A*.3)-.5)*.09,y=c.clone().lerp(a,vn.clamp(M,0,1));y.lerp(o,.018),E<-.02&&y.lerp(c,Math.min(.24,Math.abs(E)*.7)),r[b*3]=y.r,r[b*3+1]=y.g,r[b*3+2]=y.b}n.setAttribute("color",new st(r,3)),n.computeVertexNormals();const l=V_(),h=X_(),u=W_(),d=new Qe({color:"#ffffff",map:u,vertexColors:!0,roughness:.9,metalness:0,bumpMap:l,bumpScale:.055,normalMap:h,normalScale:new ue(.9,.9),envMapIntensity:.24}),f=new Re(n,d);f.name="snow-terrain",f.receiveShadow=!0,e.add(f);const g=Ul(256),v=new Lt({map:g,transparent:!0,opacity:.18,depthWrite:!1}),p=new Ot(11.4,11.4,18,18);p.rotateX(-Math.PI/2);const m=p.attributes.position;for(let b=0;b<m.count;b+=1)m.setY(b,ao(m.getX(b),m.getZ(b))+.012);p.computeVertexNormals();const S=new Re(p,v);return S.renderOrder=1,e.add(S),{group:e,mesh:f,sampleHeight:ao,dispose(){n.dispose(),d.dispose(),l.dispose(),h.dispose(),u.dispose(),g.dispose(),v.dispose(),p.dispose()}}}const Os=new T;function bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Os.copy(e),Os[n]=0,Os.normalize();const l=.5*a/(a+o),h=1-Os.angleTo(i)/c;return Math.sign(Os[t])===1?h*l:o/(a+o)+l+l*(1-h)}class Si extends Fn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new T,l=new T,h=new T(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new T,p=.5/a;for(let m=0,S=0;m<u.length;m+=3,S+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/g)){case 0:v.set(1,0,0),f[S+0]=bn(v,l,"z","y",r,n),f[S+1]=1-bn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[S+0]=1-bn(v,l,"z","y",r,n),f[S+1]=1-bn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[S+0]=1-bn(v,l,"x","z",r,e),f[S+1]=bn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[S+0]=1-bn(v,l,"x","z",r,e),f[S+1]=1-bn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[S+0]=1-bn(v,l,"x","y",r,e),f[S+1]=1-bn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[S+0]=bn(v,l,"x","y",r,e),f[S+1]=1-bn(v,l,"y","x",r,t);break}}static fromJSON(e){return new Si(e.width,e.height,e.depth,e.segments,e.radius)}}function Vu(i,{name:e="merged-static"}={}){if(!i)return 0;i.updateWorldMatrix(!0,!0);const t=new lt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!a.material||a.morphTargetInfluences?.length||a.userData?.noStaticMerge)return;const o=a.geometry;if(!o?.attributes?.position)return;const c=a.material,l=[c.uuid,a.renderOrder,o.index?"indexed":"plain"].join("|");let h=n.get(l);h||(h={material:c,renderOrder:a.renderOrder,geometries:[],objects:[],castShadow:!1,receiveShadow:!1},n.set(l,h));const u=o.clone(),d=new lt().multiplyMatrices(t,a.matrixWorld);u.applyMatrix4(d),u.attributes.normal||u.computeVertexNormals(),h.geometries.push(u),h.objects.push(a),h.castShadow||(h.castShadow=a.castShadow),h.receiveShadow||(h.receiveShadow=a.receiveShadow)});let r=0;for(const a of n.values()){if(a.geometries.length<2){a.geometries.forEach(l=>l.dispose());continue}const o=Kn(a.geometries,!1);if(a.geometries.forEach(l=>l.dispose()),!o)continue;o.computeBoundingSphere();const c=new Re(o,a.material);c.name=`${e}-${r}`,c.renderOrder=a.renderOrder,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.frustumCulled=!1,i.add(c),s.push(...a.objects),r+=1}if(r>0)for(const a of s)a.parent&&a.parent.remove(a);return r}function Xr(i,e,t=1,n="dots"){const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=Bt(t);a.fillStyle=i,a.fillRect(0,0,256,256);for(let l=0;l<2600;l+=1){const h=o.range(0,256),u=o.range(0,256),d=o.range(1,7);a.strokeStyle=o.next()<.5?`rgba(255,255,255,${o.range(.018,.055)})`:`rgba(0,0,0,${o.range(.015,.045)})`,a.lineWidth=o.range(.4,1.1),a.beginPath(),a.moveTo(h,u),a.lineTo(h+d,u+o.range(-.8,.8)),a.stroke()}if(n==="stripes"){a.strokeStyle="rgba(232,196,132,0.42)",a.lineWidth=5;for(let l=-256;l<256*2;l+=34)a.beginPath(),a.moveTo(l,0),a.lineTo(l+256*.55,256),a.stroke()}else if(n==="snowflakes"){a.strokeStyle="rgba(226,190,122,0.5)",a.lineWidth=2.6;const l=22;for(let h=0;h<l;h+=1){const u=o.range(16,240),d=o.range(16,240),f=o.range(9,16);for(let g=0;g<6;g+=1){const v=g/6*Math.PI*2;a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(v)*f,d+Math.sin(v)*f),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v+.55)*f*.82,d+Math.sin(v+.55)*f*.82),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v-.55)*f*.82,d+Math.sin(v-.55)*f*.82),a.stroke()}}}else if(n==="dots"){a.fillStyle=e,a.globalAlpha=.55;for(let l=0;l<288;l+=32)for(let h=0;h<288;h+=32){const u=Math.floor(l/32)%2*16;a.beginPath(),a.arc(h+u,l+16,4.2,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(e){a.fillStyle=e;for(let l=0;l<34;l+=1){const h=o.range(8,248),u=o.range(8,248),d=o.range(.35,.9);a.globalAlpha=o.range(.18,.42),a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}a.globalAlpha=1}const c=new Ft(r);return c.colorSpace=pt,c.wrapS=zt,c.wrapT=zt,c.repeat.set(2,2),c.anisotropy=4,c}function Y_(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#b8b8b8",e.fillRect(0,0,128,128);const t=Bt(913);e.lineWidth=1;for(let s=0;s<260;s+=1){const r=t.range(0,128),a=Math.round(t.range(120,225));e.strokeStyle=`rgba(${a},${a},${a},0.18)`,e.beginPath(),e.moveTo(0,r),e.lineTo(128,r+t.range(-1.2,1.2)),e.stroke()}const n=new Ft(i);return n.wrapS=zt,n.wrapT=zt,n.repeat.set(6,2),n}function nl(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=Kn(e,!1);return i.forEach(n=>n.dispose()),e.forEach(n=>{i.includes(n)||n.dispose()}),t}function $_(i,e,t,n=1,s=!1){const r=Math.max(.55,Math.min(1.05,Math.min(i,e)*.85*n)),a=[];for(const c of[-1,1]){const l=new qn;l.absellipse(0,0,.27*r,.12*r,0,Math.PI*2,!1,0);const h=new js;h.absellipse(0,0,.145*r,.052*r,0,Math.PI*2,!0,0),l.holes.push(h);const u=new ci(l,{depth:.036*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.011*r,bevelThickness:.011*r,curveSegments:s?10:24});u.rotateZ(c*.44),u.rotateY(c*-.34),u.rotateX(-.18),u.translate(c*.15*r,t+.12*r,.02*r),a.push(u);const d=new qn;d.absellipse(0,0,.17*r,.072*r,0,Math.PI*2,!1,0);const f=new js;f.absellipse(0,0,.072*r,.024*r,0,Math.PI*2,!0,0),d.holes.push(f);const g=new ci(d,{depth:.03*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.009*r,bevelThickness:.009*r,curveSegments:s?8:20});g.rotateZ(c*.78),g.rotateY(c*.14),g.rotateX(-.26),g.translate(c*.08*r,t+.145*r,.072*r),a.push(g)}for(const c of[-1,1]){const l=new qn;l.moveTo(-.055*r,0),l.lineTo(.055*r,0),l.lineTo(.085*r,-.2*r),l.lineTo(.05*r,-.4*r),l.lineTo(.015*r,-.32*r),l.lineTo(0,-.45*r),l.lineTo(-.015*r,-.32*r),l.lineTo(-.05*r,-.4*r),l.lineTo(-.085*r,-.2*r),l.closePath();const h=new ci(l,{depth:.026*r,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.007*r,bevelThickness:.007*r,curveSegments:8});h.rotateZ(c*.3),h.rotateX(.12),h.translate(c*.06*r,t-.02,.03),a.push(h)}const o=new Si(.13*r,.1*r,.085*r,s?2:3,.028*r);return o.rotateY(.2),o.translate(0,t+.04*r,.055*r),a.push(o),nl(a)}function Z_({x:i,z:e,w:t,h:n,d:s,baseY:r=0,rotation:a=0,paper:o,ribbon:c,bowScale:l=1,shadowTexture:h,low:u=!1}){const d=new It;d.position.set(i,r,e),d.rotation.y=a;const f=[],g=new Si(t,n,s,u?2:4,Math.min(.055,n*.12));g.translate(0,n*.5,0),f.push(g);const v=Math.max(.07,n*.17),p=new Si(t*1.045,v,s*1.045,u?2:3,Math.min(.035,v*.28));p.translate(0,n-v*.5+.004,0),f.push(p);const m=new Re(nl(f),o);d.add(m);const S=[],b=new Si(t*1.015,n*.135,s*1.015,u?1:2,.018);b.translate(0,n*.49,0),S.push(b);const x=new Si(t*.14,n*1.012,s*1.015,u?1:2,.016);x.translate(0,n*.5,0),S.push(x);const A=new Si(t*1.02,.014,s*.14,u?1:2,.006);A.translate(0,n+.01,0),S.push(A),S.push($_(t,s,n,l,u));const E=new Re(nl(S),c);d.add(E);const M=new Re(new Ot(t*2.05,s*2.05),new Lt({map:h,transparent:!0,opacity:.46,depthWrite:!1}));return M.rotation.x=-Math.PI/2,M.position.y=.008,d.add(M),d.userData.size={w:t,h:n,d:s},d}function K_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256*.5);n.addColorStop(0,"#ffffff"),n.addColorStop(.52,"#e8e8e8"),n.addColorStop(.82,"#5a5a5a"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new Ft(e);return s.wrapS=dn,s.wrapT=dn,s}function J_(i,e,t){const n=new Ot(1,1,32,24),s=n.attributes.position;for(let r=0;r<s.count;r+=1){const a=s.getX(r),o=s.getY(r),c=Math.min(1,Math.hypot(a*2,o*2)),l=t*Math.pow(1-c*c,2);s.setZ(r,l)}return n.rotateX(-Math.PI/2),n.scale(i,1,e),n.computeVertexNormals(),n}function Q_({sampleHeight:i=()=>0,low:e=!1}={}){const t=new It;t.name="winter-scenery";const n=Ul(256),s=On(128),r=[],a=K_(),o=new Qe({color:"#d8e3df",roughness:.93,metalness:0,alphaMap:a,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c=[{x:0,z:0,sx:2.25,sz:1.75,sy:.16},{x:-.55,z:.5,sx:1.45,sz:1.1,sy:.12},{x:.7,z:-.35,sx:1.5,sz:1.15,sy:.11}];for(const x of c){const A=new Re(J_(x.sx,x.sz,x.sy),o);A.position.set(x.x,i(x.x,x.z)+.005,x.z),A.name="tree-snow-mound",t.add(A)}const l={cranberry:new un({map:Xr("#6e2230","#d6ad69",3,"dots"),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,sheen:.35,sheenColor:new ve("#b86a70"),bumpMap:null,bumpScale:.012}),cream:new un({map:Xr("#cdbb9f","#b48b4f",7,"stripes"),roughness:.7,metalness:0,clearcoat:.03,sheen:.22,sheenColor:new ve("#efe3cd"),bumpScale:.014}),pine:new un({map:Xr("#1d3c31","#c5a264",13,"snowflakes"),roughness:.6,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new ve("#6c9a7d"),bumpScale:.012}),plum:new un({map:Xr("#432d3e","#c7a66a",19,"dots"),roughness:.58,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new ve("#9b7894"),bumpScale:.012})};for(const x of Object.values(l))x.bumpMap=x.map;const h=new un({color:"#c9a25c",roughness:.42,metalness:.26,clearcoat:.16,clearcoatRoughness:.3,sheen:.6,sheenColor:new ve("#ffe2a4")}),u=new un({color:"#7c2638",roughness:.38,metalness:.08,clearcoat:.2,sheen:.9,sheenColor:new ve("#d98c9a")});for(const x of[h,u])x.side=xt;const d=new un({color:"#d9c7a9",roughness:.42,metalness:.06,clearcoat:.16,sheen:.75,sheenColor:new ve("#fff4de"),side:xt}),f=Y_();for(const x of[h,u,d])x.roughnessMap=f,x.bumpMap=f,x.bumpScale=.004;const g=new It;g.name="presents";const v=[{x:-3.72,z:1.35,w:1.06,h:.7,d:.88,rotation:.2,paper:l.cranberry,ribbon:h},{x:-3.58,z:1.36,w:.58,h:.42,d:.52,rotation:-.12,baseY:.7,paper:l.cream,ribbon:u},{x:-2.86,z:2.05,w:.62,h:.5,d:.58,rotation:-.38,paper:l.pine,ribbon:d},{x:-4.22,z:.78,w:.56,h:.46,d:.58,rotation:.48,paper:l.cream,ribbon:h},{x:3.08,z:1.6,w:1.18,h:.82,d:.96,rotation:-.14,paper:l.pine,ribbon:h},{x:4,z:.82,w:.66,h:.54,d:.62,rotation:.36,paper:l.cranberry,ribbon:d},{x:2.18,z:2.35,w:.76,h:.58,d:.68,rotation:.1,paper:l.cream,ribbon:u},{x:4.26,z:1.75,w:.48,h:.42,d:.48,rotation:-.24,paper:l.plum,ribbon:h}];for(const x of v)g.add(Z_({...x,baseY:i(x.x,x.z)+(x.baseY||0)-.012,shadowTexture:n,low:e}));Vu(g,{name:"v8-gift-merged"}),t.add(g);const p=new Re(new Ot(9.4,9.4),new Lt({map:n,transparent:!0,opacity:.42,depthWrite:!1}));p.name="tree-contact-shadow",p.rotation.x=-Math.PI/2,p.position.y=i(0,0)+.012,p.renderOrder=-1,t.add(p);const m=new Set,S=new Set,b=new Set([n,s,a]);return t.traverse(x=>{x.geometry&&m.add(x.geometry);const A=Array.isArray(x.material)?x.material:[x.material];for(const E of A)E&&(S.add(E),E.map&&b.add(E.map))}),{group:t,gifts:g,setViewport(x,A=1){const E=x<780&&A>x*1.2;g.scale.setScalar(E?.86:1.06),g.position.set(E?.1:0,0,E?.2:0),p.scale.setScalar(E?.86:1)},update(x,A){for(const E of r)E.sprite.position.x=E.baseX+Math.sin(A*.015+E.phase)*.9,E.sprite.position.z=E.baseZ+Math.cos(A*.012+E.phase)*.5,E.sprite.material.opacity=E.baseOpacity*(.8+.2*Math.sin(A*.05+E.phase))},dispose(){for(const x of m)x.dispose();for(const x of S)x.dispose();for(const x of b)x.dispose()}}}const j_=[[-2.35,-3.15],[-3.3,-4.5],[-4.6,-5.9],[-6.1,-7.4],[-7.6,-9.4],[-9.1,-11.4],[-10.4,-13.2],[-11.25,-14.55],[-11.6,-15.35]];function eM(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8c8880",t.fillRect(0,0,i,i);let n=7717;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=.4+s()*1.8,h=s();t.fillStyle=h>.5?`rgba(255,255,255,${.03+s()*.09})`:`rgba(24,24,22,${.03+s()*.1})`,t.beginPath(),t.arc(o,c,l,0,Math.PI*2),t.fill()}for(let a=0;a<14;a+=1){let o=s()*i,c=s()*i;t.strokeStyle=`rgba(28,27,25,${.12+s()*.16})`,t.lineWidth=.6+s(),t.beginPath(),t.moveTo(o,c);for(let l=0;l<4;l+=1)o+=(s()-.5)*18,c+=(s()-.5)*18,t.lineTo(o,c);t.stroke()}const r=new Ft(e);return r.colorSpace=pt,r.wrapS=zt,r.wrapT=zt,r.repeat.set(1.4,1.4),r.anisotropy=4,r}function tM(){const i=new bt(1,1.04,1,7,1,!1),e=i.attributes.position;for(let t=0;t<e.count;t+=1){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(Math.hypot(n,r)<1e-5)continue;const o=Math.atan2(r,n),c=1+Math.sin(o*3+.8)*.055+Math.sin(o*5-1.7)*.035+(s>0?Math.sin(n*6.2+r*4.1)*.03:0);e.setX(t,n*c),e.setZ(t,r*c),s>0&&e.setY(t,s+Math.sin(o*4+.4)*.04)}return i.computeVertexNormals(),i}function nM({sampleHeight:i,mobile:e=!1}={}){const t=new It;t.name="v92-stone-path";const n=j_.map(([I,k])=>new T(I,0,k)),s=new Qs(n,!1,"catmullrom",.35),r=s.getLength(),a=e?21:28,o=tM(),c=eM(),l=new Qe({color:"#cfcbc3",map:c,bumpMap:c,bumpScale:.014,roughness:.93,metalness:.02,envMapIntensity:.14}),h=new kt(o,l,a);h.name="v92-path-slabs",h.receiveShadow=!0;const u=new Pt(1,7,5),d=new Qe({color:"#d5e2de",roughness:.92,metalness:0,envMapIntensity:.18}),f=a*2,g=new kt(u,d,f);g.name="v92-path-snow-edges",g.receiveShadow=!0;const v=new Rt,p=new ve;let m=0;const S=1/Math.max(1,a-1),b=e?.045:.04;for(let I=0;I<a;I+=1){const k=vn.clamp(I*S+.015,0,.995),q=s.getPoint(k),P=s.getTangent(k).setY(0).normalize(),z=Math.atan2(P.x,P.z),D=I>=a-3?(I-(a-4))*b:0,U=(e?.43:.46)*(.9+I*37%11/55),G=U*(.8+I*17%7/30),w=.1;v.position.set(q.x+(I%2?.03:-.026),i(q.x,q.z)-.012+D,q.z+(I%3?.014:-.022)),v.rotation.set(Math.sin(I*1.7)*.012,z+(I*23%9-4)*.04,(I*13%7-3)*.009),v.scale.set(U,w,G),v.updateMatrix(),h.setMatrixAt(I,v.matrix),p.setHSL(.085+I*31%13/1500,.012,.43+I*19%9/240),h.setColorAt(I,p);const O=new T(-P.z,0,P.x);for(let B=0;B<2;B+=1){const j=B===0?-1:1,re=q.x+O.x*j*U*.68+P.x*.02,X=q.z+O.z*j*U*.68+P.z*.02,oe=U*.3;v.position.set(re,i(re,X)+.002+D*.5,X),v.rotation.set(0,z+B*.9,0),v.scale.set(oe,.012,oe*.86),v.updateMatrix(),g.setMatrixAt(m,v.matrix),m+=1}}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),g.instanceMatrix.needsUpdate=!0,t.add(h,g);const x=[],A=[],E=[],M=e?34:56;for(let I=0;I<=M;I+=1){const k=I/M,q=s.getPoint(k),P=s.getTangent(k).setY(0).normalize(),z=new T(-P.z,0,P.x);for(const D of[-1,1]){const U=q.x+z.x*.62*D,G=q.z+z.z*.62*D;x.push(U,i(U,G)+.006,G),A.push(D<0?0:1,k*6)}if(I<M){const D=I*2;E.push(D,D+1,D+2,D+1,D+3,D+2)}}const y=new ft;y.setAttribute("position",new Ze(x,3)),y.setAttribute("uv",new Ze(A,2)),y.setIndex(E),y.computeVertexNormals();const N=new Qe({color:"#aebbbb",transparent:!0,opacity:.1,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),L=new Re(y,N);return L.name="v92-path-worn-snow",L.renderOrder=1,t.add(L),{group:t,curve:s,length:r,dispose(){o.dispose(),c.dispose(),l.dispose(),u.dispose(),d.dispose(),y.dispose(),N.dispose()}}}function Wu(){const i=new Ot(1,1,1,1);i.translate(0,.5,0);const e=i.clone();e.rotateY(Math.PI/2);const t=Kn([i,e],!1);return i.dispose(),e.dispose(),t}function Bs({sampleHeight:i,texture:e,radius:t,count:n,minHeight:s,maxHeight:r,color:a,seed:o,jitter:c=3}){const l=Bt(o),h=new kt(Wu(),new Lt({map:e,alphaTest:.26,transparent:!1,side:xt,depthWrite:!0,fog:!0,color:"#ffffff"}),n);h.name=`v5-photo-forest-${t}`;const u=new Rt,d=new ve;for(let f=0;f<n;f+=1){const g=Math.PI*2/n,v=f/n*Math.PI*2+l.range(-.52,.52)*g,p=Math.sin(v*3+o*.73)*2.6+Math.sin(v*7+o*1.9)*1,m=t+p+l.range(-c,c),S=Math.cos(v)*m,b=Math.sin(v)*m,x=l.next()<.035?.001:l.range(s,r),A=x*l.range(.56,.7);u.position.set(S,i(S,b)-.16,b),u.rotation.set(0,v+l.range(-.12,.12),0),u.scale.set(A*(l.next()<.34?-1:1),x,A),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.set(a).offsetHSL(l.range(-.012,.012),l.range(-.04,.04),l.range(-.035,.035)),h.setColorAt(f,d)}return h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}function Lh({sampleHeight:i,texture:e,specs:t}){const n=new kt(Wu(),new Lt({map:e,alphaTest:.28,transparent:!1,side:xt,depthWrite:!0,fog:!0,color:"#748b93"}),t.length);n.name="v5-photo-midground";const s=new Rt,r=new ve;return t.forEach((a,o)=>{const c=a.h*.66;s.position.set(a.x,i(a.x,a.z)-.08,a.z),s.rotation.set(0,a.seed*1.71%(Math.PI*2),0),s.scale.set(c,a.h,c),s.updateMatrix(),n.setMatrixAt(o,s.matrix),r.setHSL(.36,.04,.72+o%3*.032),n.setColorAt(o,r)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n}function jr({width:i=2048,height:e=512,treeCount:t=90,seed:n=1,color:s="#1b383b",snow:r="#9fb6b8",minHeight:a=.32,maxHeight:o=.8,blur:c=1.1}={}){const l=document.createElement("canvas");l.width=i,l.height=e;const h=l.getContext("2d"),u=Bt(n),d=(p,m,S,b)=>{h.fillStyle=s,h.fillRect(p-Math.max(1,b*.014),m-S*.86,Math.max(1,b*.028),S*.86);const x=24,A=u.range(0,6.28);for(let E=0;E<x;E+=1){const M=E/x,y=m-S*(.09+M*.88),N=Math.pow(1-M,.8),L=Math.max(1,b*.5*N*(.84+.2*Math.sin(M*19+A))),I=S*(.014+.012*Math.pow(1-M,2));for(const k of[-1,1])h.beginPath(),h.moveTo(p,y+S*.006),h.lineTo(p+k*L*.62,y-S*.005),h.lineTo(p+k*L,y+I),h.lineTo(p+k*L*.7,y+I*1.55),h.lineTo(p,y+S*.002),h.closePath(),h.fill(),h.strokeStyle=r,h.globalAlpha=.09+.1*Math.pow(1-M,1.4),h.lineWidth=Math.max(.7,S*.0018),h.beginPath(),h.moveTo(p+k*L*.34,y+I*.5),h.lineTo(p+k*L*.94,y+I*1.15),h.stroke(),h.globalAlpha=1}h.globalAlpha*=.75,h.beginPath(),h.moveTo(p-b*.13,m-S*.06),h.lineTo(p,m-S*.97),h.lineTo(p+b*.13,m-S*.06),h.closePath(),h.fill(),h.globalAlpha/=.75},f=(i-40)/t;for(let p=0;p<t;p+=1){const m=20+p*f+u.range(-f*.45,f*.45),S=e*u.range(a,o),b=e*u.range(.95,1.02),x=S*u.range(.1,.17);d(m,b,S,x),m<i*.14&&d(m+i,b,S,x),m>i*.86&&d(m-i,b,S,x)}let g=l;if(c>0){const p=document.createElement("canvas");p.width=i,p.height=e;const m=p.getContext("2d");m.filter=`blur(${c}px)`,m.drawImage(l,0,0),g=p}const v=new Ft(g);return v.colorSpace=pt,v.wrapS=zt,v.wrapT=dn,v.anisotropy=4,v}function Ih(){return new Qe({color:"#dbe6e5",roughness:.9,metalness:0,envMapIntensity:.2})}function it(i,e,t,n,s,r,a,o=0,c=0,l=0){const h=new Re(new Fn(i,e,t),n);return h.position.set(s,r,a),h.rotation.set(o,c,l),h}function iM(i,e){const t=new Fn(7.2,.28,3.38,40,1,18),n=t.attributes.position;for(let l=0;l<n.count;l+=1){const h=n.getX(l),u=n.getY(l),d=n.getZ(l);if(u>0){const f=.015+Math.sin(h*1.7+d*2.3)*.052+Math.sin(h*4.6-d*3.1+1.7)*.03+Math.sin(d*9.4+h*.7)*.014;n.setY(l,.14+f)}Math.abs(h)>3.55&&n.setX(l,h+Math.sign(h)*Math.sin(d*3.1)*.025)}t.computeVertexNormals(),t.rotateX(i*.61),t.translate(0,4.3,i*1.25);const s=new Re(t,e);s.name=`v5-roof-snow-${i}`;const r=new It;r.name=`v5-roof-snow-group-${i}`,r.add(s);const a=[];for(let l=0;l<19;l+=1){const u=-3.35+l/18*6.7+(l*17%7-3)*.016,d=.26+l*13%7*.024,f=new Pt(1,10,7);f.scale(d*1.48,.065+l%4*.01,.16+l%5*.011),f.translate(u,3.4+l%4*.008,i*(2.86+l%3*.016)),a.push(f)}for(let l=0;l<13;l+=1){const h=-3.2+l/12*6.4,u=new Pt(1,10,7),d=.28+l*7%5*.022;u.scale(d*1.35,.1,.22),u.translate(h,4.8+l%2*.006,(l%3-1)*.04),a.push(u)}const o=Kn(a,!1);a.forEach(l=>l.dispose());const c=new Re(o,e);return c.name=`v5-roof-snow-lumps-${i}`,r.add(c),r}function sM(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);for(let s=0;s<7;s+=1){const r=i*(.36+Math.random()*.28),a=i*(.36+Math.random()*.28),o=i*(.16+Math.random()*.22),c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(214,224,220,0.20)"),c.addColorStop(.55,"rgba(190,204,203,0.10)"),c.addColorStop(1,"rgba(180,195,195,0)"),t.fillStyle=c,t.fillRect(0,0,i,i)}const n=new Ft(e);return n.colorSpace=pt,n.needsUpdate=!0,n}function rM(i=1024){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=Bt(811),s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#936648"),s.addColorStop(.28,"#7a5138"),s.addColorStop(.62,"#5c3d2b"),s.addColorStop(1,"#3f2a1f"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<150;a+=1){const o=n.range(0,i),c=n.range(1,7),l=n.range(.018,.13);t.strokeStyle=n.next()>.5?`rgba(14,7,4,${l})`:`rgba(214,164,116,${l*.5})`,t.lineWidth=n.range(.5,2.4),t.beginPath();for(let h=-20;h<=i+20;h+=12){const u=o+Math.sin(h*.019+a*.7)*c+Math.sin(h*.063+a*2.7)*c*.32;h<0?t.moveTo(h,u):t.lineTo(h,u)}t.stroke()}for(let a=0;a<46;a+=1){const o=n.range(20,i-20),c=n.range(20,i-20),l=n.range(8,34);t.strokeStyle=`rgba(12,6,4,${n.range(.08,.2)})`,t.lineWidth=n.range(.5,1.4),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(o+n.range(-3,3),c+l*.5,o+n.range(-5,5),c+l),t.stroke()}for(let a=0;a<11;a+=1){const o=n.range(60,i-60),c=n.range(60,i-60),l=n.range(5,13);t.fillStyle="rgba(31,17,10,0.34)",t.beginPath(),t.ellipse(o,c,l,l*.5,n.range(-.3,.3),0,Math.PI*2),t.fill();for(let h=1;h<=3;h+=1)t.strokeStyle=`rgba(18,9,5,${.2-h*.04})`,t.lineWidth=1.1,t.beginPath(),t.ellipse(o,c,l*(h+.9),l*(h+.9)*.52,0,0,Math.PI*2),t.stroke();for(let h=0;h<5;h+=1){const u=n.range(0,Math.PI*2),d=n.range(l*3,l*6);t.strokeStyle="rgba(20,10,6,0.13)",t.lineWidth=.9,t.beginPath(),t.moveTo(o+Math.cos(u)*l,c+Math.sin(u)*l*.5),t.lineTo(o+Math.cos(u)*d,c+Math.sin(u)*d*.45),t.stroke()}}for(let a=0;a<3;a+=1){const o=i*(.18+a*.31)+n.range(-16,16);t.strokeStyle="rgba(10,5,3,0.38)",t.lineWidth=2.4,t.beginPath(),t.moveTo(o,0),t.lineTo(o+n.range(-4,4),i),t.stroke(),t.strokeStyle="rgba(206,158,112,0.1)",t.lineWidth=1.2,t.beginPath(),t.moveTo(o+3,0),t.lineTo(o+3+n.range(-4,4),i),t.stroke()}const r=new Ft(e);return r.colorSpace=pt,r.wrapS=zt,r.wrapT=zt,r.repeat.set(3,1),r.anisotropy=8,r}function aM(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8b8b8b",t.fillRect(0,0,i,i);const n=Bt(4921);for(let r=0;r<2600;r+=1){const a=n.range(0,i),o=n.range(0,i),c=n.range(.4,2.2),l=n.range(.3,1);t.fillStyle=`rgba(255,255,255,${.08+l*.18})`,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill(),t.fillStyle="rgba(0,0,0,0.07)",t.beginPath(),t.arc(a+c*.8,o+c*.6,c*.65,0,Math.PI*2),t.fill()}const s=new Ft(e);return s.wrapS=zt,s.wrapT=zt,s.repeat.set(5,3),s}function oM(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8b4a24"),n.addColorStop(.28,"#d98a42"),n.addColorStop(.62,"#ffd18a"),n.addColorStop(.84,"#ffb466"),n.addColorStop(1,"#7d3a22"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=t.createRadialGradient(i*.62,i*.61,2,i*.62,i*.61,i*.36);s.addColorStop(0,"rgba(255,252,226,0.98)"),s.addColorStop(.18,"rgba(255,230,168,0.7)"),s.addColorStop(.55,"rgba(255,180,94,0.18)"),s.addColorStop(1,"rgba(255,150,70,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);for(const c of[0,1]){const l=c===0?0:i,h=c===0?1:-1,u=t.createLinearGradient(l,0,l+h*i*.3,0);u.addColorStop(0,"rgba(55,20,22,0.94)"),u.addColorStop(.55,"rgba(91,33,31,0.82)"),u.addColorStop(.82,"rgba(126,53,40,0.55)"),u.addColorStop(1,"rgba(126,53,40,0)"),t.fillStyle=u,t.beginPath(),t.moveTo(l,0),t.lineTo(l+h*i*(.22+Math.sin(2.7)*.015),0);for(let d=0;d<=i;d+=16){const f=Math.sin(d*.06+c*1.4)*i*.012;t.lineTo(l+h*(i*.2+f),d)}t.lineTo(l,i),t.closePath(),t.fill();for(let d=0;d<4;d+=1){t.strokeStyle=`rgba(28,10,11,${.16+d*.03})`,t.lineWidth=i*.012,t.beginPath();const f=l+h*i*(.035+d*.045);t.moveTo(f,0);for(let g=0;g<=i;g+=18)t.lineTo(f+Math.sin(g*.05+d)*i*.008,g);t.stroke()}}t.fillStyle="rgba(68,29,18,0.55)",t.fillRect(i*.32,i*.74,i*.34,i*.035),t.fillStyle="rgba(64,27,18,0.72)",t.beginPath(),t.moveTo(i*.58,i*.52),t.lineTo(i*.7,i*.52),t.lineTo(i*.74,i*.7),t.lineTo(i*.54,i*.7),t.closePath(),t.fill(),t.fillRect(i*.63,i*.7,i*.025,i*.06);const r=t.createLinearGradient(0,i*.8,0,i);r.addColorStop(0,"rgba(38,14,10,0)"),r.addColorStop(1,"rgba(38,14,10,0.7)"),t.fillStyle=r,t.fillRect(0,i*.8,i,i*.2);const a=t.createLinearGradient(0,0,0,i*.2);a.addColorStop(0,"rgba(255,245,208,0.5)"),a.addColorStop(1,"rgba(255,245,208,0)"),t.fillStyle=a,t.fillRect(0,0,i,i*.2);const o=new Ft(e);return o.colorSpace=pt,o.anisotropy=4,o}function lM(i,{mobile:e=!1}={}){const t=[],n=(P,z,D)=>{for(let U=0;U<D;U+=1){const G=D===1?0:U/(D-1);t.push([P[0]+(z[0]-P[0])*G,P[1]+(z[1]-P[1])*G+Math.sin(G*Math.PI)*.055,P[2]+(z[2]-P[2])*G])}},s=e?14:20,r=e?8:12;n([-3.3,3.18,3.12],[3.3,3.18,3.12],s),n([-3.3,3.18,-3.05],[3.3,3.18,-3.05],s),n([3.58,3.18,-2.9],[3.58,3.18,2.9],r),n([-3.58,3.18,-2.9],[-3.58,3.18,2.9],r);const a=new Pt(.024,6,4),o=new Lt({color:"#ffe5bd",toneMapped:!1}),c=new kt(a,o,t.length);c.name="v92-cabin-roof-lights";const l=new Rt;t.forEach(([P,z,D],U)=>{l.position.set(P,z,D);const G=.9+U*13%7/50;l.scale.set(G,G,G),l.updateMatrix(),c.setMatrixAt(U,l.matrix)}),c.instanceMatrix.needsUpdate=!0,i.add(c);const h=new En(new Sn({map:On(256),color:"#ffb46a",transparent:!0,opacity:.055,depthWrite:!1,blending:Et,toneMapped:!1}));h.position.set(0,3.06,3.14),h.scale.set(6.6,1,1),i.add(h);const u=new Qe({color:"#24432c",roughness:.88,metalness:0}),d=new Fi(.078,.26,6,1),f=[],g=(P,z,D,U=0,G=1)=>{f.push({x:P,y:z,z:D,rz:U,scale:G})},v=e?7:10;for(let P=0;P<v;P+=1){const z=(P+.5)/v;g(-.67+(P%2?.028:-.01),.5+z*1.9,2.79,-.32+P%3*.12,.9+P%2*.18),g(.67-(P%2?.028:-.01),.5+z*1.9,2.79,.32-P%3*.12,.9+P%2*.18)}const p=e?5:8;for(let P=0;P<p;P+=1){const z=(P+.5)/p;g(-.72+z*1.44,2.52,2.79,Math.PI/2+(P%2?.35:-.35),.85+P%2*.2)}const m=new kt(d,u,f.length);m.name="v92-cabin-garland",f.forEach((P,z)=>{l.position.set(P.x,P.y,P.z),l.rotation.set(Math.PI+.22,z%5*.3,P.rz),l.scale.set(P.scale,P.scale,P.scale),l.updateMatrix(),m.setMatrixAt(z,l.matrix)}),m.instanceMatrix.needsUpdate=!0,i.add(m);const S=new Qe({color:"#5a3c26",roughness:.9}),b=new Qe({color:"#97262c",roughness:.5}),x=new Qe({color:"#c9a45c",roughness:.32,metalness:.62,emissive:"#2e1f0c",emissiveIntensity:.12}),A=new Pt(.048,6,5);for(let P=0;P<(e?4:7);P+=1){const z=P%2===0?-1:1,D=new Re(A,S);D.position.set(z*.67,.75+P/7*1.5,2.84),D.scale.set(.75,1.35,.75),D.rotation.z=z*.25,i.add(D)}const E=new Pt(.03,6,5);for(let P=0;P<(e?6:10);P+=1){const z=P%2===0?-1:1,D=new Re(E,b);D.position.set(z*(.6+P%3*.035),.6+P*7%17/17*1.8,2.86),i.add(D)}const M=(P,z,D,U=1)=>{const G=it(.14*U,.062*U,.022*U,x,P-.064*U,z,D,0,0,.55),w=it(.14*U,.062*U,.022*U,x,P+.064*U,z,D,0,0,-.55),O=it(.048*U,.048*U,.028*U,x,P,z,D+.006);i.add(G,w,O)};M(0,2.55,2.82,1.15),M(-.67,1.58,2.86,.8),M(.67,1.58,2.86,.8);const y=new Pt(.052,5,4);for(let P=0;P<16;P+=1){const z=P/16*Math.PI*2,D=new Re(y,u);D.position.set(Math.cos(z)*.245,1.78+Math.sin(z)*.245,2.845),D.scale.set(1.25+P%3*.16,.7,.55),D.rotation.z=z+.35,i.add(D)}M(0,1.52,2.88,.9);const N=new Qe({color:"#6d4a3a",roughness:.82}),L=new Re(new bt(.12,.09,.15,10),N);L.position.set(1.18,.63,3.34),i.add(L);const I=new Re(new bt(.022,.03,.16,6),S);I.position.set(1.18,.79,3.34),i.add(I);const k=new Fi(.17,.2,7,1);for(let P=0;P<3;P+=1){const z=new Re(k,u);z.position.set(1.18,.87+P*.13,3.34),z.scale.setScalar(1-P*.18),i.add(z)}const q=new Re(new Pt(.026,6,5),new Lt({color:"#ffe0a0",toneMapped:!1}));q.position.set(1.18,1.2,3.34),i.add(q);for(let P=0;P<5;P+=1){const z=P/5*Math.PI*2,D=new Re(new Pt(.014,5,4),new Lt({color:"#ffe4b4",toneMapped:!1}));D.position.set(1.18+Math.cos(z)*(.13-P*.016),.86+P%3*.12,3.34+Math.sin(z)*(.13-P*.016)),i.add(D)}for(const P of[-1.75,1.75]){const z=new Re(new bt(.032,.036,.14,8),new Qe({color:"#efe2c8",roughness:.7}));z.position.set(P+.42,1.3,2.88),i.add(z);const D=new En(new Sn({map:On(64),color:"#ffc070",transparent:!0,opacity:.55,depthWrite:!1,blending:Et,toneMapped:!1}));D.position.set(P+.42,1.4,2.9),D.scale.set(.11,.16,1),i.add(D)}i.userData.christmas={roofLights:t.length,garlandSprays:f.length,hasWreath:!0,hasPorchTree:!0,hasCandles:!0}}function cM({x:i,z:e,sampleHeight:t,mobile:n=!1}){const s=new It;s.name="v5-cabin";const r=t(i,e)-.01;s.position.set(i,r,e),s.rotation.y=.18;const a=new Re(new Tl(1,36),new Lt({map:Ul(256),color:"#020708",transparent:!0,opacity:.28,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.025,.15),a.scale.set(4.7,3.5,1),s.add(a);const o=rM();o.rotation=Math.PI/2,o.center.set(.5,.5);const c=new Qe({color:"#c2ab93",map:o,bumpMap:o,bumpScale:.024,roughness:.9,metalness:0,emissive:"#1d1109",emissiveIntensity:.1,envMapIntensity:.22}),l=new Qe({color:"#8f7460",map:o,bumpMap:o,bumpScale:.022,roughness:.92}),h=new Qe({color:"#6d6962",roughness:.94}),u=Ih(),d=Ih();d.color.set("#b9cfd0"),d.roughness=.84,d.envMapIntensity=.2,d.bumpMap=aM(),d.bumpScale=.075;const f=new Qe({color:"#3c312c",roughness:.86,metalness:.04}),g=oM(),v=new Qe({color:"#d9b08a",map:g,emissive:"#ffb15e",emissiveMap:g,emissiveIntensity:.52,roughness:.22,metalness:.04,toneMapped:!0});s.add(it(6.4,.42,5.2,h,0,.21,0));const p=[];for(let D=0;D<14;D+=1){const U=.43+D*.202;for(const G of[-1,1]){const w=new bt(.155,.155,6,14,1);w.rotateZ(Math.PI/2),w.translate(0,U,G*2.58),p.push(w)}for(const G of[-1,1]){const w=new bt(.155,.155,5.1,14,1);w.rotateX(Math.PI/2),w.translate(G*2.98,U,0),p.push(w)}}const m=Kn(p,!1);p.forEach(D=>D.dispose()),s.add(new Re(m,c));for(const D of[-1,1])for(const U of[-1,1])s.add(it(.22,3.12,.22,l,D*3,1.92,U*2.6));for(const D of[-1,1])s.add(it(.16,3.06,.18,l,D*3.04,1.9,2.63)),s.add(it(.18,3.06,.16,l,D*3.04,1.9,-2.63));for(const D of[-1,1]){const U=new qn;U.moveTo(-2.56,2.9),U.lineTo(2.56,2.9),U.lineTo(0,4.28);const G=new ci(U,{depth:.12,bevelEnabled:!1}),w=G.attributes.uv;for(let B=0;B<w.count;B+=1)w.setXY(B,w.getX(B)*.16,w.getY(B)*.16);G.rotateY(Math.PI/2),G.translate(D===1?2.49:-2.61,0,0);const O=new Re(G,c);O.name=`v92-gable-${D}`,s.add(O);for(let B=0;B<7;B+=1){const j=2.99+B*.26,re=2.56*(1-(j-2.9)/1.38)-.04;re<=.04||s.add(it(.02,.018,re*2,l,D*2.605,j,0))}}for(const D of[-1,1]){const w=D*2.72;s.add(it(.1,.36,.44,l,w,3.55,0));const O=it(.06,.26,.32,v,D*2.78,3.55,0);s.add(O),s.add(it(.08,.26,.04,l,D*2.81,3.55,0)),s.add(it(.08,.04,.32,l,D*2.81,3.55,0)),s.add(it(.07,.04,.38,l,D*2.82,3.55+.2,0)),s.add(it(.07,.04,.38,l,D*2.82,3.55-.2,0)),s.add(it(.07,.4,.04,l,D*2.82,3.55,0-.19)),s.add(it(.07,.4,.04,l,D*2.82,3.55,0+.19))}for(const D of[-1,1]){const U=it(7.1,.22,3.4,f,0,4.12,D*1.24,D*.61,0,0);s.add(U),s.add(iM(D,d))}const S=new Re(new bt(.15,.19,7.55,9),d);S.rotation.z=Math.PI/2,S.position.set(0,4.8,0),s.add(S);for(const D of[-1,1]){const U=new Re(new bt(.14,.19,7.15,8),d);U.rotation.z=Math.PI/2,U.position.set(0,3.38,D*2.87),s.add(U)}const b=[];for(const D of[-1,1])for(let U=0;U<9;U+=1){const G=.1+U*7%6*.055+U%2*.035,w=new Fi(.024+U%3*.009,G,5,1);w.rotateX(Math.PI),w.translate(-3.05+U*.76+U*5%3*.035,3.24-G*.5,D*2.88),b.push(w)}const x=Kn(b,!1);b.forEach(D=>D.dispose()),s.add(new Re(x,new Qe({color:"#bed8df",roughness:.22,metalness:.04,transparent:!0,opacity:.82,emissive:"#1d3941",emissiveIntensity:.35})));const A=new Qe({color:"#7d5338",map:o,bumpMap:o,bumpScale:.02,roughness:.84});s.add(it(1.02,1.9,.16,A,0,1.4,2.7)),s.add(it(.07,2.02,.2,l,-.56,1.4,2.72)),s.add(it(.07,2.02,.2,l,.56,1.4,2.72)),s.add(it(1.22,.09,.2,l,0,2.43,2.72)),s.add(it(.1,.1,.1,new Qe({color:"#c9a45c",metalness:1,roughness:.3}),.38,1.35,2.8));for(const D of[-.31,0,.31])s.add(it(.018,1.72,.035,l,D,1.4,2.79));s.add(it(2,.14,1.25,f,0,2.86,3.15,.08,0,0)),s.add(it(1.78,.1,1.04,u,0,2.96,3.14,.06,0,0));const E=[[-.84,2.99,3.62,.2,.045,.09],[-.28,2.985,3.63,.28,.04,.11],[.4,2.995,3.62,.24,.045,.09],[.82,2.99,3.6,.16,.035,.08],[-.86,2.99,3.1,.1,.035,.22],[.86,2.99,3.1,.1,.035,.22]],M=new Pt(1,7,5);for(const[D,U,G,w,O,B]of E){const j=new Re(M,u);j.position.set(D,U,G),j.scale.set(w,O,B),s.add(j)}const y=new Re(new bt(.09,.13,2.14,9),u);y.rotation.z=Math.PI/2,y.position.set(0,2.93,3.79),s.add(y);for(const D of[-.82,.82])s.add(it(.11,1.45,.11,l,D,2.18,3.58)),s.add(it(.2,.12,.2,h,D,1.47,3.58));s.add(it(1.5,.12,.65,l,0,.48,3.05)),s.add(it(1.75,.12,.72,u,0,.56,3.12));const N=new Qe({color:"#1f4a2f",roughness:.86,metalness:0}),L=new Re(new ai(.24,.05,7,22),N);L.position.set(0,1.78,2.83),s.add(L);const I=new Qe({color:"#9d2f34",roughness:.55,metalness:.05});for(let D=0;D<5;D+=1){const U=D*1.26+.3,G=new Re(new Pt(.032,6,5),I);G.position.set(Math.cos(U)*.24,1.78+Math.sin(U)*.24,2.87),s.add(G)}s.add(it(.16,.05,.05,I,0,2.05,2.87,0,0,.35));for(const D of[-1.75,1.75]){const U=new En(new Sn({map:On(128),color:"#ffad61",transparent:!0,opacity:.24,depthWrite:!1,blending:Et}));U.position.set(D,1.76,2.9),U.scale.set(2.1,1.5,1),s.add(U)}for(const D of[-1.75,1.75]){s.add(it(1.15,1.05,.12,l,D,1.75,2.68));const U=it(.92,.82,.06,v,D,1.75,2.75);s.add(U),s.add(it(.06,.82,.08,l,D,1.75,2.79)),s.add(it(.92,.06,.08,l,D,1.75,2.79)),s.add(it(1.3,.13,.3,u,D,1.19,2.76)),s.add(it(1.06,.06,.18,l,D,2.29,2.78)),s.add(it(1.06,.05,.16,l,D,1.25,2.78)),s.add(it(.09,.92,.18,l,D-.49,1.75,2.78)),s.add(it(.09,.92,.18,l,D+.49,1.75,2.78))}s.add(it(.62,2.2,.62,h,-1.72,4.85,-1.55)),s.add(it(.78,.16,.78,u,-1.72,5.98,-1.55));const k=sM(128),q=new Sn({map:k,color:"#c4d1ce",transparent:!0,opacity:.055,depthWrite:!1,blending:bi}),P=[];for(let D=0;D<4;D+=1){const U=new En(q.clone());U.position.set(-1.72,6.05,-1.55),U.scale.set(.8,.9,1),U.userData.phase=D*.23,U.userData.drift=(D-1.5)*.06,s.add(U),P.push(U)}const z=new En(new Sn({map:On(128),color:"#ff9c4c",transparent:!0,opacity:.06,depthWrite:!1,blending:Et}));if(z.position.set(0,2,3.15),z.scale.set(1.7,1.4,1),s.add(z),s.userData.glow=z,s.userData.warmMat=v,s.userData.smoke=P,!n){const D=new an("#ffd0a2",2.6,11,1.95);D.name="v8-cabin-fill",D.position.set(1.2,3.25,6.1),s.add(D)}return lM(s,{mobile:n}),Vu(s,{name:"v8-cabin-merged"}),{group:s,dispose(){s.traverse(D=>{D.geometry&&D.geometry.dispose(),D.material&&(D.material.map&&D.material.map.dispose(),D.material.dispose())})}}}function oo({x:i,z:e,scale:t=1,sampleHeight:n,mobile:s=!1}){const r=new It;r.name="v92-lantern";const a=n(i,e);r.position.set(i,a,e);const o=new Qe({color:"#241f1b",roughness:.42,metalness:.64,envMapIntensity:.3}),c=new Qe({color:"#352b23",roughness:.6,metalness:.4}),l=new Qe({color:"#b08a4e",roughness:.34,metalness:.86,envMapIntensity:.42}),h=new un({color:"#3d2716",emissive:new ve("#ff8f3c"),emissiveIntensity:.42,roughness:.16,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:xt,toneMapped:!0}),u=new Lt({color:"#ffbf78",toneMapped:!0}),d=new Re(new bt(.15*t,.21*t,.16*t,10),o);d.position.y=.08*t,r.add(d);const f=new Re(new bt(.115*t,.15*t,.05*t,10),l);f.position.y=.185*t,r.add(f);const g=new Re(new bt(.055*t,.07*t,.98*t,9),o);g.position.y=.7*t,r.add(g);const v=new Re(new bt(.042*t,.052*t,.94*t,9),o);v.position.y=1.66*t,r.add(v);for(const[z,D]of[[.42,.062],[1.2,.056],[2.14,.05]]){const U=new Re(new ai(D*t,.012*t,6,14),l);U.rotation.x=Math.PI/2,U.position.y=z*t,r.add(U)}const p=new Re(new bt(.2*t,.235*t,.035*t,4),o);p.rotation.y=Math.PI/4,p.position.y=2.19*t,r.add(p);const m=new Re(new ai(.2*t,.014*t,5,4),l);m.rotation.x=Math.PI/2,m.rotation.z=Math.PI/4,m.position.y=2.215*t,r.add(m);const S=new Re(new bt(.185*t,.238*t,.44*t,4,1,!0),h);S.rotation.y=Math.PI/4,S.position.y=2.44*t,S.name="v92-lantern-glass",r.add(S);const b=new Re(new Pt(.042*t,8,6),u);b.position.y=2.4*t,r.add(b);const x=new Re(new bt(.012*t,.012*t,.12*t,6),l);x.position.y=2.29*t,r.add(x);for(const z of[-1,1])for(const D of[-1,1]){const U=it(.028*t,.46*t,.028*t,o,z*.168*t,2.44*t,D*.168*t);r.add(U)}const A=new Re(new bt(.215*t,.215*t,.03*t,4),o);A.rotation.y=Math.PI/4,A.position.y=2.675*t,r.add(A);const E=new Re(new Fi(.27*t,.16*t,4),c);E.rotation.y=Math.PI/4,E.position.y=2.77*t,r.add(E);const M=new Re(new Pt(.038*t,8,6),l);M.position.y=2.88*t,r.add(M);const y=new Re(new ai(.045*t,.01*t,5,10),l);y.position.y=2.95*t,r.add(y);const N=new En(new Sn({map:On(128),color:"#ffb468",transparent:!0,opacity:.06,depthWrite:!1,blending:Et,toneMapped:!1}));N.position.y=2.44*t,N.scale.set(.42*t,.42*t,1),r.add(N);const L=new En(new Sn({map:On(128),color:"#ff8a3c",transparent:!0,opacity:.02,depthWrite:!1,blending:Et,toneMapped:!1}));L.position.y=2.42*t,L.scale.set(2.15*t,2.15*t,1),r.add(L);const I=new an("#ffb168",s?2.1:2.8,s?6.8:9,2);I.position.y=2.44*t,I.name="v92-lantern-light",r.add(I);const k=new Qe({color:"#26462f",roughness:.88}),q=new Qe({color:"#8e2430",roughness:.55}),P=new Re(new ai(.118*t,.028*t,6,14),k);P.rotation.x=Math.PI/2,P.position.y=1.56*t,r.add(P);for(const z of[-1,1]){const D=it(.13*t,.07*t,.03*t,k,z*.06*t,1.58*t,.095*t,0,0,z*.62);r.add(D);const U=it(.1*t,.05*t,.02*t,q,z*.05*t,1.54*t,.115*t,0,0,z*-.6);r.add(U)}return r.userData.glow=N,r.userData.halo=L,r.userData.light=I,r.userData.baseIntensity=I.intensity,r.userData.lampHeight=2.44*t,r.userData.glass=S,r}function ea(i=256){if(ea.cached)return ea.cached;const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.32,"rgba(255,246,228,0.6)"),s.addColorStop(.62,"rgba(255,232,198,0.26)"),s.addColorStop(.86,"rgba(255,220,176,0.07)"),s.addColorStop(1,"rgba(255,210,160,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new Ft(e);return r.colorSpace=pt,r.needsUpdate=!0,ea.cached=r,r}function Dh({x:i,z:e,radius:t,sampleHeight:n,opacity:s=.18,name:r}){const a=new Ot(t*2,t*2,12,12);a.rotateX(-Math.PI/2);const o=a.attributes.position;for(let h=0;h<o.count;h+=1){const u=o.getX(h),d=o.getZ(h);o.setY(h,n(u+i,d+e)+.024)}a.computeVertexNormals();const c=new Lt({map:ea(256),color:"#ff9a4e",transparent:!0,opacity:s,depthWrite:!1,blending:Et,toneMapped:!1}),l=new Re(a,c);return l.position.set(i,0,e),l.name=r,l.renderOrder=2,l.userData.baseOpacity=s,l}function hM({mobile:i=!1}={}){const e=new It;e.name="v8-forest-backdrop";const t=[{radius:80,height:31,y:4.2,repeat:3,color:"#263943",opacity:.95,seed:101,blur:1.6,trees:120},{radius:59,height:24,y:.6,repeat:5,color:"#314750",opacity:.9,seed:211,blur:1.1,trees:150}],n=[],s=[];for(const r of t){const a=jr({width:i?2048:4096,height:i?512:1024,treeCount:i?Math.round(r.trees*.62):r.trees,seed:r.seed,color:r.color,snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:i?Math.max(.7,r.blur-.4):r.blur});a.repeat.set(r.repeat,1);const o=new bt(r.radius,r.radius,r.height,96,1,!0),c=new Lt({map:a,color:"#ffffff",alphaTest:.16,transparent:!1,side:Kt,depthWrite:!0,fog:!0,toneMapped:!0}),l=new Re(o,c);l.position.y=r.y,l.rotation.y=r.seed*.1,l.name=`v8-forest-backdrop-${r.radius}`,l.frustumCulled=!1,e.add(l),n.push(c),s.push(o)}return{group:e,dispose(){for(const r of n)r.map?.dispose(),r.dispose();for(const r of s)r.dispose()}}}function uM({sampleHeight:i=()=>0,mobile:e=!1,assets:t=null}={}){const n=new It;n.name="v5-environment";const s=hM({mobile:e});n.add(s.group);const r=jr({width:512,height:256,treeCount:40,seed:87,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),a=jr({width:512,height:256,treeCount:44,seed:88,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),o=jr({width:512,height:256,treeCount:36,seed:89,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),c={full:r,a,b:o},l={full:{name:"fir-full-photo",status:"fallback",fallback:!0},a:{name:"fir-alt-a",status:"fallback",fallback:!0},b:{name:"fir-alt-b",status:"fallback",fallback:!0}},h={full:[],a:[],b:[]},u=[{slot:"full",name:"fir-full-photo",url:new URL(""+new URL("fir-full-photo-slim-DF2_k8Gk.webp",import.meta.url).href,import.meta.url).href,fallback:r},{slot:"a",name:"fir-alt-a",url:new URL(""+new URL("fir-alt-a-slim-CiYXJROh.webp",import.meta.url).href,import.meta.url).href,fallback:a},{slot:"b",name:"fir-alt-b",url:new URL(""+new URL("fir-alt-b-slim-CRuSVz5j.webp",import.meta.url).href,import.meta.url).href,fallback:o}],d=(y,N)=>{c[y]=N;for(const L of h[y])L.material&&(L.material.map=N,L.material.needsUpdate=!0)},f=u.map(y=>t?.loadTexture?t.loadTexture(y.name,y.url,{fallback:y.fallback,anisotropy:8,timeout:e?9e3:7500,retries:1}).then(N=>(d(y.slot,N||y.fallback),l[y.slot]={name:y.name,status:N&&N!==y.fallback?"ready":"fallback",fallback:N===y.fallback,width:N?.image?.width||0,height:N?.image?.height||0},N||y.fallback)):Promise.resolve(y.fallback)),g=(y,N)=>(h[y].push(N),n.add(N),c[y]&&N.material.map!==c[y]&&(N.material.map=c[y],N.material.needsUpdate=!0),N),v=Promise.all(f).then(()=>!0);g("a",Bs({sampleHeight:i,texture:a,radius:e?35:31,count:e?20:24,minHeight:e?6.6:7.6,maxHeight:e?10.8:12.6,color:"#667f89",seed:27,jitter:4.5})),g("a",Bs({sampleHeight:i,texture:a,radius:46,count:68,minHeight:9.2,maxHeight:15.5,color:"#69828c",seed:41})),g("b",Bs({sampleHeight:i,texture:o,radius:47,count:68,minHeight:9.6,maxHeight:15.8,color:"#69828c",seed:47,jitter:3.4})),g("full",Bs({sampleHeight:i,texture:r,radius:58,count:100,minHeight:13,maxHeight:21,color:"#4f6670",seed:63,jitter:4})),g("a",Bs({sampleHeight:i,texture:a,radius:58.5,count:64,minHeight:13.4,maxHeight:20.2,color:"#526a73",seed:71,jitter:4.2}));const p=[{x:-19,z:-22,h:12.8,seed:11},{x:-24.5,z:-30,h:15.2,seed:12},{x:-33,z:-23,h:16.8,seed:13},{x:17,z:-27,h:14.2,seed:14},{x:27,z:-19,h:15.6,seed:15},{x:10.5,z:-36,h:13,seed:16},{x:33,z:-35,h:18,seed:17},{x:-25,z:-8,h:9.6,seed:18},{x:20,z:-6,h:8.8,seed:19}];g("a",Lh({sampleHeight:i,texture:a,specs:p.slice(0,5)})),g("b",Lh({sampleHeight:i,texture:o,specs:p.slice(5)}));const m=cM({x:-12.4,z:-18.2,sampleHeight:i,mobile:e});m.group.scale.setScalar(.94),n.add(m.group);const S=nM({sampleHeight:i,mobile:e});n.add(S.group);const b=[oo({x:-6.4,z:-5.8,scale:.94,sampleHeight:i,mobile:e}),oo({x:-9.2,z:-10.2,scale:1.02,sampleHeight:i,mobile:e}),oo({x:-11.4,z:-14.2,scale:1.08,sampleHeight:i,mobile:e})];for(const y of b)n.add(y);const x=[];for(const[y,N]of b.entries()){const L=Dh({x:N.position.x,z:N.position.z,radius:y===2?2.6:2.2,sampleHeight:i,opacity:y===2?.32:.26,name:`v92-lantern-pool-${y}`});n.add(L),x.push(L)}const A=new an("#ffc089",6.8,17,1.9);if(A.position.set(-10.9,3.1,-13.9),n.add(A),!e){const y=new an("#ffc07b",6,10,1.8);y.position.set(-8.2,1.8,-9),n.add(y)}const E=Dh({x:-9.6,z:-11.5,radius:2.9,sampleHeight:i,opacity:.22,name:"v92-cabin-spill"});n.add(E);const M=[];return{group:n,cabin:m,stonePath:S,forestReady:v,getForestStatus(){return{...l}},getForestState(){const y=[];return n.traverse(N=>{if(!N.isMesh||!/forest|midground/.test(N.name))return;const L=N.material,I=N.name.includes("midground")?"a":h.full.includes(N)?"full":h.b.includes(N)?"b":"a";y.push({name:N.name,slot:I,visible:N.visible,instances:N.count??1,textureStatus:l[I]?.status||"unknown",textureFallback:!!l[I]?.fallback,texture:L?.map?.image?{complete:L.map.image.complete??(L.map.isCanvasTexture?!0:null),width:L.map.image.width||0,height:L.map.image.height||0}:null,materialVisible:L?.visible!==!1})}),y},update(y,N){const L=m.group.userData.glow;L&&(L.material.opacity=.06+Math.sin(y*1.3)*.006);const I=m.group.userData.smoke||[];for(let k=0;k<I.length;k+=1){const q=I[k],P=(y*.045+q.userData.phase)%1;q.position.set(-1.72+q.userData.drift*P+Math.sin(y*.22+k)*.08*P,6.05+P*2.1,-1.55+P*.18);const z=.55+P*1.15;q.scale.set(z,z*1.1,1),q.material.opacity=.055*(1-P)*Math.min(1,P*4)}for(let k=0;k<b.length;k+=1){const q=b[k].userData.glow,P=b[k].userData.halo,z=b[k].userData.light,D=Math.sin(y*(.8+k*.15)+k*2.1)*.02;q&&(q.material.opacity=.1+D),P&&(P.material.opacity=.055+D*.4),z&&(z.intensity=b[k].userData.baseIntensity*(.95+Math.sin(y*(.62+k*.11)+k*1.7)*.05));const U=x[k];U&&(U.material.opacity=U.userData.baseOpacity*(.92+Math.sin(y*(.62+k*.11)+k*1.7)*.08))}A.intensity=6.4+Math.sin(y*.7)*.24,N&&(E.material.opacity=E.userData.baseOpacity*(.95+Math.sin(y*.5)*.05))},dispose(){m.dispose(),S.dispose(),s.dispose();for(const y of b)y.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&(N.material.map&&N.material.map.dispose(),N.material.dispose())});for(const y of new Set(Object.values(c)))y?.dispose?.();for(const y of n.children)y.isMesh&&(y.geometry?.dispose(),y.material?.dispose());for(const y of M)y.dispose?.()}}}const os={chargeEnd:.45,burstAt:.4,cascadeStart:.65,cascadeLength:1.3,revealDelay:1.05,eggPanelAt:2.5,done:3.2,closeLength:1.15},dM=3.5;function fM({ribbon:i,star:e,tree:t,decor:n,magic:s,cameraRig:r,ui:a,chime:o,audio:c=null,reducedMotion:l=!1}){const h=Mt.baseY+Mt.height+.52,u=.55,d=i.revealTiming??{},f=Number.isFinite(d.lastRevealEnd)?d.lastRevealEnd:0,g=os.revealDelay+f,v={...os,revealDelay:os.revealDelay,eggPanelAt:Number(Math.max(os.eggPanelAt,Math.min(os.done-.45,g-.85)).toFixed(3)),done:Number(Math.min(dM,Math.max(os.done,g+.05)).toFixed(3))},p={act:"sealed",clock:0,cascade:0,waveStrength:0},m={burst:!1,flow:!1,reveal:!1,finale:!1},S={triggers:0,skips:0,opens:0};let b=r.baseRadius,x=r.basePhi;function A(){b=r.baseRadius,x=r.basePhi}function E(){m.burst=!1,m.flow=!1,m.reveal=!1,m.finale=!1}function M(){return p.act!=="sealed"?!1:(A(),S.triggers+=1,p.act="igniting",p.clock=0,p.cascade=0,p.waveStrength=0,E(),e.setCharge(.001),e.flash(1.35),o?.star?.(),c?.setScene("igniting",{fade:2.6}),s?.trigger(),i.setRevealed(!0,{delay:v.revealDelay}),r.radiusGoal=Math.min(19.5,b*1.07),r.phiGoal=Oe(x+.015,1.13,1.62),a.setStarKeyMode?.("skip"),a.setHint("星光正在醒来 · 轻触树顶的星可跳过"),!0)}function y({skipped:q=!1}={}){return p.act!=="igniting"&&p.act!=="revealing"?!1:(p.act="open",p.clock=v.done,p.cascade=1,p.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(1),e.setCharge(0),e.setEgg(1),i.completeReveal?.(),s?.stop(),m.burst=!0,m.flow=!0,m.reveal=!0,m.finale=!0,q||o?.finale?.(),c?.setScene("open",{fade:q?.45:.9}),a.openEgg(et.star),a.setStarKeyMode?.("close"),a.setHint("轻触照片 · 再次点亮树顶的星收起回忆"),S.opens+=1,!0)}function N(){return p.act!=="igniting"&&p.act!=="revealing"?!1:(S.skips+=1,y({skipped:!0}))}function L(){return p.act==="sealed"||p.act==="closing"?!1:(p.act="closing",p.clock=0,c?.setScene("closing",{fade:2.2}),i.setRevealed(!1),s?.stop(),e.setCharge(0),a.closeEgg(),a.setStarKeyMode?.("closing"),a.setHint("拖动旋转 · 轻触照片 · 再次点亮树顶的星"),A(),r.radiusGoal=b,r.phiGoal=x,!0)}function I(){p.act="sealed",p.clock=0,p.cascade=0,p.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0),e.setCharge(0),e.setEgg(0),a.setStarKeyMode?.("sealed"),c?.setScene("sealed",{fade:1.8})}function k(q,P,z,D=q){if(s?.update(q,P,z),p.act==="sealed"){t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0);return}const U=Number.isFinite(D)?Math.max(0,D):Math.max(0,q);p.clock+=U;const G=p.clock;if(p.act==="igniting"||p.act==="revealing"){const w=Oe(G/v.chargeEnd,0,1);e.setCharge(G<v.chargeEnd?w:0),!m.burst&&G>=v.burstAt&&(m.burst=!0,o?.magicBurst?.());const O=Oe((G-v.cascadeStart)/v.cascadeLength,0,1);if(p.cascade=O,G>=v.cascadeStart&&O<1){m.flow||(m.flow=!0,o?.magicFlow?.());const j=Tn(h,u,O),re=Math.sin(Math.PI*O)*1.35;p.waveStrength=re,t.setWave(j,re),n.setWave(j,re*.92)}else O>=1&&(p.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0));const B=Math.max(.6,v.done-v.burstAt-.9);t.setWarm(Wn(Oe((G-v.burstAt)/B,0,1))),!m.reveal&&G>=v.revealDelay&&(m.reveal=!0,o?.photoReveal?.()),G>=v.eggPanelAt&&p.act==="igniting"&&(p.act="revealing",c?.setScene("open",{fade:.9}),a.openEgg(et.star),a.setStarKeyMode?.("skip"),a.setHint("回忆正在亮起 · 轻触树顶的星可跳过")),G>=v.done&&y();return}if(p.act==="open"){t.setWarm(1),e.setEgg(1);return}if(p.act==="closing"){const w=Oe(G/v.closeLength,0,1);t.setWarm(1-w),n.setWave(-20,0),t.setWave(-20,0),e.setEgg(1-w),e.setCharge(0),w>=1&&I()}}return{get act(){return p.act},get clock(){return p.clock},get cascade(){return p.cascade},get waveStrength(){return p.waveStrength},get open(){return p.act==="open"||p.act==="revealing"},get busy(){return p.act==="igniting"||p.act==="closing"},get timeline(){return{...v}},get metrics(){return{...S}},trigger:M,skip:N,close:L,update:k,forceClosed:I,timeline:v,magic:s}}const pM=`
  attribute vec3 aStart;
  attribute float aSize;
  attribute float aSeed;
  uniform float uCharge;
  uniform float uOpacity;
  uniform float uScale;
  uniform float uTopY;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float delay = aSeed * 0.22;
    float t = smoothstep(0.0, 1.0, clamp((uCharge - delay) / max(0.01, 1.0 - delay), 0.0, 1.0));
    vec2 plane = aStart.xz;
    float radius = length(plane);
    float angle = atan(plane.y, plane.x) + t * (2.2 + aSeed * 2.2);
    float spiralRadius = radius * (1.0 - t);
    vec3 p = vec3(cos(angle) * spiralRadius, mix(aStart.y, uTopY, t), sin(angle) * spiralRadius);
    p.x += sin(aSeed * 31.0 + t * 8.0) * 0.025;
    p.z += cos(aSeed * 17.0 + t * 7.0) * 0.025;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z) * (0.7 + 0.5 * sin(aSeed * 20.0 + t * 8.0)), 1.0, 18.0);
    vAlpha = uOpacity * smoothstep(0.0, 0.08, t) * (0.5 + 0.5 * sin(aSeed * 19.0 + t * 11.0));
    vSeed = aSeed;
    gl_Position = projectionMatrix * mv;
  }
`,mM=`
  precision highp float;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    vec3 color = mix(vec3(1.0, 0.68, 0.28), vec3(1.0, 0.95, 0.8), vSeed);
    gl_FragColor = vec4(color * (0.8 + core * 1.8), core * vAlpha);
  }
`,gM=`
  attribute vec3 aDir;
  attribute float aSpeed;
  attribute float aDelay;
  attribute float aSize;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uScale;
  uniform vec3 uOrigin;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float t = smoothstep(0.0, 1.0, clamp((uProgress - aDelay) / max(0.01, 1.0 - aDelay), 0.0, 1.0));
    vec3 p = uOrigin + aDir * (aSpeed * t * 2.9);
    p.y -= t * t * 2.8;
    p.x += sin(aSeed * 6.28 + t * 5.0) * 0.10 * t;
    p.z += cos(aSeed * 4.71 + t * 4.0) * 0.10 * t;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z) * (1.0 - t * 0.42), 1.0, 24.0);
    vAlpha = pow(1.0 - t, 1.55) * smoothstep(0.0, 0.04, t);
    vSeed = aSeed;
    gl_Position = projectionMatrix * mv;
  }
`,vM=`
  precision highp float;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    vec3 color = mix(vec3(1.0, 0.58, 0.20), vec3(1.0, 0.86, 0.58), vSeed);
    gl_FragColor = vec4(color * (0.42 + core * 1.05), core * vAlpha * 0.8);
  }
`,Nh=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Uh=`
  precision highp float;
  uniform float uProgress;
  uniform float uTime;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    float head = uProgress * 1.14;
    float lit = smoothstep(head - 0.2, head - 0.05, vUv.x) * (1.0 - smoothstep(head - 0.008, head + 0.012, vUv.x));
    float edge = smoothstep(0.0, 0.22, vUv.y) * (1.0 - smoothstep(0.78, 1.0, vUv.y));
    float streak = 0.62 + 0.38 * sin(vUv.x * 52.0 - uTime * 7.0 + vUv.y * 5.0);
    float core = 1.0 - smoothstep(0.0, 0.42, abs(vUv.y - 0.5) * 2.0);
    vec3 color = mix(vec3(0.86, 0.38, 0.06), vec3(1.0, 0.72, 0.28), pow(lit, 2.6));
    float alpha = lit * edge * (0.14 + core * 0.46) * streak * uOpacity;
    float spine = 1.0 - smoothstep(0.0, 0.18, abs(vUv.y - 0.5) * 2.0);
    vec3 col = color * (0.18 + core * 0.24) + vec3(1.0, 0.78, 0.46) * spine * 0.12;
    gl_FragColor = vec4(col, alpha * 0.9);
  }
`,xM=`
  attribute float aT;
  attribute float aSize;
  attribute float aSeed;
  uniform float uProgress;
  uniform float uTime;
  uniform float uScale;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float head = uProgress * 1.14;
    float lit = smoothstep(head - 0.22, head - 0.04, aT) * (1.0 - smoothstep(head - 0.01, head + 0.015, aT));
    vec3 p = position;
    p.x += sin(aSeed * 18.0 + uTime * 4.0) * 0.018;
    p.y += cos(aSeed * 12.0 + uTime * 3.0) * 0.018;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z) * (0.7 + 0.45 * sin(aSeed * 21.0 + uTime * 5.0)), 1.0, 14.0);
    vAlpha = lit * uOpacity;
    vSeed = aSeed;
    gl_Position = projectionMatrix * mv;
  }
`,_M=`
  precision highp float;
  varying float vAlpha;
  varying float vSeed;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(mix(vec3(1.0, 0.6, 0.22), vec3(1.0, 0.95, 0.8), vSeed) * (0.9 + core), core * vAlpha);
  }
`,MM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,SM=`
  precision highp float;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    float band = smoothstep(0.80, 0.96, d) * (1.0 - smoothstep(0.96, 1.0, d));
    float soft = 1.0 - smoothstep(0.0, 0.98, d);
    gl_FragColor = vec4(uColor * (0.65 + soft * 0.85), (band * 0.68 + soft * 0.05) * uOpacity);
  }
`;function yM(i,e){const t=Number(i)||2,n=t>=3,s=t===2,r=n?.48:s?.72:1;return{level:t,low:n,chargeCount:Math.round((e?90:150)*r),burstCount:Math.round((e?170:300)*r),trailCount:Math.round((e?100:180)*r),flowCount:Math.round((e?130:260)*r),ribbonCount:n?2:3,ribbonSegments:n?64:s?96:132,ribbonRadial:n?4:6,rings:n?2:4,rays:n?4:7,afterglow:Math.round((e?60:110)*r)}}function bM(i,{topY:e,height:t}){const n=[];for(let r=0;r<=46;r+=1){const a=r/46,o=1-a,c=e-a*(t+.08),l=Ct(o)*1.08+.72+.08*Math.sin(a*Math.PI*5+i),h=i+a*Math.PI*4.55;n.push(new T(Math.cos(h)*l,c,Math.sin(h)*l))}return new Qs(n,!1,"centripetal",.5)}function wM({topY:i,baseY:e,height:t,quality:n=2,touch:s=!1}={}){const r=yM(n,s),a=new It;a.name="magic-flow-v7",a.visible=!1;const o=Bt(71211),c=On(128),l=Gu(256),h=new ft,u=new Float32Array(r.chargeCount*3),d=new Float32Array(r.chargeCount),f=new Float32Array(r.chargeCount);for(let Z=0;Z<r.chargeCount;Z+=1){const de=o.range(0,Math.PI*2),Y=o.range(.55,2.8),_e=o.range(.2,2.8);u[Z*3]=Math.cos(de)*Y,u[Z*3+1]=i-.4+_e,u[Z*3+2]=Math.sin(de)*Y,d[Z]=o.range(.045,.13),f[Z]=o.next()}h.setAttribute("position",new st(u,3)),h.setAttribute("aStart",new st(u,3)),h.setAttribute("aSize",new st(d,1)),h.setAttribute("aSeed",new st(f,1));const g=new At({uniforms:{uCharge:{value:0},uOpacity:{value:0},uScale:{value:900},uTopY:{value:i}},vertexShader:pM,fragmentShader:mM,transparent:!0,depthWrite:!1,blending:Et}),v=new Un(h,g);v.frustumCulled=!1,a.add(v);const p=new ft,m=new Float32Array(r.burstCount*3),S=new Float32Array(r.burstCount*3),b=new Float32Array(r.burstCount),x=new Float32Array(r.burstCount),A=new Float32Array(r.burstCount),E=new Float32Array(r.burstCount);for(let Z=0;Z<r.burstCount;Z+=1){const de=o.range(0,Math.PI*2),Y=o.range(-.55,1),_e=Math.hypot(1,Y);S[Z*3]=Math.cos(de)*(1-Math.abs(Y)*.36)/_e,S[Z*3+1]=(Y*.8+.18)/_e,S[Z*3+2]=Math.sin(de)*(1-Math.abs(Y)*.36)/_e,b[Z]=o.range(.38,1.5),x[Z]=o.next()*.2,A[Z]=o.range(.045,.12),E[Z]=o.next()}p.setAttribute("position",new st(m,3)),p.setAttribute("aDir",new st(S,3)),p.setAttribute("aSpeed",new st(b,1)),p.setAttribute("aDelay",new st(x,1)),p.setAttribute("aSize",new st(A,1)),p.setAttribute("aSeed",new st(E,1));const M=new At({uniforms:{uProgress:{value:0},uScale:{value:900},uOrigin:{value:new T(0,i,0)}},vertexShader:gM,fragmentShader:vM,transparent:!0,depthWrite:!1,blending:Et}),y=new Un(p,M);y.frustumCulled=!1,a.add(y);const N=[];for(let Z=0;Z<r.rays;Z+=1){const de=new Sn({map:l,color:Z%3===0?"#ffe4af":"#ffc979",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Et}),Y=new En(de);Y.position.set(0,i,0),Y.scale.setScalar(4.2),a.add(Y),N.push({sprite:Y,material:de,angle:Z/r.rays*Math.PI*2+o.range(-.2,.2),speed:o.range(.7,1.25),size:o.range(2.8,5.4)})}const L=new Ot(1,1),I=[];for(let Z=0;Z<r.rings;Z+=1){const de=new At({uniforms:{uOpacity:{value:0},uColor:{value:new ve(Z%2===0?"#ffd38c":"#fff0cd")}},vertexShader:MM,fragmentShader:SM,transparent:!0,depthWrite:!1,depthTest:!1,side:xt,blending:Et}),Y=new Re(L,de);Z%2===0?Y.rotation.x=-Math.PI/2:Y.rotation.set(0,0,Z/r.rings*Math.PI+.2),Y.position.y=i-.15-Z*.36,Y.visible=!1,Y.renderOrder=5,a.add(Y),I.push({mesh:Y,material:de,delay:Z*.11,span:Z<2?1:1.35})}const k=[],q=[],P=[],z=[],D=[],U=Math.max(1,Math.round(r.flowCount/r.ribbonCount));for(let Z=0;Z<r.ribbonCount;Z+=1){const de=bM(Z*(Math.PI*2/r.ribbonCount)+.36,{topY:i,height:t}),Y=new vs(de,r.ribbonSegments,(r.low?.058:.075)+Z%2*.011,r.ribbonRadial,!1),_e=new At({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Nh,fragmentShader:Uh,transparent:!0,depthWrite:!1,blending:bi,side:xt}),Ae=new Re(Y,_e);if(Ae.renderOrder=3,a.add(Ae),k.push({mesh:Ae,material:_e,curve:de,offset:Z*.16}),!r.low&&r.level===0){const Ce=new vs(de,Math.max(28,Math.round(r.ribbonSegments*.6)),.12,4,!1),Ve=new At({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Nh,fragmentShader:Uh,transparent:!0,depthWrite:!1,blending:Et,side:xt}),We=new Re(Ce,Ve);We.renderOrder=2,a.add(We),q.push({mesh:We,material:Ve,offset:Z*.16})}for(let Ce=0;Ce<U;Ce+=1){const Ve=(Ce+o.range(.15,.85))/U,We=de.getPointAt(Oe(Ve,0,1));P.push(We.x+o.range(-.12,.12),We.y,We.z+o.range(-.12,.12)),z.push(Ve),D.push(o.next())}}const G=new ft,w=new Float32Array(P),O=new Float32Array(z),B=new Float32Array(D),j=new Float32Array(z.length);for(let Z=0;Z<j.length;Z+=1)j[Z]=o.range(.035,.095);G.setAttribute("position",new st(w,3)),G.setAttribute("aT",new st(O,1)),G.setAttribute("aSeed",new st(B,1)),G.setAttribute("aSize",new st(j,1));const re=new At({uniforms:{uProgress:{value:0},uTime:{value:0},uScale:{value:900},uOpacity:{value:0}},vertexShader:xM,fragmentShader:_M,transparent:!0,depthWrite:!1,blending:Et}),X=new Un(G,re);X.frustumCulled=!1,a.add(X);const oe=new ft,ge=new Float32Array(r.afterglow*3),le=new Float32Array(r.afterglow),pe=new Float32Array(r.afterglow);for(let Z=0;Z<r.afterglow;Z+=1){const de=o.next(),Y=o.range(0,Math.PI*2),_e=Ct(de)+o.range(.2,1.3);ge[Z*3]=Math.cos(Y)*_e,ge[Z*3+1]=e+de*t+o.range(-.2,.3),ge[Z*3+2]=Math.sin(Y)*_e,le[Z]=o.next(),pe[Z]=o.range(.03,.075)}oe.setAttribute("position",new st(ge,3)),oe.setAttribute("aSeed",new st(le,1)),oe.setAttribute("aSize",new st(pe,1));const xe=new At({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:900}},vertexShader:`
      attribute float aSeed;
      attribute float aSize;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uScale;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.y += sin(uTime * 0.22 + aSeed * 8.0) * 0.08;
        p.x += cos(uTime * 0.18 + aSeed * 5.0) * 0.04;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 1.0, 12.0);
        vAlpha = uOpacity * (0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.4 + aSeed * 13.0)));
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      precision highp float;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float r = length(d);
        if (r > 0.5) discard;
        float core = 1.0 - smoothstep(0.0, 0.5, r);
        gl_FragColor = vec4(vec3(1.0, 0.83, 0.54) * (0.7 + core * 1.5), core * vAlpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Et}),Fe=new Un(oe,xe);Fe.frustumCulled=!1,a.add(Fe);const Te=new an("#ffc77a",0,9.5,2);Te.position.set(0,i-.25,1.1),a.add(Te);let Ie=!1,Ee=0;const ie=6.9,fe={charge:0,burst:0,flow:0,afterglow:0};return{group:a,duration:ie,preset:r,get active(){return Ie},get clock(){return Ee},trigger(){Ie=!0,Ee=0,a.visible=!0,g.uniforms.uCharge.value=0,g.uniforms.uOpacity.value=0,M.uniforms.uProgress.value=0,re.uniforms.uProgress.value=0,re.uniforms.uOpacity.value=0,I.forEach(Z=>{Z.mesh.visible=!0,Z.mesh.scale.setScalar(.2)}),N.forEach(Z=>{Z.sprite.visible=!0,Z.material.opacity=0}),Te.intensity=0},stop(){Ie=!1,Ee=0,a.visible=!1,Te.intensity=0,I.forEach(Z=>{Z.mesh.visible=!1}),N.forEach(Z=>{Z.sprite.visible=!1})},update(Z,de,Y){if(!Ie)return;Ee+=Z;const _e=Oe(Ee/.62,0,1),Ae=1-Oe((Ee-.54)/.22,0,1),Ce=Oe((Ee-.55)/1.12,0,1),Ve=Oe((Ee-1.28)/2.08,0,1),We=Oe((Ee-4.7)/1.4,0,1);fe.charge=_e,fe.burst=Ce,fe.flow=Ve,fe.afterglow=We,g.uniforms.uCharge.value=_e,g.uniforms.uOpacity.value=Ae*.8*(r.low?.8:1),g.uniforms.uScale.value=Y,M.uniforms.uProgress.value=Ce,M.uniforms.uScale.value=Y,Te.intensity=Ce>0?(1-Math.min(1,Math.max(0,(Ee-.55-.9)/.8)))*(r.low?3.4:7.2):0,N.forEach((Xe,$e)=>{const je=Oe((Ee-.56-$e*.025)/.75,0,1),Me=1-Oe((Ee-1)/.7,0,1);Xe.material.opacity=je*Me*(r.low?.22:.35),Xe.material.rotation=Xe.angle+je*.6,Xe.sprite.scale.setScalar(Xe.size*(.48+je*1.25))}),I.forEach((Xe,$e)=>{const je=Oe((Ee-.58-Xe.delay)/Xe.span,0,1);Xe.material.uniforms.uOpacity.value=je>0&&je<1?Math.sin(Math.PI*je)*(r.low?.12:.16):0;const Me=.2+je*(r.low?.9:1);Xe.mesh.scale.setScalar(Me),je>=1&&(Xe.mesh.visible=!1)});const V=EM((Ee-1.22)/.4)*(1-Oe((Ee-4.55)/1.55,0,1));k.forEach(Xe=>{const $e=Oe(Ve-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=$e,Xe.material.uniforms.uTime.value=de,Xe.material.uniforms.uOpacity.value=V*(r.low?.55:.58),Xe.mesh.visible=$e>.001&&V>.01}),q.forEach(Xe=>{const $e=Oe(Ve-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=$e,Xe.material.uniforms.uTime.value=de,Xe.material.uniforms.uOpacity.value=V*.05,Xe.mesh.visible=$e>.001&&V>.01}),re.uniforms.uProgress.value=Ve,re.uniforms.uTime.value=de,re.uniforms.uScale.value=Y,re.uniforms.uOpacity.value=V*(r.low?.7:1),xe.uniforms.uTime.value=de,xe.uniforms.uScale.value=Y,xe.uniforms.uOpacity.value=We*(.28+.28*Math.sin(de*.5)),Fe.visible=We>.01,Ee>ie&&(Ie=!1,a.visible=!1,I.forEach(Xe=>{Xe.mesh.visible=!1}),N.forEach(Xe=>{Xe.sprite.visible=!1}))},debug(){return{active:Ie,clock:Number(Ee.toFixed(2)),...fe,ribbons:k.length,burst:r.burstCount,charge:r.chargeCount,quality:r.level}},dispose(){h.dispose(),g.dispose(),p.dispose(),M.dispose(),L.dispose(),I.forEach(Z=>Z.material.dispose()),N.forEach(Z=>Z.material.dispose()),k.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),q.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),G.dispose(),re.dispose(),oe.dispose(),xe.dispose(),c.dispose(),l.dispose()}}}function EM(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}const Fh=Object.freeze({sealed:"点亮树顶的星星",skip:"跳过揭幕，立即查看十二个月回忆",close:"收起回忆",closing:"回忆正在收起"});function TM(i){return Fh[i]||Fh.sealed}class Oh{constructor(){this.el={loading:document.getElementById("loading"),loadingBar:document.getElementById("loading-bar"),loadingTrack:document.querySelector(".loading-track"),loadingDetail:document.getElementById("loading-detail"),masthead:document.getElementById("masthead"),eyebrow:document.getElementById("masthead-eyebrow"),title:document.getElementById("masthead-title"),lede:document.getElementById("masthead-lede"),hint:document.getElementById("hint"),caption:document.getElementById("caption"),capIndex:document.getElementById("cap-index"),capTitle:document.getElementById("cap-title"),capDate:document.getElementById("cap-date"),capNote:document.getElementById("cap-note"),capClose:document.getElementById("cap-close"),egg:document.getElementById("egg"),eggClose:document.getElementById("egg-close"),eggLines:Array.from(document.querySelectorAll(".egg-line")),eggSign:document.querySelector(".egg-sign"),letterOpen:document.getElementById("letter-open"),sound:document.getElementById("sound"),soundLabel:document.querySelector(".sound-label"),soundCue:document.getElementById("sound-cue"),volume:document.getElementById("volume"),toast:document.getElementById("toast"),fallback:document.getElementById("fallback"),starKey:document.getElementById("star-key"),a11y:document.getElementById("a11y-photos"),monthIndex:document.getElementById("month-index"),foot:document.getElementById("foot"),footMark:document.getElementById("foot-mark")},this.toastTimer=0,this.abort=new AbortController,this.lastFocus=null,this.album=null,this.photos=[],this.el.caption.inert=!0,this.el.egg.inert=!0,this.applyContent(et)}applyAlbum(e){if(!e?.meta)return;this.album=e,this.photos=e.frames||[];const{meta:t,letter:n}=e;document.title=`${t.title} · Evergreen Nocturne`,this.el.eyebrow.textContent="EVERGREEN · NOCTURNE",this.el.title.textContent=t.title,this.el.lede.textContent=t.subtitle,this.el.footMark.textContent=`HAPPY NEW YEAR · ${t.year} → ${t.welcomeYear}`,this.el.letterOpen.textContent=n?.hint||"拆开写给你的信",this.el.letterOpen.hidden=!n?.enabled,this.el.hint.textContent=t.starHint||"点亮树顶的星星",this.setStarKeyMode("sealed"),this.el.loadingDetail&&(this.el.loadingDetail.textContent="");const s=document.getElementById("stage");s&&s.setAttribute("aria-label",`${t.title}，${t.subtitle}`);const r=document.getElementById("scene");r&&r.setAttribute("aria-label","可旋转的跨年常青树与十二个月照片框")}applyContent(e){document.title=`${e.title} · Evergreen Nocturne`,this.el.eyebrow.textContent=e.eyebrow,this.el.title.textContent=e.title,this.el.lede.textContent=e.subtitle,this.el.footMark.textContent=e.footer,this.el.letterOpen.textContent=e.letter?.hint||"还有一封信",this.el.letterOpen.hidden=!e.letter?.enabled,this.el.hint.textContent=e.star?.hint||"点亮树顶的星",this.setStarKeyMode("sealed")}bind({onClosePhoto:e,onCloseEgg:t,onToggleSound:n,onVolume:s,onStarKey:r,onOpenLetter:a}){const o=this.abort.signal;this.el.capClose.addEventListener("click",()=>e?.(),{signal:o}),this.el.eggClose.addEventListener("click",()=>t?.(),{signal:o}),this.el.sound.addEventListener("click",()=>n?.(),{signal:o}),this.el.soundCue.addEventListener("click",()=>n?.(),{signal:o}),this.el.volume.addEventListener("input",c=>s?.(Number(c.target.value)),{signal:o}),this.el.starKey.addEventListener("click",()=>r?.(),{signal:o}),this.el.letterOpen.addEventListener("click",()=>a?.(),{signal:o})}setLoading(e){const t=Math.round(e*100);this.el.loadingBar.style.width=`${t}%`,this.el.loadingTrack?.classList.toggle("is-busy",e>.58&&e<1)}setLoadingDetail(e){this.el.loadingDetail&&(this.el.loadingDetail.textContent=e||"")}finishLoading(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showRecovering(){document.body.classList.add("is-booting"),this.el.loading.classList.remove("is-done"),this.setLoading(.34),this.setLoadingDetail("画面暂时中断，正在恢复这一夜的光")}hideRecovering(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showFallback(){this.el.fallback.hidden=!1}showCompatibilityPrompt(e="",t=null){if(document.getElementById("compat-prompt"))return;const n=document.createElement("aside");n.id="compat-prompt",n.className="compat-prompt",n.setAttribute("role","status"),n.innerHTML=`
      <p class="compat-kicker">为了让这封信完整抵达</p>
      <p class="compat-copy">${e?`${String(e)}。`:""}当前 3D 场景对这台手机负担较重，可以换成同样完整的轻量礼物。</p>
      <div class="compat-actions">
        <button type="button" data-compat-accept>打开轻量版</button>
        <button type="button" data-compat-dismiss>继续看 3D</button>
      </div>
    `,(document.getElementById("stage")||document.body).appendChild(n),n.querySelector("[data-compat-accept]")?.addEventListener("click",()=>{n.remove(),t?.()}),n.querySelector("[data-compat-dismiss]")?.addEventListener("click",()=>n.remove())}showStaticCard({onStar:e,onPhoto:t,onOpenLetter:n,onToggleSound:s,photos:r=this.photos,album:a=this.album,showMonths:o=!1}={}){const c=a?.meta||et,l=a?.letter||et.letter||{},h=Array.isArray(r)?r:[],u=c.starLines?.join(" ")||et.blessing||"从 2026 走到 2027，陪你再过一遍这一年。",f=window.__EVERGREEN_STATIC_SCENE__||"./fallback-scene.webp",g=!!window.__EVERGREEN_STANDALONE__,v=c.starHint||"点亮树顶的星星",p=h.slice(0,12).map((m,S)=>{const b=m.frame?.src||"",x=si(m.title||"");return`<button class="static-month" type="button" data-month-index="${S}" aria-label="${m.month} 月相册：${x}">
        <img class="static-month-cover" src="${si(m.src||"")}" alt="" loading="lazy" decoding="async" />
        ${b?`<img class="static-month-frame" src="${si(b)}" alt="" loading="lazy" decoding="async" />`:""}
      </button>`}).join("");this.el.fallback.hidden=!1,this.el.fallback.classList.add("is-card"),this.el.fallback.innerHTML=`
      <img class="static-scene" src="${f}" alt="雪夜里的常青跨年树" />
      <div class="static-snow" aria-hidden="true"></div>
      <div class="static-veil" aria-hidden="true"></div>
      <div class="static-content">
        <p class="eyebrow">EVERGREEN &middot; NOCTURNE</p>
        <h1>${si(c.title||"又和你跨年了")}</h1>
        <p class="static-lede">${si(c.subtitle||"2026 · 我们的十二个月")}</p>
        <p class="static-blessing">${si(u)}</p>
        <button class="static-star" id="static-star" type="button" aria-label="${si(v)}">
          <span aria-hidden="true">✦</span>
          <b>${si(v)}</b>
        </button>
        <p class="static-hint" id="static-hint" aria-live="polite"></p>
        <div class="static-months" id="static-months" aria-label="十二个月相册"${o?"":" hidden"}>${p}</div>
        <div class="static-actions">
          ${l.enabled?`<button id="static-letter" type="button"${o?"":" hidden"}>${si(l.hint||"拆开写给你的信")}</button>`:""}
          <button id="static-sound" type="button">开启声音</button>
        </div>
        <p class="static-foot">HAPPY NEW YEAR &middot; ${c.year||2026} → ${c.welcomeYear||2027}</p>
        <p class="static-links">
          ${g?'<span class="static-standalone-note">离线单文件 · 相册与信已内置</span><span aria-hidden="true">·</span>':'<a href="./lite.html">轻量版礼物</a><span aria-hidden="true">·</span>'}
          <a href="?diag=1">查看诊断</a>
        </p>
      </div>
    `,document.getElementById("static-star")?.addEventListener("click",()=>e?.()),document.getElementById("static-months")?.addEventListener("click",m=>{const S=m.target.closest("[data-month-index]");S&&t?.(Number(S.dataset.monthIndex))}),document.getElementById("static-letter")?.addEventListener("click",()=>n?.()),document.getElementById("static-sound")?.addEventListener("click",()=>s?.())}playStaticMagic(){const e=this.el.fallback;if(!e)return;e.classList.remove("is-magic"),e.offsetWidth,e.classList.add("is-magic");const t=document.getElementById("static-hint");t&&(t.textContent="金色星尘正沿着树冠落下来"),clearTimeout(this.staticRevealTimer),this.staticRevealTimer=setTimeout(()=>{const n=document.getElementById("static-months"),s=document.getElementById("static-letter");n&&(n.hidden=!1),s&&(s.hidden=!1),t&&(t.textContent="点开任意一个月，翻一翻我们的 2026")},1150),clearTimeout(this.staticMagicTimer),this.staticMagicTimer=setTimeout(()=>{e.classList.remove("is-magic")},5200)}setSoundState(e){const t=!!e?.playing,n=!!e?.loading,s=!!e?.error&&!t&&!n,r=t?"音乐开启":n?"正在开启":s?"音乐加载失败 · 重试":"开启声音";this.el.sound.setAttribute("aria-pressed",String(t)),this.el.sound.classList.toggle("is-on",t),this.el.sound.classList.toggle("is-loading",n),this.el.sound.classList.toggle("is-error",s),this.el.soundLabel.textContent=r;const a=!!(e?.enabled&&!t&&!n&&!s&&(e?.blocked||!e?.unlocked));this.el.soundCue.hidden=!a,a&&(this.el.soundCue.lastElementChild.textContent="开启声音，聆听我们的 2026");const o=document.getElementById("static-sound");if(o&&(o.textContent=s?"音乐加载失败 · 重试":r,o.setAttribute("aria-pressed",String(t)),o.classList.toggle("is-error",s)),e&&Number.isFinite(e.volume)){const c=String(Math.round(e.volume*100)/100);this.el.volume.value!==c&&(this.el.volume.value=c)}}setHint(e){this.el.hint.textContent=e}setStarKeyMode(e){const t=this.el.starKey;if(!t)return;const n=TM(e);t.textContent=n,t.setAttribute("aria-label",n),t.dataset.starMode=e,e==="skip"?t.setAttribute("aria-pressed","false"):e==="close"?t.setAttribute("aria-pressed","true"):t.removeAttribute("aria-pressed")}hideMasthead(){this.el.masthead.style.opacity="0",this.el.masthead.style.transform="translateY(-8px)"}openCaption(e,t){const n=this.el;this.lastFocus=document.activeElement,n.caption.inert=!1,n.capIndex.textContent=mx(e.index,t),n.capTitle.textContent=e.title,n.capDate.textContent=e.date||"",n.capNote.textContent=e.note||"",n.capDate.style.display=e.date?"":"none",n.capNote.style.display=e.note?"":"none",n.caption.classList.add("is-open"),n.caption.setAttribute("aria-hidden","false"),n.capClose.focus({preventScroll:!0})}closeCaption(){this.el.caption.classList.remove("is-open"),this.el.caption.setAttribute("aria-hidden","true"),this.el.caption.inert=!0,this.restoreFocus()}openEgg(e){const t=this.el;if(t.egg.classList.contains("is-open"))return!1;this.lastFocus=document.activeElement,t.egg.inert=!1;const n=t.eggLines;return n[0]&&(n[0].textContent=e.lines?.[0]||""),n[1]&&(n[1].textContent=e.lines?.[1]||""),t.eggSign&&(t.eggSign.textContent=e.signature||""),t.letterOpen.hidden=!et.letter?.enabled,t.egg.classList.add("is-open"),t.egg.setAttribute("aria-hidden","false"),(t.letterOpen.hidden?t.eggClose:t.letterOpen).focus({preventScroll:!0}),!0}closeEgg(){this.el.egg.classList.remove("is-open"),this.el.egg.setAttribute("aria-hidden","true"),this.el.egg.inert=!0,this.el.letterOpen.hidden=!0,!this.restoreFocus()&&this.el.starKey&&this.el.starKey.style.display!=="none"&&this.el.starKey.focus({preventScroll:!0})}restoreFocus(){const e=this.lastFocus;return this.lastFocus=null,e&&e.isConnected&&typeof e.focus=="function"?(e.focus({preventScroll:!0}),document.activeElement===e):!1}toast(e,t=2600){const n=this.el.toast;n.textContent=e,n.classList.add("is-open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("is-open"),t)}buildMonthIndex(e,t){const n=this.el.monthIndex;n&&(n.innerHTML="",e.forEach((s,r)=>{const a=s.month||r+1,o=document.createElement("button");o.type="button",o.dataset.month=String(a),o.title=`${a} 月 · ${s.title}`,o.setAttribute("aria-label",`转向 ${a} 月：${s.title}；再次点击打开相册`),o.textContent=String(a).padStart(2,"0"),o.addEventListener("click",()=>t(r)),n.appendChild(o)}),n.hidden=!1)}setMonthIndexActive(e){const t=this.el.monthIndex;t&&t.querySelectorAll("button").forEach((n,s)=>{const r=s===e;n.classList.toggle("is-active",r),r?n.setAttribute("aria-current","true"):n.removeAttribute("aria-current")})}buildA11y(e,t){const n=this.el.a11y;n.innerHTML="",e.forEach((s,r)=>{const a=document.createElement("button");a.type="button",a.dataset.month=String(s.month||r+1),a.setAttribute("aria-haspopup","dialog"),a.textContent=`打开 ${s.month||r+1} 月相册：${s.title}`,a.addEventListener("click",()=>t(r)),n.appendChild(a)})}setStarKeyVisible(e){this.el.starKey.style.display=e?"":"none"}setFocusModeUI(e){this.el.masthead.style.opacity=e?"0":"",this.el.masthead.style.transform=e?"translateY(-8px)":"",this.el.foot.style.opacity=e?"0":"",this.el.hint.style.opacity=e?"0":"",this.el.starKey.style.display=e?"none":"";const t=this.el.egg.classList.contains("is-open");this.el.egg.style.opacity=e?"0":"",this.el.egg.style.pointerEvents=e?"none":"",this.el.egg.inert=e?!0:!t}destroy(){this.abort.abort(),clearTimeout(this.toastTimer),clearTimeout(this.staticMagicTimer),clearTimeout(this.staticRevealTimer),this.el.a11y.innerHTML=""}}function si(i){return String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}class Bh{constructor({music:e=null}={}){this.music=e,this.context=null,this.master=null,this.enabled=!1}attach(e){this.music=e}ensure(){if(this.music){const e=this.music.ensureContext();return e?(this.context=e,this.master=this.music.sfxBus,e):null}if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.35,this.master.connect(this.context.destination)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}setEnabled(e){this.enabled=e}bell(e,t=0,n=.5,s=1.4){const r=this.context;if(!r||!this.master)return;const a=r.currentTime+t,o=r.createOscillator(),c=r.createOscillator(),l=r.createGain(),h=r.createBiquadFilter();o.type="sine",o.frequency.value=e,c.type="sine",c.frequency.value=e*.5,h.type="lowpass",h.frequency.value=e*3.2,h.Q.value=.7,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.04),l.gain.exponentialRampToValueAtTime(1e-4,a+s),o.connect(h),c.connect(h),h.connect(l),l.connect(this.master),o.start(a),c.start(a),o.stop(a+s+.05),c.stop(a+s+.05)}star(){if(!this.enabled||!this.ensure())return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.bell(n,s*.16,.35-s*.05,1.6)),this.bell(1318.5,.72,.18,2.2)}charge(){!this.enabled||!this.ensure()||[1567.98,1975.53,2349.32].forEach((t,n)=>{this.bell(t,n*.09,.07-n*.015,.8)})}magicBurst(){!this.enabled||!this.ensure()||[523.25,659.25,987.77,1318.5].forEach((t,n)=>{this.bell(t,n*.055,.2-n*.025,1.5)})}magicFlow(){!this.enabled||!this.ensure()||[1046.5,880,783.99,659.25,523.25].forEach((t,n)=>{this.bell(t,n*.19,.12,1.2)})}photoReveal(){!this.enabled||!this.ensure()||(this.bell(783.99,0,.11,1),this.bell(1174.66,.08,.08,1.1))}finale(){!this.enabled||!this.ensure()||[392,523.25,659.25,783.99].forEach((t,n)=>{this.bell(t,n*.12,.11-n*.018,2)})}photo(){!this.enabled||!this.ensure()||this.bell(880,0,.16,.9)}click(){!this.enabled||!this.ensure()||this.bell(660,0,.08,.5)}dispose(){this.enabled=!1,!this.music&&this.context&&this.context.close?.().catch(()=>{}),this.context=null,this.master=null}}const Xu="点亮树顶的星星";function zh(i){if(!i?.meta)return null;const{meta:e,letter:t}=i;return et.title=e.title,et.subtitle=e.subtitle,et.footer=`HAPPY NEW YEAR · ${e.year} → ${e.welcomeYear}`,et.year=String(e.year||2026),et.blessing=(e.starLines||[]).join(" ")||"从 2026 走到 2027，陪你再过一遍这一年。",et.star={...et.star||{},hint:e.starHint||Xu,lines:e.starLines?.length?e.starLines.slice():["还记得镜子上那句 Happy New Year 吗？","从那天开始，陪我再过一遍 2026 吧。"],signature:""},et.letter=t||{enabled:!1},i}function AM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))}catch{return!1}}function RM(i){try{const e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)}catch{return!1}}class CM{constructor(){this.stage=document.getElementById("stage"),this.canvas=document.getElementById("scene"),this.params=new URLSearchParams(window.location.search);const e=(()=>{try{return localStorage.getItem("evergreen-quality")}catch{return null}})();if(this.forcedQuality=this.params.get("quality")||(e==="high"||e==="low"?e:null),this.forceFallback=this.params.get("fallback")==="1",this.treeScheme=this.params.get("tree")==="card"?"card":this.params.get("tree")==="needle"?"needle":this.params.get("tree")==="v4"?"v4":"v5",this.haloMode=this.params.get("ring")==="1",this.errors=[],this.health=new Dx,this.fallbackMode=!1,this.photoLoaded=0,this.ready=!1,this.focusIndex=-1,this.timeScale=1,this.elapsed=0,this.realElapsed=0,this.fps=60,this.lastRawDelta=0,this.lastSimDelta=0,this.frameCount=0,this.visibleSince=performance.now(),this.idleTime=0,this.resizePending=!0,this.hoverDirty=!1,this.pointerInside=!1,this.lastPointer={x:0,y:0},this.destroyed=!1,this.contextLost=!1,this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raycaster=new gp,this.ndc=new ue,this.tmpVec=new T,this.tmpVecB=new T,this.abort=new AbortController,this.onWindowError=t=>{const n=String(t.message||t.error||"unknown error");this.errors.push(n),this.health.record("window-error",{message:n.slice(0,400)})},!AM()||this.forceFallback){if(!this.forceFallback&&this.canHandOffLite()){this.switchToLite("WebGL unavailable");return}this.startFallback().catch(t=>{console.error("[evergreen] static fallback failed",t),this.errors.push(String(t?.message||t)),this.ui?.showFallback?.(),this.ui?.finishLoading?.()});return}try{this.init().catch(t=>{console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)})}catch(t){console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)}}get mode(){return this.fallbackMode?"fallback":this.ready?this.focusIndex>=0?"focus":this.egg&&this.egg.act!=="sealed"?"egg":"idle":this.bootMode||"boot"}get act(){return this.egg?.act??"boot"}async startFallback(e){if(this.fallbackMode){e&&console.error("[evergreen]",e);return}this.fallbackMode=!0,this.bootMode="fallback",this.bootToken=(this.bootToken||0)+1,this.ready=!1,clearTimeout(this.recoveryTimer),this.recoveryTimer=0,this.stopLoop(),this.health.record("static-fallback",{error:String(e?.message||e||"WebGL unavailable")}),e&&console.warn("[evergreen]",e),this.ui=this.ui||new Oh,this.ui.setLoading(.12),this.ui.setLoadingDetail("正在准备十二个月的相册与信"),this.ensureReader(),this.letter=this.letter||new Ql({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music||(this.music=new jl({enabled:!!et.options.sound,volume:et.options.musicVolume??1,onState:t=>this.ui.setSoundState(t)})),this.chimes=this.chimes||new Bh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state);try{this.albumContent=await ec(),zh(this.albumContent),this.ui.applyAlbum(this.albumContent),this.letter.setContent(this.albumContent.letter),this.photos=await tc({onProgress:t=>this.ui.setLoading(.18+t*.68)})}catch(t){this.errors.push(`fallback album: ${t}`),this.albumContent=null,this.photos=Ju()}this.ensureReader(),this.ui.applyAlbum(this.albumContent||{meta:{...et,starLines:et.star?.lines||[]},frames:this.photos,chapters:[],letter:et.letter}),this.ui.buildA11y(this.photos,t=>this.showStaticPhoto(t)),this.egg={act:"open",open:!0,busy:!1,update(){},trigger(){return!1},close(){return!1}},this.ui.showStaticCard({onStar:()=>this.staticMagic(),onPhoto:t=>this.showStaticPhoto(t),onOpenLetter:()=>this.openLetter(),onToggleSound:()=>this.toggleSound(),photos:this.photos,album:this.albumContent,showMonths:this.forceFallback}),this.ui.setSoundState(this.music.state),this.ui.setLoading(1),this.ui.setLoadingDetail(""),this.ui.finishLoading(),this.ready=!0,this.music.tryAutoplay().catch(()=>{}),this.exposeApi()}staticMagic(){this.ui?.playStaticMagic?.(),this.chimes?.star?.(),this.music?.setScene("open",{fade:2.2})}showStaticPhoto(e){if(!this.photos?.length)return;const t=Math.max(0,Math.min(this.photos.length-1,Number(e)||0));this.focusIndex=t,this.ensureReader(),this.reader.showMonth(t,{trigger:document.activeElement}),this.chimes?.photo?.(),this.stage?.classList.add("is-focus"),this.ui?.setFocusModeUI?.(!0)}ensureReader(){return this.reader||(this.reader=new Qu({onClose:()=>this.closeFocus(),onOpenLetter:()=>this.openLetter(),onMonthChange:e=>{this.focusIndex>=0&&(this.focusIndex=e)}})),this.reader&&this.photos?.length&&this.reader.setAlbum({frames:this.photos,chapters:this.albumContent?.chapters||[],letter:this.albumContent?.letter||et.letter}),this.reader}showFallback(e){if(this.fallbackMode){this.ui?.toast?.("贺卡模式已经打开",1800);return}if(this.canHandOffLite()&&/webgl/i.test(String(e?.message||e||""))){this.switchToLite("WebGL init failed");return}this.startFallback(e)}offerLite(e=""){if(!this.liteOffered){if(this.liteOffered=!0,window.__EVERGREEN_STANDALONE__){this.health.record("compatibility-suggested",{reason:e,standalone:!0});return}this.health.record("compatibility-suggested",{reason:e}),this.ui?.showCompatibilityPrompt?.(e,()=>this.switchToLite(e))}}canHandOffLite(){return!window.__EVERGREEN_STANDALONE__&&!this.forceFallback}switchToLite(e=""){if(!this.canHandOffLite()){this.ui?.toast?.("当前是离线单文件，轻量贺卡已内置",2200);return}try{sessionStorage.setItem("evergreen-lite-handoff",JSON.stringify({reason:e,at:Date.now(),track:this.music?.state?.currentTrack||this.music?.state?.desiredTrack||"christmas",unlocked:!!this.music?.state?.unlocked,eggOpen:this.egg?.act==="open"||this.egg?.act==="revealing",photoIndex:Number.isInteger(this.reader?.monthIndex)&&this.reader.monthIndex>=0?this.reader.monthIndex:Number.isInteger(this.focusIndex)?this.focusIndex:-1,photoOpen:!!this.reader?.open,pageIndex:this.reader?.pageIndex??0,letterStage:this.letter?.stage||"closed",letterScroll:this.letter?.el?.paper?.scrollTop||0,quality:this.quality?.level||3}))}catch{}const t=new URL("./lite.html",window.location.href);t.searchParams.set("from","auto"),window.location.href=t.href}async init(){this.bootPhases={};const e=r=>{this.bootPhases[r]=Math.round(performance.now())};this._mark=e,e("start"),this.ui=new Oh,this.boot=new Ix({ui:this.ui,health:this.health,marks:e}),this.boot.set(.04,"正在准备第一束灯光"),this.mobile=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.adaptive=this.params.get("adaptive")!=="0",this.dprCap=this.mobile?et.performance.maxPixelRatioMobile:et.performance.maxPixelRatioDesktop,this.initialLevel=zu({mobile:this.mobile,forced:this.forcedQuality});try{this.albumContent=await ec(),zh(this.albumContent),this.ui.applyAlbum(this.albumContent)}catch(r){this.errors.push(`album: ${r}`),this.albumContent=null}this.letter=new Ql({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.albumContent&&this.letter.setContent(this.albumContent.letter),this.music=new jl({enabled:!!et.options.sound,volume:et.options.musicVolume??1,onState:r=>this.ui.setSoundState(r)}),this.chimes=new Bh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state),this.photos=await tc({onProgress:r=>this.boot.set(.05+r*.09,"正在整理十二个月的封面")}),this.ensureReader(),this.boot.set(.14,"正在搭建冬夜"),this.renderer=new hx({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=pt,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(new ve(et.theme.ink),1);const t=Math.max(1,this.stage.clientWidth),n=Math.max(1,this.stage.clientHeight);this.renderer.setSize(t,n,!1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(r,a,o,c)=>{const l=r.getProgramInfoLog(a)||"",h=r.getShaderInfoLog(o)||"",u=r.getShaderInfoLog(c)||"";this.health.record("shader-error",{program:String(l).slice(0,500),vertex:String(h).slice(0,500),fragment:String(u).slice(0,500)}),this.errors.push(`shader: ${String(l||h||u).slice(0,240)}`)},this.assets=new Lx({renderer:this.renderer,health:this.health,retries:1,timeout:this.mobile?9e3:7e3}),e("renderer"),this.scene=new ou,this.scene.fog=new yl("#0a2024",.021),this.scene.background=new ve(et.theme.ink),this.camera=new wn(38,t/n,.1,140),this.cameraRig=new gx(this.camera),this.cameraRig.setAspect(t/n),this.cameraRig.autoRotate=!!et.options.autoRotate,this.cameraRig.autoSpeed=et.options.idleSpeed??.035,e("preWorld"),this.post=new Ax(this.renderer,this.scene,this.camera,{mobile:this.mobile,grain:this.params.get("grain")}),this.setupLights(),this.setupWorld(),e("world"),this.quality=new Cx({renderer:this.renderer,post:this.post,forced:this.forcedQuality,onLevelChange:r=>{this.post.setQuality(r),this.stage.classList.toggle("is-direct",r>=3),this.applySnowDensity(r),this.applyNeedleDensity(r),this.resizePending=!0},onCompatibility:r=>this.offerLite(r)}),this.mobile=this.quality.mobile,this.quality.apply(),this.ui.bind({onClosePhoto:()=>this.closeFocus(),onCloseEgg:()=>this.exitEgg(),onToggleSound:()=>this.toggleSound(),onVolume:r=>this.music.setVolume(r),onStarKey:()=>this.illuminate(),onOpenLetter:()=>this.openLetter()}),this.bindSettings(),this.ui.setSoundState(this.music.state),this.ui.setStarKeyVisible(!1),e("quality"),this.egg=fM({star:this.star,ribbon:this.ribbon,tree:this.tree,decor:this.decor,magic:this.magic,cameraRig:this.cameraRig,ui:this.ui,chime:this.chimes,audio:this.music,reducedMotion:this.reduceMotion}),this.input=new vx(this.canvas,{onDrag:(r,a)=>{this.focusIndex<0&&!this.reader?.open&&this.cameraRig.drag(r,a)},onZoom:r=>{this.focusIndex<0&&!this.reader?.open&&this.cameraRig.zoomBy(r)},onTap:(r,a)=>this.handleTap(r,a),onPointerMove:(r,a,o,c,l)=>this.handlePointerMove(r,a,o,c,l),onPointerLeave:()=>this.handlePointerLeave(),onPointerUp:()=>{this.hoverDirty=!0}}),this.bindWindowEvents(),this.resize(),this.applySnowDensity(this.quality.level),this.applyNeedleDensity(this.quality.level),this.ui.buildA11y(this.photos,r=>this.focusPhoto(r)),this.ui.buildMonthIndex(this.photos,r=>this.turnToMonth(r)),this.cameraRig.update(.016,0);const s=this.compileBootShaders().finally(()=>{this.destroyed||(this.startLoop(),e("loop"))});this.clock=null,this.lastFrame=performance.now(),this.boot.set(.3,"正在准备灯光与树影"),this.finishBoot(s),e("finishBoot"),this.exposeApi()}setupLights(){this.hemi=new hp("#7fa8ad","#040d11",.78),this.scene.add(this.hemi),this.keyLight=new to("#c4d9de",1.35),this.keyLight.position.set(-5.5,10,7),this.scene.add(this.keyLight),this.treeGlow=new an("#ffb26e",7.2,13,2),this.treeGlow.position.set(0,3.9,4.8),this.scene.add(this.treeGlow),this.mobile||(this.treeTopGlow=new an("#ffc07a",4.6,8,2),this.treeTopGlow.position.set(-.4,6.5,4.2),this.scene.add(this.treeTopGlow),this.fillLight=new an("#ffd0a3",2.8,13,2),this.fillLight.position.set(3.6,2.2,6.2),this.scene.add(this.fillLight)),this.rimLight=new an("#70c9c3",5.6,16,2),this.rimLight.position.set(-5.5,4.2,-6),this.scene.add(this.rimLight),this.mobile||(this.baseGlow=new an("#ffc185",2.2,6.2,2),this.baseGlow.position.set(.9,2.35,4.2),this.scene.add(this.baseGlow),this.leftFill=new an("#b9dcd6",2.5,14,2),this.leftFill.position.set(-5.6,5.2,5.4),this.scene.add(this.leftFill)),this.moonLight=new to("#8fc6d2",.8),this.moonLight.position.set(-12,16,-18),this.scene.add(this.moonLight),this.snowRake=new to("#a9cdd5",.68),this.snowRake.position.set(-14,4,7),this.scene.add(this.snowRake)}setupWorld(){const e=this.initialLevel,t=e===3?.82:e===2?.92:1,n=this.mobile?54e3:9e4;this.tree=f_({scheme:this.treeScheme,density:t,needleCount:n,needleTiers:this.mobile?7:10,seed:20261225,assets:this.assets}),this.scene.add(this.tree.group),this.decor=b_(this.tree,{mobile:this.mobile}),this.scene.add(this.decor.group),this.params.get("bulblights")==="0"&&this.decor.setBulbLighting(!1),this.star=C_({touch:this.mobile}),this.scene.add(this.star.group);const s=Math.max(1,this.stage.clientWidth),r=Math.max(1,this.stage.clientHeight);this.ribbon=F_(this.photos,{preset:tl(s,r),anisotropy:this.renderer.capabilities.getMaxAnisotropy(),onPhotoReady:()=>{this.photoLoaded+=1},onPhotoError:(o,c)=>{this.photoLoaded+=1,this.errors.push(`cover ${o+1} failed to decode`),this.health.record("photo-error",{index:o,source:"month-cover",error:String(c?.message||c)})},onFrameError:o=>{this.health.record("frame-error",{index:o,source:"month-frame"})}}),this.scene.add(this.ribbon.group);const a=e===3?.55:e===2?.8:1;this.snow=z_(a),this.scene.add(this.snow.group),this.reduceMotion&&(this.cameraRig.autoRotate=!1,this.snow.setRate(.3)),this.sky=H_(),this.scene.add(this.sky.mesh),this.scene.add(this.sky.dots),this.ground=q_({mobile:this.mobile}),this.scene.add(this.ground.group),this.winter=Q_({sampleHeight:this.ground.sampleHeight,low:this.initialLevel===3}),this.winter.setViewport(s,r),this.scene.add(this.winter.group),this.environmentV5=uM({sampleHeight:this.ground.sampleHeight,mobile:this.mobile,assets:this.assets}),this.scene.add(this.environmentV5.group),this.magic=wM({topY:Mt.baseY+Mt.height+.52,baseY:.55,height:Mt.height,quality:this.initialLevel,touch:this.mobile}),this.magic.group.visible=!1,this.scene.add(this.magic.group),this.softwareRenderer=RM(this.renderer),this.environment=this.softwareRenderer?Ux():Nx(this.renderer),this.decor.setEnvironment(this.environment.texture),this.ribbon.setEnvironment(this.environment.texture),this.star.material.envMap=this.environment.texture,this.star.material.needsUpdate=!0,this.haloMode&&this.ribbon.setHaloMode(!0)}applySnowDensity(e){this.snow&&this.snow.setDensity(e===3?.55:e===2?.8:1)}applyNeedleDensity(e){if(this.tree){if(this.tree.scheme==="v5"){this.tree.setNeedleRatio(e===3?.78:e===2?.9:1,e===3?.62:e===2?.84:1);return}if(this.tree.scheme==="v4"){this.tree.setNeedleRatio(e===3?.82:e===2?.92:1);return}this.tree.scheme==="needle"&&this.tree.setNeedleRatio(e===3?.48:e===2?.74:1)}}bindWindowEvents(){const e=this.abort.signal;this.onResize=()=>{this.resizePending=!0},window.addEventListener("resize",this.onResize,{signal:e}),window.visualViewport?.addEventListener("resize",this.onResize,{signal:e}),window.addEventListener("keydown",n=>{if(this.letter?.open){n.key==="Escape"&&this.closeLetter();return}this.reader?.open||n.key==="Escape"&&(this.focusIndex>=0?this.closeFocus():this.egg&&this.egg.act!=="sealed"&&this.exitEgg())},{signal:e});const t=()=>{this.music?.state.enabled&&!this.music.state.playing&&this.music.unlock().catch(()=>{})};window.addEventListener("pointerdown",t,{signal:e,once:!0}),window.addEventListener("keydown",t,{signal:e,once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.stopLoop(),this.music?.setHidden(!0)):this.contextLost||(this.lastFrame=performance.now(),this.startLoop(),this.music?.setHidden(!1))},{signal:e}),this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.health.record("context-lost",{}),this.stopLoop(),this.ui?.showRecovering?.(),this.ui.toast("画面暂时中断，正在等待图形上下文恢复…",4e3),this.errors.push("webgl context lost"),clearTimeout(this.recoveryTimer),this.recoveryTimer=setTimeout(()=>{if(this.contextLost&&!this.fallbackMode){if(this.canHandOffLite()){this.switchToLite("WebGL context lost");return}this.startFallback(new Error("WebGL context did not recover")).catch(()=>{})}},3200)},{signal:e}),this.canvas.addEventListener("webglcontextrestored",()=>{if(this.contextLost=!1,clearTimeout(this.recoveryTimer),this.recoveryTimer=0,this.lastFrame=performance.now(),this.destroyed||this.fallbackMode){this.health.record("context-restored-ignored",{fallbackMode:this.fallbackMode});return}this.health.record("context-restored",{}),this.ui?.hideRecovering?.();const n=this.tree?.getTextureSnapshot?.()??[];for(const r of n)if(r.map&&this.renderer?.initTexture)try{this.renderer.initTexture(r.map)}catch{}(this.renderer.compileAsync?this.renderer.compileAsync(this.scene,this.camera).catch(()=>null):Promise.resolve(null)).finally(()=>{this.destroyed||this.fallbackMode||this.contextLost||(this.health.record("context-restore-render",{textures:n.length,treeReady:this.tree?.ready?"promise":"unknown"}),this.startLoop(),this.ui.toast("画面已恢复"))})},{signal:e}),window.addEventListener("error",this.onWindowError,{signal:e}),window.addEventListener("unhandledrejection",n=>{this.errors.push(`promise: ${n.reason}`),this.health.record("unhandled-rejection",{reason:String(n.reason).slice(0,400)})},{signal:e})}resize(){if(!this.renderer)return;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);if(this.lastWidth=e,this.lastHeight=t,this.renderer.setPixelRatio(this.quality?this.quality.dpr:Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cameraRig.setAspect(e/t),this.post.setSize(e,t),this.ribbon){this.ribbon.setViewport(e,t);const n=tl(e,t);this.ribbon.state.preset!==n&&this.ribbon.relayout(n)}this.winter?.setViewport(e,t),xn.pixelRatio.value=this.renderer.getPixelRatio(),this.resizePending=!1}needsResize(){if(!this.renderer)return!1;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);return this.resizePending||e!==this.lastWidth||t!==this.lastHeight}startLoop(){if(this.rafId||this.destroyed||this.fallbackMode||this.contextLost||document.hidden)return;this.lastFrame=performance.now();const e=()=>{if(this.destroyed||this.fallbackMode||this.contextLost){this.rafId=0;return}this.rafId=requestAnimationFrame(e);const t=performance.now(),n=Math.max(0,(t-this.lastFrame)/1e3),s=Math.min(n,.05);this.lastFrame=t,this.lastRawDelta=n,this.lastSimDelta=s,this.frameCount+=1,n>.5&&this.health.record("long-frame",{ms:Math.round(n*1e3)});const r=document.visibilityState==="visible"&&n<1.5;r&&(this.realElapsed+=n,this.fps=this.fps*.9+1/Math.max(n,.001)*.1);const a=s*this.timeScale,o=r?n*this.timeScale:0;r&&(this.elapsed+=a),xn.time.value=this.elapsed,this.renderTick(a,r?n:0,o)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0}viewScale(){const e=vn.degToRad(this.camera.fov);return this.renderer.domElement.height/(2*Math.tan(e/2))}renderTick(e,t,n=e){this.needsResize()&&this.resize(),this.stepWorld(e,n),this.hoverDirty&&this.focusIndex<0&&this.updateHover(),this.renderer.info.reset(),this.post.render(t),this.captureInfo(),this.ready&&this.adaptive&&this.timeScale>0&&this.quality.tick(t)}stepWorld(e,t=e){this.cameraRig.update(e,this.elapsed);const n=this.viewScale();this.egg.update(e,this.elapsed,n,t),this.camera.userData.viewScale=n,this.star.update(this.camera,this.elapsed,e),this.decor.update(this.camera,this.renderer.domElement.height,this.egg.open?.7:0),this.ribbon.update(e,this.elapsed,this.camera),this.snow.update(e,this.camera,this.renderer.domElement.height,1),this.winter.update(e,this.elapsed),this.environmentV5.update(this.elapsed,this.camera),this.post.setFocus(!1),this.post.updateFocus(e),document.body.dataset.act!==this.egg.act&&(document.body.dataset.act=this.egg.act)}advance(e){this.needsResize()&&this.resize();const t=Oe(Number(e)||0,0,16),n=1/60;let s=0;for(;s<t;){const r=Math.min(n,t-s);this.elapsed+=r,xn.time.value=this.elapsed,this.realElapsed+=r,this.stepWorld(r),s+=r}this.renderer.info.reset(),this.post.render(n),this.captureInfo()}captureInfo(){const e=this.renderer.info;this.lastInfo={drawCalls:e.render.calls,triangles:e.render.triangles,points:e.render.points,lines:e.render.lines,programs:e.programs?.length??0,geometries:e.memory.geometries,textures:e.memory.textures}}handlePointerMove(e,t,n,s,r){this.pointerInside=!0,this.hoverDirty=!0,this.lastPointer.x=n,this.lastPointer.y=s,r==="mouse"&&this.cameraRig.setPointer(e,t)}handlePointerLeave(){this.pointerInside=!1,this.hoverDirty=!1,this.cameraRig.setPointer(0,0),this.ribbon.setHover(-1),this.star.setHovered(!1),this.canvas.classList.remove("is-pointing")}updateHover(){if(this.hoverDirty=!1,!this.pointerInside)return;const e=this.pick(this.lastPointer.x,this.lastPointer.y);this.star.setHovered(e?.type==="star"),e?.type==="photo"?(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(e.index)):(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(-1)),e||this.canvas.classList.remove("is-pointing")}pick(e,t){if(!this.ribbon||!this.star)return null;const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.scene.updateMatrixWorld(!0);const s=[...this.ribbon.items.filter(a=>a.reveal>.72&&a.frontFactor>.15).map(a=>a.hit),this.star.hit],r=this.raycaster.intersectObjects(s,!1);for(const a of r){const o=a.object;let c=o,l=!0;for(;c;){if(c.visible===!1){l=!1;break}c=c.parent}if(l){if(o===this.star.hit)return{type:"star"};if(typeof o.userData.index=="number")return{type:"photo",index:o.userData.index}}}return null}handleTap(e,t){if(!this.ready)return;const n=this.pick(e,t);if(n?.type==="star"){this.toggleStar();return}if(n?.type==="photo"){this.focusPhoto(n.index);return}this.focusIndex>=0&&this.closeFocus()}toggleStar(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}if(this.egg.act==="igniting"||this.egg.act==="revealing"){this.egg.skip(),this.idleTime=0;return}this.egg.act==="open"&&this.exitEgg()}}illuminate(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}if(this.egg.act==="igniting"||this.egg.act==="revealing"){this.egg.skip(),this.idleTime=0;return}this.egg.act==="open"&&this.exitEgg()}}turnToMonth(e){const t=this.ribbon?.items?.[e];if(!t||this.fallbackMode||this.egg?.act==="sealed")return;if(this.reader?.open&&this.closeFocus(),t.group.visible&&t.frontFactor>.55&&t.reveal>.85){this.ui.setMonthIndexActive(-1),this.focusPhoto(e);return}const n=this.ribbon.group?.rotation?.y||0,s=Math.atan2(t.outward.x,t.outward.z)+n,r=Math.round((this.cameraRig.thetaGoal-s)/(Math.PI*2));this.cameraRig.userActive=3.4,this.cameraRig.thetaGoal=s+r*Math.PI*2,this.ui.setMonthIndexActive(e)}focusPhoto(e){if(!this.ready)return;if(this.fallbackMode){this.showStaticPhoto(e);return}if(!this.ribbon?.items[e]||this.egg?.act==="sealed")return;const n=this.photoScreenPosition(e);this.focusIndex=e,this.ensureReader(),this.cameraRig.locked=!0,this.ribbon?.setFrozen(!0),this.ui?.setFocusModeUI(!0),this.stage?.classList.add("is-focus"),this.reader.showMonth(e,{origin:n?{x:n.x,y:n.y}:null,trigger:document.activeElement}),this.chimes?.photo?.(),this.canvas?.classList.remove("is-pointing"),this.ribbon?.setHover(-1),this.post?.setFocus(!1)}stepFocus(e){this.reader?.open&&(e>0?this.reader.pageIndex>=(this.reader.month?.pages?.length||1)-1&&this.reader.monthIndex<11?this.reader.navigateMonth(this.reader.monthIndex+1):this.reader.turn(1):this.reader.turn(-1),this.focusIndex>=0&&(this.focusIndex=this.reader.monthIndex),this.chimes?.photo?.())}closeFocus(){this.focusIndex<0&&!this.reader?.open||(this.reader?.close(),this.ribbon?.setFrozen(!1),this.ribbon?.setFocus(-1),this.ribbon&&(this.ribbon.group.visible=!0),this.ui?.setFocusModeUI(!1),this.stage?.classList.remove("is-focus"),this.cameraRig&&(this.cameraRig.locked=!1,this.cameraRig.clearOverride()),this.focusIndex=-1,this.idleTime=0,this.chimes?.click?.(),this.post?.setFocus(!1))}bindSettings(){const e=document.getElementById("settings-toggle"),t=document.getElementById("settings-menu");if(!e||!t)return;const n=()=>{t.hidden=!0,e.setAttribute("aria-expanded","false")},s=()=>{for(const r of t.querySelectorAll("[data-quality]")){const a=Number(r.dataset.quality)==="high"?1:3;r.classList.toggle("is-active",this.quality?.level===a)}};e.addEventListener("click",r=>{r.stopPropagation();const a=t.hidden;t.hidden=!a,e.setAttribute("aria-expanded",String(a)),a&&s()},{signal:this.abort.signal}),t.addEventListener("click",r=>{const a=r.target.closest("[data-quality]");if(a){const o=a.dataset.quality==="high"?1:3;this.quality?.setUserLevel(o);try{localStorage.setItem("evergreen-quality",a.dataset.quality)}catch{}s(),this.chimes?.click(),this.ui?.toast?.(o===1?"已切换到高清模式":"已切换到流畅模式",1600),n();return}if(r.target.closest("[data-compat]")){const o=new URL(window.location.href);o.searchParams.set("fallback","1"),o.searchParams.delete("quality"),window.location.href=o.toString()}},{signal:this.abort.signal}),document.addEventListener("click",r=>{r.target.closest(".settings")||n()},{signal:this.abort.signal}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n()},{signal:this.abort.signal})}openLetter(){this.letter?.enabled&&(!this.fallbackMode&&this.egg?.act==="sealed"||((this.reader?.open||this.focusIndex>=0)&&this.closeFocus(),this.quality?.setLocked(!0),this.stage?.classList.add("is-letter"),this.letter.show(),this.chimes?.click()))}closeLetter(){this.letter?.close(),this.quality?.setLocked(!1),this.stage?.classList.remove("is-letter"),this.chimes?.click()}getPhotoPose(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.photos[e],s=new T;t.group.getWorldDirection(s),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize();const r=t.group.getWorldPosition(new T),a=this.camera.position.clone().sub(r);return s.dot(a)<0&&s.negate(),{index:e,position:r,normal:s,title:n?.title||et.defaultPhotoTitle,date:n?.date||"",note:n?.note||"",width:t.width,height:t.height}}exitEgg(){!this.egg||this.egg.act==="sealed"||(this.focusIndex>=0&&this.closeFocus(),this.egg.close(),this.idleTime=0,this.ribbon?.setHaloMode(!1))}async toggleSound(){if(this.music.state.playing){this.music.disable(),this.chimes.setEnabled(!1),this.ui.toast("声音已关闭",1600);return}this.chimes.setEnabled(!0),await this.music.enable()?(this.chimes.click(),this.ui.toast("声音已开启",1600)):this.music.state.error?this.ui.toast("音乐加载失败，请检查网络后再点一次重试",2800):this.ui.toast("浏览器还在等待一次点击，再试一次即可",2400)}photoScreenPosition(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return this.tmpVec.setFromMatrixPosition(t.group.matrixWorld),this.tmpVec.project(this.camera),{x:n.left+(this.tmpVec.x*.5+.5)*n.width,y:n.top+(-this.tmpVec.y*.5+.5)*n.height,visible:this.tmpVec.z<1&&t.group.visible&&t.group.scale.x>.1&&t.reveal>.72&&t.opacity>.2,reveal:t.reveal,opacity:t.opacity,width:t.width,height:t.height}}photoScreenRect(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();if(n.width<1||n.height<1)return null;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const s=t.width*.56,r=t.height*.6,a=[[-s,-r],[s,-r],[s,r],[-s,r]];let o=1/0,c=1/0,l=-1/0,h=-1/0;for(const[d,f]of a){this.tmpVec.set(d,f,.05).applyMatrix4(t.group.matrixWorld).project(this.camera);const g=this.tmpVec.x*.5+.5,v=-this.tmpVec.y*.5+.5;o=Math.min(o,g),l=Math.max(l,g),c=Math.min(c,v),h=Math.max(h,v)}const u=.025;return{cx:(o+l)*.5,cy:(c+h)*.5,hx:(l-o)*.5+u,hy:(h-c)*.5+u}}async finishBoot(e=Promise.resolve(null)){const t=(this.bootToken||0)+1;this.bootToken=t,this.boot.transition("CORE_ASSET_LOADING","正在展开树冠");const n=this.tree?.ready||this.tree?.texturePromise||Promise.resolve(!0),s=await this.boot.wait(n,{timeout:this.mobile?6500:6e3,fallback:!1,label:"正在展开树冠",weight:.34}),r=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("CORE_ASSET_LOADING","正在唤醒远处森林");const a=await this.boot.wait(this.environmentV5?.forestReady||Promise.resolve(!1),{timeout:this.mobile?4500:3500,fallback:!1,label:"正在唤醒远处森林",weight:.08}),o=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("SHADER_PREPARING","正在编译第一束灯光");const c=await this.boot.wait(e,{timeout:this.mobile?4200:6500,fallback:!1,label:"正在点亮灯饰",weight:.22}),l=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("RENDER_VALIDATING","正在检查树冠与森林");const h=await this.boot.wait(this.waitForFirstFrame(3500),{timeout:4200,fallback:!1,label:"正在调整最后一束光",weight:.12}),u=this.boot.lastWait;if(t!==this.bootToken)return;const d=this.validateBootRender({treeResult:s,treeWait:r,forestResult:a,forestWait:o,compileResult:c,compileWait:l,frameResult:h,frameWait:u});if(!d.ok){this.boot.transition("FAILED_RECOVERABLE",d.reason),this.health.record("boot-validation-failed",d),await this.startFallback(new Error(`首屏未通过渲染校验: ${d.reason}`));return}this.boot.transition(d.degraded?"READY_DEGRADED_3D":"READY_3D",d.reason),this.boot.finish("圣诞夜准备好了"),this.ready=!0,this.ui.finishLoading(),this.ui.setStarKeyVisible(!0),this.ui.setHint(et.star?.hint||Xu),this.ui.setFocusModeUI(!1),this.scheduleMagicPrecompile(),this.music.tryAutoplay().catch(()=>{}),this.ui.setSoundState(this.music.state),this.reduceMotion?(this.cameraRig.radius=this.cameraRig.baseRadius,this.cameraRig.phi=this.cameraRig.basePhi,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi):(this.cameraRig.radius=this.cameraRig.baseRadius*1.16,this.cameraRig.phi=1.41,this.cameraRig.theta=this.cameraRig.theta+.28,this.cameraRig.thetaGoal=this.cameraRig.theta-.28,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi)}validateBootRender({treeResult:e,treeWait:t,forestResult:n,forestWait:s,compileResult:r,compileWait:a,frameResult:o,frameWait:c}){const l=this.lastInfo||{},h=this.renderer?.getContext?.(),u=this.renderer?.domElement,d=[];this.tree?.group?.traverse?.(M=>{M.isMesh&&M.geometry&&d.push(M)});const f=!!(this.tree?.textureState?.a?.ready||this.tree?.textureState?.b?.ready||d.some(M=>M.material?.map?.image)),g=this.environmentV5?.getForestState?.()||[],v=g.some(M=>M.visible&&M.materialVisible&&M.texture),p=g.some(M=>/backdrop/.test(M.name)&&M.visible&&M.texture),m=!!o&&(l.drawCalls||0)>0&&(l.triangles||0)>2e3,S=!!(h?.isContextLost?.()||this.contextLost),b=!!(this.tree?.group?.visible&&d.length>0&&d.some(M=>M.visible)),x=[];(t?.timedOut||t?.rejected)&&!f&&x.push("树冠纹理超时且没有兜底"),a?.timedOut&&!m&&x.push("Shader 编译超时且没有可验证首帧"),(a?.rejected||r===!1)&&(m||x.push("Shader 编译失败且没有可验证首帧")),(c?.timedOut||!m)&&x.push("首帧没有可验证的绘制"),b||x.push("主树冠对象不可见"),f||x.push("树冠没有可用纹理"),S&&x.push("WebGL 上下文丢失"),(!u||u.width<2||u.height<2)&&x.push("画布尺寸无效"),v||p||x.push("森林与森林兜底都不可见");const E=!!(!e||t?.timedOut||s?.timedOut||!n||a?.timedOut||r===!1||!v);return{ok:x.length===0,degraded:E,reason:x.length?x.join("；"):E?"主场景已渲染，部分资源使用了兜底":"主树冠、森林与首帧均已验证",checks:{treeWait:t,compileWait:a,frameWait:c,hasFrame:m,drawCalls:l.drawCalls||0,triangles:l.triangles||0,treeVisible:b,treeHasTexture:f,forestVisible:v,backdrop:p,contextLost:S,canvas:u?[u.width,u.height]:null,bootHistory:this.boot.history.slice(-8)}}}waitForFirstFrame(e=3500){return new Promise(t=>{const n=performance.now(),s=()=>{if((this.lastInfo?.drawCalls||0)>0&&(this.lastInfo?.triangles||0)>0){this.health.record("first-frame",{drawCalls:this.lastInfo.drawCalls,triangles:this.lastInfo.triangles,textures:this.lastInfo.textures,programs:this.lastInfo.programs}),t(!0);return}if(performance.now()-n>e){this.health.record("first-frame-timeout",{timeout:e}),t(!1);return}requestAnimationFrame(s)};s()})}async compileBootShaders(){let e=!0;if(!this.renderer?.compileAsync)return!0;await Promise.race([Promise.resolve(this.tree?.ready).catch(()=>null),new Promise(a=>setTimeout(a,this.mobile?6e3:7e3))]);const t=[];for(const a of[this.ribbon?.group,this.magic?.group])a?.parent===this.scene&&(this.scene.remove(a),t.push(a));const n=this.renderer.getRenderTarget(),s=this.post?.composer?.renderTarget1??null;s&&this.renderer.setRenderTarget(s);const r=performance.now();try{if(this.params.get("shaderfail")==="1")throw new Error("injected shader compile failure");await this.renderer.compileAsync(this.scene,this.camera),this.health.record("shader-compiled",{group:"core-scene",ms:Math.round(performance.now()-r),programs:this.renderer.info.programs?.length??0}),await this.warmGroupTextures(this.scene,"core-scene")}catch(a){e=!1,this.health.record("shader-compile-error",{group:"core-scene",error:String(a?.message||a)})}finally{this.renderer.setRenderTarget(n);for(const a of t)this.scene.add(a)}return this.params.get("prof")==="1"&&(this.health.record("program-keys-boot",{keys:(this.renderer.info.programs??[]).map(a=>String(a.cacheKey))}),this._bootMaterialKeys=new Map,this.scene.traverse(a=>{const o=Array.isArray(a.material)?a.material:[a.material];for(const c of o){if(!c)continue;const l=this.renderer.properties.get(c).currentProgram;l&&this._bootMaterialKeys.set(c.uuid,{object:a.name||a.type,key:String(l.cacheKey),version:c.version,hasMap:!!c.map,type:c.type})}})),e}async warmGroupTextures(e,t=""){if(!this.renderer?.initTexture)return;const n=new Set,s=o=>{o?.isTexture&&o.image&&n.add(o)};if(e.traverse(o=>{const c=Array.isArray(o.material)?o.material:[o.material];for(const l of c)if(l){for(const h of["map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","bumpMap","aoMap","envMap","lightMap"])s(l[h]);if(l.uniforms)for(const h of Object.values(l.uniforms))h?.value?.isTexture&&s(h.value)}}),!n.size)return;const r=performance.now();let a=0;for(const o of n){try{this.renderer.initTexture(o)}catch{}a+=1,a%4===0&&await new Promise(c=>requestAnimationFrame(c))}this.health.record("textures-warmed",{group:t,count:n.size,ms:Math.round(performance.now()-r)})}scheduleMagicPrecompile(){if(!this.renderer?.compileAsync||!this.magic)return;const e=setTimeout(async()=>{if(this.disposed)return;if(this.ribbon?.group){const n=performance.now();try{await this.renderer.compileAsync(this.ribbon.group,this.camera,this.scene),await this.warmGroupTextures(this.ribbon.group,"ribbon-deferred"),this.health.record("ribbon-precompiled",{ms:Math.round(performance.now()-n),programs:this.renderer.info.programs?.length??0})}catch{this.health.record("ribbon-precompile-skipped",{ms:Math.round(performance.now()-n)})}}if(this.disposed||this.magic.active)return;this.magic.group.visible=!0;const t=performance.now();this.renderer.compileAsync(this.magic.group,this.camera,this.scene).then(()=>this.warmGroupTextures(this.magic.group,"magic-deferred")).catch(()=>null).finally(()=>{this.magic?.active||(this.magic.group.visible=!1),this.health.record("magic-precompiled",{ms:Math.round(performance.now()-t),programs:this.renderer.info.programs?.length??0})})},1600);this.timers?.add?.(e),this.magicPrecompileTimer=e}waitForPhotos(e=15e3){return new Promise(t=>{const n=performance.now(),s=()=>{const r=this.photos.length?this.photoLoaded/this.photos.length:1;if(this.ui.setLoading(.3+r*.62),this.photoLoaded>=this.photos.length||performance.now()-n>e){t();return}setTimeout(s,80)};s()})}stats(){const e=this.lastInfo||{};return{ready:this.ready,mode:this.mode,act:this.act,bootState:this.boot?.state||(this.fallbackMode?"READY_LITE":"BOOT"),bootHistory:this.boot?.history?.slice(-12)||[],fps:Number(this.fps.toFixed(1)),lastRawDelta:Number(this.lastRawDelta.toFixed(4)),lastSimDelta:Number(this.lastSimDelta.toFixed(4)),frameCount:this.frameCount,camera:this.camera?this.camera.position.toArray().map(t=>Number(t.toFixed(2))):null,drawCalls:e.drawCalls??0,triangles:e.triangles??0,points:e.points??0,lines:e.lines??0,geometries:e.geometries??0,textures:e.textures??0,programs:e.programs??0,lights:(()=>{let t=0,n=0;return this.scene?.traverse(s=>{s.isLight&&s.visible&&(t+=1,s.isPointLight&&(n+=1))}),{total:t,point:n}})(),dpr:this.renderer?.getPixelRatio()??0,size:[this.renderer?.domElement.width??0,this.renderer?.domElement.height??0],canvasCss:this.renderer?[this.renderer.domElement.clientWidth,this.renderer.domElement.clientHeight]:null,qualityInfo:this.quality?.snapshot?.()??null,forest:this.environmentV5?.getForestState?.()??null,forestStatus:this.environmentV5?.getForestStatus?.()??null,compatibility:{offered:!!this.liteOffered,suggested:!!this.quality?.compatSuggested,reason:this.quality?.lastAdvice||"",lowSince:Number(this.quality?.lowSince?.toFixed?.(1)||0)},photos:this.photos?.length??0,loaded:this.photoLoaded,photoAspects:this.photos?.map(t=>Number(Number(t.aspect).toFixed(3)))??[],visiblePhotos:this.ribbon?.visibleCount??0,revealed:this.ribbon?.revealed??!1,needles:this.tree?.getInstanceStats?.().needles.visible??0,treeInstances:this.tree?.getInstanceStats?.()??null,treeScheme:this.tree?.scheme??"",halo:!!this.haloMode,quality:this.quality?.level??0,software:!!this.softwareRenderer,music:this.music?.state??null,musicContext:this.music?.contextState??"none",bootPhases:this.bootPhases||null,assets:this.assets?.snapshot?.()??null,health:this.health?.snapshot?.()??null,treeTextures:this.tree?.getTextureSnapshot?.()??null,loading:{progress:this.boot?.progress??null,detail:this.boot?.detail??"",visible:!this.ui?.el?.loading?.classList.contains("is-done")},errors:this.errors.slice(),heapMB:performance.memory&&performance.memory.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576):null}}exposeApi(){const e=this;window.__evergreen={app:e,get ready(){return e.ready},get mode(){return e.mode},get act(){return e.act},get focusIndex(){return e.focusIndex},stats:()=>e.stats(),focusPhoto:t=>e.focusPhoto(t),turnToMonth:t=>e.turnToMonth(t),closeFocus:()=>e.closeFocus(),nextPhoto:()=>e.stepFocus(1),prevPhoto:()=>e.stepFocus(-1),toggleSound:()=>e.toggleSound(),setSound:async t=>t?e.music.enable():(e.music.disable(),!1),setVolume:t=>e.music.setVolume(t),musicState:()=>e.music?.debugState(),captureStream:()=>e.music?.captureStream??null,openLetter:()=>e.openLetter(),closeLetter:()=>e.closeLetter(),triggerStar:()=>e.toggleStar(),enterEgg:()=>e.illuminate(),exitEgg:()=>e.exitEgg(),photoScreenPosition:t=>e.photoScreenPosition(t),openAlbum:(t,n=0)=>{e.focusPhoto(t),e.reader?.open&&Number.isInteger(n)&&n>=0&&(e.reader.pageIndex=Math.min(n,(e.reader.month?.pages?.length||1)-1),e.reader.draw())},reader:()=>e.reader,setQuality:t=>{e.quality&&(e.quality.level=Oe(Number(t)||1,1,3),e.quality.apply())},freeze:()=>{e.timeScale=0},unfreeze:()=>{e.timeScale=1},setTimeScale:t=>{e.timeScale=Number(t)||0},advance:t=>e.advance(t),hoverPhoto:t=>e.ribbon?.setHover(t),setHalo:t=>{e.haloMode=!!t,e.ribbon?.setHaloMode(e.haloMode)},resetCamera:()=>{e.cameraRig&&(e.cameraRig.clearOverride(),e.cameraRig.thetaGoal=.22,e.cameraRig.radiusGoal=e.cameraRig.baseRadius,e.cameraRig.phiGoal=e.cameraRig.basePhi)},setView:(t={})=>{const n=e.cameraRig;n&&(n.autoRotate=!1,n.clearOverride(),Number.isFinite(t.theta)&&(n.theta=n.thetaGoal=t.theta),Number.isFinite(t.radius)&&(n.radius=n.radiusGoal=t.radius),Number.isFinite(t.phi)&&(n.phi=n.phiGoal=t.phi),Number.isFinite(t.targetY)&&(n.target.y=t.targetY),Number.isFinite(t.targetX)&&(n.target.x=t.targetX),Number.isFinite(t.targetZ)&&(n.target.z=t.targetZ),Number.isFinite(t.fov)&&(n.fov=n.fovGoal=t.fov))},errors:e.errors}}destroy(){if(!this.destroyed){this.destroyed=!0,this.stopLoop(),this.abort.abort(),this.magicPrecompileTimer&&clearTimeout(this.magicPrecompileTimer),this.input?.destroy(),this.ribbon?.dispose(),this.tree?.dispose(),this.decor?.dispose(),this.star?.dispose(),this.magic?.dispose(),this.snow?.dispose(),this.sky?.dispose(),this.ground?.dispose(),this.winter?.dispose(),this.environmentV5?.dispose(),this.environment?.dispose(),this.post?.dispose(),this.reader?.destroy(),this.letter?.destroy(),this.chimes?.dispose(),this.music?.dispose(),this.ui?.destroy();try{dx()?.vault?.revoke?.()}catch{}this.renderer?.dispose(),this.renderer?.forceContextLoss?.()}}}const ta="10.12.0",kh=`V${ta}`;function PM(i){return/MicroMessenger/i.test(i)?"WeChat":/Edg\//i.test(i)?"Edge":/Chrome\//i.test(i)?"Chrome":/Safari\//i.test(i)&&!/Chrome/i.test(i)?"Safari":/Firefox\//i.test(i)?"Firefox":"Unknown"}function Gh(){try{const i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl");if(!e)return{supported:!1,version:0};const t=e.getExtension("WEBGL_debug_renderer_info");return{supported:!0,version:e instanceof WebGL2RenderingContext?2:1,vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxRenderbufferSize:e.getParameter(e.MAX_RENDERBUFFER_SIZE)}}catch(i){return{supported:!1,version:0,error:String(i)}}}function LM(){try{return performance.getEntriesByType("resource").map(e=>({name:e.name.split("/").pop()?.split("?")[0]||"",type:e.initiatorType,ms:Math.round(e.duration),bytes:e.transferSize||0,status:e.responseStatus||null})).filter(e=>/\.(js|css|png|jpg|webp|m4a|woff2?|html)$/i.test(e.name)||e.bytes>0)}catch{return[]}}function IM(){try{const i=performance.getEntriesByType("navigation")[0];return i?{ttfbMs:Math.round(i.responseStart),htmlMs:Math.round(i.responseEnd),domReadyMs:Math.round(i.domContentLoadedEventEnd),loadMs:Math.round(i.loadEventEnd),transferBytes:i.transferSize||0}:null}catch{return null}}function DM(){if(new URLSearchParams(window.location.search).get("diag")!=="1")return null;const e=[];window.addEventListener("error",v=>{e.push({type:"error",message:String(v.message||v.error||"").slice(0,500),source:v.filename?String(v.filename).split("/").pop():"",line:v.lineno||null})}),window.addEventListener("unhandledrejection",v=>{e.push({type:"rejection",message:String(v.reason||"").slice(0,500)})});const t=document.createElement("section");t.className="diag",t.id="diag",t.setAttribute("role","dialog"),t.setAttribute("aria-label",`又和你跨年了 ${kh} 诊断报告`);const n=!!window.__EVERGREEN_STANDALONE__;t.innerHTML=`
    <div class="diag-shell">
      <header class="diag-head">
        <div>
          <p class="diag-kicker">EVERGREEN · NOCTURNE ${kh}</p>
          <h2>真机诊断</h2>
        </div>
        <button class="diag-close" type="button" aria-label="关闭诊断">关闭</button>
      </header>
      <p class="diag-note">报告只包含设备能力、资源状态和错误，不包含照片内容、信件正文或定位信息。</p>
      <div class="diag-actions">
        <button class="diag-refresh" type="button">刷新数据</button>
        <button class="diag-copy" type="button">复制报告</button>
        <button class="diag-download" type="button">下载 JSON</button>
        ${n?"":'<a class="diag-link" href="./diag.html" target="_blank" rel="noopener">独立检测页</a>'}
      </div>
      <pre class="diag-output" id="diag-output">正在读取设备信息…</pre>
    </div>
  `,document.body.appendChild(t);const s=t.querySelector("#diag-output"),r=t.querySelector(".diag-close"),a=t.querySelector(".diag-refresh"),o=t.querySelector(".diag-copy"),c=t.querySelector(".diag-download");let l=null;function h(){const v=window.__evergreen?.app,p=v?.stats?.()||{},m=!!document.getElementById("vault-gate"),S=v?.renderer?.domElement||document.getElementById("scene"),b=v?.quality?.snapshot?.()||null;let x=null;try{const A=v?.renderer?.getContext?.();if(A){const E=A.getExtension("WEBGL_debug_renderer_info");x={vendor:E?A.getParameter(E.UNMASKED_VENDOR_WEBGL):A.getParameter(A.VENDOR),renderer:E?A.getParameter(E.UNMASKED_RENDERER_WEBGL):A.getParameter(A.RENDERER),version:A.getParameter(A.VERSION),shading:A.getParameter(A.SHADING_LANGUAGE_VERSION),maxTextureSize:A.getParameter(A.MAX_TEXTURE_SIZE),contextLost:A.isContextLost()}}}catch(A){x={error:String(A)}}return{version:ta,generatedAt:new Date().toISOString(),url:location.href.split("?")[0],mode:m?"locked":window.__evergreen?.mode||(v?v.mode:"app-not-started"),ready:!!window.__evergreen?.ready,privateVaultLocked:m,failureLayer:m?"vault-gate":v?p.health?.contextLostCount?"graphics-context":p.software?"software-renderer":"none-detected":"page-startup",userAgent:navigator.userAgent,browser:PM(navigator.userAgent),isWeChat:/MicroMessenger/i.test(navigator.userAgent),language:navigator.language,online:navigator.onLine,screen:{dpr:window.devicePixelRatio||1,viewport:[window.innerWidth,window.innerHeight],canvasCss:S?[S.clientWidth,S.clientHeight]:null,canvasBuffer:S?[S.width,S.height]:null,rendererPixelRatio:v?.renderer?.getPixelRatio?.()??null},webgl:x||Gh(),quality:b,scene:v?{fps:p.fps,drawCalls:p.drawCalls,triangles:p.triangles,points:p.points,textures:p.textures,programs:p.programs,geometries:p.geometries,treeScheme:p.treeScheme,dpr:p.dpr,size:p.size}:null,forest:v?.environmentV5?.getForestState?.()||null,treeTextures:v?.tree?.getTextureSnapshot?.()||null,assets:v?.assets?.snapshot?.()||null,audio:p.music||v?.music?.state||null,boot:{phases:v?.bootPhases||null,firstFrameAt:p.health?.firstFrameAt??null,loading:p.loading||null},health:p.health||null,navigation:IM(),resources:LM(),errors:[...e||[],...p.errors||[]].slice(-30),privacy:"No photo bytes, letter text, location or account identifiers included."}}function u(){try{l=h(),s.textContent=JSON.stringify(l,null,2)}catch(v){s.textContent=JSON.stringify({version:ta,generatedAt:new Date().toISOString(),fatal:String(v),userAgent:navigator.userAgent,webgl:Gh()},null,2)}}async function d(){const v=s.textContent||"";try{await navigator.clipboard.writeText(v),o.textContent="已复制"}catch{const p=document.createElement("textarea");p.value=v,p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select(),document.execCommand("copy"),p.remove(),o.textContent="已复制"}setTimeout(()=>{o.textContent="复制报告"},1800)}function f(){const v=new Blob([s.textContent||""],{type:"application/json"}),p=URL.createObjectURL(v),m=document.createElement("a");m.href=p,m.download=`evergreen-v${ta}-diag-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.json`,m.click(),setTimeout(()=>URL.revokeObjectURL(p),1e3)}r.addEventListener("click",()=>{t.classList.add("is-hidden")}),a.addEventListener("click",u),o.addEventListener("click",d),c.addEventListener("click",f),u();const g=window.setInterval(u,1500);return window.addEventListener("pagehide",()=>window.clearInterval(g),{once:!0}),{refresh:u,get report(){return l}}}DM();async function Hh(){window.__EVERGREEN_MAIN_LOADED__=!0;try{const i=new CM;ju()}catch(i){console.error("[evergreen] failed to start",i);const e=document.getElementById("fallback"),t=document.getElementById("loading");e&&(e.hidden=!1),t&&t.classList.add("is-done")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Hh,{once:!0}):Hh();
