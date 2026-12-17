import"./modulepreload-polyfill-B5Qt9EMX.js";import{c as ft,P as Ql,L as jl,M as ec,b as tc,p as Vu,a as Wu}from"./preload-Bqo0Kr7r.js";const il="187",Xu=0,nc=1,qu=2,qr=1,Yu=2,ks=3,Ni=0,jt=1,mt=2,Ii=0,yi=1,Et=2,ic=3,sc=4,$u=5,ls=100,Zu=101,Ju=102,Ku=103,Qu=104,ju=200,ed=201,td=202,nd=203,Fh=204,Oh=205,id=206,sd=207,rd=208,ad=209,od=210,ld=211,cd=212,hd=213,ud=214,lo=0,co=1,ho=2,qs=3,uo=4,fo=5,po=6,mo=7,Bh=0,dd=1,fd=2,li=0,sl=1,rl=2,al=3,pa=4,ol=5,ll=6,cl=7,zh=300,fs=301,Ys=302,ba=303,wa=304,Ot=1e3,dn=1001,go=1002,Qt=1003,pd=1004,lr=1005,Jt=1006,Ea=1007,En=1008,_n=1009,kh=1010,Gh=1011,$s=1012,hl=1013,$n=1014,Dn=1015,fn=1016,ul=1017,dl=1018,ps=1020,Hh=35902,Vh=35899,Wh=1021,Xh=1022,qn=1023,bi=1026,Si=1027,fl=1028,pl=1029,Ui=1030,ml=1031,gl=1033,Yr=33776,$r=33777,Zr=33778,Jr=33779,vo=35840,xo=35841,_o=35842,Mo=35843,So=36196,yo=37492,bo=37496,wo=37488,Eo=37489,na=37490,To=37491,Ao=37808,Ro=37809,Co=37810,Po=37811,Lo=37812,Io=37813,Do=37814,No=37815,Uo=37816,Fo=37817,Oo=37818,Bo=37819,zo=37820,ko=37821,Go=36492,Ho=36494,Vo=36495,Wo=36283,Xo=36284,ia=36285,qo=36286,md=3200,Yo=0,gd=1,Wn="",pt="srgb",sa="srgb-linear",ra="linear",St="srgb",Ta=7680,vd=519,xd=512,_d=513,Md=514,qh=515,Sd=516,yd=517,Yh=518,$h=519,Zh=35044,rc="300 es",Nn=2e3,Zs=2001;function bd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){const i=Js("canvas");return i.style.display="block",i}const ac={};function aa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Jh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=Jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function hs(...i){const e=i.join(" ");e in ac||(ac[e]=!0,Ke(...i))}function Ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Td={[lo]:lo,[ho]:po,[uo]:uo,[qs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:qs};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oc=1234567;const us=Math.PI/180,Ks=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function vl(i,e){return(i%e+e)%e}function Ad(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Cd(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function Pd(i,e=1){return e-Math.abs(vl(i,e*2)-e)}function Ld(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Id(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nd(i,e){return i+Math.random()*(e-i)}function Ud(i){return i*(.5-Math.random())}function Fd(i){i!==void 0&&(oc=i);let e=oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Od(i){return i*us}function Bd(i){return i*Ks}function zd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function kd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _l(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const vn={DEG2RAD:us,RAD2DEG:Ks,generateUUID:hi,clamp:lt,euclideanModulo:vl,mapLinear:Ad,inverseLerp:Rd,lerp:Vs,damp:Cd,pingpong:Pd,smoothstep:Ld,smootherstep:Id,randInt:Dd,randFloat:Nd,randFloatSpread:Ud,seededRandom:Fd,degToRad:Od,radToDeg:Bd,isPowerOfTwo:zd,ceilPowerOfTwo:kd,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:Gd,normalize:_l,denormalize:xl},Ol=class Ol{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ol.prototype.isVector2=!0;let de=Ol;class Zn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),b=Math.sin(x);g=Math.sin(g*x)/b,o=Math.sin(o*x)/b,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o;const x=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=x,l*=x,h*=x,u*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Bl=class Bl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bl.prototype.isVector3=!0;let T=Bl;const Aa=new T,lc=new Zn,zl=class zl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],x=s[1],b=s[4],S=s[7],R=s[2],E=s[5],_=s[8];return r[0]=a*v+o*x+c*R,r[3]=a*p+o*b+c*E,r[6]=a*g+o*S+c*_,r[1]=l*v+h*x+u*R,r[4]=l*p+h*b+u*E,r[7]=l*g+h*S+u*_,r[2]=d*v+f*x+m*R,r[5]=d*p+f*b+m*E,r[8]=d*g+f*S+m*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zl.prototype.isMatrix3=!0;let et=zl;const Ra=new et,cc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hd(){const i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:pt},outputColorSpaceConfig:{drawingBufferColorSpace:pt}},[pt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:cc,fromXYZ:hc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:pt}}}),i}const ut=Hd();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Vd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Js("canvas")),Hi.width=e.width,Hi.height=e.height;const s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Js("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wd=0;class Ml{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=hi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Xd=0;const Pa=new T;class en extends Bi{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,n=dn,s=dn,r=Jt,a=En,o=qn,c=_n,l=en.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=hi(),this.name="",this.source=new Ml(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=zh;en.DEFAULT_ANISOTROPY=1;const kl=class kl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,S=(f+1)/2,R=(g+1)/2,E=(h+d)/4,_=(u+v)/4,y=(m+p)/4;return b>S&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=E/n,r=_/n):S>R?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=_/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(u-v)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kl.prototype.isVector4=!0;let Nt=kl;class qd extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ml(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends qd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qh extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yd extends en{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fa=class fa{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($d,e,Zd)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fi.crossVectors(n,mn),fi.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fi.crossVectors(n,mn)),fi.normalize(),cr.crossVectors(mn,fi),s[0]=fi.x,s[4]=cr.x,s[8]=mn.x,s[1]=fi.y,s[5]=cr.y,s[9]=mn.y,s[2]=fi.z,s[6]=cr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],x=n[3],b=n[7],S=n[11],R=n[15],E=s[0],_=s[4],y=s[8],N=s[12],L=s[1],I=s[5],O=s[9],Y=s[13],C=s[2],B=s[6],D=s[10],U=s[14],H=s[3],w=s[7],z=s[11],k=s[15];return r[0]=a*E+o*L+c*C+l*H,r[4]=a*_+o*I+c*B+l*w,r[8]=a*y+o*O+c*D+l*z,r[12]=a*N+o*Y+c*U+l*k,r[1]=h*E+u*L+d*C+f*H,r[5]=h*_+u*I+d*B+f*w,r[9]=h*y+u*O+d*D+f*z,r[13]=h*N+u*Y+d*U+f*k,r[2]=m*E+v*L+p*C+g*H,r[6]=m*_+v*I+p*B+g*w,r[10]=m*y+v*O+p*D+g*z,r[14]=m*N+v*Y+p*U+g*k,r[3]=x*E+b*L+S*C+R*H,r[7]=x*_+b*I+S*B+R*w,r[11]=x*y+b*O+S*D+R*z,r[15]=x*N+b*Y+S*U+R*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],x=c*f-l*d,b=o*f-l*u,S=o*d-c*u,R=a*f-l*h,E=a*d-c*h,_=a*u-o*h;return t*(v*x-p*b+g*S)-n*(m*x-p*R+g*E)+s*(m*b-v*R+g*_)-r*(m*S-v*E+p*_)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],x=t*o-n*a,b=t*c-s*a,S=t*l-r*a,R=n*c-s*o,E=n*l-r*o,_=s*l-r*c,y=h*v-u*m,N=h*p-d*m,L=h*g-f*m,I=u*p-d*v,O=u*g-f*v,Y=d*g-f*p,C=x*Y-b*O+S*I+R*L-E*N+_*y;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/C;return e[0]=(o*Y-c*O+l*I)*B,e[1]=(s*O-n*Y-r*I)*B,e[2]=(v*_-p*E+g*R)*B,e[3]=(d*E-u*_-f*R)*B,e[4]=(c*L-a*Y-l*N)*B,e[5]=(t*Y-s*L+r*N)*B,e[6]=(p*S-m*_-g*b)*B,e[7]=(h*_-d*S+f*b)*B,e[8]=(a*O-o*L+l*y)*B,e[9]=(n*L-t*O-r*y)*B,e[10]=(m*E-v*S+g*x)*B,e[11]=(u*S-h*E-f*x)*B,e[12]=(o*N-a*I-c*y)*B,e[13]=(t*I-n*N+s*y)*B,e[14]=(v*b-m*R-p*x)*B,e[15]=(h*R-u*b+d*x)*B,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,x=c*l,b=c*h,S=c*u,R=n.x,E=n.y,_=n.z;return s[0]=(1-(v+g))*R,s[1]=(f+S)*R,s[2]=(m-b)*R,s[3]=0,s[4]=(f-S)*E,s[5]=(1-(d+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+b)*_,s[9]=(p-x)*_,s[10]=(1-(d+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);const l=1/a,h=1/o,u=1/c;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Nn,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===Nn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Zs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Nn,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===Nn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Zs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fa.prototype.isMatrix4=!0;let ot=fa;const Vi=new T,Cn=new ot,$d=new T(0,0,0),Zd=new T(1,1,1),fi=new T,cr=new T,mn=new T,uc=new ot,dc=new Zn;class Jn{constructor(e=0,t=0,n=0,s=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dc.setFromEuler(this),this.setFromQuaternion(dc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Sl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jd=0;const fc=new T,Wi=new Zn,ei=new ot,hr=new T,Es=new T,Kd=new T,Qd=new Zn,pc=new T(1,0,0),mc=new T(0,1,0),gc=new T(0,0,1),vc={type:"added"},jd={type:"removed"},Xi={type:"childadded",child:null},La={type:"childremoved",child:null};class Rt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new T,t=new Jn,n=new Zn,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new et}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(pc,e)}rotateY(e){return this.rotateOnAxis(mc,e)}rotateZ(e){return this.rotateOnAxis(gc,e)}translateOnAxis(e,t){return fc.copy(e).applyQuaternion(this.quaternion),this.position.add(fc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pc,e)}translateY(e){return this.translateOnAxis(mc,e)}translateZ(e){return this.translateOnAxis(gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Es,hr,this.up):ei.lookAt(hr,Es,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(ei),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jd),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ei.multiply(e.parent.matrixWorld)),e.applyMatrix4(ei),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,e,Kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rt.DEFAULT_UP=new T(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class It extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ef={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ef)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=vl(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=pt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=pt){const n=jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=pt){return ut.workingToColorSpace(rn.copy(this),e),Math.round(lt(rn.r*255,0,255))*65536+Math.round(lt(rn.g*255,0,255))*256+Math.round(lt(rn.b*255,0,255))}getHexString(e=pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(rn.copy(this),t);const n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=pt){ut.workingToColorSpace(rn.copy(this),e);const t=rn.r,n=rn.g,s=rn.b;return e!==pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(ur);const n=Vs(pi.h,ur.h,t),s=Vs(pi.s,ur.s,t),r=Vs(pi.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const rn=new _e;_e.NAMES=jh;class yl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new yl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eu extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pn=new T,ti=new T,Na=new T,ni=new T,qi=new T,Yi=new T,xc=new T,Ua=new T,Fa=new T,Oa=new T,Ba=new Nt,za=new Nt,ka=new Nt;class Mn{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),ti.subVectors(n,t),Na.subVectors(e,t);const a=Pn.dot(Pn),o=Pn.dot(ti),c=Pn.dot(Na),l=ti.dot(ti),h=ti.dot(Na),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ni.x),c.addScaledVector(a,ni.y),c.addScaledVector(o,ni.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),ti.subVectors(e,t),Pn.cross(ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Pn.cross(ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Mn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Mn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Mn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Mn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Mn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Ua.subVectors(e,n);const c=qi.dot(Ua),l=Yi.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Fa.subVectors(e,s);const h=qi.dot(Fa),u=Yi.dot(Fa);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(qi,a);Oa.subVectors(e,r);const f=qi.dot(Oa),m=Yi.dot(Oa);if(m>=0&&f<=m)return t.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Yi,o);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return xc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(xc,o);const g=1/(p+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ln):Ln.fromBufferAttribute(r,a),Ln.applyMatrix4(e.matrixWorld),this.expandByPoint(Ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ln),Ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ts),fr.subVectors(this.max,Ts),$i.subVectors(e.a,Ts),Zi.subVectors(e.b,Ts),Ji.subVectors(e.c,Ts),mi.subVectors(Zi,$i),gi.subVectors(Ji,Zi),Ri.subVectors($i,Ji);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Ri.z,Ri.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Ri.z,0,-Ri.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Ri.y,Ri.x,0];return!Ga(t,$i,Zi,Ji,fr)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,$i,Zi,Ji,fr))?!1:(pr.crossVectors(mi,gi),t=[pr.x,pr.y,pr.z],Ga(t,$i,Zi,Ji,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ii=[new T,new T,new T,new T,new T,new T,new T,new T],Ln=new T,dr=new zi,$i=new T,Zi=new T,Ji=new T,mi=new T,gi=new T,Ri=new T,Ts=new T,fr=new T,pr=new T,Ci=new T;function Ga(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ht=new T,mr=new de;let tf=0;class it extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.array)}}class tu extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nu extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}}const nf=new zi,As=new T,Ha=new T;class ki{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):nf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);const t=As.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(As,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Ha)),this.expandByPoint(As.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let sf=0;const yn=new ot,Va=new Rt,Ki=new T,gn=new zi,Rs=new zi,$t=new T;class dt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(bd(e)?nu:tu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Rs.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(gn.min,Rs.min),gn.expandByPoint($t),$t.addVectors(gn.max,Rs.max),gn.expandByPoint($t)):(gn.expandByPoint(Rs.min),gn.expandByPoint(Rs.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)$t.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(e,l),$t.add(Ki)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new it(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new T,c[N]=new T;const h=new T,u=new T,d=new T,f=new de,m=new de,v=new de,p=new T,g=new T;function x(N,L,I){l[N]=l[L]=l[I]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,L),v.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const O=1/(m.x*v.y-v.x*m.y);isFinite(O)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(O),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(O),o[N].add(p),o[L].add(p),o[I].add(p),c[N].add(g),c[L].add(g),c[I].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let N=0,L=b.length;N<L;++N){const I=b[N],O=I.start,Y=I.count;for(let C=O,B=O+Y;C<B;C+=3)x(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const S=new T,R=new T,E=new T,_=new T;function y(N){E.fromBufferAttribute(s,N),_.copy(E);const L=o[N];S.copy(L),S.sub(E.multiplyScalar(E.dot(L))).normalize(),R.crossVectors(_,L);const O=R.dot(c[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,O)}for(let N=0,L=n.count;N<L;++N)l[N]&&y(N);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new it(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new dt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function _c(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const ln=new T;class oa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):_l(e,this.data.array)}}const Wa=new T,af=new T,of=new et;class _i{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wa.subVectors(n,t).cross(af.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||of.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let lf=0;class wi extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=yi,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Sn extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qi;const Cs=new T,ji=new T,es=new T,ts=new de,Ps=new de,iu=new ot,gr=new T,Ls=new T,vr=new T,Mc=new de,Xa=new de,Sc=new de;class Tn extends Rt{constructor(e=new Sn){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new dt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rf(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new oa(n,3,0,!1)),Qi.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;xr(gr.set(-.5,-.5,0),es,a,ji,s,r),xr(Ls.set(.5,-.5,0),es,a,ji,s,r),xr(vr.set(.5,.5,0),es,a,ji,s,r),Mc.set(0,0),Xa.set(1,0),Sc.set(1,1);let o=e.ray.intersectTriangle(gr,Ls,vr,!1,Cs);if(o===null&&(xr(Ls.set(-.5,.5,0),es,a,ji,s,r),Xa.set(0,1),o=e.ray.intersectTriangle(gr,vr,Ls,!1,Cs),o===null))return;const c=e.ray.origin.distanceTo(Cs);c<e.near||c>e.far||t.push({distance:c,point:Cs.clone(),uv:Mn.getInterpolation(Cs,gr,Ls,vr,Mc,Xa,Sc,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function xr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ps.x=r*ts.x-s*ts.y,Ps.y=s*ts.x+r*ts.y):Ps.copy(ts),i.copy(e),i.x+=Ps.x,i.y+=Ps.y,i.applyMatrix4(iu)}const si=new T,qa=new T,_r=new T,Mr=new T;class ga{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=Mr.dot(this.direction),c=-Mr.dot(_r),l=Mr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(_r,d),f}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);const n=si.dot(this.direction),s=si.dot(si)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,b=n.z-a.z,S=Math.abs(c),R=Math.abs(l),E=Math.abs(h);let _,y,N,L,I,O,Y,C,B,D,U,H;if(S>=R&&S>=E?(N=c,O=u,B=m,H=g,c>=0?(_=l,y=h,L=d,I=f,Y=v,C=p,D=x,U=b):(_=h,y=l,L=f,I=d,Y=p,C=v,D=b,U=x)):R>=E?(N=l,O=d,B=v,H=x,l>=0?(_=h,y=c,L=f,I=u,Y=p,C=m,D=b,U=g):(_=c,y=h,L=u,I=f,Y=m,C=p,D=g,U=b)):(N=h,O=f,B=p,H=b,h>=0?(_=c,y=l,L=u,I=d,Y=m,C=v,D=g,U=x):(_=l,y=c,L=d,I=u,Y=v,C=m,D=x,U=g)),N===0)return null;const w=_/N,z=y/N,k=1/N,K=L-w*O,oe=I-z*O,W=Y-w*B,ae=C-z*B,le=D-w*H,Me=U-z*H,me=le*ae-Me*W,ge=K*Me-oe*le,Oe=W*oe-ae*K;if(s){if(me<0||ge<0||Oe<0)return null}else if((me<0||ge<0||Oe<0)&&(me>0||ge>0||Oe>0))return null;const Ae=me+ge+Oe;if(Ae===0)return null;const Ie=k*(me*O+ge*B+Oe*H);return(Ae>0?Ie<0:Ie>0)?null:this.at(Ie/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class kt extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yc=new ot,Pi=new ga,Sr=new ki,bc=new T,yr=new T,br=new T,wr=new T,Ya=new T,Er=new T,wc=new T,Tr=new T;class Re extends Rt{constructor(e=new dt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ya.fromBufferAttribute(u,e),a?Er.addScaledVector(Ya,h):Er.addScaledVector(Ya.sub(t),h))}t.add(Er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(Sr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Sr,bc)===null||Pi.origin.distanceToSquared(bc)>(e.far-e.near)**2))&&(yc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(yc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,R=b;S<R;S+=3){const E=o.getX(S),_=o.getX(S+1),y=o.getX(S+2);s=Ar(this,g,e,n,l,h,u,E,_,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const x=o.getX(p),b=o.getX(p+1),S=o.getX(p+2);s=Ar(this,a,e,n,l,h,u,x,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),b=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let S=x,R=b;S<R;S+=3){const E=S,_=S+1,y=S+2;s=Ar(this,g,e,n,l,h,u,E,_,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const x=p,b=p+1,S=p+2;s=Ar(this,a,e,n,l,h,u,x,b,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function cf(i,e,t,n,s,r,a,o){let c;if(e.side===jt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ni,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,yr),i.getVertexPosition(c,br),i.getVertexPosition(l,wr);const h=cf(i,e,t,n,yr,br,wr,wc);if(h){const u=new T;Mn.getBarycoord(wc,yr,br,wr,u),s&&(h.uv=Mn.getInterpolatedAttribute(s,o,c,l,u,new de)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,c,l,u,new de)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new T,materialIndex:0};Mn.getNormal(yr,br,wr,d.normal),h.face=d,h.barycoord=u}return h}class su extends en{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Qt,h=Qt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di extends it{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new ot,Ec=new ot,Rr=[],Tc=new zi,hf=new ot,Is=new Re,Ds=new ki;class zt extends Re{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Tc.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Tc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ds.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ds)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),e.ray.intersectsSphere(Ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),Ec.multiplyMatrices(n,ns),Is.matrixWorld=Ec,Is.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){const c=Rr[a];c.instanceId=r,c.object=this,t.push(c)}Rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,fl,Dn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Li=new ki,uf=new de(.5,.5),Cr=new T;class Qs{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],b=r[13],S=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,g-m,R-x).normalize(),s[1].setComponents(l+a,f+h,g+m,R+x).normalize(),s[2].setComponents(l+o,f+u,g+v,R+b).normalize(),s[3].setComponents(l-o,f-u,g-v,R-b).normalize(),n)s[4].setComponents(c,d,p,S).normalize(),s[5].setComponents(l-c,f-d,g-p,R-S).normalize();else if(s[4].setComponents(l-c,f-d,g-p,R-S).normalize(),t===Nn)s[5].setComponents(l+c,f+d,g+p,R+S).normalize();else if(t===Zs)s[5].setComponents(c,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=uf.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ac=new ot;class bl{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Ac.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Ac,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new bl().copy(this)}}class wl extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new T,ca=new T,Rc=new ot,Ns=new ga,Pr=new ki,$a=new T,Cc=new T;class df extends Rt{constructor(e=new dt,t=new wl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new Ze(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;Rc.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(Rc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){const g=h.getX(v),x=h.getX(v+1),b=Lr(this,e,Ns,c,g,x,v);b&&t.push(b)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=Lr(this,e,Ns,c,v,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){const g=Lr(this,e,Ns,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Lr(this,e,Ns,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),t.distanceSqToSegment(la,ca,$a,Cc)>n)return;$a.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($a);if(!(l<e.near||l>e.far))return{distance:l,point:Cc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Pc=new T,Lc=new T;class ru extends df{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Pc.fromBufferAttribute(t,s),Lc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pc.distanceTo(Lc);e.setAttribute("lineDistance",new Ze(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ff extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ic=new ot,$o=new ga,Ir=new ki,Dr=new T;class Un extends Rt{constructor(e=new dt,t=new ff){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;Ic.copy(s).invert(),$o.copy(e.ray).applyMatrix4(Ic);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const p=l.getX(m);Dr.fromBufferAttribute(u,p),Dc(Dr,p,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Dr.fromBufferAttribute(u,m),Dc(Dr,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dc(i,e,t,n,s,r,a){const o=$o.distanceSqToPoint(i);if(o<t){const c=new T;$o.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class El extends en{constructor(e=[],t=fs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Bt extends en{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ms extends en{constructor(e,t,n=$n,s,r,a,o=Qt,c=Qt,l,h=bi,u=1){if(h!==bi&&h!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class au extends ms{constructor(e,t=$n,n=fs,s,r,a=Qt,o=Qt,c,l=bi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ou extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Fn extends dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function m(v,p,g,x,b,S,R,E,_,y,N){const L=S/_,I=R/y,O=S/2,Y=R/2,C=E/2,B=_+1,D=y+1;let U=0,H=0;const w=new T;for(let z=0;z<D;z++){const k=z*I-Y;for(let K=0;K<B;K++){const oe=K*L-O;w[v]=oe*x,w[p]=k*b,w[g]=C,l.push(w.x,w.y,w.z),w[v]=0,w[p]=0,w[g]=E>0?1:-1,h.push(w.x,w.y,w.z),u.push(K/_),u.push(1-z/y),U+=1}}for(let z=0;z<y;z++)for(let k=0;k<_;k++){const K=d+k+B*z,oe=d+k+B*(z+1),W=d+(k+1)+B*(z+1),ae=d+(k+1)+B*z;c.push(K,oe,ae),c.push(oe,W,ae),H+=6}o.addGroup(f,H,N),f+=H,d+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tl extends dt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new T,h=new de;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class bt extends dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],p=n/2;let g=0;x(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){const S=new T,R=new T;let E=0;const _=(t-e)/n;for(let y=0;y<=r;y++){const N=[],L=y/r,I=L*(t-e)+e;for(let O=0;O<=s;O++){const Y=O/s,C=Y*c+o,B=Math.sin(C),D=Math.cos(C);R.x=I*B,R.y=-L*n+p,R.z=I*D,u.push(R.x,R.y,R.z),S.set(B,_,D).normalize(),d.push(S.x,S.y,S.z),f.push(Y,1-L),N.push(m++)}v.push(N)}for(let y=0;y<s;y++)for(let N=0;N<r;N++){const L=v[N][y],I=v[N+1][y],O=v[N+1][y+1],Y=v[N][y+1];(e>0||N!==0)&&(h.push(L,I,Y),E+=3),(t>0||N!==r-1)&&(h.push(I,O,Y),E+=3)}l.addGroup(g,E,0),g+=E}function b(S){const R=m,E=new de,_=new T;let y=0;const N=S===!0?e:t,L=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),m++;const I=m;for(let O=0;O<=s;O++){const C=O/s*c+o,B=Math.cos(C),D=Math.sin(C);_.x=N*D,_.y=p*L,_.z=N*B,u.push(_.x,_.y,_.z),d.push(0,L,0),E.x=B*.5+.5,E.y=D*.5*L+.5,f.push(E.x,E.y),m++}for(let O=0;O<s;O++){const Y=R+O,C=I+O;S===!0?h.push(C,C+1,Y):h.push(C+1,C,Y),y+=3}l.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fi extends bt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Fi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Nr=new T,Ur=new T,Za=new T,Fr=new Mn;class pf extends dt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(us*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:v,b:p,c:g}=Fr;if(v.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Fr.getNormal(Za),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){const b=(x+1)%3,S=u[x],R=u[b],E=Fr[h[x]],_=Fr[h[b]],y=`${S}_${R}`,N=`${R}_${S}`,L=d.get(N);L?(Za.dot(L.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(_.x,_.y,_.z)),d.set(N,null)):d.has(y)||d.set(y,{index0:l[x],index1:l[b],normal:Za.clone()})}}for(const m of d.values())if(m){const{index0:v,index1:p}=m;Nr.fromBufferAttribute(o,v),Ur.fromBufferAttribute(o,p),f.push(Nr.x,Nr.y,Nr.z),f.push(Ur.x,Ur.y,Ur.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new de:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new T,s=[],r=[],a=[],o=new T,c=new ot;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new T)}r[0]=new T,a[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Al extends Qn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new de){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class mf extends Al{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Rl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Nc=new T,Uc=new T,Ja=new Rl,Ka=new Rl,Qa=new Rl;class js extends Qn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),l=Uc);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Ja.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,p),Ka.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,p),Qa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ka.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(c),Ka.calc(c),Qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Fc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function gf(i,e){const t=1-i;return t*t*e}function vf(i,e){return 2*(1-i)*i*e}function xf(i,e){return i*i*e}function Ws(i,e,t,n){return gf(i,e)+vf(i,t)+xf(i,n)}function _f(i,e){const t=1-i;return t*t*t*e}function Mf(i,e){const t=1-i;return 3*t*t*i*e}function Sf(i,e){return 3*(1-i)*i*i*e}function yf(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return _f(i,e)+Mf(i,t)+Sf(i,n)+yf(i,s)}class lu extends Qn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bf extends Qn{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cu extends Qn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wf extends Qn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Qn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class va extends Qn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uu extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Fc(o,c.x,l.x,h.x,u.x),Fc(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new de().fromArray(s))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:js,CubicBezierCurve:lu,CubicBezierCurve3:bf,EllipseCurve:Al,LineCurve:cu,LineCurve3:wf,QuadraticBezierCurve:hu,QuadraticBezierCurve3:va,SplineCurve:uu});class Ef extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class gs extends Ef{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cu(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new hu(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new lu(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Al(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class On extends gs{constructor(e){super(e),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new gs().fromJSON(s))}return this}}function Tf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=du(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Lf(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){const f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return er(r,a,t,o,c,l,0),a}function du(i,e,t,n,s){let r;if(s===Hf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Oc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Oc(a/n|0,i[a],i[a+1],r);return r&&vs(r,r.next)&&(nr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(vs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Ff(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Rf(i,n,s,r):Af(i)){e.push(c.i,i.i,l.i),nr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Cf(Oi(i),e),er(i,e,t,n,s,r,2)):a===2&&Pf(i,e,t,n,s,r):er(Oi(i),e,t,n,s,r,1);break}}}function Af(i){const e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Gs(s,o,r,c,a,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),v=Math.max(o,c,l),p=Math.max(h,u,d),g=Zo(f,m,e,t,n),x=Zo(v,p,e,t,n);let b=i.prevZ,S=i.nextZ;for(;b&&b.z>=g&&S&&S.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Gs(o,h,c,u,l,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,S.x>=f&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Gs(o,h,c,u,l,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=m&&b.y<=p&&b!==s&&b!==a&&Gs(o,h,c,u,l,d,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;S&&S.z<=x;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&Gs(o,h,c,u,l,d,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!vs(n,s)&&pu(n,t,t.next,s)&&tr(n,s)&&tr(s,n)&&(e.push(n.i,t.i,s.i),nr(t),nr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function Pf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zf(a,o)){let c=mu(a,o);a=Oi(a,a.next),c=Oi(c,c.next),er(a,e,t,n,s,r,0),er(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Lf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=du(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Bf(l))}s.sort(If);for(let r=0;r<s.length;r++)t=Df(s[r],t);return t}function If(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Df(i,e){const t=Nf(i,e);if(!t)return e;const n=mu(t,i);return Oi(n,n.next),Oi(t,t.next)}function Nf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(vs(i,t))return t;do{if(vs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&fu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);tr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Uf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Uf(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function Ff(i,e,t,n){let s=i;do s.z===0&&(s.z=Zo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Of(s)}function Of(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Zo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Bf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fu(i,e,t,n,s,r,a,o)}function zf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!kf(i,e)&&(tr(i,e)&&tr(e,i)&&Gf(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||vs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vs(i,e){return i.x===e.x&&i.y===e.y}function pu(i,e,t,n){const s=Br(Ut(i,e,t)),r=Br(Ut(i,e,n)),a=Br(Ut(t,n,i)),o=Br(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Or(i,t,e)||r===0&&Or(i,n,e)||a===0&&Or(t,i,n)||o===0&&Or(t,e,n))}function Or(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Br(i){return i>0?1:i<0?-1:0}function kf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function Gf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){const t=Jo(i.i,i.x,i.y),n=Jo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Oc(i,e,t,n){const s=Jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Vf{static triangulate(e,t,n=2){return Tf(e,t,n)}}class ai{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ai.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Bc(e),zc(n,e);let a=e.length;t.forEach(Bc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zc(n,t[c]);const o=Vf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Bc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class Yn extends dt{constructor(e=new On([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Wf;let b,S=!1,R,E,_,y;if(g){b=g.getSpacedPoints(h),S=!0,d=!1;const ne=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,ne),E=new T,_=new T,y=new T}d||(p=0,f=0,m=0,v=0);const N=o.extractPoints(l);let L=N.shape;const I=N.holes;if(!ai.isClockWise(L)){L=L.reverse();for(let ne=0,pe=I.length;ne<pe;ne++){const Z=I[ne];ai.isClockWise(Z)&&(I[ne]=Z.reverse())}}function Y(ne){const Z=10000000000000001e-36;let fe=ne[0];for(let $=1;$<=ne.length;$++){const ve=$%ne.length,Ce=ne[ve],Ue=Ce.x-fe.x,Ge=Ce.y-fe.y,ze=Ue*Ue+Ge*Ge,V=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(fe.x),Math.abs(fe.y)),Xe=Z*V*V;if(ze<=Xe){ne.splice(ve,1),$--;continue}fe=Ce}}Y(L),I.forEach(Y);const C=I.length,B=L;for(let ne=0;ne<C;ne++){const pe=I[ne];L=L.concat(pe)}function D(ne,pe,Z){return pe||gt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(pe,Z)}const U=L.length;function H(ne,pe,Z){let fe,$,ve;const Ce=ne.x-pe.x,Ue=ne.y-pe.y,Ge=Z.x-ne.x,ze=Z.y-ne.y,V=Ce*Ce+Ue*Ue,Xe=Ce*ze-Ue*Ge;if(Math.abs(Xe)>Number.EPSILON){const $e=Math.sqrt(V),je=Math.sqrt(Ge*Ge+ze*ze),Se=pe.x-Ue/$e,vt=pe.y+Ce/$e,He=Z.x-ze/je,he=Z.y+Ge/je,P=((He-Se)*ze-(he-vt)*Ge)/(Ce*ze-Ue*Ge);fe=Se+Ce*P-ne.x,$=vt+Ue*P-ne.y;const M=fe*fe+$*$;if(M<=2)return new de(fe,$);ve=Math.sqrt(M/2)}else{let $e=!1;Ce>Number.EPSILON?Ge>Number.EPSILON&&($e=!0):Ce<-Number.EPSILON?Ge<-Number.EPSILON&&($e=!0):Math.sign(Ue)===Math.sign(ze)&&($e=!0),$e?(fe=-Ue,$=Ce,ve=Math.sqrt(V)):(fe=Ce,$=Ue,ve=Math.sqrt(V/2))}return new de(fe/ve,$/ve)}const w=[];for(let ne=0,pe=B.length,Z=pe-1,fe=ne+1;ne<pe;ne++,Z++,fe++)Z===pe&&(Z=0),fe===pe&&(fe=0),w[ne]=H(B[ne],B[Z],B[fe]);const z=[];let k,K=w.concat();for(let ne=0,pe=C;ne<pe;ne++){const Z=I[ne];k=[];for(let fe=0,$=Z.length,ve=$-1,Ce=fe+1;fe<$;fe++,ve++,Ce++)ve===$&&(ve=0),Ce===$&&(Ce=0),k[fe]=H(Z[fe],Z[ve],Z[Ce]);z.push(k),K=K.concat(k)}let oe;if(p===0)oe=ai.triangulateShape(B,I);else{const ne=[],pe=[];for(let Z=0;Z<p;Z++){const fe=Z/p,$=f*Math.cos(fe*Math.PI/2),ve=m*Math.sin(fe*Math.PI/2)+v;for(let Ce=0,Ue=B.length;Ce<Ue;Ce++){const Ge=D(B[Ce],w[Ce],ve);ge(Ge.x,Ge.y,-$),fe===0&&ne.push(Ge)}for(let Ce=0,Ue=C;Ce<Ue;Ce++){const Ge=I[Ce];k=z[Ce];const ze=[];for(let V=0,Xe=Ge.length;V<Xe;V++){const $e=D(Ge[V],k[V],ve);ge($e.x,$e.y,-$),fe===0&&ze.push($e)}fe===0&&pe.push(ze)}}oe=ai.triangulateShape(ne,pe)}const W=oe.length,ae=m+v;for(let ne=0;ne<U;ne++){const pe=d?D(L[ne],K[ne],ae):L[ne];S?(_.copy(R.normals[0]).multiplyScalar(pe.x),E.copy(R.binormals[0]).multiplyScalar(pe.y),y.copy(b[0]).add(_).add(E),ge(y.x,y.y,y.z)):ge(pe.x,pe.y,0)}for(let ne=1;ne<=h;ne++)for(let pe=0;pe<U;pe++){const Z=d?D(L[pe],K[pe],ae):L[pe];S?(_.copy(R.normals[ne]).multiplyScalar(Z.x),E.copy(R.binormals[ne]).multiplyScalar(Z.y),y.copy(b[ne]).add(_).add(E),ge(y.x,y.y,y.z)):ge(Z.x,Z.y,u/h*ne)}for(let ne=p-1;ne>=0;ne--){const pe=ne/p,Z=f*Math.cos(pe*Math.PI/2),fe=m*Math.sin(pe*Math.PI/2)+v;for(let $=0,ve=B.length;$<ve;$++){const Ce=D(B[$],w[$],fe);ge(Ce.x,Ce.y,u+Z)}for(let $=0,ve=I.length;$<ve;$++){const Ce=I[$];k=z[$];for(let Ue=0,Ge=Ce.length;Ue<Ge;Ue++){const ze=D(Ce[Ue],k[Ue],fe);S?ge(ze.x,ze.y+b[h-1].y,b[h-1].x+Z):ge(ze.x,ze.y,u+Z)}}}le(),Me();function le(){const ne=s.length/3;if(d){let pe=0,Z=U*pe;for(let fe=0;fe<W;fe++){const $=oe[fe];Oe($[2]+Z,$[1]+Z,$[0]+Z)}pe=h+p*2,Z=U*pe;for(let fe=0;fe<W;fe++){const $=oe[fe];Oe($[0]+Z,$[1]+Z,$[2]+Z)}}else{for(let pe=0;pe<W;pe++){const Z=oe[pe];Oe(Z[2],Z[1],Z[0])}for(let pe=0;pe<W;pe++){const Z=oe[pe];Oe(Z[0]+U*h,Z[1]+U*h,Z[2]+U*h)}}n.addGroup(ne,s.length/3-ne,0)}function Me(){const ne=s.length/3;let pe=0;me(B,pe),pe+=B.length;for(let Z=0,fe=I.length;Z<fe;Z++){const $=I[Z];me($,pe),pe+=$.length}n.addGroup(ne,s.length/3-ne,1)}function me(ne,pe){let Z=ne.length;for(;--Z>=0;){const fe=Z;let $=Z-1;$<0&&($=ne.length-1);for(let ve=0,Ce=h+p*2;ve<Ce;ve++){const Ue=U*ve,Ge=U*(ve+1),ze=pe+fe+Ue,V=pe+$+Ue,Xe=pe+$+Ge,$e=pe+fe+Ge;Ae(ze,V,Xe,$e)}}}function ge(ne,pe,Z){c.push(ne),c.push(pe),c.push(Z)}function Oe(ne,pe,Z){Ie(ne),Ie(pe),Ie(Z);const fe=s.length/3,$=x.generateTopUV(n,s,fe-3,fe-2,fe-1);Ee($[0]),Ee($[1]),Ee($[2])}function Ae(ne,pe,Z,fe){Ie(ne),Ie(pe),Ie(fe),Ie(pe),Ie(Z),Ie(fe);const $=s.length/3,ve=x.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Ee(ve[0]),Ee(ve[1]),Ee(ve[3]),Ee(ve[1]),Ee(ve[2]),Ee(ve[3])}function Ie(ne){s.push(c[ne*3+0]),s.push(c[ne*3+1]),s.push(c[ne*3+2])}function Ee(ne){r.push(ne.x),r.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new Yn(n,e.options)}}const Wf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new de(r,a),new de(o,c),new de(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new de(a,1-c),new de(l,1-u),new de(d,1-m),new de(v,1-g)]:[new de(o,1-c),new de(h,1-u),new de(f,1-m),new de(p,1-g)]}};function Xf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gi extends dt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new T,d=new de,f=new T,m=new T,v=new T;let p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let x=0;x<=t;x++){const b=n+x*h*s,S=Math.sin(b),R=Math.cos(b);for(let E=0;E<=e.length-1;E++){u.x=e[E].x*S,u.y=e[E].y,u.z=e[E].x*R,a.push(u.x,u.y,u.z),d.x=x/t,d.y=E/(e.length-1),o.push(d.x,d.y);const _=c[3*E+0]*S,y=c[3*E+1],N=c[3*E+0]*R;l.push(_,y,N)}}for(let x=0;x<t;x++)for(let b=0;b<e.length-1;b++){const S=b+x*e.length,R=S,E=S+e.length,_=S+e.length+1,y=S+1;r.push(R,E,y),r.push(_,y,E)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.points,e.segments,e.phiStart,e.phiLength)}}class Ct extends dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const x=g*d-a;for(let b=0;b<l;b++){const S=b*u-r;m.push(S,-x,0),v.push(0,0,1),p.push(b/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){const b=x+l*g,S=x+l*(g+1),R=x+1+l*(g+1),E=x+1+l*g;f.push(b,S,E),f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ct(e.width,e.height,e.widthSegments,e.heightSegments)}}class Cl extends dt{constructor(e=new On([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function l(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const m=d.holes;ai.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const x=m[p];ai.isClockWise(x)===!0&&(m[p]=x.reverse())}const v=ai.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const x=m[p];f=f.concat(x)}for(let p=0,g=f.length;p<g;p++){const x=f[p];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let p=0,g=v.length;p<g;p++){const x=v[p],b=x[0]+u,S=x[1]+u,R=x[2]+u;n.push(b,S,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return qf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Cl(n,e.curveSegments)}}function qf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class Lt extends dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new T,d=new T,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const x=[],b=g/n,S=a+b*o,R=e*Math.cos(S),E=Math.sqrt(e*e-R*R);let _=0;g===0&&a===0?_=.5/t:g===n&&c===Math.PI&&(_=-.5/t);for(let y=0;y<=t;y++){const N=y/t,L=s+N*r;u.x=-E*Math.cos(L),u.y=R,u.z=E*Math.sin(L),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(N+_,1-b),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){const b=h[g][x+1],S=h[g][x],R=h[g+1][x],E=h[g+1][x+1];(g!==0||a>0)&&f.push(b,S,E),(g!==n-1||c<Math.PI)&&f.push(S,R,E)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class oi extends dt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new T,f=new T,m=new T;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let g=0;g<=s;g++){const x=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const g=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,b=(s+1)*(v-1)+p,S=(s+1)*v+p;c.push(g,x,S),c.push(x,b,S)}this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class xs extends dt{constructor(e=new va(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,c=new T,l=new de;let h=new T;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function v(){for(let b=0;b<t;b++)p(b);p(r===!1?t:0),x(),g()}function p(b){h=e.getPointAt(b/t,h);const S=a.normals[b],R=a.binormals[b];for(let E=0;E<=s;E++){const _=E/s*Math.PI*2,y=Math.sin(_),N=-Math.cos(_);c.x=N*S.x+y*R.x,c.y=N*S.y+y*R.y,c.z=N*S.z+y*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=t;b++)for(let S=1;S<=s;S++){const R=(s+1)*(b-1)+(S-1),E=(s+1)*b+(S-1),_=(s+1)*b+S,y=(s+1)*(b-1)+S;m.push(R,E,y),m.push(E,_,y)}}function x(){for(let b=0;b<=t;b++)for(let S=0;S<=s;S++)l.x=b/t,l.y=S/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xs(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _s(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(kc(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){const e={};for(let t=0;t<i.length;t++){const n=_s(i[t]);for(const s in n)e[s]=n[s]}return e}function kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const ir={clone:_s,merge:cn};var $f=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tt extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$f,this.fragmentShader=Zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=Yf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vu extends Tt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class un extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){hs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Jf extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kf extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ja={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Qf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const jf=new Qf;class Pl{constructor(e){this.manager=e!==void 0?e:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class ep extends Pl{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ja.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=is.get(a);u===void 0&&(u=[],is.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Js("img");function c(){h(),t&&t(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ja.remove(`image:${e}`);const d=is.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class xa extends Pl{constructor(e){super(e)}load(e,t,n,s){const r=new en,a=new ep(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Ll extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class tp extends Ll{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eo=new ot,Hc=new T,Vc=new T;class xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new T,kr=new Zn,zn=new T;class _u extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,kr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,zn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zr,kr,zn),zn.x===1&&zn.y===1&&zn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,zn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const vi=new T,Wc=new de,Xc=new de;class wn extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Wc,Xc),t.subVectors(Xc,Wc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class np extends xu{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}}class an extends Ll{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Il extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ip extends xu{constructor(){super(new Il(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class to extends Ll{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ss=-90,rs=1;class Ko extends Rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(ss,rs,e,t);s.layers=this.layers,this.add(s);const r=new wn(ss,rs,e,t);r.layers=this.layers,this.add(r);const a=new wn(ss,rs,e,t);a.layers=this.layers,this.add(a);const o=new wn(ss,rs,e,t);o.layers=this.layers,this.add(o);const c=new wn(ss,rs,e,t);c.layers=this.layers,this.add(c);const l=new wn(ss,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class sp extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class rp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=ap.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function ap(){this._document.hidden===!1&&this.reset()}const qc=new ot;class op{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qc),this}intersectObject(e,t=!0,n=[]){return Qo(e,this,n,t),n.sort(Yc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Qo(e[s],this,n,t);return n.sort(Yc),n}}function Yc(i,e){return i.distance-e.distance}function Qo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Qo(r[a],e,t,!0)}}function $c(i,e,t,n){const s=lp(n);switch(t){case Wh:return i*e;case fl:return i*e/s.components*s.byteLength;case pl:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case ml:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case gl:return i*e*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case Mo:return Math.max(i,16)*Math.max(e,8)/4;case vo:case _o:return Math.max(i,8)*Math.max(e,8)/2;case So:case yo:case wo:case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bo:case na:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ro:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Go:case Ho:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lp(i){switch(i){case _n:case kh:return{byteLength:1,components:1};case $s:case Gh:case fn:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case $n:case hl:case Dn:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:il}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=il);function Mu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cp(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var hp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,up=`#ifdef USE_ALPHAHASH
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
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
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
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xp=`#ifdef USE_BATCHING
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
#endif`,_p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bp=`#ifdef USE_IRIDESCENCE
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
#endif`,wp=`#ifdef USE_BUMPMAP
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dp=`#define PI 3.141592653589793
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
} // validated`,Np=`vec3 transformedNormal = objectNormal;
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
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zp="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jp=`#ifdef USE_GRADIENTMAP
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
}`,Kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,M0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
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
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,T0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,D0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,em=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#ifdef USE_TRANSMISSION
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hm=`uniform sampler2D t2D;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform float backgroundBlurriness;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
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
}`,gm=`#if DEPTH_PACKING == 3200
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
}`,vm=`#define DISTANCE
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
}`,xm=`#define DISTANCE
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`uniform float scale;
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
}`,ym=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`,Tm=`#define LAMBERT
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
}`,Am=`#define MATCAP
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
}`,Rm=`#define MATCAP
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
}`,Cm=`#define NORMAL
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
}`,Pm=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Dm=`#define STANDARD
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
}`,Nm=`#define STANDARD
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
}`,Um=`#define TOON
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
}`,Fm=`#define TOON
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
}`,Om=`uniform float size;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,km=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:hp,alphahash_pars_fragment:up,alphamap_fragment:dp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:vp,batching_pars_vertex:xp,batching_vertex:_p,begin_vertex:Mp,beginnormal_vertex:Sp,bsdfs:yp,iridescence_fragment:bp,bumpmap_pars_fragment:wp,clipping_planes_fragment:Ep,clipping_planes_pars_fragment:Tp,clipping_planes_pars_vertex:Ap,clipping_planes_vertex:Rp,color_fragment:Cp,color_pars_fragment:Pp,color_pars_vertex:Lp,color_vertex:Ip,common:Dp,defaultnormal_vertex:Np,displacementmap_pars_vertex:Up,displacementmap_vertex:Fp,emissivemap_fragment:Op,emissivemap_pars_fragment:Bp,colorspace_fragment:zp,colorspace_pars_fragment:kp,envmap_fragment:Gp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Vp,envmap_pars_vertex:Wp,envmap_physical_pars_fragment:t0,envmap_vertex:Xp,fog_vertex:qp,fog_pars_vertex:Yp,fog_fragment:$p,fog_pars_fragment:Zp,gradientmap_pars_fragment:Jp,lightmap_pars_fragment:Kp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:jp,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:a0,lights_physical_pars_fragment:o0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:h0,lightprobes_pars_fragment:u0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:v0,map_particle_fragment:x0,map_particle_pars_fragment:_0,metalnessmap_fragment:M0,metalnessmap_pars_fragment:S0,morphinstance_vertex:y0,morphcolor_vertex:b0,morphnormal_vertex:w0,morphtarget_pars_vertex:E0,morphtarget_vertex:T0,normal_fragment_begin:A0,normal_fragment_maps:R0,normal_pars_fragment:C0,normal_pars_vertex:P0,normal_vertex:L0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:D0,clearcoat_normal_fragment_maps:N0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:F0,opaque_fragment:O0,packing:B0,premultiplied_alpha_fragment:z0,project_vertex:k0,dithering_fragment:G0,dithering_pars_fragment:H0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:q0,shadowmap_vertex:Y0,shadowmask_pars_fragment:$0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:Q0,specularmap_fragment:j0,specularmap_pars_fragment:em,tonemapping_fragment:tm,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:lm,background_vert:cm,background_frag:hm,backgroundCube_vert:um,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distance_vert:vm,distance_frag:xm,equirect_vert:_m,equirect_frag:Mm,linedashed_vert:Sm,linedashed_frag:ym,meshbasic_vert:bm,meshbasic_frag:wm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:Am,meshmatcap_frag:Rm,meshnormal_vert:Cm,meshnormal_frag:Pm,meshphong_vert:Lm,meshphong_frag:Im,meshphysical_vert:Dm,meshphysical_frag:Nm,meshtoon_vert:Um,meshtoon_frag:Fm,points_vert:Om,points_frag:Bm,shadow_vert:zm,shadow_frag:km,sprite_vert:Gm,sprite_frag:Hm},Ne={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Vn={basic:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:cn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:cn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:cn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:cn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:cn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:cn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:cn([Ne.common,Ne.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:cn([Ne.lights,Ne.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};Vn.physical={uniforms:cn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};const Gr={r:0,b:0,g:0},Vm=new ot,Su=new et;Su.set(-1,0,0,0,1,0,0,0,1);function Wm(i,e,t,n,s,r){const a=new _e(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const S=x.backgroundBlurriness>0;b=e.get(b,S)}return b}function m(x){let b=!1;const S=f(x);S===null?p(a,o):S&&S.isColor&&(p(S,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,b){const S=f(b);S&&S.isCubeTexture?(l===void 0&&(l=new Re(new Fn(1,1,1),new Tt({name:"BackgroundCubeMaterial",uniforms:_s(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vm.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Su),l.material.toneMapped=ut.getTransfer(S.colorSpace)!==St,(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Re(new Ct(2,2),new Tt({name:"BackgroundMaterial",uniforms:_s(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ut.getTransfer(S.colorSpace)!==St,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,b){x.getRGB(Gr,gu(i)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,b=1){a.set(x),o=b,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:v,dispose:g}}function Xm(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(I,O,Y,C,B){let D=!1;const U=u(I,C,Y,O);r!==U&&(r=U,l(r.object)),D=f(I,C,Y,B),D&&m(I,C,Y,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,S(I,O,Y,C),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,O,Y,C){const B=C.wireframe===!0;let D=n[O.id];D===void 0&&(D={},n[O.id]=D);const U=I.isInstancedMesh===!0?I.id:0;let H=D[U];H===void 0&&(H={},D[U]=H);let w=H[Y.id];w===void 0&&(w={},H[Y.id]=w);let z=w[B];return z===void 0&&(z=d(c()),w[B]=z),z}function d(I){const O=[],Y=[],C=[];for(let B=0;B<t;B++)O[B]=0,Y[B]=0,C[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:Y,attributeDivisors:C,object:I,attributes:{},index:null}}function f(I,O,Y,C){const B=r.attributes,D=O.attributes;let U=0;const H=Y.getAttributes();for(const w in H)if(H[w].location>=0){const k=B[w];let K=D[w];if(K===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),k===void 0||k.attribute!==K||K&&k.data!==K.data)return!0;U++}return r.attributesNum!==U||r.index!==C}function m(I,O,Y,C){const B={},D=O.attributes;let U=0;const H=Y.getAttributes();for(const w in H)if(H[w].location>=0){let k=D[w];k===void 0&&(w==="instanceMatrix"&&I.instanceMatrix&&(k=I.instanceMatrix),w==="instanceColor"&&I.instanceColor&&(k=I.instanceColor));const K={};K.attribute=k,k&&k.data&&(K.data=k.data),B[w]=K,U++}r.attributes=B,r.attributesNum=U,r.index=C}function v(){const I=r.newAttributes;for(let O=0,Y=I.length;O<Y;O++)I[O]=0}function p(I){g(I,0)}function g(I,O){const Y=r.newAttributes,C=r.enabledAttributes,B=r.attributeDivisors;Y[I]=1,C[I]===0&&(i.enableVertexAttribArray(I),C[I]=1),B[I]!==O&&(i.vertexAttribDivisor(I,O),B[I]=O)}function x(){const I=r.newAttributes,O=r.enabledAttributes;for(let Y=0,C=O.length;Y<C;Y++)O[Y]!==I[Y]&&(i.disableVertexAttribArray(Y),O[Y]=0)}function b(I,O,Y,C,B,D,U){U===!0?i.vertexAttribIPointer(I,O,Y,B,D):i.vertexAttribPointer(I,O,Y,C,B,D)}function S(I,O,Y,C){v();const B=C.attributes,D=Y.getAttributes(),U=O.defaultAttributeValues;for(const H in D){const w=D[H];if(w.location>=0){let z=B[H];if(z===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(z=I.instanceColor)),z!==void 0){const k=z.normalized,K=z.itemSize,oe=e.get(z);if(oe===void 0)continue;const W=oe.buffer,ae=oe.type,le=oe.bytesPerElement,Me=ae===i.INT||ae===i.UNSIGNED_INT||z.gpuType===hl;if(z.isInterleavedBufferAttribute){const me=z.data,ge=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Oe=z.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Ae=0;Ae<w.locationSize;Ae++)g(w.location+Ae,me.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ae=0;Ae<w.locationSize;Ae++)p(w.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Ae=0;Ae<w.locationSize;Ae++)b(w.location+Ae,K/w.locationSize,ae,k,ge*le,(Oe+K/w.locationSize*Ae)*le,Me)}else{if(z.isInstancedBufferAttribute){for(let me=0;me<w.locationSize;me++)g(w.location+me,z.meshPerAttribute);I.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let me=0;me<w.locationSize;me++)p(w.location+me);i.bindBuffer(i.ARRAY_BUFFER,W);for(let me=0;me<w.locationSize;me++)b(w.location+me,K/w.locationSize,ae,k,K*le,K/w.locationSize*me*le,Me)}}else if(U!==void 0){const k=U[H];if(k!==void 0)switch(k.length){case 2:i.vertexAttrib2fv(w.location,k);break;case 3:i.vertexAttrib3fv(w.location,k);break;case 4:i.vertexAttrib4fv(w.location,k);break;default:i.vertexAttrib1fv(w.location,k)}}}}x()}function R(){N();for(const I in n){const O=n[I];for(const Y in O){const C=O[Y];for(const B in C){const D=C[B];for(const U in D)h(D[U].object),delete D[U];delete C[B]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;const O=n[I.id];for(const Y in O){const C=O[Y];for(const B in C){const D=C[B];for(const U in D)h(D[U].object),delete D[U];delete C[B]}}delete n[I.id]}function _(I){for(const O in n){const Y=n[O];for(const C in Y){const B=Y[C];if(B[I.id]===void 0)continue;const D=B[I.id];for(const U in D)h(D[U].object),delete D[U];delete B[I.id]}}}function y(I){for(const O in n){const Y=n[O],C=I.isInstancedMesh===!0?I.id:0,B=Y[C];if(B!==void 0){for(const D in B){const U=B[D];for(const H in U)h(U[H].object),delete U[H];delete B[D]}delete Y[C],Object.keys(Y).length===0&&delete n[O]}}}function N(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:y,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function qm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==qn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const y=_===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_n&&_!==Dn&&!y&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:E}}function $m(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new _i,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,b=x*4;let S=g.clippingState||null;c.value=S,S=h(m,d,b,f);for(let R=0;R!==b;++R)S[R]=t[R];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let b=0,S=f;b!==v;++b,S+=4)a.copy(u[b]).applyMatrix4(x,o),a.normal.toArray(p,S),p[S+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Dl extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new El(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fn(5,5,5),r=new Tt({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ii});r.uniforms.tEquirect.value=t;const a=new Re(s,r),o=t.minFilter;return t.minFilter===En&&(t.minFilter=Jt),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Zc=256,Zm=3,Jm=20,yu=256,bu=16,Km=3,Qm=new T,jm=new _e;class sr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ko(1,10,null),this._boxMesh=new Re(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qm}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(jm));const p=new Ko(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Zc,Kh(e))}_fromTexture(e,t){e.mapping===fs||e.mapping===Ys?this._setSize(e.image.length===0?Zc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Jc(e,!1,!1),n=Math.log2(e)-Zm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===fs||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eg(),this._integrationMaterial=tg());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bu);for(let a=0;a<=n;a++){const o=sr.lodToRoughness(a,n);if(a>n-Km)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ng());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Jc(i,e,t){return new Dl(i,{minFilter:En,generateMipmaps:e,type:fn,colorSpace:sa,depthBuffer:t})}function rr(i,e,t){return new Tt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:jt,blending:Ii,depthTest:!1,depthWrite:!1})}function eg(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yu}u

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
	`)}function tg(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bu}},`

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
	`)}function ng(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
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
	`)}function Kc(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ig(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ba||f===wa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Dl(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ba||f===wa,v=f===fs||f===Ys;if(m||v){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const x=d.image;return m&&x&&x.height>0||v&&x&&c(x)?(n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ba?d.mapping=fs:f===wa&&(d.mapping=Ys),d}function c(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function sg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&hs("WebGLRenderer: "+n+" extension not supported."),s}}}function rg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){const v=m.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){const v=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const x=v!==null?v.array.length:p.array.length/3-1,b=p.count>=65535?nu:tu,S=new b(Math.ceil(x/3)*6,1),R=S.array;if(v!==null){const _=v.array;g=v.version;for(let y=0,N=0;y<x;y+=3){const L=_[y+0],I=_[y+1],O=_[y+2];R[N++]=L,R[N++]=I,R[N++]=I,R[N++]=O,R[N++]=O,R[N++]=L}}else{g=p.version;for(let _=0,y=0;_<x;_+=3){const N=_+0,L=_+1,I=_+2;R[y++]=N,R[y++]=L,R[y++]=L,R[y++]=I,R[y++]=I,R[y++]=N}}S.version=g;const E=r.get(m);E&&e.remove(E),r.set(m,S)}function d(m){const v=r.get(m);if(v){const p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function ag(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function og(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,e,t){const n=new WeakMap,s=new Nt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let N=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let S=o.attributes.position.count*b,R=1;S>e.maxTextureSize&&(R=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const E=new Float32Array(S*R*4*u),_=new Qh(E,S,R,u);_.type=Dn,_.needsUpdate=!0;const y=b*4;for(let L=0;L<u;L++){const I=p[L],O=g[L],Y=x[L],C=S*R*4*L;for(let B=0;B<I.count;B++){const D=B*y;f===!0&&(s.fromBufferAttribute(I,B),E[C+D+0]=s.x,E[C+D+1]=s.y,E[C+D+2]=s.z,E[C+D+3]=0),m===!0&&(s.fromBufferAttribute(O,B),E[C+D+4]=s.x,E[C+D+5]=s.y,E[C+D+6]=s.z,E[C+D+7]=0),v===!0&&(s.fromBufferAttribute(Y,B),E[C+D+8]=s.x,E[C+D+9]=s.y,E[C+D+10]=s.z,E[C+D+11]=Y.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new de(S,R)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function cg(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const hg={[sl]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[al]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[ll]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[ol]:"CUSTOM_TONE_MAPPING"};function ug(i,e,t,n,s,r){const a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new dt;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));const u=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Re(h,u),f=new Il(-1,1,1,-1,0,1);let m=null,v=null,p=!1,g,x=null,b=[],S=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),c!==null&&c.setSize(R,E);for(let _=0;_<b.length;_++){const y=b[_];y.setSize&&y.setSize(R,E)}},this.setEffects=function(R){b=R,S=b.length>0&&b[0].isRenderPass===!0;const E=a.width,_=a.height;b.length>0&&o===null&&(o=new pn(E,_,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(E,_,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&b.some(N=>N.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&l===null&&(l=new ms(E,_),r===!0&&(l.format=Si,l.type=ps)),a.dispose(),a.depthTexture=y?l:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let N=0;N<b.length;N++){const L=b[N];L.setSize&&L.setSize(E,_),y&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(R,E){if(p||R.toneMapping===li&&b.length===0)return!1;if(x=E,E!==null){const _=E.width,y=E.height;(a.width!==_||a.height!==y)&&this.setSize(_,y)}return S===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=li,!0},this.hasRenderPass=function(){return S},this.end=function(R,E){R.toneMapping=g,p=!0;let _=a,y=o;for(let N=0;N<b.length;N++){const L=b[N];L.enabled!==!1&&(L.render(R,y,_,E),L.needsSwap!==!1&&(_=y,y=y===o?c:o))}if(m!==R.outputColorSpace||v!==R.toneMapping){m=R.outputColorSpace,v=R.toneMapping,u.defines={},ut.getTransfer(m)===St&&(u.defines.SRGB_TRANSFER="");const N=hg[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(x),R.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const wu=new en,Eu=new ms(1,1),Tu=new au(1),Au=new Qh,Ru=new Yd,Cu=new El,jc=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function ys(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=jc[s];if(r===void 0&&(r=new Float32Array(s),jc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function dg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function pg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function gg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;ih.set(n),i.uniformMatrix2fv(this.addr,!1,ih),Xt(t,n)}}function vg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;nh.set(n),i.uniformMatrix3fv(this.addr,!1,nh),Xt(t,n)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;th.set(n),i.uniformMatrix4fv(this.addr,!1,th),Xt(t,n)}}function _g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function bg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function Eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Ma(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function Ag(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ma(Eu):r=wu,t.setTexture2D(e||r,s)}function Rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ru,s)}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ma(Tu):r=Cu,t.setTextureCube(e||r,s)}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Au,s)}function Lg(i){switch(i){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return gg;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return yg;case 5125:return bg;case 36294:return wg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Pg}}function Ig(i,e){i.uniform1fv(this.addr,e)}function Dg(i,e){const t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function Ng(i,e){const t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Ug(i,e){const t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Fg(i,e){const t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Og(i,e){const t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Bg(i,e){const t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zg(i,e){i.uniform1iv(this.addr,e)}function kg(i,e){i.uniform2iv(this.addr,e)}function Gg(i,e){i.uniform3iv(this.addr,e)}function Hg(i,e){i.uniform4iv(this.addr,e)}function Vg(i,e){i.uniform1uiv(this.addr,e)}function Wg(i,e){i.uniform2uiv(this.addr,e)}function Xg(i,e){i.uniform3uiv(this.addr,e)}function qg(i,e){i.uniform4uiv(this.addr,e)}function Yg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ma(Eu):a=wu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function $g(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function Zg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ma(Tu):a=Cu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Jg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function Kg(i){switch(i){case 5126:return Ig;case 35664:return Dg;case 35665:return Ng;case 35666:return Ug;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return zg;case 35667:case 35671:return kg;case 35668:case 35672:return Gg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Wg;case 36295:return Xg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return Jg}}class Qg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Lg(t.type)}}class jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kg(t.type)}}class ev{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function sh(i,e){i.seq.push(e),i.map[e.id]=e}function tv(i,e,t){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sh(t,l===void 0?new Qg(o,i,e):new jg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new ev(o),sh(t,u)),t=u}}}class Kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);tv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function rh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const nv=37297;let iv=0;function sv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ah=new et;function rv(i){ut._getMatrix(ah,ut.workingColorSpace,i);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function oh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+sv(i.getShaderSource(e),o)}else return r}function av(i,e){const t=rv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ov={[sl]:"Linear",[rl]:"Reinhard",[al]:"Cineon",[pa]:"ACESFilmic",[ll]:"AgX",[cl]:"Neutral",[ol]:"Custom"};function lv(i,e){const t=ov[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hr=new T;function cv(){ut.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function uv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function dv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function lh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ch(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const fv=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(fv,pv)}function pv(i,e){const t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jo(t)}const mv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hh(i){return i.replace(mv,gv)}function gv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const vv={[qr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function xv(i){return vv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _v={[Ys]:"ENVMAP_MODE_REFRACTION"};function Mv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_v[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sv={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[dd]:"ENVMAP_BLENDING_MIX",[fd]:"ENVMAP_BLENDING_ADD"};function yv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[i.combine]||"ENVMAP_BLENDING_NONE"}function bv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=xv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Mv(t),u=yv(t),d=hv(t),f=uv(r),m=s.createProgram();let v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(v=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?at.tonemapping_pars_fragment:"",t.toneMapping!==li?lv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,av("linearToOutputTexel",t.outputColorSpace),cv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=jo(a),a=lh(a,t),a=ch(a,t),o=jo(o),o=lh(o,t),o=ch(o,t),a=hh(a),o=hh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+v+a,b=g+p+o,S=rh(s,s.VERTEX_SHADER,x),R=rh(s,s.FRAGMENT_SHADER,b);s.attachShader(m,S),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(m)||"",O=s.getShaderInfoLog(S)||"",Y=s.getShaderInfoLog(R)||"",C=I.trim(),B=O.trim(),D=Y.trim();let U=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,R);else{const w=oh(s,S,"vertex"),z=oh(s,R,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+w+`
`+z)}else C!==""?Ke("WebGLProgram: Program Info Log:",C):(B===""||D==="")&&(H=!1);H&&(L.diagnostics={runnable:U,programLog:C,vertexShader:{log:B,prefix:v},fragmentShader:{log:D,prefix:p}})}s.deleteShader(S),s.deleteShader(R),_=new Kr(s,m),y=dv(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(m,nv)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}let wv=0;class Ev{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Tv(e),t.set(e,n)),n}}class Tv{constructor(e){this.id=wv++,this.code=e,this.usedTimes=0}}function Av(i){return i===Ui||i===na||i===ia}function Rv(i,e,t,n,s,r){const a=new Sl,o=new Ev,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,y,N,L,I,O){const Y=L.fog,C=I.geometry,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?L.environment:null,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,U=e.get(_.envMap||B,D),H=d[_.type];let w=n.precision;_.precision!==null&&(w=n.getMaxPrecision(_.precision),w!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",w,"instead."));const z=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,k=z!==void 0?z.length:0;let K=0;C.morphAttributes.position!==void 0&&(K=1),C.morphAttributes.normal!==void 0&&(K=2),C.morphAttributes.color!==void 0&&(K=3);let oe,W,ae,le;if(H){const De=Vn[H];oe=De.vertexShader,W=De.fragmentShader}else{oe=_.vertexShader,W=_.fragmentShader;const De=o.getVertexShaderStage(_),yt=o.getFragmentShaderStage(_);o.update(_,De,yt),ae=De.id,le=yt.id}const Me=i.getRenderTarget(),me=i.state.buffers.depth.getReversed(),ge=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,Ae=!!_.map,Ie=!!_.matcap,Ee=!!U,ne=Ee&&U.isPMREMTexture===!0,pe=!!_.aoMap,Z=!!_.lightMap,fe=!!_.bumpMap&&_.wireframe===!1,$=!!_.normalMap,ve=!!_.displacementMap,Ce=!!_.emissiveMap,Ue=!!_.metalnessMap,Ge=!!_.roughnessMap,ze=_.anisotropy>0,V=_.clearcoat>0,Xe=_.diffuseRoughness>0,$e=_.dispersion>0,je=_.retroreflectivity>0,Se=_.iridescence>0,vt=_.sheen>0,He=_.transmission>0,he=ze&&!!_.anisotropyMap,P=V&&!!_.clearcoatMap,M=V&&!!_.clearcoatNormalMap,F=V&&!!_.clearcoatRoughnessMap,J=Xe&&!!_.diffuseRoughnessMap,q=Se&&!!_.iridescenceMap,re=Se&&!!_.iridescenceThicknessMap,ce=vt&&!!_.sheenColorMap,j=vt&&!!_.sheenRoughnessMap,te=!!_.specularMap,xe=!!_.specularColorMap,G=!!_.specularIntensityMap,ue=He&&!!_.transmissionMap,ie=He&&!!_.thicknessMap,we=!!_.gradientMap,ye=!!_.alphaMap,Te=_.alphaTest>0,qe=!!_.alphaHash,st=!!_.extensions;let be=li;_.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(be=i.toneMapping);const Je=ne?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,rt={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:oe,fragmentShader:W,defines:_.defines,customVertexShaderID:ae,customFragmentShaderID:le,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:w,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:ge,instancingColor:ge&&I.instanceColor!==null,instancingMorph:ge&&I.morphTexture!==null,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ae,matcap:Ie,envMap:Ee,envMapMode:Ee&&U.mapping,envMapPMREM:ne,envMapMaxLod:ne?Je.length-1:null,envMapSize:ne?Je[0].width:null,aoMap:pe,lightMap:Z,bumpMap:fe,normalMap:$,displacementMap:ve,emissiveMap:Ce,normalMapObjectSpace:$&&_.normalMapType===gd,normalMapTangentSpace:$&&_.normalMapType===Yo,packedNormalMap:$&&_.normalMapType===Yo&&Av(_.normalMap.format),metalnessMap:Ue,roughnessMap:Ge,anisotropy:ze,anisotropyMap:he,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:M,clearcoatRoughnessMap:F,diffuseRoughness:Xe,diffuseRoughnessMap:J,dispersion:$e,retroreflection:je,iridescence:Se,iridescenceMap:q,iridescenceThicknessMap:re,sheen:vt,sheenColorMap:ce,sheenRoughnessMap:j,specularMap:te,specularColorMap:xe,specularIntensityMap:G,transmission:He,transmissionMap:ue,thicknessMap:ie,gradientMap:we,opaque:_.transparent===!1&&_.blending===yi&&_.alphaToCoverage===!1,alphaMap:ye,alphaTest:Te,alphaHash:qe,combine:_.combine,mapUv:Ae&&f(_.map.channel),aoMapUv:pe&&f(_.aoMap.channel),lightMapUv:Z&&f(_.lightMap.channel),bumpMapUv:fe&&f(_.bumpMap.channel),normalMapUv:$&&f(_.normalMap.channel),displacementMapUv:ve&&f(_.displacementMap.channel),emissiveMapUv:Ce&&f(_.emissiveMap.channel),metalnessMapUv:Ue&&f(_.metalnessMap.channel),roughnessMapUv:Ge&&f(_.roughnessMap.channel),anisotropyMapUv:he&&f(_.anisotropyMap.channel),clearcoatMapUv:P&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:re&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:xe&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:ue&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:ye&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&($||ze),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!C.attributes.uv&&(Ae||ye),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&$===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:K,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:O.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Ae&&_.map.isVideoTexture===!0&&ut.getTransfer(_.map.colorSpace)===St,decodeVideoTextureEmissive:Ce&&_.emissiveMap.isVideoTexture===!0&&ut.getTransfer(_.emissiveMap.colorSpace)===St,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===mt,flipSided:_.side===jt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt}function v(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const N in _.defines)y.push(N),y.push(_.defines[N]);return _.isRawShaderMaterial===!1&&(p(y,_),g(y,_),y.push(i.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function p(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapPMREM),_.push(y.envMapMaxLod),_.push(y.envMapSize),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.diffuseRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.numSunLights),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numSunLightShadows),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.numLightProbeGrids),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function g(_,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){const y=d[_.type];let N;if(y){const L=Vn[y];N=ir.clone(L.uniforms)}else N=_.uniforms;return N}function b(_,y){let N=h.get(y);return N!==void 0?++N.usedTimes:(N=new bv(i,y,_,s),l.push(N),h.set(y,N)),N}function S(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function E(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:l,dispose:E}}function Cv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function dh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=m,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=p,x.group=g),e++,x}function c(d,f,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);const b=o(d,f,m,v,p,g);m.transmission>0?n.push(b):m.transparent===!0?s.push(b):t.push(b)}function l(d,f,m,v,p,g){const x=o(d,f,m,v,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||Pv),n.length>1&&n.sort(f||dh),s.length>1&&s.sort(f||dh)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Lv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new fh,i.set(n,[a])):s>=r.length?(a=new fh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new _e};break;case"SpotLight":t={position:new T,direction:new T,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Dv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Nv=0;function Uv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fv(i){const e=new Iv,t=Dv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new ot,a=new ot;function o(l){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,x=0,b=0,S=0,R=0,E=0,_=0,y=0,N=0,L=0;l.sort(Uv);for(let O=0,Y=l.length;O<Y;O++){const C=l[O],B=C.color,D=C.intensity,U=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ui?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=B.r*D,u+=B.g*D,d+=B.b*D;else if(C.isLightProbe){for(let w=0;w<9;w++)n.probe[w].addScaledVector(C.sh.coefficients[w],D);L++}else if(C.isSunLight){const w=e.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,k=t.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),n.sunShadow[m]=k,n.sunShadowMap[m]=H;const K=z.getViewportCount();for(let oe=0;oe<K;oe++)n.sunShadowMatrix[v+oe]=z.getMatrix(oe),n.sunShadowCascade[v+oe]=z._cascadeData[oe];v+=K,m++}n.sun[f]=w,f++}else if(C.isDirectionalLight){const w=e.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const z=C.shadow,k=t.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=C.shadow.matrix,R++}n.directional[p]=w,p++}else if(C.isSpotLight){const w=e.get(C);w.position.setFromMatrixPosition(C.matrixWorld),w.color.copy(B).multiplyScalar(D),w.distance=U,w.coneCos=Math.cos(C.angle),w.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),w.decay=C.decay,n.spot[x]=w;const z=C.shadow;if(C.map&&(n.spotLightMap[y]=C.map,y++,z.updateMatrices(C),C.castShadow&&N++),n.spotLightMatrix[x]=z.matrix,C.castShadow){const k=t.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.spotShadow[x]=k,n.spotShadowMap[x]=H,_++}x++}else if(C.isRectAreaLight){const w=e.get(C);w.color.copy(B).multiplyScalar(D),w.halfWidth.set(C.width*.5,0,0),w.halfHeight.set(0,C.height*.5,0),n.rectArea[b]=w,b++}else if(C.isPointLight){const w=e.get(C);if(w.color.copy(C.color).multiplyScalar(C.intensity),w.distance=C.distance,w.decay=C.decay,C.castShadow){const z=C.shadow,k=t.get(C);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=C.shadow.matrix,E++}n.point[g]=w,g++}else if(C.isHemisphereLight){const w=e.get(C);w.skyColor.copy(C.color).multiplyScalar(D),w.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[S]=w,S++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==b||I.hemiLength!==S||I.numSunShadows!==m||I.numDirectionalShadows!==R||I.numPointShadows!==E||I.numSpotShadows!==_||I.numSpotMaps!==y||I.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=b,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+y-N,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=L,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=b,I.hemiLength=S,I.numSunShadows=m,I.numDirectionalShadows=R,I.numPointShadows=E,I.numSpotShadows=_,I.numSpotMaps=y,I.numLightProbes=L,n.version=Nv++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,p=0;const g=h.matrixWorldInverse;for(let x=0,b=l.length;x<b;x++){const S=l[x];if(S.isSunLight){const R=n.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),u++}else if(S.isDirectionalLight){const R=n.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(S.isSpotLight){const R=n.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const R=n.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const R=n.hemi[p];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function ph(i){const e=new Fv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Ov(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new ph(i),e.set(s,[o])):r>=a.length?(o=new ph(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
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
}`,kv=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Gv=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],mh=new ot,Us=new T,io=new T;function Hv(i,e,t){let n=new Qs;const s=new de,r=new de,a=new Nt,o=new Jf,c=new Kf,l={},h=t.maxTextureSize,u={[Ni]:jt,[jt]:Ni,[mt]:mt},d=new Tt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:Bv,fragmentShader:zv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new dt;m.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Re(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(E,_,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Yu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);const N=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ii),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const Y=g!==this.type;Y&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(B=>B.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,B=E.length;C<B;C++){const D=E[C],U=D.shadow;if(U===void 0){Ke("WebGLShadowMap:",D,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);const H=U.getFrameExtents();s.multiply(H),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,U.mapSize.y=r.y));const w=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=w,U.map===null||Y===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ks){if(D.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new pn(s.x,s.y,{format:Ui,type:fn,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),U.map.texture.name=D.name+".shadowMap",U.map.depthTexture=new ms(s.x,s.y,Dn),U.map.depthTexture.name=D.name+".shadowMapDepth",U.map.depthTexture.format=bi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt}else D.isPointLight?(U.map=new Dl(s.x),U.map.depthTexture=new au(s.x,$n)):(U.map=new pn(s.x,s.y),U.map.depthTexture=new ms(s.x,s.y,$n)),U.map.depthTexture.name=D.name+".shadowMap",U.map.depthTexture.format=bi,this.type===qr?(U.map.depthTexture.compareFunction=w?Yh:qh,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Qt,U.map.depthTexture.magFilter=Qt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);const z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();D.isPointLight!==!0&&U.updateMatrices(D,y);const k=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:y.layers;for(let K=0;K<z;K++){const oe=U.getCamera(K);if(D.isPointLight){const W=U.camera,ae=U.matrix,le=D.distance||W.far;le!==W.far&&(W.far=le,W.updateProjectionMatrix()),Us.setFromMatrixPosition(D.matrixWorld),W.position.copy(Us),io.copy(W.position),io.add(kv[K]),W.up.copy(Gv[K]),W.lookAt(io),W.updateMatrixWorld(),ae.makeTranslation(-Us.x,-Us.y,-Us.z),mh.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(mh,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,K),i.clear();else{K===0&&(i.setRenderTarget(U.map),i.clear());const W=U.getViewport(K);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),O.viewport(a)}n=U.getFrustum(K),S(_,y,oe,D,k,this.type)}U.isPointLightShadow!==!0&&this.type===ks&&x(U,y),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(N,L,I)};function x(E,_){const y=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new pn(s.x,s.y,{format:Ui,type:fn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,y,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,y,f,v,null)}function b(E,_,y,N){let L=null;const I=y.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)L=I;else if(L=y.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const O=L.uuid,Y=_.uuid;let C=l[O];C===void 0&&(C={},l[O]=C);let B=C[Y];B===void 0&&(B=L.clone(),C[Y]=B,_.addEventListener("dispose",R)),L=B}if(L.visible=_.visible,L.wireframe=_.wireframe,N===ks?L.side=_.shadowSide!==null?_.shadowSide:_.side:L.side=_.shadowSide!==null?_.shadowSide:u[_.side],L.alphaMap=_.alphaMap,L.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,L.map=_.map,L.clipShadows=_.clipShadows,L.clippingPlanes=_.clippingPlanes,L.clipIntersection=_.clipIntersection,L.displacementMap=_.displacementMap,L.displacementScale=_.displacementScale,L.displacementBias=_.displacementBias,L.wireframeLinewidth=_.wireframeLinewidth,L.linewidth=_.linewidth,y.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const O=i.properties.get(L);O.light=y}return L}function S(E,_,y,N,L,I){if(E.visible===!1)return;if(E.layers.test(L)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===ks)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,E.matrixWorld);const C=e.update(E),B=E.material;if(Array.isArray(B)){const D=C.groups;for(let U=0,H=D.length;U<H;U++){const w=D[U],z=B[w.materialIndex];if(z&&z.visible){const k=b(E,z,N,I);E.onBeforeShadow(i,E,_,y,C,k,w),i.renderBufferDirect(y,null,C,k,E,w),E.onAfterShadow(i,E,_,y,C,k,w)}}}else if(B.visible){const D=b(E,B,N,I);E.onBeforeShadow(i,E,_,y,C,D,null),i.renderBufferDirect(y,null,C,D,E,null),E.onAfterShadow(i,E,_,y,C,D,null)}}const Y=E.children;for(let C=0,B=Y.length;C<B;C++)S(Y[C],_,y,N,L,I)}function R(E){E.target.removeEventListener("dispose",R);for(const y in l){const N=l[y],L=E.target.uuid;L in N&&(N[L].dispose(),delete N[L])}}}function Vv(i,e){function t(){let G=!1;const ue=new Nt;let ie=null;const we=new Nt(0,0,0,0);return{setMask:function(ye){ie!==ye&&!G&&(i.colorMask(ye,ye,ye,ye),ie=ye)},setLocked:function(ye){G=ye},setClear:function(ye,Te,qe,st,be){be===!0&&(ye*=st,Te*=st,qe*=st),ue.set(ye,Te,qe,st),we.equals(ue)===!1&&(i.clearColor(ye,Te,qe,st),we.copy(ue))},reset:function(){G=!1,ie=null,we.set(-1,0,0,0)}}}function n(){let G=!1,ue=!1,ie=null,we=null,ye=null;return{setReversed:function(Te){if(ue!==Te){const qe=e.get("EXT_clip_control");Te?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ue=Te;const st=ye;ye=null,this.setClear(st)}},getReversed:function(){return ue},setTest:function(Te){Te?me(i.DEPTH_TEST):ge(i.DEPTH_TEST)},setMask:function(Te){ie!==Te&&!G&&(i.depthMask(Te),ie=Te)},setFunc:function(Te){if(ue&&(Te=Td[Te]),we!==Te){switch(Te){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Te}},setLocked:function(Te){G=Te},setClear:function(Te){ye!==Te&&(ye=Te,ue&&(Te=1-Te),i.clearDepth(Te))},reset:function(){G=!1,ie=null,we=null,ye=null,ue=!1}}}function s(){let G=!1,ue=null,ie=null,we=null,ye=null,Te=null,qe=null,st=null,be=null;return{setTest:function(Je){G||(Je?me(i.STENCIL_TEST):ge(i.STENCIL_TEST))},setMask:function(Je){ue!==Je&&!G&&(i.stencilMask(Je),ue=Je)},setFunc:function(Je,rt,De){(ie!==Je||we!==rt||ye!==De)&&(i.stencilFunc(Je,rt,De),ie=Je,we=rt,ye=De)},setOp:function(Je,rt,De){(Te!==Je||qe!==rt||st!==De)&&(i.stencilOp(Je,rt,De),Te=Je,qe=rt,st=De)},setLocked:function(Je){G=Je},setClear:function(Je){be!==Je&&(i.clearStencil(Je),be=Je)},reset:function(){G=!1,ue=null,ie=null,we=null,ye=null,Te=null,qe=null,st=null,be=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,b=null,S=null,R=null,E=null,_=null,y=new _e(0,0,0),N=0,L=!1,I=null,O=null,Y=null,C=null,B=null;const D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,H=0;const w=i.getParameter(i.VERSION);w.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(w)[1]),U=H>=1):w.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(w)[1]),U=H>=2);let z=null,k={};const K=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),W=new Nt().fromArray(K),ae=new Nt().fromArray(oe);function le(G,ue,ie,we){const ye=new Uint8Array(4),Te=i.createTexture();i.bindTexture(G,Te),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ie;qe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(ue+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Te}const Me={};Me[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),me(i.DEPTH_TEST),a.setFunc(qs),fe(!1),$(nc),me(i.CULL_FACE),pe(Ii);function me(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ge(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function Oe(G,ue){return d[G]!==ue?(i.bindFramebuffer(G,ue),d[G]=ue,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ae(G,ue){let ie=m,we=!1;if(G){ie=f.get(ue),ie===void 0&&(ie=[],f.set(ue,ie));const ye=G.textures;if(ie.length!==ye.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,qe=ye.length;Te<qe;Te++)ie[Te]=i.COLOR_ATTACHMENT0+Te;ie.length=ye.length,we=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,we=!0);we&&i.drawBuffers(ie)}function Ie(G){return v!==G?(i.useProgram(G),v=G,!0):!1}const Ee={[ls]:i.FUNC_ADD,[Zu]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};Ee[Ku]=i.MIN,Ee[Qu]=i.MAX;const ne={[ju]:i.ZERO,[ed]:i.ONE,[td]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[od]:i.SRC_ALPHA_SATURATE,[rd]:i.DST_COLOR,[id]:i.DST_ALPHA,[nd]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[sd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[cd]:i.ONE_MINUS_CONSTANT_COLOR,[hd]:i.CONSTANT_ALPHA,[ud]:i.ONE_MINUS_CONSTANT_ALPHA};function pe(G,ue,ie,we,ye,Te,qe,st,be,Je){if(G===Ii){p===!0&&(ge(i.BLEND),p=!1);return}if(p===!1&&(me(i.BLEND),p=!0),G!==$u){if(G!==g||Je!==L){if((x!==ls||R!==ls)&&(i.blendEquation(i.FUNC_ADD),x=ls,R=ls),Je)switch(G){case yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Et:i.blendFunc(i.ONE,i.ONE);break;case ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",G);break}else switch(G){case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Et:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ic:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",G);break}b=null,S=null,E=null,_=null,y.set(0,0,0),N=0,g=G,L=Je}return}ye=ye||ue,Te=Te||ie,qe=qe||we,(ue!==x||ye!==R)&&(i.blendEquationSeparate(Ee[ue],Ee[ye]),x=ue,R=ye),(ie!==b||we!==S||Te!==E||qe!==_)&&(i.blendFuncSeparate(ne[ie],ne[we],ne[Te],ne[qe]),b=ie,S=we,E=Te,_=qe),(st.equals(y)===!1||be!==N)&&(i.blendColor(st.r,st.g,st.b,be),y.copy(st),N=be),g=G,L=!1}function Z(G,ue){G.side===mt?ge(i.CULL_FACE):me(i.CULL_FACE);let ie=G.side===jt;ue&&(ie=!ie),fe(ie),G.blending===yi&&G.transparent===!1?pe(Ii):pe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);const we=G.stencilWrite;o.setTest(we),we&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Ce(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):ge(i.SAMPLE_ALPHA_TO_COVERAGE)}function fe(G){I!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),I=G)}function $(G){G!==Xu?(me(i.CULL_FACE),G!==O&&(G===nc?i.cullFace(i.BACK):G===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ge(i.CULL_FACE),O=G}function ve(G){G!==Y&&(U&&i.lineWidth(G),Y=G)}function Ce(G,ue,ie){G?(me(i.POLYGON_OFFSET_FILL),(C!==ue||B!==ie)&&(C=ue,B=ie,a.getReversed()&&(ue=-ue,ie=-ie),i.polygonOffset(ue,ie))):ge(i.POLYGON_OFFSET_FILL)}function Ue(G){G?me(i.SCISSOR_TEST):ge(i.SCISSOR_TEST)}function Ge(G){G===void 0&&(G=i.TEXTURE0+D-1),z!==G&&(i.activeTexture(G),z=G)}function ze(G,ue,ie){ie===void 0&&(z===null?ie=i.TEXTURE0+D-1:ie=z);let we=k[ie];we===void 0&&(we={type:void 0,texture:void 0},k[ie]=we),(we.type!==G||we.texture!==ue)&&(z!==ie&&(i.activeTexture(ie),z=ie),i.bindTexture(G,ue||Me[G]),we.type=G,we.texture=ue)}function V(){const G=k[z];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function $e(){try{i.compressedTexImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function je(){try{i.texSubImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function Se(){try{i.texSubImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function vt(){try{i.compressedTexSubImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function He(){try{i.compressedTexSubImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function he(){try{i.texStorage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function P(){try{i.texStorage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function M(){try{i.texImage2D(...arguments)}catch(G){gt("WebGLState:",G)}}function F(){try{i.texImage3D(...arguments)}catch(G){gt("WebGLState:",G)}}function J(G){return u[G]!==void 0?u[G]:i.getParameter(G)}function q(G,ue){u[G]!==ue&&(i.pixelStorei(G,ue),u[G]=ue)}function re(G){W.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),W.copy(G))}function ce(G){ae.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ae.copy(G))}function j(G,ue){let ie=l.get(ue);ie===void 0&&(ie=new WeakMap,l.set(ue,ie));let we=ie.get(G);we===void 0&&(we=i.getUniformBlockIndex(ue,G.name),i.uniformBlockBinding(ue,we,we),ie.set(G,we))}function te(G,ue,ie){const ye=l.get(ue).get(G);c[ye]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,ie),c[ye]=ie)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},z=null,k={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,b=null,S=null,R=null,E=null,_=null,y=new _e(0,0,0),N=0,L=!1,I=null,O=null,Y=null,C=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:me,disable:ge,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:Ie,setBlending:pe,setMaterial:Z,setFlipSided:fe,setCullFace:$,setLineWidth:ve,setPolygonOffset:Ce,setScissorTest:Ue,activeTexture:Ge,bindTexture:ze,unbindTexture:V,compressedTexImage2D:Xe,compressedTexImage3D:$e,texImage2D:M,texImage3D:F,pixelStorei:q,getParameter:J,updateUBOMapping:j,uniformBlockBinding:te,texStorage2D:he,texStorage3D:P,texSubImage2D:je,texSubImage3D:Se,compressedTexSubImage2D:vt,compressedTexSubImage3D:He,scissor:re,viewport:ce,reset:xe}}function Wv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(P=>m.delete(P));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return p?new OffscreenCanvas(P,M):Js("canvas")}function x(P,M,F){let J=1;const q=he(P);if((q.width>F||q.height>F)&&(J=F/Math.max(q.width,q.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const re=Math.floor(J*q.width),ce=Math.floor(J*q.height);d===void 0&&(d=g(re,ce));const j=M?g(re,ce):d;return j.width=re,j.height=ce,j.getContext("2d").drawImage(P,0,0,re,ce),Ke("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+re+"x"+ce+")."),j}else return"data"in P&&Ke("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),P;return P}function b(P){return P.generateMipmaps}function S(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,M,F,J,q,re=!1){if(P!==null){if(i[P]!==void 0)return i[P];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let ce;J&&(ce=e.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===i.RED&&(F===i.FLOAT&&(j=i.R32F),F===i.HALF_FLOAT&&(j=i.R16F),F===i.UNSIGNED_BYTE&&(j=i.R8),F===i.UNSIGNED_SHORT&&ce&&(j=ce.R16_EXT),F===i.SHORT&&ce&&(j=ce.R16_SNORM_EXT)),M===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.R8UI),F===i.UNSIGNED_SHORT&&(j=i.R16UI),F===i.UNSIGNED_INT&&(j=i.R32UI),F===i.BYTE&&(j=i.R8I),F===i.SHORT&&(j=i.R16I),F===i.INT&&(j=i.R32I)),M===i.RG&&(F===i.FLOAT&&(j=i.RG32F),F===i.HALF_FLOAT&&(j=i.RG16F),F===i.UNSIGNED_BYTE&&(j=i.RG8),F===i.UNSIGNED_SHORT&&ce&&(j=ce.RG16_EXT),F===i.SHORT&&ce&&(j=ce.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RG8UI),F===i.UNSIGNED_SHORT&&(j=i.RG16UI),F===i.UNSIGNED_INT&&(j=i.RG32UI),F===i.BYTE&&(j=i.RG8I),F===i.SHORT&&(j=i.RG16I),F===i.INT&&(j=i.RG32I)),M===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGB8UI),F===i.UNSIGNED_SHORT&&(j=i.RGB16UI),F===i.UNSIGNED_INT&&(j=i.RGB32UI),F===i.BYTE&&(j=i.RGB8I),F===i.SHORT&&(j=i.RGB16I),F===i.INT&&(j=i.RGB32I)),M===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),F===i.UNSIGNED_INT&&(j=i.RGBA32UI),F===i.BYTE&&(j=i.RGBA8I),F===i.SHORT&&(j=i.RGBA16I),F===i.INT&&(j=i.RGBA32I)),M===i.RGB&&(F===i.UNSIGNED_SHORT&&ce&&(j=ce.RGB16_EXT),F===i.SHORT&&ce&&(j=ce.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),M===i.RGBA){const te=re?ra:ut.getTransfer(q);F===i.FLOAT&&(j=i.RGBA32F),F===i.HALF_FLOAT&&(j=i.RGBA16F),F===i.UNSIGNED_BYTE&&(j=te===St?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&ce&&(j=ce.RGBA16_EXT),F===i.SHORT&&ce&&(j=ce.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,M){let F;return P?M===null||M===$n||M===ps?F=i.DEPTH24_STENCIL8:M===Dn?F=i.DEPTH32F_STENCIL8:M===$s&&(F=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===$n||M===ps?F=i.DEPTH_COMPONENT24:M===Dn?F=i.DEPTH_COMPONENT32F:M===$s&&(F=i.DEPTH_COMPONENT16),F}function y(P,M){return b(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qt&&P.minFilter!==Jt?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function N(P){const M=new WeakRef(P);n.get(P).__ref=M,m.add(M),v.register(P,M,M)}function L(P){const M=n.get(P).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function I(P){Y(P.target)}function O(P){C(P.target)}function Y(P){P.removeEventListener("dispose",I),L(P),D(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function C(P){P.removeEventListener("dispose",O),L(P),H(P)}function B(){for(const P of m){const M=P.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):Y(M))}m.clear(),u.clear()}function D(P){const M=n.get(P);if(M.__webglInit===void 0)return;const F=P.source,J=f.get(F);if(J){const q=J[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&U(P),Object.keys(J).length===0&&f.delete(F)}n.remove(P)}function U(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const F=P.source,J=f.get(F);delete J[M.__cacheKey],a.memory.textures--}function H(P){const M=n.get(P);M.__depthDisposeCallback&&M.__depthDisposeCallback();const F=P.depthTexture;if(F&&F.renderTarget===P&&Y(F),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let re=0;re<M.__webglFramebuffer[q].length;re++)i.deleteFramebuffer(M.__webglFramebuffer[q][re]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const J=P.textures;for(let q=0,re=J.length;q<re;q++){const ce=n.get(J[q]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(J[q])}n.remove(P)}let w=0;function z(){w=0}function k(){return w}function K(P){w=P}function oe(){const P=w;return P>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),w+=1,P}function W(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.mipmapsAutoUpdate),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function ae(P,M){const F=n.get(P);if(P.isVideoTexture&&vt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&F.__version!==P.version){const J=P.image;if(J===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(F,P,M);return}}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+M)}function le(P,M){const F=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){Z(F,P,M);return}else P.isExternalTexture&&(F.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+M)}function Me(P,M){const F=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&F.__version!==P.version){Z(F,P,M);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+M)}function me(P,M){const F=n.get(P);if(P.version>0&&F.__version!==P.version){fe(F,P,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+M)}const ge={[Ot]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Oe={[Qt]:i.NEAREST,[pd]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[En]:i.LINEAR_MIPMAP_LINEAR},Ae={[xd]:i.NEVER,[$h]:i.ALWAYS,[_d]:i.LESS,[qh]:i.LEQUAL,[Md]:i.EQUAL,[Yh]:i.GEQUAL,[Sd]:i.GREATER,[yd]:i.NOTEQUAL};function Ie(P,M){if(M.type===Dn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===Jt||M.magFilter===Ea||M.magFilter===lr||M.magFilter===En||M.minFilter===Jt||M.minFilter===Ea||M.minFilter===lr||M.minFilter===En)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ge[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ge[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ge[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Oe[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Oe[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ae[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Qt||M.minFilter!==lr&&M.minFilter!==En||M.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ee(P,M){let F=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",I),N(M));const J=M.source;let q=f.get(J);q===void 0&&(q={},f.set(J,q));const re=W(M);if(re!==P.__cacheKey){q[re]===void 0&&(q[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),q[re].usedTimes++;const ce=q[P.__cacheKey];ce!==void 0&&(q[P.__cacheKey].usedTimes--,ce.usedTimes===0&&U(M)),P.__cacheKey=re,P.__webglTexture=q[re].texture}return F}function ne(P,M,F){return Math.floor(Math.floor(P/F)/M)}function pe(P,M,F,J){const re=P.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,F,J,M.data);else{re.sort((G,ue)=>G.start-ue.start);let ce=0;for(let G=1;G<re.length;G++){const ue=re[ce],ie=re[G],we=ue.start+ue.count,ye=ne(ie.start,M.width,4),Te=ne(ue.start,M.width,4);ie.start<=we+1&&ye===Te&&ne(ie.start+ie.count-1,M.width,4)===ye?ue.count=Math.max(ue.count,ie.start+ie.count-ue.start):(++ce,re[ce]=ie)}re.length=ce+1;const j=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),xe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let G=0,ue=re.length;G<ue;G++){const ie=re[G],we=Math.floor(ie.start/4),ye=Math.ceil(ie.count/4),Te=we%M.width,qe=Math.floor(we/M.width),st=ye,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Te,qe,st,be,F,J,M.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe)}}function Z(P,M,F){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);const q=Ee(P,M),re=M.source;t.bindTexture(J,P.__webglTexture,i.TEXTURE0+F);const ce=n.get(re);if(re.version!==ce.__version||q===!0){if(t.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){const be=ut.getPrimaries(ut.workingColorSpace),Je=M.colorSpace===Wn?null:ut.getPrimaries(M.colorSpace),rt=M.colorSpace===Wn||be===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let te=x(M.image,!1,s.maxTextureSize);te=He(M,te);const xe=r.convert(M.format,M.colorSpace),G=r.convert(M.type);let ue=E(M.internalFormat,xe,G,M.normalized,M.colorSpace,M.isVideoTexture);Ie(J,M);let ie;const we=M.mipmaps,ye=M.isVideoTexture!==!0,Te=ce.__version===void 0||q===!0,qe=re.dataReady,st=y(M,te);if(M.isDepthTexture)ue=_(M.format===Si,M.type),Te&&(ye?t.texStorage2D(i.TEXTURE_2D,1,ue,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ue,te.width,te.height,0,xe,G,null));else if(M.isDataTexture)if(we.length>0){ye&&Te&&t.texStorage2D(i.TEXTURE_2D,st,ue,we[0].width,we[0].height);for(let be=0,Je=we.length;be<Je;be++)ie=we[be],ye?qe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,G,ie.data):t.texImage2D(i.TEXTURE_2D,be,ue,ie.width,ie.height,0,xe,G,ie.data);M.generateMipmaps=!1}else ye?(Te&&t.texStorage2D(i.TEXTURE_2D,st,ue,te.width,te.height),qe&&pe(M,te,xe,G)):t.texImage2D(i.TEXTURE_2D,0,ue,te.width,te.height,0,xe,G,te.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ye&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ue,we[0].width,we[0].height,te.depth);for(let be=0,Je=we.length;be<Je;be++)if(ie=we[be],M.format!==qn)if(xe!==null)if(ye){if(qe)if(M.layerUpdates.size>0){const rt=$c(ie.width,ie.height,M.format,M.type);for(const De of M.layerUpdates){const yt=ie.data.subarray(De*rt/ie.data.BYTES_PER_ELEMENT,(De+1)*rt/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,De,ie.width,ie.height,1,xe,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,te.depth,xe,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ue,ie.width,ie.height,te.depth,0,ie.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,ie.width,ie.height,te.depth,xe,G,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ue,ie.width,ie.height,te.depth,0,xe,G,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ye&&Te&&t.texStorage2D(i.TEXTURE_2D,st,ue,we[0].width,we[0].height);for(let be=0,Je=we.length;be<Je;be++)ie=we[be],M.format!==qn?xe!==null?ye?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ue,ie.width,ie.height,0,ie.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?qe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,ie.width,ie.height,xe,G,ie.data):t.texImage2D(i.TEXTURE_2D,be,ue,ie.width,ie.height,0,xe,G,ie.data)}else if(M.isDataArrayTexture)if(ye){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ue,te.width,te.height,te.depth),qe)if(M.layerUpdates.size>0){const be=$c(te.width,te.height,M.format,M.type);for(const Je of M.layerUpdates){const rt=te.data.subarray(Je*be/te.data.BYTES_PER_ELEMENT,(Je+1)*be/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,te.width,te.height,1,xe,G,rt)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,xe,G,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ue,te.width,te.height,te.depth,0,xe,G,te.data);else if(M.isData3DTexture)ye?(Te&&t.texStorage3D(i.TEXTURE_3D,st,ue,te.width,te.height,te.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,xe,G,te.data)):t.texImage3D(i.TEXTURE_3D,0,ue,te.width,te.height,te.depth,0,xe,G,te.data);else if(M.isFramebufferTexture){if(Te)if(ye)t.texStorage2D(i.TEXTURE_2D,st,ue,te.width,te.height);else{let be=te.width,Je=te.height;for(let rt=0;rt<st;rt++)t.texImage2D(i.TEXTURE_2D,rt,ue,be,Je,0,xe,G,null),be>>=1,Je>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){const be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),te.parentNode!==be){be.appendChild(te),u.add(M),be.onpaint=Je=>{const rt=Je.changedElements;for(const De of u)rt.includes(De.image)&&(De.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{const rt=i.RGBA,De=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,rt,De,yt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ye&&Te){const be=he(we[0]);t.texStorage2D(i.TEXTURE_2D,st,ue,be.width,be.height)}for(let be=0,Je=we.length;be<Je;be++)ie=we[be],ye?qe&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,xe,G,ie):t.texImage2D(i.TEXTURE_2D,be,ue,xe,G,ie);M.generateMipmaps=!1}else if(ye){if(Te){const be=he(te);t.texStorage2D(i.TEXTURE_2D,st,ue,be.width,be.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,xe,G,te)}else t.texImage2D(i.TEXTURE_2D,0,ue,xe,G,te);b(M)&&M.mipmapsAutoUpdate===!0&&S(J),ce.__version=re.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function fe(P,M,F){if(M.image.length!==6)return;const J=Ee(P,M),q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+F);const re=n.get(q);if(q.version!==re.__version||J===!0){t.activeTexture(i.TEXTURE0+F);const ce=ut.getPrimaries(ut.workingColorSpace),j=M.colorSpace===Wn?null:ut.getPrimaries(M.colorSpace),te=M.colorSpace===Wn||ce===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const xe=M.isCompressedTexture||M.image[0].isCompressedTexture,G=M.image[0]&&M.image[0].isDataTexture,ue=[];for(let De=0;De<6;De++)!xe&&!G?ue[De]=x(M.image[De],!0,s.maxCubemapSize):ue[De]=G?M.image[De].image:M.image[De],ue[De]=He(M,ue[De]);const ie=ue[0],we=r.convert(M.format,M.colorSpace),ye=r.convert(M.type);let Te=E(M.internalFormat,we,ye,M.normalized,M.colorSpace);const qe=M.isVideoTexture!==!0,st=re.__version===void 0||J===!0,be=q.dataReady;let Je=y(M,ie);Ie(i.TEXTURE_CUBE_MAP,M);let rt;if(M.isDepthTexture){if(Te=_(M.format===Si,M.type),st)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,ie.width,ie.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,ie.width,ie.height,0,we,ye,null)}else if(xe){qe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Te,ie.width,ie.height);for(let De=0;De<6;De++){rt=ue[De].mipmaps;for(let yt=0;yt<rt.length;yt++){const qt=rt[yt];M.format!==qn?we!==null?qe?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,qt.width,qt.height,we,qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Te,qt.width,qt.height,0,qt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,qt.width,qt.height,we,ye,qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Te,qt.width,qt.height,0,we,ye,qt.data)}}}else{if(rt=M.mipmaps,qe&&st){rt.length>0&&Je++;const De=he(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Te,De.width,De.height)}for(let De=0;De<6;De++)if(G){qe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ue[De].width,ue[De].height,we,ye,ue[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,ue[De].width,ue[De].height,0,we,ye,ue[De].data);for(let yt=0;yt<rt.length;yt++){const ui=rt[yt].image[De].image;qe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,ui.width,ui.height,we,ye,ui.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Te,ui.width,ui.height,0,we,ye,ui.data)}}else{qe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,we,ye,ue[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Te,we,ye,ue[De]);for(let yt=0;yt<rt.length;yt++){const qt=rt[yt];qe?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,we,ye,qt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Te,we,ye,qt.image[De])}}}b(M)&&M.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),re.__version=q.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function $(P,M,F,J,q,re){const ce=r.convert(F.format,F.colorSpace),j=r.convert(F.type),te=E(F.internalFormat,ce,j,F.normalized,F.colorSpace),xe=n.get(M),G=n.get(F);if(G.__renderTarget=M,!xe.__hasExternalTextures){const ue=Math.max(1,M.width>>re),ie=Math.max(1,M.height>>re);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,re,te,ue,ie,M.depth,0,ce,j,null):t.texImage2D(q,re,te,ue,ie,0,ce,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,q,G.__webglTexture,0,je(M)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,q,G.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(P,M,F){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const J=M.depthTexture,q=J&&J.isDepthTexture?J.type:null,re=_(M.stencilBuffer,q),ce=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(M),re,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(M),re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,re,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,P)}else{const J=M.textures;for(let q=0;q<J.length;q++){const re=J[q],ce=r.convert(re.format,re.colorSpace),j=r.convert(re.type),te=E(re.internalFormat,ce,j,re.normalized,re.colorSpace);Se(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(M),te,M.width,M.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(M),te,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,te,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(P,M,F){const J=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const q=n.get(M.depthTexture);q.__renderTarget=M;const re=J?M.depthTexture.image[0]:M.depthTexture.image;(!q.__webglTexture||re.width!==M.width||re.height!==M.height)&&(re.width=M.width,re.height=M.height,M.depthTexture.needsUpdate=!0),J?me(M.depthTexture,0):ae(M.depthTexture,0);const ce=q.__webglTexture,j=je(M),te=J?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,xe=M.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===bi)Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,ce,0);else if(M.depthTexture.format===Si)Se(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,te,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,xe,te,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ue(P){const M=n.get(P),F=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){const q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",q)};J.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=J}if(P.depthTexture&&!M.__autoAllocateDepthBuffer)if(F)for(let J=0;J<6;J++)Ce(M.__webglFramebuffer[J],P,J);else P.texture.mipmaps.length>0?Ce(M.__webglFramebuffer[0],P,0):Ce(M.__webglFramebuffer,P,0);else if(F){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),ve(M.__webglDepthbuffer[J],P,!1);else{const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,re)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ve(M.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(P,M,F){const J=n.get(P);M!==void 0&&$(J.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Ue(P)}function ze(P){const M=P.texture,F=n.get(P),J=n.get(M);P.addEventListener("dispose",O),N(P);const q=P.textures,re=P.isWebGLCubeRenderTarget===!0,ce=q.length>1;if(ce||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),re){F.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps.length>0){F.__webglFramebuffer[j]=[];for(let te=0;te<M.mipmaps.length;te++)F.__webglFramebuffer[j][te]=i.createFramebuffer()}else F.__webglFramebuffer[j]=i.createFramebuffer()}else{if(M.mipmaps.length>0){F.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)F.__webglFramebuffer[j]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ce)for(let j=0,te=q.length;j<te;j++){const xe=n.get(q[j]);xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Se(P)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let j=0;j<q.length;j++){const te=q[j];F.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[j]);const xe=r.convert(te.format,te.colorSpace),G=r.convert(te.type),ue=E(te.internalFormat,xe,G,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),ie=je(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ue,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,F.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(F.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)$(F.__webglFramebuffer[j][te],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,te);else $(F.__webglFramebuffer[j],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(M)?S(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let j=0,te=q.length;j<te;j++){const xe=q[j],G=n.get(xe);let ue=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ue=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,G.__webglTexture),Ie(ue,xe),$(F.__webglFramebuffer,P,xe,i.COLOR_ATTACHMENT0+j,ue,0),b(xe)&&S(ue)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,J.__webglTexture),Ie(j,M),M.mipmaps.length>0)for(let te=0;te<M.mipmaps.length;te++)$(F.__webglFramebuffer[te],P,M,i.COLOR_ATTACHMENT0,j,te);else $(F.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,j,0);b(M)?S(j):M.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ue(P)}function V(P){const M=P.textures;for(let F=0,J=M.length;F<J;F++){const q=M[F];if(b(q)&&q.mipmapsAutoUpdate===!0){const re=R(P),ce=n.get(q).__webglTexture;t.bindTexture(re,ce),S(re),t.unbindTexture()}}}const Xe=[];function $e(P){if(P.samples>0){if(Se(P)===!1){const M=P.textures,F=P.width,J=P.height;let q=i.COLOR_BUFFER_BIT;const re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(P),j=M.length>1;if(j)for(let xe=0;xe<M.length;xe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let xe=0;xe<M.length;xe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[xe]);const G=n.get(M[xe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,F,J,0,0,F,J,q,i.NEAREST),c===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+xe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Xe.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let xe=0;xe<M.length;xe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[xe]);const G=n.get(M[xe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,G,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function je(P){return Math.min(s.maxSamples,P.samples)}function Se(P){const M=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function vt(P){const M=a.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function He(P,M){const F=P.colorSpace,J=P.format,q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||F!==sa&&F!==Wn&&(ut.getTransfer(F)===St?(J!==qn||q!==_n)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",F)),M}function he(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=z,this.getTextureUnits=k,this.setTextureUnits=K,this.setTexture2D=ae,this.setTexture2DArray=le,this.setTexture3D=Me,this.setTextureCube=me,this.rebindTextures=Ge,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=Ue,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Se,this.dispose=B}function Xv(i,e){function t(n,s=Wn){let r;const a=ut.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===qn)return i.RGBA;if(n===bi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Jr)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===xo||n===_o||n===Mo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===So||n===yo||n===bo||n===wo||n===Eo||n===na||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===So||n===yo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wo)return r.COMPRESSED_R11_EAC;if(n===Eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ro)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Po)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Do)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===No)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Go||n===Ho||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Go)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wo||n===Xo||n===ia||n===qo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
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

}`;class $v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Tt({vertexShader:qv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Re(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zv extends Bi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new $v,g={},x=t.getContextAttributes();let b=null,S=null;const R=[],E=[],_=new de;let y=null,N=null;const L=new wn;L.viewport=new Nt;const I=new wn;I.viewport=new Nt;const O=[L,I],Y=new sp;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ae=R[W];return ae===void 0&&(ae=new Ia,R[W]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(W){let ae=R[W];return ae===void 0&&(ae=new Ia,R[W]=ae),ae.getGripSpace()},this.getHand=function(W){let ae=R[W];return ae===void 0&&(ae=new Ia,R[W]=ae),ae.getHandSpace()};function D(W){const ae=E.indexOf(W.inputSource);if(ae===-1)return;const le=R[ae];le!==void 0&&(le.update(W.inputSource,W.frame,l||a),le.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",H);for(let W=0;W<R.length;W++){const ae=E[W];ae!==null&&(E[W]=null,R[W].disconnect(ae))}C=null,B=null,p.reset();for(const W in g)delete g[W];if(e.setRenderTarget(b),f=null,d=null,u=null,s=null,S=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(_.width,_.height,!1),N!==null){const W=N.camera;W.fov=N.fov,W.zoom=N.zoom,W.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",U),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,Me=null,me=null;x.depth&&(me=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?Si:bi,Me=x.stencil?ps:$n);const ge={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ge),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new pn(d.textureWidth,d.textureHeight,{format:qn,type:_n,depthTexture:new ms(d.textureWidth,d.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new pn(f.framebufferWidth,f.framebufferHeight,{format:qn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(W){for(let ae=0;ae<W.removed.length;ae++){const le=W.removed[ae],Me=E.indexOf(le);Me>=0&&(E[Me]=null,R[Me].disconnect(le))}for(let ae=0;ae<W.added.length;ae++){const le=W.added[ae];let Me=E.indexOf(le);if(Me===-1){for(let ge=0;ge<R.length;ge++)if(ge>=E.length){E.push(le),Me=ge;break}else if(E[ge]===null){E[ge]=le,Me=ge;break}if(Me===-1)break}const me=R[Me];me&&me.connect(le)}}function w(W,ae){ae===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ae.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ae=W.near,le=W.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(le=p.depthFar)),Y.near=I.near=L.near=ae,Y.far=I.far=L.far=le,(C!==Y.near||B!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),C=Y.near,B=Y.far),Y.layers.mask=W.layers.mask|6,L.layers.mask=Y.layers.mask&-5,I.layers.mask=Y.layers.mask&-3;const Me=W.parent,me=Y.cameras;w(Y,Me);for(let ge=0;ge<me.length;ge++)w(me[ge],Me);Y.projectionMatrix.copy(L.projectionMatrix),Y.projectionMatrixInverse.copy(L.projectionMatrixInverse),N===null&&W.isPerspectiveCamera&&(N={camera:W,fov:W.fov,zoom:W.zoom}),z(W,Y,Me)};function z(W,ae,le){le===null?W.matrix.copy(ae.matrixWorld):(W.matrix.copy(le.matrixWorld),W.matrix.invert(),W.matrix.multiply(ae.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ae.projectionMatrix),W.projectionMatrixInverse.copy(ae.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ks*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Y)},this.getCameraTexture=function(W){return g[W]};let k=null;function K(W,ae){if(h=ae.getViewerPose(l||a),m=ae,h!==null){const le=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let Me=!1;le.length!==Y.cameras.length&&(Y.cameras.length=0,Me=!0);for(let Ae=0;Ae<le.length;Ae++){const Ie=le[Ae];let Ee=null;if(f!==null)Ee=f.getViewport(Ie);else{const pe=u.getViewSubImage(d,Ie);Ee=pe.viewport,Ae===0&&(e.setRenderTargetTextures(S,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(S))}let ne=O[Ae];ne===void 0&&(ne=new wn,ne.layers.enable(Ae),ne.viewport=new Nt,O[Ae]=ne),ne.matrix.fromArray(Ie.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ie.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Ae===0&&(Y.matrix.copy(ne.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Me===!0&&Y.cameras.push(ne)}const me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Ae=u.getDepthInformation(le[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<le.length;Ae++){const Ie=le[Ae].camera;if(Ie){let Ee=g[Ie];Ee||(Ee=new ou,g[Ie]=Ee);const ne=u.getCameraImage(Ie);Ee.sourceTexture=ne}}}}for(let le=0;le<R.length;le++){const Me=E[le],me=R[le];Me!==null&&me!==void 0&&me.update(Me,ae,l||a)}k&&k(W,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}const oe=new Mu;oe.setAnimationLoop(K),this.setAnimationLoop=function(W){k=W},this.dispose=function(){}}}const Jv=new ot,Pu=new et;Pu.set(-1,0,0,0,1,0,0,0,1);function Kv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,gu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,b,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,x,b):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===jt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===jt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=e.get(g),b=x.envMap,S=x.envMapRotation;b&&(p.envMap.value=b,p.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,b){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=b*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===jt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qv(i,e,t,n){let s={},r={};function a(x,b){const S=b.program;n.uniformBlockBinding(x,S,s[x.id])}function o(x,b){let S=s[x.id];S===void 0&&(m(x),S=c(x),s[x.id]=S,x.addEventListener("dispose",p));const R=b.program;n.updateUBOMapping(x,R);const E=e.render.frame;r[x.id]!==E&&(l(x),r[x.id]=E)}function c(x){const b=i.createBuffer(),S=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,S,R),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function l(x){const b=s[x.id],S=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let E=0,_=S.length;E<_;E++){const y=S[E];if(Array.isArray(y))for(let N=0,L=y.length;N<L;N++)h(y[N],E,N,R);else h(y,E,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,b,S,R){if(d(x,b,S,R)===!0){const E=x.__offset,_=x.value;if(Array.isArray(_)){let y=0;for(let N=0;N<_.length;N++){const L=_[N],I=v(L,!0);u(L,x.__data,y),y+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function u(x,b,S){typeof x=="number"||typeof x=="boolean"?b[S]=x:x.isMatrix3?(b[S]=x.elements[0],b[S+1]=x.elements[1],b[S+2]=x.elements[2],b[S+3]=0,b[S+4]=x.elements[3],b[S+5]=x.elements[4],b[S+6]=x.elements[5],b[S+7]=0,b[S+8]=x.elements[6],b[S+9]=x.elements[7],b[S+10]=x.elements[8],b[S+11]=0):ArrayBuffer.isView(x)?b.set(x.subarray(0,b.length-S),S):x.toArray(b,S)}function d(x,b,S,R){const E=x.value,_=b+"_"+S;if(Array.isArray(E)){R[_]===void 0&&(R[_]=[]);const y=R[_];let N=!1;for(let L=0;L<E.length;L++)f(E[L],y,L)===!0&&(N=!0);return N}return f(E,R,_)}function f(x,b,S){if(b[S]===void 0)return typeof x=="number"||typeof x=="boolean"?b[S]=x:ArrayBuffer.isView(x)?b[S]=x.slice():b[S]=x.clone(),!0;{const R=b[S];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return b[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(x){const b=x.uniforms;let S=0;const R=16;for(let _=0,y=b.length;_<y;_++){const N=Array.isArray(b[_])?b[_]:[b[_]];for(let L=0,I=N.length;L<I;L++){const O=N[L],Y=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(b[_])||Array.isArray(O.value);let B=S;for(let U=0,H=Y.length;U<H;U++){const w=Y[U],z=v(w,C),k=S%R,K=k%z.boundary,oe=k+K;S+=K,oe!==0&&R-oe<z.storage&&(S+=R-oe),U===0&&(B=S),S+=z.storage}const D=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new D((S-B)/Float32Array.BYTES_PER_ELEMENT),O.__offset=B}}const E=S%R;return E>0&&(S+=R-E),x.__size=S,x.__cache={},this}function v(x,b){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",x),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(x){const b=x.target;b.removeEventListener("dispose",p),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let kn=null;function ex(){return kn===null&&(kn=new su(jv,16,16,Ui,fn),kn.name="DFG_LUT",kn.minFilter=Jt,kn.magFilter=Jt,kn.wrapS=dn,kn.wrapT=dn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}class tx{constructor(e={}){const{canvas:t=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,p=new Set([gl,ml,pl]),g=new Set([_n,$n,$s,ps,ul,dl]),x=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let R=null,E=null;const _=[],y=[];let N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,O=null,Y=null,C=null,B=null;this._outputColorSpace=pt;let D=0,U=0,H=null,w=-1,z=null;const k=new Nt,K=new Nt;let oe=null;const W=new _e(0);let ae=0,le=t.width,Me=t.height,me=1,ge=null,Oe=null;const Ae=new Nt(0,0,le,Me),Ie=new Nt(0,0,le,Me);let Ee=!1;const ne=new Qs,pe=new bl;let Z=!1,fe=!1;const $=new ot,ve=new T,Ce=new Nt,Ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ge=!1;function ze(){return H===null?me:1}let V=n;function Xe(A,X){return t.getContext(A,X)}let $e,je,Se,vt,He,he,P,M,F,J,q,re,ce,j,te,xe,G,ue,ie,we,ye,Te,qe;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${il}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",De,!1),V===null){const X="webgl2";if(V=Xe(X,A),V===null)throw Xe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),gt("WebGLRenderer: "+A.message),A}function st(){$e=new sg(V),$e.init(),ye=new Xv(V,$e),je=new Ym(V,$e,e,ye),Se=new Vv(V,$e),je.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),Y=V.createFramebuffer(),C=V.createFramebuffer(),B=V.createFramebuffer(),vt=new og(V),He=new Cv,he=new Wv(V,$e,Se,He,je,ye,vt),P=new ig(L),M=new cp(V),Te=new Xm(V,M),F=new rg(V,M,vt,Te),J=new cg(V,F,M,Te,vt),ue=new lg(V,je,he),te=new $m(He),q=new Rv(L,P,$e,je,Te,te),re=new Kv(L,He),ce=new Lv,j=new Ov($e),G=new Wm(L,P,Se,J,m,c),xe=new Hv(L,J,je),qe=new Qv(V,vt,je,Se),ie=new qm(V,$e,vt),we=new ag(V,$e,vt),vt.programs=q.programs,L.capabilities=je,L.extensions=$e,L.properties=He,L.renderLists=ce,L.shadowMap=xe,L.state=Se,L.info=vt}v!==_n&&(N=new ug(v,t.width,t.height,o,s,r));const be=new Zv(L,V);this.xr=be,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=$e.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=$e.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(A){A!==void 0&&(me=A,this.setSize(le,Me,!1))},this.getSize=function(A){return A.set(le,Me)},this.setSize=function(A,X,se=!0){if(be.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,Me=X,t.width=Math.floor(A*me),t.height=Math.floor(X*me),se===!0&&(t.style.width=A+"px",t.style.height=X+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(le*me,Me*me).floor()},this.setDrawingBufferSize=function(A,X,se){le=A,Me=X,me=se,t.width=Math.floor(A*se),t.height=Math.floor(X*se),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===_n){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(Ae)},this.setViewport=function(A,X,se,Q){A.isVector4?Ae.set(A.x,A.y,A.z,A.w):Ae.set(A,X,se,Q),Se.viewport(k.copy(Ae).multiplyScalar(ze()).round())},this.getScissor=function(A){return A.copy(Ie)},this.setScissor=function(A,X,se,Q){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,X,se,Q),Se.scissor(K.copy(Ie).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){Se.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){ge=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,se=!0){let Q=0;if(A){let ee=!1;if(H!==null){const Le=H.texture.format;ee=p.has(Le)}if(ee){const Le=H.texture.type,ke=g.has(Le),Pe=G.getClearColor(),Fe=G.getClearAlpha(),Ye=Pe.r,tt=Pe.g,ct=Pe.b;ke?(x[0]=Ye,x[1]=tt,x[2]=ct,x[3]=Fe,V.clearBufferuiv(V.COLOR,0,x)):(b[0]=Ye,b[1]=tt,b[2]=ct,b[3]=Fe,V.clearBufferiv(V.COLOR,0,b))}else Q|=V.COLOR_BUFFER_BIT}X&&(Q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&V.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",De,!1),G.dispose(),ce.dispose(),j.dispose(),he.dispose(),He.dispose(),P.dispose(),J.dispose(),F.dispose(),Te.dispose(),qe.dispose(),q.dispose(),be.dispose(),be.removeEventListener("sessionstart",Hl),be.removeEventListener("sessionend",Vl),Ei.stop()};function Je(A){A.preventDefault(),aa("WebGLRenderer: Context Lost."),I=!0}function rt(){aa("WebGLRenderer: Context Restored."),I=!1;const A=vt.autoReset,X=xe.enabled,se=xe.autoUpdate,Q=xe.needsUpdate,ee=xe.type;st(),vt.autoReset=A,xe.enabled=X,xe.autoUpdate=se,xe.needsUpdate=Q,xe.type=ee}function De(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){const X=A.target;X.removeEventListener("dispose",yt),qt(X)}function qt(A){ui(A),He.remove(A)}function ui(A){const X=He.get(A).programs;X!==void 0&&(X.forEach(function(se){q.releaseProgram(se)}),A.isShaderMaterial&&q.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,se,Q,ee,Le){X===null&&(X=Ue);const ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Pe=ku(A,X,se,Q,ee);Se.setMaterial(Q,ke);let Fe=se.index,Ye=1;if(Q.wireframe===!0){if(Fe=F.getWireframeAttribute(se),Fe===void 0)return;Ye=2}const tt=se.drawRange,ct=se.attributes.position;let Ve=tt.start*Ye,ht=(tt.start+tt.count)*Ye;Le!==null&&(Ve=Math.max(Ve,Le.start*Ye),ht=Math.min(ht,(Le.start+Le.count)*Ye)),Fe!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Fe.count)):ct!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,ct.count));const Gt=ht-Ve;if(Gt<0||Gt===1/0)return;Te.setup(ee,Q,Pe,se,Fe);let At,wt=ie;if(Fe!==null&&(At=M.get(Fe),wt=we,wt.setIndex(At)),ee.isMesh)Q.wireframe===!0?(Se.setLineWidth(Q.wireframeLinewidth*ze()),wt.setMode(V.LINES)):wt.setMode(V.TRIANGLES);else if(ee.isLine){let tn=Q.linewidth;tn===void 0&&(tn=1),Se.setLineWidth(tn*ze()),ee.isLineSegments?wt.setMode(V.LINES):ee.isLineLoop?wt.setMode(V.LINE_LOOP):wt.setMode(V.LINE_STRIP)}else ee.isPoints?wt.setMode(V.POINTS):ee.isSprite&&wt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if($e.get("WEBGL_multi_draw"))wt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const tn=ee._multiDrawStarts,We=ee._multiDrawCounts,on=ee._multiDrawCount,_t=Fe?M.get(Fe).bytesPerElement:1,Ti=He.get(Q).currentProgram.getUniforms();for(let nn=0;nn<on;nn++)Ti.setValue(V,"_gl_DrawID",nn),wt.render(tn[nn]/_t,We[nn])}else if(ee.isInstancedMesh)wt.renderInstances(Ve,Gt,ee.count);else if(se.isInstancedBufferGeometry){const tn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,We=Math.min(se.instanceCount,tn);wt.renderInstances(Ve,Gt,We)}else wt.render(Ve,Gt)};function Gl(A,X,se,Q){O!==null&&A.isNodeMaterial&&O.setObject(Q,A),Z===!0&&te.setState(A,se,!1),A.transparent===!0&&A.side===mt&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,ws(A,X,Q),A.side=Ni,A.needsUpdate=!0,ws(A,X,Q),A.side=mt):ws(A,X,Q)}this.compile=function(A,X,se=null){se===null&&(se=A),O!==null&&O.renderStart(A,X,se),E=j.get(se),E.init(X),y.push(E),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),A!==se&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(X.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),fe=this.localClippingEnabled,Z=te.init(this.clippingPlanes,fe),Z===!0&&te.setGlobalState(this.clippingPlanes,X),O!==null&&xe.render(E.state.shadowsArray,se,X);const Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Le=ee.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){const Pe=Le[ke];Gl(Pe,se,X,ee),Q.add(Pe)}else Gl(Le,se,X,ee),Q.add(Le)}),E=y.pop(),O!==null&&O.renderEnd(),Q},this.compileAsync=function(A,X,se=null){const Q=this.compile(A,X,se);return new Promise(ee=>{function Le(){if(Q.forEach(function(ke){const Fe=He.get(ke).currentProgram;(Fe===void 0||Fe.isReady())&&Q.delete(ke)}),Q.size===0){ee(A);return}setTimeout(Le,10)}$e.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Sa=null;function Bu(A){Sa&&Sa(A)}function Hl(){Ei.stop()}function Vl(){Ei.start()}const Ei=new Mu;Ei.setAnimationLoop(Bu),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(A){Sa=A,be.setAnimationLoop(A),A===null?Ei.stop():Ei.start()},be.addEventListener("sessionstart",Hl),be.addEventListener("sessionend",Vl),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(A,X);const se=be.enabled===!0&&be.isPresenting===!0,Q=N!==null&&(H===null||se)&&N.begin(L,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(X),X=be.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,X,H),E=j.get(A,y.length),E.init(X),E.state.textureUnits=he.getTextureUnits(),y.push(E),$.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?pe.setFromArrayCamera(X):ne.setFromProjectionMatrix($,Nn,X.reversedDepth),fe=this.localClippingEnabled,Z=te.init(this.clippingPlanes,fe),R=ce.get(A,_.length),R.init(),_.push(R),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){const ke=L.xr.getDepthSensingMesh();ke!==null&&ya(ke,X,-1/0,L.sortObjects)}ya(A,X,0,L.sortObjects),R.finish(),O!==null&&O.updateLights(E.state.lightsArray),L.sortObjects===!0&&R.sort(ge,Oe),Ge=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ge&&G.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),Z===!0&&te.beginShadows();const ee=E.state.shadowsArray;if(xe.render(ee,A,X),Z===!0&&te.endShadows(),(Q&&N.hasRenderPass())===!1){const ke=R.opaque,Pe=R.transmissive;if(E.setupLights(),X.isArrayCamera){const Fe=X.cameras;if(Pe.length>0)for(let Ye=0,tt=Fe.length;Ye<tt;Ye++){const ct=Fe[Ye];Xl(ke,Pe,A,ct)}Ge&&G.render(A);for(let Ye=0,tt=Fe.length;Ye<tt;Ye++){const ct=Fe[Ye];Wl(R,A,ct,ct.viewport)}}else Pe.length>0&&Xl(ke,Pe,A,X),Ge&&G.render(A),Wl(R,A,X)}H!==null&&U===0&&(he.updateMultisampleRenderTarget(H),he.updateRenderTargetMipmap(H)),Q&&N.end(L),A.isScene===!0&&A.onAfterRender(L,A,X),Te.resetDefaultState(),w=-1,z=null,y.pop(),y.length>0?(E=y[y.length-1],he.setTextureUnits(E.state.textureUnits),Z===!0&&te.setGlobalState(L.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,O!==null&&O.renderEnd()};function ya(A,X,se,Q){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const ke=X.isArrayCamera?pe:ne;if(!A.frustumCulled||A.intersectsFrustum(ke)){Q&&Ce.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);const Pe=J.update(A),Fe=A.material;Fe.visible&&R.push(A,Pe,Fe,se,Ce.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const ke=X.isArrayCamera?pe:ne;if(!A.frustumCulled||A.intersectsFrustum(ke)){const Pe=J.update(A),Fe=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ce.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ce.copy(Pe.boundingSphere.center)),Ce.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Fe)){const Ye=Pe.groups;for(let tt=0,ct=Ye.length;tt<ct;tt++){const Ve=Ye[tt],ht=Fe[Ve.materialIndex];ht&&ht.visible&&R.push(A,Pe,ht,se,Ce.z,Ve,X)}}else Fe.visible&&R.push(A,Pe,Fe,se,Ce.z,null,X)}}}const Le=A.children;for(let ke=0,Pe=Le.length;ke<Pe;ke++)ya(Le[ke],X,se,Q)}function Wl(A,X,se,Q){const{opaque:ee,transmissive:Le,transparent:ke}=A;E.setupLightsView(se),Z===!0&&te.setGlobalState(L.clippingPlanes,se),Q&&Se.viewport(k.copy(Q)),ee.length>0&&ar(ee,X,se),Le.length>0&&ar(Le,X,se),ke.length>0&&ar(ke,X,se),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Xl(A,X,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const Ve=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new pn(1,1,{generateMipmaps:!0,type:Ve?fn:_n,minFilter:En,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Le=E.state.transmissionRenderTarget[Q.id],ke=Q.viewport||k;Le.setSize(ke.z*L.transmissionResolutionScale,ke.w*L.transmissionResolutionScale);const Pe=L.getRenderTarget(),Fe=L.getActiveCubeFace(),Ye=L.getActiveMipmapLevel();L.setRenderTarget(Le),L.getClearColor(W),ae=L.getClearAlpha(),ae<1&&L.setClearColor(16777215,.5),L.clear(),Ge&&G.render(se);const tt=L.toneMapping;L.toneMapping=li;const ct=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Z===!0&&te.setGlobalState(L.clippingPlanes,Q),ar(A,se,Q),he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,Gt=X.length;ht<Gt;ht++){const At=X[ht],{object:wt,geometry:tn,material:We,group:on}=At;if(We.side===mt&&wt.layers.test(Q.layers)){const _t=We.side;We.side=jt,We.needsUpdate=!0,ql(wt,se,Q,tn,We,on),We.side=_t,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(he.updateMultisampleRenderTarget(Le),he.updateRenderTargetMipmap(Le))}L.setRenderTarget(Pe,Fe,Ye),L.setClearColor(W,ae),ct!==void 0&&(Q.viewport=ct),L.toneMapping=tt}function ar(A,X,se){const Q=X.isScene===!0?X.overrideMaterial:null;for(let ee=0,Le=A.length;ee<Le;ee++){const ke=A[ee],{object:Pe,geometry:Fe,group:Ye}=ke;let tt=ke.material;tt.allowOverride===!0&&Q!==null&&(tt=Q),Pe.layers.test(se.layers)&&ql(Pe,X,se,Fe,tt,Ye)}}function ql(A,X,se,Q,ee,Le){O!==null&&ee.isNodeMaterial&&O.setObject(A,ee),A.onBeforeRender(L,X,se,Q,ee,Le),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(L,X,se,Q,A,Le),ee.transparent===!0&&ee.side===mt&&ee.forceSinglePass===!1?(ee.side=jt,ee.needsUpdate=!0,L.renderBufferDirect(se,X,Q,ee,A,Le),ee.side=Ni,ee.needsUpdate=!0,L.renderBufferDirect(se,X,Q,ee,A,Le),ee.side=mt):L.renderBufferDirect(se,X,Q,ee,A,Le),A.onAfterRender(L,X,se,Q,ee,Le)}function Yl(A){let X=0;for(const se of A)se.texture!==null&&X++;return X}function ws(A,X,se){X.isScene!==!0&&(X=Ue);const Q=He.get(A),ee=E.state.lights,Le=E.state.shadowsArray,ke=ee.state.version,Pe=q.getParameters(A,ee.state,Le,X,se,E.state.lightProbeGridArray),Fe=q.getProgramCacheKey(Pe);let Ye=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,Q.fog=X.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=P.get(A.envMap||Q.environment,tt),Q.envMapRotation=Q.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",yt),Ye=new Map,Q.programs=Ye,Q.programVariants=new Map);let ct=Ye.get(Fe);if(ct!==void 0){if(Q.currentProgram===ct&&Q.lightsStateVersion===ke)return Zl(A,Pe),ct}else Pe.uniforms=q.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,se,Pe),A.onBeforeCompile(Pe,L),ct=q.acquireProgram(Pe,Fe),Ye.set(Fe,ct),Q.uniforms=Pe.uniforms;const Ve=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ve.clippingPlanes=te.uniform),Zl(A,Pe),Q.needsLights=Hu(A),Q.lightsStateVersion=ke,Q.needsLights&&(Ve.ambientLightColor.value=ee.state.ambient,Ve.lightProbe.value=ee.state.probe,Ve.sunLights.value=ee.state.sun,Ve.sunLightShadows.value=ee.state.sunShadow,Ve.directionalLights.value=ee.state.directional,Ve.directionalLightShadows.value=ee.state.directionalShadow,Ve.spotLights.value=ee.state.spot,Ve.spotLightShadows.value=ee.state.spotShadow,Ve.rectAreaLights.value=ee.state.rectArea,Ve.ltc_1.value=ee.state.rectAreaLTC1,Ve.ltc_2.value=ee.state.rectAreaLTC2,Ve.pointLights.value=ee.state.point,Ve.pointLightShadows.value=ee.state.pointShadow,Ve.hemisphereLights.value=ee.state.hemi,Ve.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ve.sunShadowCascade.value=ee.state.sunShadowCascade,Ve.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ve.spotLightMatrix.value=ee.state.spotLightMatrix,Ve.spotLightMap.value=ee.state.spotLightMap,Ve.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Yl(E.state.lightProbeGridArray),Q.currentProgram=ct,Q.uniformsList=null,ct}function zu(A,X,se,Q,ee){const Le=He.get(A),ke=Le.currentProgram.id+","+Q+","+ee;let Pe=Le.programVariants.get(ke);return Pe===void 0?(Pe=ws(A,X,se),Le.programVariants.set(ke,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=Q,Le.toneMapping=ee),Pe}function $l(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Zl(A,X){const se=He.get(A);se.outputColorSpace=X.outputColorSpace,se.batching=X.batching,se.batchingColor=X.batchingColor,se.instancing=X.instancing,se.instancingColor=X.instancingColor,se.instancingMorph=X.instancingMorph,se.skinning=X.skinning,se.morphTargets=X.morphTargets,se.morphNormals=X.morphNormals,se.morphColors=X.morphColors,se.morphTargetsCount=X.morphTargetsCount,se.numClippingPlanes=X.numClippingPlanes,se.numIntersection=X.numClipIntersection,se.vertexAlphas=X.vertexAlphas,se.vertexTangents=X.vertexTangents,se.toneMapping=X.toneMapping}function ku(A,X,se,Q,ee){X.isScene!==!0&&(X=Ue),he.resetTextureUnits();const Le=X.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?X.environment:null,Pe=H===null?L.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ut.workingColorSpace,Fe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ye=P.get(Q.envMap||ke,Fe),tt=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ct=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ve=!!se.morphAttributes.position,ht=!!se.morphAttributes.normal,Gt=!!se.morphAttributes.color;let At=li;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(At=L.toneMapping);const wt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,tn=wt!==void 0?wt.length:0,We=He.get(Q),on=E.state.lights;if(Z===!0&&(fe===!0||A!==z)){const Dt=A===z&&Q.id===w;te.setState(Q,A,Dt)}let _t=!1,Ti=!1;Q.version===We.__version?We.needsLights&&We.lightsStateVersion!==on.state.version||ee.isBatchedMesh&&We.batching===!1||!ee.isBatchedMesh&&We.batching===!0||ee.isBatchedMesh&&We.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&We.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&We.instancing===!1||!ee.isInstancedMesh&&We.instancing===!0||ee.isSkinnedMesh&&We.skinning===!1||!ee.isSkinnedMesh&&We.skinning===!0||ee.isInstancedMesh&&We.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&We.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&We.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&We.instancingMorph===!1&&ee.morphTexture!==null||We.envMap!==Ye||Q.fog===!0&&We.fog!==Le||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==tt||We.vertexTangents!==ct||We.morphTargets!==Ve||We.morphNormals!==ht||We.morphColors!==Gt||We.morphTargetsCount!==tn||We.numLightProbeGrids!==Yl(E.state.lightProbeGridArray)?_t=!0:(We.outputColorSpace!==Pe||We.toneMapping!==At)&&(Ti=!0):(_t=!0,We.__version=Q.version);let nn=We.currentProgram;(_t===!0||Ti===!0)&&(nn=Ti===!0?zu(Q,X,ee,Pe,At):ws(Q,X,ee),O&&Q.isNodeMaterial&&O.onUpdateProgram(Q,nn,We));let or=!1,di=!1,Ai=!1;const xt=nn.getUniforms(),Kt=We.uniforms;if(Se.useProgram(nn.program)&&(or=!0,di=!0,Ai=!0),Q.id!==w&&(w=Q.id,di=!0),or||z!==A){Se.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),xt.setValue(V,"projectionMatrix",A.projectionMatrix),xt.setValue(V,"viewMatrix",A.matrixWorldInverse);const Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(V,ve.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&xt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&xt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,di=!0,Ai=!0)}if(We.needsLights&&(on.state.sunShadowMap.length>0&&xt.setValue(V,"sunShadowMap",on.state.sunShadowMap,he),on.state.directionalShadowMap.length>0&&xt.setValue(V,"directionalShadowMap",on.state.directionalShadowMap,he),on.state.spotShadowMap.length>0&&xt.setValue(V,"spotShadowMap",on.state.spotShadowMap,he),on.state.pointShadowMap.length>0&&xt.setValue(V,"pointShadowMap",on.state.pointShadowMap,he)),ee.isSkinnedMesh){xt.setOptional(V,ee,"bindMatrix"),xt.setOptional(V,ee,"bindMatrixInverse");const Dt=ee.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),xt.setValue(V,"boneTexture",Dt.boneTexture,he))}ee.isBatchedMesh&&(xt.setOptional(V,ee,"batchingTexture"),xt.setValue(V,"batchingTexture",ee._matricesTexture,he),xt.setOptional(V,ee,"batchingIdTexture"),xt.setValue(V,"batchingIdTexture",ee._indirectTexture,he),xt.setOptional(V,ee,"batchingColorTexture"),ee._colorsTexture!==null&&xt.setValue(V,"batchingColorTexture",ee._colorsTexture,he));const Rn=se.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&ue.update(ee,se,nn),(di||We.receiveShadow!==ee.receiveShadow)&&(We.receiveShadow=ee.receiveShadow,xt.setValue(V,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&X.environment!==null&&(Kt.envMapIntensity.value=X.environmentIntensity),Kt.dfgLUT!==void 0&&(Kt.dfgLUT.value=ex()),di){if(xt.setValue(V,"toneMappingExposure",L.toneMappingExposure),We.needsLights&&Gu(Kt,Ai),Le&&Q.fog===!0&&re.refreshFogUniforms(Kt,Le),re.refreshMaterialUniforms(Kt,Q,me,Me,E.state.transmissionRenderTarget[A.id]),We.needsLights&&We.numLightProbeGrids>0){const Dt=S;let Yt=0;for(const jn of E.state.lightProbeGridArray)jn.texture!==null&&(Dt.textures[Yt]=jn.texture,Dt.min[Yt]=jn.boundingBox.min,Dt.max[Yt]=jn.boundingBox.max,Dt.resolution[Yt]=jn.resolution,Yt++);for(const jn in Dt)Dt[jn].length=Yt;Kt.probesSH.value=Dt.textures,Kt.probesMin.value=Dt.min,Kt.probesMax.value=Dt.max,Kt.probesResolution.value=Dt.resolution}Kr.upload(V,$l(We),Kt,he)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Kr.upload(V,$l(We),Kt,he),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&xt.setValue(V,"center",ee.center),xt.setValue(V,"modelViewMatrix",ee.modelViewMatrix),xt.setValue(V,"normalMatrix",ee.normalMatrix),xt.setValue(V,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Dt=Q.uniformsGroups;for(let Yt=0,jn=Dt.length;Yt<jn;Yt++){const Kl=Dt[Yt];qe.update(Kl,nn),qe.bind(Kl,nn)}}return nn}function Gu(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Hu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,X,se){const Q=He.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=X,He.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const se=He.get(A);se.__webglFramebuffer=X,se.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,se=0){H=A,D=X,U=se;let Q=null,ee=!1,Le=!1;if(A){const Pe=He.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(V.FRAMEBUFFER,Pe.__webglFramebuffer),k.copy(A.viewport),K.copy(A.scissor),oe=A.scissorTest,Se.viewport(k),Se.scissor(K),Se.setScissorTest(oe),w=-1;return}else if(Pe.__webglFramebuffer===void 0)he.setupRenderTarget(A);else if(Pe.__hasExternalTextures)he.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Pe.__boundDepthTexture!==tt){if(tt!==null&&He.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Le=!0);const Ye=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[X])?Q=Ye[X][se]:Q=Ye[X],ee=!0):A.samples>0&&he.useMultisampledRTT(A)===!1?Q=He.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?Q=Ye[se]:Q=Ye,k.copy(A.viewport),K.copy(A.scissor),oe=A.scissorTest}else k.copy(Ae).multiplyScalar(me).floor(),K.copy(Ie).multiplyScalar(me).floor(),oe=Ee;if(se!==0&&(Q=Y),Se.bindFramebuffer(V.FRAMEBUFFER,Q)&&Se.drawBuffers(A,Q),Se.viewport(k),Se.scissor(K),Se.setScissorTest(oe),ee){const Pe=He.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+X,Pe.__webglTexture,se)}else if(Le){const Pe=X;for(let Fe=0;Fe<A.textures.length;Fe++){const Ye=He.get(A.textures[Fe]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Fe,Ye.__webglTexture,se,Pe)}}else if(A!==null&&se!==0){const Pe=He.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pe.__webglTexture,se)}w=-1};function Jl(A){const X=He.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=je.textureFormatReadable(A.format),X.__typeReadable=je.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,se,Q,ee,Le,ke,Pe=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Se.bindFramebuffer(V.FRAMEBUFFER,Fe);try{const Ye=A.textures[Pe],tt=Ye.format,ct=Ye.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const Ve=Jl(Ye);if(Ve.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-Q&&se>=0&&se<=A.height-ee&&V.readPixels(X,se,Q,ee,ye.convert(tt),ye.convert(ct),Le)}finally{const Ye=H!==null?He.get(H).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,X,se,Q,ee,Le,ke,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Fe=Fe[ke],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(X>=0&&X<=A.width-Q&&se>=0&&se<=A.height-ee){Se.bindFramebuffer(V.FRAMEBUFFER,Fe);const Ye=A.textures[Pe],tt=Ye.format,ct=Ye.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Pe);const Ve=Jl(Ye);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ht),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(X,se,Q,ee,ye.convert(tt),ye.convert(ct),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const Gt=H!==null?He.get(H).__webglFramebuffer:null;Se.bindFramebuffer(V.FRAMEBUFFER,Gt);const At=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ed(V,At,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ht),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(ht),V.deleteSync(At),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,se=0){const Q=Math.pow(2,-se),ee=Math.floor(A.image.width*Q),Le=Math.floor(A.image.height*Q),ke=X!==null?X.x:0,Pe=X!==null?X.y:0;he.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,se,0,0,ke,Pe,ee,Le),Se.unbindTexture()},this.copyTextureToTexture=function(A,X,se=null,Q=null,ee=0,Le=0){let ke,Pe,Fe,Ye,tt,ct,Ve,ht,Gt;const At=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(se!==null)ke=se.max.x-se.min.x,Pe=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,tt=se.min.y,ct=se.isBox3?se.min.z:0;else{const xt=Math.pow(2,-ee);ke=Math.floor(At.width*xt),Pe=Math.floor(At.height*xt),A.isDataArrayTexture?Fe=At.depth:A.isData3DTexture?Fe=Math.floor(At.depth*xt):Fe=1,Ye=0,tt=0,ct=0}Q!==null?(Ve=Q.x,ht=Q.y,Gt=Q.z):(Ve=0,ht=0,Gt=0);const wt=ye.convert(X.format),tn=ye.convert(X.type);let We;X.isData3DTexture?(he.setTexture3D(X,0),We=V.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(he.setTexture2DArray(X,0),We=V.TEXTURE_2D_ARRAY):(he.setTexture2D(X,0),We=V.TEXTURE_2D),Se.activeTexture(V.TEXTURE0),Se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,X.flipY),Se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),Se.pixelStorei(V.UNPACK_ALIGNMENT,X.unpackAlignment);const on=Se.getParameter(V.UNPACK_ROW_LENGTH),_t=Se.getParameter(V.UNPACK_IMAGE_HEIGHT),Ti=Se.getParameter(V.UNPACK_SKIP_PIXELS),nn=Se.getParameter(V.UNPACK_SKIP_ROWS),or=Se.getParameter(V.UNPACK_SKIP_IMAGES);Se.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,Ye),Se.pixelStorei(V.UNPACK_SKIP_ROWS,tt),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);const di=A.isDataArrayTexture||A.isData3DTexture,Ai=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const xt=He.get(A),Kt=He.get(X),Rn=He.get(xt.__renderTarget),Dt=He.get(Kt.__renderTarget);Se.bindFramebuffer(V.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Yt=0;Yt<Fe;Yt++)di&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(A).__webglTexture,ee,ct+Yt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.get(X).__webglTexture,Le,Gt+Yt)),V.blitFramebuffer(Ye,tt,Ye+ke,tt+Pe,Ve,ht,Ve+ke,ht+Pe,V.DEPTH_BUFFER_BIT,V.NEAREST);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||He.has(A)){const xt=He.get(A),Kt=He.get(X);Se.bindFramebuffer(V.READ_FRAMEBUFFER,C),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,B);for(let Rn=0;Rn<Fe;Rn++)di?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xt.__webglTexture,ee,ct+Rn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,xt.__webglTexture,ee),Ai?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Kt.__webglTexture,Le,Gt+Rn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Kt.__webglTexture,Le),ee!==0?V.blitFramebuffer(Ye,tt,Ye+ke,tt+Pe,Ve,ht,Ve+ke,ht+Pe,V.COLOR_BUFFER_BIT,V.NEAREST):Ai?V.copyTexSubImage3D(We,Le,Ve,ht,Gt+Rn,Ye,tt,ke,Pe):V.copyTexSubImage2D(We,Le,Ve,ht,Ye,tt,ke,Pe);Se.bindFramebuffer(V.READ_FRAMEBUFFER,null),Se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Ai?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(We,Le,Ve,ht,Gt,ke,Pe,Fe,wt,tn,At.data):X.isCompressedArrayTexture?V.compressedTexSubImage3D(We,Le,Ve,ht,Gt,ke,Pe,Fe,wt,At.data):V.texSubImage3D(We,Le,Ve,ht,Gt,ke,Pe,Fe,wt,tn,At):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,Ve,ht,ke,Pe,wt,tn,At.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,Ve,ht,At.width,At.height,wt,At.data):V.texSubImage2D(V.TEXTURE_2D,Le,Ve,ht,ke,Pe,wt,tn,At);Se.pixelStorei(V.UNPACK_ROW_LENGTH,on),Se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,_t),Se.pixelStorei(V.UNPACK_SKIP_PIXELS,Ti),Se.pixelStorei(V.UNPACK_SKIP_ROWS,nn),Se.pixelStorei(V.UNPACK_SKIP_IMAGES,or),Le===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&V.generateMipmap(We),Se.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&he.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?he.setTextureCube(A,0):A.isData3DTexture?he.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?he.setTexture2DArray(A,0):he.setTexture2D(A,0),Se.unbindTexture()},this.resetState=function(){D=0,U=0,H=null,Se.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}}const xn={time:{value:0},starColor:{value:new _e("#ffd6a0")},egg:{value:0},fogColor:{value:new _e("#071a22")},pixelRatio:{value:1}},Be=(i,e,t)=>Math.min(t,Math.max(e,i)),An=(i,e,t)=>i+(e-i)*t,Xn=(i,e,t)=>{if(t===void 0){const s=Be(i,0,1);return s*s*(3-2*s)}const n=Be((t-i)/Math.max(1e-6,e-i),0,1);return n*n*(3-2*n)},nx=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Zt(i,e,t,n){return An(i,e,1-Math.exp(-t*n))}function ix(i){let e=i>>>0;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Ft(i=1){const e=ix(i);return{next:e,range:(t,n)=>t+e()*(n-t),int:(t,n)=>Math.floor(t+e()*(n-t+1)),pick:t=>t[Math.floor(e()*t.length)]}}function sx(i,e){return`${String(i+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`}class rx{constructor(e){this.camera=e,this.target=new T(0,4.45,0),this.theta=.22,this.thetaGoal=.22,this.phi=1.35,this.phiGoal=1.35,this.radius=13,this.radiusGoal=13,this.basePhi=1.35,this.baseRadius=13,this.fov=38,this.fovGoal=38,this.aspect=1,this.isMobile=!1,this.pointer=new de,this.pointerSmooth=new de,this.overrideWeight=0,this.overrideGoal=0,this.overridePos=new T,this.overrideTarget=new T,this.transitionFromPos=new T,this.transitionFromLook=new T,this.transitionT=0,this.transitionDuration=1.45,this.transitioning=!1,this.orbitPos=new T,this.lookTarget=new T,this.blendTarget=new T,this.autoRotate=!0,this.autoSpeed=.035,this.userActive=0}setAspect(e){this.aspect=e,this.isMobile=e<.78,this.isLandscape=e>2,this.isMobile?(this.basePhi=1.32,this.baseRadius=20.5,this.fovGoal=46,this.target.set(-.55,4.8,0)):e<1.25?(this.basePhi=1.32,this.baseRadius=17.1,this.fovGoal=46,this.target.set(0,4.5,0)):e>1.9?(this.basePhi=1.335,this.baseRadius=16.4,this.fovGoal=44,this.target.set(0,4.7,0)):(this.basePhi=1.335,this.baseRadius=16.7,this.fovGoal=40,this.target.set(0,4.55,0)),this.radiusGoal=this.baseRadius,this.phiGoal=this.basePhi}drag(e,t){this.userActive=1,this.thetaGoal-=e*.0042,this.phiGoal=Be(this.phiGoal-t*.0026,1.13,1.62)}zoomBy(e){this.userActive=1,this.radiusGoal=Be(this.radiusGoal*(1+e*.0012),9.4,Math.max(19.5,this.baseRadius+2.5))}setPointer(e,t){this.pointer.set(Be(e,-1,1),Be(t,-1,1))}setOverride(e,t){this.overrideWeight>.35?(this.transitionFromPos.copy(this.camera.position),this.transitionFromLook.copy(this.lookTarget),this.transitionT=0,this.transitioning=!0):this.transitioning=!1,this.overridePos.copy(e),this.overrideTarget.copy(t),this.overrideGoal=1}clearOverride(){this.overrideGoal=0,this.transitioning=!1}update(e,t){this.userActive=Math.max(0,this.userActive-e*.8),this.autoRotate&&this.userActive<.25&&this.overrideGoal<.5&&(this.thetaGoal+=this.autoSpeed*e);const n=1-Be(this.overrideWeight,0,1);this.theta=Zt(this.theta,this.thetaGoal,4.2,e),this.phi=Zt(this.phi,this.phiGoal,4.2,e),this.radius=Zt(this.radius,this.radiusGoal,4,e),this.fov=Zt(this.fov,this.fovGoal,4,e),this.overrideWeight=Zt(this.overrideWeight,this.overrideGoal,2.8,e),this.pointerSmooth.x=Zt(this.pointerSmooth.x,this.pointer.x,3,e),this.pointerSmooth.y=Zt(this.pointerSmooth.y,this.pointer.y,3,e);const s=this.theta+this.pointerSmooth.x*.075*n,r=Be(this.phi+this.pointerSmooth.y*.035*n,1.1,1.68),a=this.radius;if(this.orbitPos.set(this.target.x+a*Math.sin(r)*Math.sin(s),this.target.y+a*Math.cos(r),this.target.z+a*Math.sin(r)*Math.cos(s)),this.lookTarget.copy(this.target),this.overrideWeight>5e-4&&(this.orbitPos.lerp(this.overridePos,this.overrideWeight),this.lookTarget.lerp(this.overrideTarget,this.overrideWeight)),this.transitioning){this.transitionT=Math.min(this.transitionDuration,this.transitionT+e);const c=nx(this.transitionT/this.transitionDuration);this.camera.position.copy(this.transitionFromPos).lerp(this.orbitPos,c),this.blendTarget.copy(this.transitionFromLook).lerp(this.lookTarget,c),this.lookTarget.copy(this.blendTarget),this.transitionT>=this.transitionDuration&&(this.transitioning=!1)}else this.camera.position.copy(this.orbitPos);this.camera.lookAt(this.lookTarget);const o=this.fov;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}class ax{constructor(e,t={}){this.canvas=e,this.handlers=t,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.pressX=0,this.pressY=0,this.lastX=0,this.lastY=0,this.pointerNorm=new de,this.suppressTap=!1,this.abort=new AbortController,this.bind()}bind(){const e=this.abort.signal,t=this.canvas;t.addEventListener("pointerdown",s=>{if(!(s.pointerType==="mouse"&&s.button!==0))if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.suppressTap=!1,this.pointers.size===1){this.dragging=!0,this.pressX=s.clientX,this.pressY=s.clientY,this.lastX=s.clientX,this.lastY=s.clientY;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("is-dragging"),this.handlers.onPointerDown?.()}else this.pointers.size===2&&(this.dragging=!1,this.suppressTap=!0,this.pinchDistance=this.distanceBetweenPointers())},{signal:e}),t.addEventListener("pointermove",s=>{const r=t.getBoundingClientRect();if(this.pointerNorm.set((s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1),this.handlers.onPointerMove?.(this.pointerNorm.x,this.pointerNorm.y,s.clientX,s.clientY,s.pointerType),!this.pointers.has(s.pointerId))return;if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.pointers.size===2){const l=this.distanceBetweenPointers();this.pinchDistance>0&&this.handlers.onZoom?.(this.pinchDistance-l),this.pinchDistance=l;return}if(!this.dragging)return;const a=s.clientX-this.lastX,o=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY;const c=Math.hypot(s.clientX-this.pressX,s.clientY-this.pressY);c>7&&(this.suppressTap=!0),c>2&&this.handlers.onDrag?.(a,o)},{signal:e});const n=s=>{const r=this.pointers.has(s.pointerId);this.pointers.delete(s.pointerId);try{t.releasePointerCapture(s.pointerId)}catch{}if(this.pointers.size===0){t.classList.remove("is-dragging");const a=this.dragging;this.dragging=!1,r&&!this.suppressTap&&a&&this.handlers.onTap?.(s.clientX,s.clientY),this.handlers.onPointerUp?.()}else if(this.pointers.size===1){const a=this.pointers.values().next().value;this.lastX=a.x,this.lastY=a.y,this.pressX=a.x,this.pressY=a.y,this.dragging=!0}this.pinchDistance=0};t.addEventListener("pointerup",n,{signal:e}),t.addEventListener("pointercancel",n,{signal:e}),t.addEventListener("pointerleave",()=>{this.handlers.onPointerLeave?.()},{signal:e}),t.addEventListener("wheel",s=>{s.preventDefault(),this.handlers.onZoom?.(s.deltaY*.9)},{passive:!1,signal:e}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:e})}distanceBetweenPointers(){const e=Array.from(this.pointers.values());return e.length<2?0:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}destroy(){this.abort.abort(),this.canvas.classList.remove("is-dragging"),this.pointers.clear()}}const Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ox=new Il(-1,1,1,-1,0,1);class lx extends dt{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const cx=new lx;class Nl{constructor(e){this._mesh=new Re(cx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ox)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Lu extends bs{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ir.clone(e.uniforms),this.material=new Tt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class gh extends bs{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class hx extends bs{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ux{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new de);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lu(Qr),this.copyPass.material.blending=Ii,this.timer=new rp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}gh!==void 0&&(a instanceof gh?n=!0:a instanceof hx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class dx extends bs{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const fx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ms extends bs{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,a,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new pn(r,a,{type:fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new pn(r,a,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=fx;this.highPassUniforms=ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new de(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ir.clone(Qr.uniforms),this.blendMaterial=new Tt({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,premultipliedAlpha:!0,blending:Et,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new kt,this._fsQuad=new Nl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new de(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ms.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ms.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Tt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Tt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ms.BlurDirectionX=new de(1,0);Ms.BlurDirectionY=new de(0,1);const Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class px extends bs{constructor(){super(),this.isOutputPass=!0,this.uniforms=ir.clone(Vr.uniforms),this.material=new vu({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new Nl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===sl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===rl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===al?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ol&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const mx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new de(1,1)},uVignette:{value:.5},uGrain:{value:.05},uCA:{value:.0016},uFocus:{value:0},uFocusCenter:{value:new de(.5,.47)},uFocusHalf:{value:new de(.16,.3)},uAspect:{value:1}},vertexShader:`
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
  `};class gx{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.camera=n,this.mobile=s.mobile??!1;const r=e.getSize(new de),a=e.getDrawingBufferSize(new de);this.composer=new ux(e),this.composer.renderTarget1.samples=this.mobile?0:4,this.composer.renderTarget2.samples=this.mobile?0:4,this.renderPass=new dx(t,n),this.composer.addPass(this.renderPass);const o=new de(Math.max(1,Math.round(a.x*.5)),Math.max(1,Math.round(a.y*.5)));this.bloomPass=new Ms(o,.3,.55,1.15),this.composer.addPass(this.bloomPass),this.gradePass=new Lu(mx);const c=s.grain||"light";this.gradePass.uniforms.uGrain.value=c==="0"||c==="off"?0:c==="original"?this.mobile?.02:.016:this.mobile?.0025:.003,this.gradePass.uniforms.uVignette.value=.52,this.composer.addPass(this.gradePass),this.outputPass=new px,this.composer.addPass(this.outputPass),this.focus=0,this.focusTarget=0,this.direct=!1,this.baseExposure=e.toneMappingExposure,this.composer.setSize(r.x,r.y),this.time=0}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);const n=this.renderer.getDrawingBufferSize(new de);this.gradePass.uniforms.uResolution.value.copy(n),this.gradePass.uniforms.uAspect.value=n.x/Math.max(1,n.y)}setFocus(e,t,n,s,r){this.focusTarget=e?1:0,Number.isFinite(t)&&Number.isFinite(n)&&this.gradePass.uniforms.uFocusCenter.value.set(t,n),Number.isFinite(s)&&Number.isFinite(r)&&this.gradePass.uniforms.uFocusHalf.value.set(Math.max(.05,s),Math.max(.06,r))}updateFocus(e){this.focus=Zt(this.focus,this.focusTarget,4.2,e),this.gradePass.uniforms.uFocus.value=this.focus}setQuality(e){this.direct=e>=3,this.renderer.toneMappingExposure=this.direct?this.baseExposure*1.42:this.baseExposure,this.bloomPass.enabled=e<3,e<=1?(this.bloomPass.strength=this.mobile?.38:.44,this.bloomPass.radius=.72,this.bloomPass.threshold=.82,this.gradePass.uniforms.uCA.value=.0016):e===2?(this.bloomPass.strength=.34,this.bloomPass.radius=.62,this.bloomPass.threshold=.88,this.gradePass.uniforms.uCA.value=.001):(this.bloomPass.strength=.3,this.bloomPass.radius=.58,this.bloomPass.threshold=.95,this.gradePass.uniforms.uCA.value=6e-4)}render(e){if(this.time+=e,this.direct){this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.gradePass.uniforms.uTime.value=this.time,this.composer.render(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose?.()}}function Iu({mobile:i,forced:e}){if(e==="low"||e==="compat")return 3;if(e==="medium"||e==="balanced")return 2;if(e==="high"||e==="cinema")return 1;const t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return i?3:t<=4||n<=4?2:1}class vx{constructor(e=3.2,{maxSamples:t=4096,ignoreAbove:n=1.5,longFrameMs:s=50,severeFrameMs:r=200}={}){this.window=e,this.maxSamples=t,this.ignoreAbove=n,this.longFrameMs=s,this.severeFrameMs=r,this.elapsed=0,this.frames=0,this.duration=0,this.average=60,this.settled=!1,this.samples=[],this.frameTimes=[],this.longFrames=0,this.severeFrames=0,this.severeMs=0,this.ignored=0}feed(e){const t=Number(e);if(!(t>0))return this.average;if(t>this.ignoreAbove)return this.ignored+=1,this.average;this.elapsed+=t,this.frames+=1,this.duration+=t,this.elapsed>=this.window&&(this.average=this.frames/this.elapsed,this.samples.push(this.average),this.samples.length>12&&this.samples.shift(),this.elapsed=0,this.frames=0,this.duration=0,this.settled=!0);const n=t*1e3;return this.frameTimes.push(n),this.frameTimes.length>this.maxSamples&&this.frameTimes.shift(),n>=this.longFrameMs&&(this.longFrames+=1),n>=this.severeFrameMs&&(this.severeFrames+=1,this.severeMs+=n),this.average}percentileMs(e=.5){if(!this.frameTimes.length)return 1e3/Math.max(1,this.average);const t=[...this.frameTimes].sort((s,r)=>s-r),n=Math.min(t.length-1,Math.max(0,Math.ceil((t.length-1)*e)));return t[n]}lenientPercentile(e=.5){if(!this.samples.length)return this.average;const t=[...this.samples].sort((n,s)=>n-s);return t[Math.min(t.length-1,Math.max(0,Math.round((t.length-1)*e)))]}}class xx{constructor({renderer:e,post:t,onLevelChange:n,onCompatibility:s,forced:r,mobile:a}={}){this.renderer=e,this.post=t,this.onLevelChange=n,this.onCompatibility=s,this.mobile=a??(matchMedia("(pointer: coarse)").matches||window.innerWidth<780),this.level=Iu({mobile:this.mobile,forced:r}),this.initialLevel=this.level,this.maxDpr=this.mobile?2:1.75,this.minDpr=this.mobile?1.5:1.25,this.dpr=Be(window.devicePixelRatio||1,this.minDpr,this.maxDpr),this.frames=new vx(3.2),this.cooldown=5,this.degraded=0,this.recovered=0,this.locked=!1,this.manual=!!r,this.manualLevel=this.level,this.manualUntil=0,this.lowSince=0,this.compatSuggested=!1,this.lastAdvice="",this.reason=r?`手动选择 ${r}`:this.mobile?"移动端轻几何 + 全分辨率画布":"桌面自适应"}apply(){this.renderer.setPixelRatio(this.dpr),this.post?.setQuality(this.level),this.onLevelChange?.(this.level,this.dpr)}setLocked(e){this.locked=!!e}setLevel(e,t="手动切换"){const n=Be(Number(e)||3,1,3);this.level=n,this.reason=t,this.frames.settled=!1,this.cooldown=8,this.lowSince=0,this.apply()}setUserLevel(e){this.manual=!0,this.manualLevel=Be(Number(e)||3,1,3),this.dpr=this.maxDpr,this.locked=!1,this.setLevel(this.manualLevel,`手动选择 ${e===1?"高清":e===2?"均衡":"流畅"}`),this.cooldown=10,this.manualUntil=performance.now()+12e3}tick(e){const t=Number(e);if(!(t>0))return;this.cooldown-=t;const n=this.frames.feed(t);if(this.manualUntil&&performance.now()<this.manualUntil||!this.frames.settled||this.cooldown>0||this.locked)return;if(n<38&&this.level<3){this.level+=1,this.reason=`帧率 ${n.toFixed(1)} FPS，先降几何档`,this.frames.settled=!1,this.cooldown=8,this.degraded+=1,console.info(`[evergreen] quality -> ${this.level} (fps ${n.toFixed(1)})`),this.apply();return}if(n<30&&this.dpr>this.minDpr+.01){this.dpr=Math.max(this.minDpr,this.dpr-.12),this.reason=`帧率 ${n.toFixed(1)} FPS，画布密度降至 ${this.dpr.toFixed(2)}x`,this.frames.settled=!1,this.cooldown=10,this.degraded+=1,this.apply();return}if(this.frames.samples.length>=4&&this.frames.samples.slice(-3).every(r=>r>52)&&this.dpr<this.maxDpr-.01){this.dpr=Math.min(this.maxDpr,this.dpr+.12),this.reason=`连续稳定，画布密度恢复至 ${this.dpr.toFixed(2)}x`,this.cooldown=12,this.recovered+=1,this.apply();return}this.level===3&&this.dpr<=this.minDpr+.011&&n<18?(this.lowSince+=t,this.lowSince>=12&&!this.compatSuggested&&(this.compatSuggested=!0,this.lastAdvice=`连续 ${this.lowSince.toFixed(1)} 秒低于 18 FPS`,this.onCompatibility?.(this.lastAdvice))):n>=22&&(this.lowSince=Math.max(0,this.lowSince-t*.5))}clampDpr(e){return Be(e,this.minDpr,this.maxDpr)}snapshot(){const e=this.renderer?.domElement;return{level:this.level,levelName:["cinema","balanced","light"][this.level-1]||"light",dpr:Number(this.dpr.toFixed(2)),maxDpr:this.maxDpr,minDpr:this.minDpr,css:e?{width:e.clientWidth,height:e.clientHeight}:null,buffer:e?{width:e.width,height:e.height}:null,avgFps:Number(this.frames.average.toFixed(1)),measuredFps:Number((this.frames.duration>=1?this.frames.frames/this.frames.duration:this.frames.average).toFixed(1)),fpsP50:Number(this.frames.lenientPercentile(.5).toFixed(1)),fpsP10:Number(this.frames.lenientPercentile(.1).toFixed(1)),frameMsP50:Number(this.frames.percentileMs(.5).toFixed(1)),frameMsP95:Number(this.frames.percentileMs(.95).toFixed(1)),frameMsP99:Number(this.frames.percentileMs(.99).toFixed(1)),longFrames:this.frames.longFrames,severeFrames:this.frames.severeFrames,severeMs:Math.round(this.frames.severeMs),ignoredResumeSamples:this.frames.ignored,lowSince:Number(this.lowSince.toFixed(1)),compatSuggested:this.compatSuggested,compatibilityReason:this.lastAdvice,degraded:this.degraded,recovered:this.recovered,reason:this.reason,locked:this.locked,manual:this.manual,manualLevel:this.manualLevel}}}const Fs=()=>typeof performance<"u"?performance.now():Date.now();function _x(i){return new Promise(e=>setTimeout(e,i))}class Mx{constructor({renderer:e=null,health:t=null,retries:n=2,timeout:s=8500}={}){this.renderer=e,this.health=t,this.retries=n,this.timeout=s,this.records=new Map,this.startedAt=Fs()}record(e,t={}){const s={...this.records.get(e)||{name:e,status:"pending",attempts:0,startedAt:Fs(),finishedAt:null,error:null,width:0,height:0,fallback:!1},...t};return this.records.set(e,s),s}loadTexture(e,t,{fallback:n=null,anisotropy:s=8,colorSpace:r=pt,retries:a=this.retries,timeout:o=this.timeout,onStatus:c=null}={}){const l=this.record(e,{url:t,status:"loading",fallback:!!n,error:null,startedAt:Fs()}),h=(async()=>{for(let u=1;u<=a+1;u+=1){l.attempts=u,c?.({...l,status:"loading"});try{const d=await this.loadOnce(t,o);return d.colorSpace=r,d.anisotropy=s,d.minFilter=En,d.magFilter=Jt,d.needsUpdate=!0,this.renderer?.initTexture&&this.renderer.initTexture(d),l.status="ready",l.finishedAt=Fs(),l.width=d.image?.width||0,l.height=d.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-ready",{name:e,attempt:u,ms:l.ms}),d}catch(d){l.error=String(d?.message||d||"texture load failed"),this.health?.record("texture-error",{name:e,attempt:u,error:l.error}),u<=a&&await _x(260*u)}}return l.status="fallback",l.finishedAt=Fs(),l.fallbackUsed=!0,l.width=n?.image?.width||0,l.height=n?.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-fallback",{name:e,error:l.error,attempts:l.attempts}),n})();return l.promise=h,h}loadOnce(e,t){return new Promise((n,s)=>{let r=!1;const a=setTimeout(()=>{r||(r=!0,s(new Error(`texture timeout after ${t}ms`)))},t);new xa().load(e,c=>{if(r){c.dispose?.();return}r=!0,clearTimeout(a);const l=c.image;if(!l||!l.width||!l.height){c.dispose?.(),s(new Error("texture decoded to an empty image"));return}n(c)},void 0,c=>{r||(r=!0,clearTimeout(a),s(new Error(c?.message||"texture network/decode error")))})})}get ready(){return Promise.all([...this.records.values()].map(e=>e.promise).filter(Boolean))}get progress(){const e=[...this.records.values()];return e.length===0?0:e.filter(n=>n.status!=="loading"&&n.status!=="pending").length/e.length}snapshot(){return{progress:Number(this.progress.toFixed(3)),records:[...this.records.values()].map(e=>({name:e.name,status:e.status,attempts:e.attempts,error:e.error,width:e.width,height:e.height,ms:e.ms||0,fallbackUsed:!!e.fallbackUsed}))}}}class Sx{constructor({ui:e=null,health:t=null,marks:n=null}={}){this.ui=e,this.health=t,this.marks=n,this.progress=0,this.detail="",this.state="BOOT",this.history=[],this.lastWait=null}transition(e,t=""){this.state=e;const n={state:e,detail:t,at:Math.round(performance.now())};return this.history.push(n),this.history.length>40&&this.history.shift(),this.health?.record("boot-state",n),e}mark(e){this.marks?.(e)}set(e,t=""){const n=Math.max(this.progress,Math.min(1,Number(e)||0));return this.progress=n,this.detail=t,this.ui?.setLoading(n),this.ui?.setLoadingDetail?.(t),n}async wait(e,{timeout:t=9e3,fallback:n=null,label:s="",weight:r=.2}={}){const a=this.progress;this.set(a,s);let o=0,c=!1,l=!1;const h=await Promise.race([Promise.resolve(e).catch(u=>(l=!0,this.health?.record("boot-wait-error",{label:s,error:String(u?.message||u)}),n)),new Promise(u=>{o=setTimeout(()=>{c=!0,this.health?.record("boot-wait-timeout",{label:s,timeout:t}),u(n)},t)})]);return clearTimeout(o),this.lastWait={label:s,timedOut:c,rejected:l,value:h,ok:h!==n||n!==null&&h===n},this.set(this.progress+r,s),h}finish(e=""){this.set(1,e)}}class yx{constructor(){this.startedAt=performance.now(),this.events=[],this.firstFrameAt=null,this.contextLostCount=0,this.contextRestoredCount=0,this.textureFallbacks=0,this.shaderErrors=0,this.photoErrors=0}record(e,t={}){const n={type:e,at:Math.round(performance.now()-this.startedAt),...t};return this.events.push(n),n.type==="texture-fallback"&&(this.textureFallbacks+=1),n.type==="shader-error"&&(this.shaderErrors+=1),n.type==="context-lost"&&(this.contextLostCount+=1),n.type==="context-restored"&&(this.contextRestoredCount+=1),n.type==="photo-error"&&(this.photoErrors+=1),n.type==="first-frame"&&this.firstFrameAt==null&&(this.firstFrameAt=n.at),this.events.length>160&&this.events.splice(0,this.events.length-160),n}snapshot(){return{firstFrameAt:this.firstFrameAt,contextLostCount:this.contextLostCount,contextRestoredCount:this.contextRestoredCount,textureFallbacks:this.textureFallbacks,shaderErrors:this.shaderErrors,photoErrors:this.photoErrors,events:this.events.slice(-60)}}}function bx(i){const e=new eu,t=[],n=[],s=new Lt(18,32,16),r=new kt({color:new _e("#0a2028"),side:jt});t.push(s),n.push(r),e.add(new Re(s,r));const a=new Ct(8,4);t.push(a);const o=[{color:"#ffcf9a",position:[-6,7,-4],scale:1.4},{color:"#8fd9cf",position:[8,3,2],scale:1},{color:"#fff2da",position:[0,2,10],scale:1.2},{color:"#7a4b2a",position:[0,-2,-8],scale:1.6}];for(const u of o){const d=new kt({color:new _e(u.color),side:mt});n.push(d);const f=new Re(a,d);f.position.set(...u.position),f.lookAt(0,2,0),f.scale.setScalar(u.scale),e.add(f)}const c=new sr(i);c.compileCubemapShader();const h=c.fromScene(e,.04).texture;for(const u of t)u.dispose();for(const u of n)u.dispose();return c.dispose(),{texture:h,dispose(){h.dispose()}}}function wx(){const e=[];for(let n=0;n<6;n+=1){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0a2028"),a.addColorStop(.55,"#17302f"),a.addColorStop(1,"#2a2018"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=r.createRadialGradient(64*.62,64*.45,2,64*.62,64*.45,64*.42);o.addColorStop(0,"rgba(255, 214, 166, 0.95)"),o.addColorStop(.45,"rgba(255, 178, 108, 0.38)"),o.addColorStop(1,"rgba(255, 150, 80, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const c=r.createRadialGradient(64*.18,64*.72,1,64*.18,64*.72,64*.38);c.addColorStop(0,"rgba(150, 226, 210, 0.55)"),c.addColorStop(1,"rgba(120, 200, 190, 0)"),r.fillStyle=c,r.fillRect(0,0,64,64),e.push(s)}const t=new El(e);return t.colorSpace=pt,t.needsUpdate=!0,{texture:t,dispose(){t.dispose()}}}function Du(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=Ft(97),s=i*.5,r=i*.975,a=i*.035,o=(h,u,d,f,m,v,p)=>{const g=d-h,x=f-u,b=Math.hypot(g,x)||1,S=-x/b,R=g/b;t.fillStyle=`rgba(255,255,255,${p})`,t.beginPath(),t.moveTo(h+S*m*.5,u+R*m*.5),t.lineTo(d+S*v*.5,f+R*v*.5),t.lineTo(d-S*v*.5,f-R*v*.5),t.lineTo(h-S*m*.5,u-R*m*.5),t.closePath(),t.fill()};t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=i*.022,t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+i*.012,i*.52,s,a),t.stroke();const c=11;for(let h=0;h<c;h+=1){const u=h/(c-1),d=i*(.86-u*.72),f=i*(.17+(1-u)*.14)*n.range(.85,1.1);for(const m of[-1,1]){const v=Math.PI*(.24+n.range(-.03,.06)),p=s+m*Math.sin(v)*f,g=d-Math.cos(v)*f,x=s+m*i*.012,b=d;o(x,b,p,g,i*.014,i*.004,.88);const S=7;for(let R=0;R<S;R+=1){const E=.16+R/S*.82,_=x+(p-x)*E,y=b+(g-b)*E,N=f*(.42+(1-E)*.1);for(const L of[-1,1]){const I=v*L*.9+(L===1?.28:-.28),O=_+Math.sin(I)*N*L*.55+i*.006*L,Y=y-Math.cos(I)*N*.55;o(_,y,O,Y,i*.011,i*.002,n.range(.55,.92))}}}}for(let h=0;h<9;h+=1){const u=(h/8-.5)*1.5,d=i*(.12+n.next()*.06);o(s,i*.045,s+Math.sin(u)*d,i*.045-Math.cos(u)*d,i*.01,i*.002,.88)}const l=new Bt(e);return l.colorSpace=pt,l.anisotropy=8,l.needsUpdate=!0,l}function vh(i=0){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512);const s=Du(512).image,r=512*.5,a=512*.96,o=i%2===0?[-.52,-.18,.2,.54]:[-.42,-.06,.3,.6];for(let u=0;u<o.length;u+=1)n.save(),n.globalAlpha=.78+u%2*.14,n.translate(r,a),n.rotate(o[u]),n.drawImage(s,-r,-512,512,512),u<2&&(n.globalAlpha=.34,n.drawImage(s,-r+(u===0?-512*.06:512*.06),-512*.92,512,512)),n.restore();n.globalCompositeOperation="source-atop";const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(30, 76, 48, 0.66)"),c.addColorStop(.55,"rgba(42, 94, 58, 0.56)"),c.addColorStop(1,"rgba(16, 56, 34, 0.72)"),n.fillStyle=c,n.fillRect(0,0,512,512);const l=n.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(205,232,220,0.12)"),l.addColorStop(.55,"rgba(255,255,255,0.02)"),l.addColorStop(1,"rgba(120,190,160,0.1)"),n.fillStyle=l,n.fillRect(0,0,512,512),n.globalCompositeOperation="source-over";const h=new Bt(t);return h.colorSpace=pt,h.anisotropy=4,h.needsUpdate=!0,h}function Bn(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,244,224,0.72)"),s.addColorStop(.45,"rgba(255,214,160,0.22)"),s.addColorStop(.78,"rgba(255,190,120,0.05)"),s.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new Bt(e);return r.colorSpace=pt,r}function Nu(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2;t.clearRect(0,0,i,i);const s=(o,c,l,h)=>{t.save(),t.translate(n,n),t.rotate(o);const u=t.createLinearGradient(-c,0,c,0);u.addColorStop(0,"rgba(255,225,170,0)"),u.addColorStop(.35,`rgba(255,230,185,${h*.5})`),u.addColorStop(.5,`rgba(255,248,225,${h})`),u.addColorStop(.65,`rgba(255,230,185,${h*.5})`),u.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=u,t.fillRect(-c,-l/2,c*2,l),t.restore()};s(0,n*.96,i*.012,.9),s(Math.PI/2,n*.7,i*.01,.75),s(Math.PI/4,n*.34,i*.006,.35),s(-Math.PI/4,n*.34,i*.006,.35);const r=t.createRadialGradient(n,n,0,n,n,n*.2);r.addColorStop(0,"rgba(255,252,240,0.95)"),r.addColorStop(.4,"rgba(255,226,170,0.35)"),r.addColorStop(1,"rgba(255,210,140,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);const a=new Bt(e);return a.colorSpace=pt,a}function Ul(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(0,0,0,0.72)"),s.addColorStop(.42,"rgba(0,0,0,0.36)"),s.addColorStop(.72,"rgba(0,0,0,0.1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,i,i),new Bt(e)}function Ex(i,e=8,t=256){const n=t,s=Math.round(t*1.22),r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createRadialGradient(n*.5,s*.36,n*.05,n*.5,s*.55,n*.8);o.addColorStop(0,"#17453a"),o.addColorStop(.55,"#0c2a23"),o.addColorStop(1,"#061611"),a.fillStyle=o,a.fillRect(0,0,n,s);const c=Ft(31+i);for(let p=0;p<900;p+=1){const g=c.range(.02,.07);a.fillStyle=`rgba(220,240,225,${g})`,a.fillRect(c.range(0,n),c.range(0,s),1,1)}const l=n*.085;a.strokeStyle="rgba(201,164,92,0.72)",a.lineWidth=2,a.strokeRect(l,l,n-l*2,s-l*2),a.strokeStyle="rgba(201,164,92,0.24)",a.lineWidth=1,a.strokeRect(l+6,l+6,n-l*2-12,s-l*2-12);const h=n*.5,u=s*.38,d=n*.115,f=d*.16;a.beginPath();for(let p=0;p<8;p+=1){const g=p/8*Math.PI*2-Math.PI/2,x=p%2===0?d:f,b=h+Math.cos(g)*x,S=u+Math.sin(g)*x;p===0?a.moveTo(b,S):a.lineTo(b,S)}a.closePath(),a.fillStyle="rgba(224,190,120,0.92)",a.fill(),a.textAlign="center",a.fillStyle="rgba(232,219,190,0.9)",a.font=`600 ${Math.round(n*.072)}px Georgia, 'Times New Roman', serif`,a.fillText("EVERGREEN",h,s*.68),a.fillStyle="rgba(201,164,92,0.78)",a.font=`500 ${Math.round(n*.05)}px Georgia, 'Times New Roman', serif`,a.fillText("A QUIET ARCHIVE",h,s*.745);const m=String(i+1).padStart(2,"0");a.fillStyle="rgba(232,219,190,0.62)",a.font=`500 ${Math.round(n*.045)}px Georgia, 'Times New Roman', serif`,a.fillText(`NO. ${m} / ${String(e).padStart(2,"0")}`,h,s*.86);const v=new Bt(r);return v.colorSpace=pt,v.anisotropy=4,v.needsUpdate=!0,v}const Mt={height:8.85,baseY:.12,baseRadius:3.22,topRadius:.08,tiers:27};function Pt(i){const e=Be(i,0,1),t=1-Math.pow(e,1.18),n=1+.028*Math.cos(e*Math.PI*7.2)+.012*Math.sin(e*Math.PI*17);return Mt.topRadius+(Mt.baseRadius-Mt.topRadius)*t*n}function Vt(i){return Mt.baseY+Be(i,0,1)*Mt.height}function Tx(i){return Pt((i-Mt.baseY)/Mt.height)}const ua=Math.PI*2,xh=new T(0,1,0),Ax=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,Rx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.0095 * smoothstep( 0.0, 3.2, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.72 + treePos.y * 0.52 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp + sin( swayPhase * 2.3 + 1.7 ) * swayAmp * 0.3;
  treePos.z += cos( swayPhase * 0.83 ) * swayAmp * 0.8;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,Cx=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,Px=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.62;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.60, 0.26 ) * diffuseColor.rgb * wave * 3.4;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.30;
  }
`,Lx=at.normal_fragment_begin.replace("normal *= faceDirection;","");function Ix(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#0a1a12",t.fillRect(0,0,i,i);let n=20261225;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=4+s()*12,h=s()*.5,u=.1+s()*.32;t.strokeStyle=`rgba(${Math.round(18+u*40)},${Math.round(42+u*72)},${Math.round(30+u*46)},${.35+h*.4})`,t.lineWidth=1,t.beginPath(),t.moveTo(o,c),t.lineTo(o+(s()-.5)*3,c+l),t.stroke()}const r=new Bt(e);return r.colorSpace=pt,r.wrapS=Ot,r.wrapT=Ot,r.repeat.set(3,5),r.anisotropy=4,r}function Dx(){const i=[],e=[],t=[],n=[];for(let a=0;a<7;a+=1){const o=a/7*Math.PI*2+a%2*.22,c=Math.sin(o),l=Math.cos(o),h=Math.cos(o)*.085,u=-Math.sin(o)*.085,d=.22+a%3*.05,f=.86+a%2*.14,m=i.length/3;i.push(-h,0,-u,h,0,u,c*f*.55-h*.55,f*.48-d*.3,l*f*.55-u*.55,c*f*.55+h*.55,f*.48-d*.3,l*f*.55+u*.55,c*f,f-d,l*f);for(let v=0;v<5;v+=1)e.push(0,1,0);t.push(0,0,1,0,.25,.5,.75,.5,.5,1),n.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}const r=new dt;return r.setAttribute("position",new Ze(i,3)),r.setAttribute("normal",new Ze(e,3)),r.setAttribute("uv",new Ze(t,2)),r.setIndex(n),r}function _h(i){const e=[0];for(let t=1;t<i.length;t+=1)e.push(e[t-1]+i[t].distanceTo(i[t-1]));return{cumulative:e,length:e[e.length-1]}}function Nx(i,e,t){const n=Be(t,0,1)*e[e.length-1];let s=0;for(;s<i.length-2&&e[s+1]<n;)s+=1;const r=e[s],a=e[s+1],o=a>r?(n-r)/(a-r):0;return i[s].clone().lerp(i[s+1],o)}function Ux(i,e,t,n){const s=Be(e,0,1)*i.length,{points:r,cumulative:a}=i;let o=0;for(;o<r.length-2&&a[o+1]<s;)o+=1;const c=r[o],l=r[o+1],h=a[o],u=a[o+1],d=u>h?(s-h)/(u-h):0;t.copy(c).lerp(l,d),n.copy(l).sub(c).normalize()}function Mh(i,e,t){const n=new T(e.x*Math.cos(t),Math.sin(t),e.z*Math.cos(t));return new T().crossVectors(i,n).normalize().addScaledVector(e,.3).normalize()}function Uu(i=20261225){const e=Ft(i),t=[],n=[],s=15;for(let r=0;r<s;r+=1){const a=(r+.32)/(s+.1),o=Vt(a),c=Pt(a)*1.015,l=Math.max(4,Math.round(An(14,5,Math.pow(a,.82)))),h=e.range(0,ua);for(let u=0;u<l;u+=1){const d=h+u/l*ua+e.range(-.1,.1),f=c*e.range(.9,1.05);if(f<.09)continue;const m=e.range(.13,.23),v=e.range(.38,.5),p=new T(Math.cos(d),0,Math.sin(d)),g=new T(-Math.sin(d),0,Math.cos(d)),x=[],b=14;for(let y=0;y<=b;y+=1){const N=y/b,L=f*(1.04*N-.04*N*N),I=o+f*(m*N-v*N*N);x.push(new T(p.x*L,I,p.z*L))}const S=Math.atan((m-v)/1),R={points:x,..._h(x),up:Mh(g,p,S),s:a,isMain:!0,scale:1};t.push(R);const E=x[x.length-1];n.push({position:E.clone(),direction:p.clone(),s:a,t:a});const _=Math.min(8,Math.max(2,Math.round(f*1.55)));for(let y=0;y<=_;y+=1){const N=.14+y/_*.82,L=Nx(R.points,R.cumulative,N),O=(y%2===0?1:-1)*(.98-.36*N)+e.range(-.08,.08),Y=f*.42*Math.pow(1-N,.72)+.06+e.range(0,.03);if(Y<.07)continue;const C=p.clone().applyAxisAngle(xh,O),B=g.clone().applyAxisAngle(xh,O),D=[],U=6;for(let H=0;H<=U;H+=1){const w=H/U,z=Y*w,k=L.y-Y*(.06*w+.24*w*w);D.push(new T(L.x+C.x*z,k,L.z+C.z*z))}t.push({points:D,..._h(D),up:Mh(B,C,-.26),s:a,isMain:!1,scale:.74})}}}return{branches:t,tips:n}}function Fx(i={}){const e=Math.max(6e3,Math.round(i.count??64e3)),t=Ft(i.seed??20261225),{branches:n,tips:s}=Uu(i.seed??20261225),r=n.reduce(($,ve)=>$+ve.length,0),a=n.map($=>$.length/r*e),o=a.map($=>Math.floor($));let c=e-o.reduce(($,ve)=>$+ve,0);const l=a.map(($,ve)=>({i:ve,fraction:$-Math.floor($)})).sort(($,ve)=>ve.fraction-$.fraction);for(let $=0;$<l.length&&c>0;$+=1)o[l[$].i]+=1,c-=1;const h=new Float32Array(e*16),u=new Float32Array(e*3),d=new Float32Array(e*4),f=new _e(ft.theme.treeDeep),m=new _e(ft.theme.treeMid),v=new _e(ft.theme.treeLight),p=new _e(ft.theme.frost),g=new _e,x=new ot,b=new T,S=new T,R=new T,E=new T,_=new T,y=new T,N=new T,L=new T;let I=0;n.forEach(($,ve)=>{const Ce=o[ve];for(let Ue=0;Ue<Ce;Ue+=1){const Ge=$.isMain?t.range(.24,1):t.range(.04,1);Ux($,Ge,b,S),R.crossVectors(S,$.up),R.lengthSq()<1e-6&&R.set(1,0,0),R.normalize();const ze=t.range(0,ua);E.copy(R).multiplyScalar(Math.cos(ze)).addScaledVector($.up,Math.sin(ze)*.55).normalize();const V=t.range(.58,1.16);_.copy(S).multiplyScalar(Math.cos(V)).addScaledVector(E,Math.sin(V)).normalize();const Xe=$.scale*t.range(.115,.185),$e=Xe*t.range(.09,.125);y.crossVectors(_,$.up),y.lengthSq()<1e-6&&y.set(1,0,0),y.normalize(),N.crossVectors(_,y).normalize(),L.copy(b).addScaledVector(E,.004),x.makeBasis(y.multiplyScalar($e),_.multiplyScalar(Xe),N),x.setPosition(L),x.toArray(h,I*16);const je=Math.hypot(b.x,b.z),Se=Math.max(Pt($.s),.05),vt=Be(je/Se,0,1.1),He=An(.42,1,Xn(.06,.72,vt));g.copy(f).lerp(m,Xn(.1,.62,vt)),g.lerp(v,Xn(.5,1.04,vt)*t.range(.2,.62)),g.multiplyScalar(He*t.range(.82,1.14));const he=Be(N.y*.82+.5,0,1),P=.3*Xn(.55,1.05,vt)*Math.pow(t.next(),2.4)*he;g.lerp(p,Be(P,0,.62)),u[I*3]=g.r,u[I*3+1]=g.g,u[I*3+2]=g.b,d[I*4]=t.next(),d[I*4+1]=t.next(),d[I*4+2]=$.s,d[I*4+3]=t.next(),I+=1}});const O=Array.from({length:e},($,ve)=>ve);for(let $=e-1;$>0;$-=1){const ve=Math.floor(t.next()*($+1));[O[$],O[ve]]=[O[ve],O[$]]}const Y=new Float32Array(e*16),C=new Float32Array(e*3),B=new Float32Array(e*4);for(let $=0;$<e;$+=1){const ve=O[$];Y.set(h.subarray(ve*16,ve*16+16),$*16),C.set(u.subarray(ve*3,ve*3+3),$*3),B.set(d.subarray(ve*4,ve*4+4),$*4)}const D=new dt;D.setAttribute("position",new it(new Float32Array([-.5,0,0,.5,0,0,.17,1,0,-.17,1,0]),3)),D.setAttribute("normal",new it(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),D.setIndex([0,1,2,0,2,3]),D.setAttribute("aSeed",new Di(B,4));const U={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}},H=new Qe({color:"#ffffff",roughness:.76,metalness:.02,side:mt,envMapIntensity:.56,emissive:new _e("#0a2417"),emissiveIntensity:.8});H.onBeforeCompile=$=>{Object.assign($.uniforms,U),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
${Ax}`).replace("#include <project_vertex>",Rx),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
${Cx}`).replace("#include <normal_fragment_begin>",Lx).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Px}`)},H.customProgramCacheKey=()=>"evergreen-v3-needles";const w=new zt(D,H,e);w.instanceMatrix=new Di(Y,16),w.instanceColor=new Di(C,3),w.frustumCulled=!1,w.name="foliage";const z=[],k=30;for(let $=0;$<=k;$+=1){const ve=$/k;z.push(new de(Math.max(.015,Pt(ve)*.34),Vt(ve)-.02))}const K=new Gi(z,24),oe=Ix(),W=new Qe({color:"#0b2418",map:oe,bumpMap:oe,bumpScale:.12,roughness:1,metalness:0,side:mt,emissive:"#04150e",emissiveIntensity:.4}),ae=new Re(K,W);ae.name="tree-core";const le=1.9,Me=new bt(.1,.34,le,12,1),me=new Qe({color:"#160f0a",roughness:.97,metalness:0}),ge=new Re(Me,me);ge.position.y=le*.5-.18,ge.name="tree-trunk";const Oe=Math.max(900,Math.round(e*.03)),Ae=Dx(),Ie=new Qe({color:"#ffffff",roughness:.98,metalness:0,side:mt,emissive:"#061711",emissiveIntensity:.5}),Ee=new zt(Ae,Ie,Oe);Ee.name="inner-foliage",Ee.frustumCulled=!1;const ne=new Rt,pe=new _e,Z=Ft((i.seed??20261225)+17);for(let $=0;$<Oe;$+=1){const ve=Z.range(.012,.955),Ce=Z.range(0,ua),Ue=Pt(ve)*Z.range(.06,.5),Ge=Vt(ve)+Z.range(-.16,.16);ne.position.set(Math.sin(Ce)*Ue,Ge,Math.cos(Ce)*Ue),ne.rotation.set(0,Ce,0),ne.rotateX(Math.PI*.5+Z.range(-.32,.1));const ze=Z.range(.24,.44);ne.scale.set(ze,ze,ze),ne.updateMatrix(),Ee.setMatrixAt($,ne.matrix),pe.setHSL(.33,Z.range(.26,.42),Z.range(.05,.09)),Ee.setColorAt($,pe)}Ee.instanceMatrix.needsUpdate=!0,Ee.instanceColor.needsUpdate=!0;const fe=new It;return fe.name="tree",fe.add(w,ae,Ee,ge),{group:fe,foliage:w,core:ae,trunk:ge,uniforms:U,branches:n,tips:s,needleCount:e,setNeedleRatio($){w.count=Math.max(2e3,Math.floor(e*Be($,.15,1)))},setWave($,ve){U.uWave.value=$,U.uWaveStrength.value=ve},setWarm($){U.uWarm.value=Be($,0,1)},update($){U.uTime.value=$},dispose(){D.dispose(),H.dispose(),K.dispose(),W.dispose(),oe.dispose(),Ae.dispose(),Ie.dispose(),Me.dispose(),me.dispose()}}}const Ox=""+new URL("fir-cluster-a-DCttN715.webp",import.meta.url).href,Bx=""+new URL("fir-cluster-b-Du7aFQDy.webp",import.meta.url).href,xi=Math.PI*2,zx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,kx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.011 * smoothstep( 0.45, 3.4, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.62 + treePos.y * 0.48 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.87 + 1.4 ) * swayAmp * 0.78;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,Gx=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,Hx=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.58;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.28 ) * diffuseColor.rgb * wave * 3.2;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.20;
  }
`;function Vx(){return new Ct(1,1,1,1)}function In(i,{position:e,normal:t,tangent:n,width:s,height:r,tint:a,roll:o=0,seed:c=0,flip:l=!1}){const h=t.clone().normalize(),u=n.clone().sub(h.clone().multiplyScalar(n.dot(h)));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new T().crossVectors(h,u).normalize();o&&(u.applyAxisAngle(h,o),d.applyAxisAngle(h,o)),l&&u.multiplyScalar(-1);const f=new ot().makeBasis(u.multiplyScalar(s),d.multiplyScalar(r),h);f.setPosition(e),i.push({matrix:f,color:a,seed:c})}function Gn(i,e,t=!1){const n=new _e;return t?n.setHSL(.335+e.range(-.012,.012),.16,e.range(.34,.48)):n.setHSL(.335+e.range(-.018,.02),.13,e.range(.7,.92)),i>.55&&n.offsetHSL(0,0,(i-.55)*.08),n}function Wx(i={}){const e=Be(i.density??1,.6,1.2),t=Ft(i.seed??20261225),{tips:n}=Uu(i.seed??20261225),s=[],r=[],a=31;for(let H=0;H<a;H+=1){const w=(H+.55)/a,z=Vt(w),k=Pt(w),K=Math.max(11,Math.round(An(38,15,Math.pow(w,.72))*e)),oe=H*2.399963+t.range(-.18,.18),W=.78+Math.min(.2,k*.06);for(let ae=0;ae<K;ae+=1){const le=oe+ae/K*xi+t.range(-.08,.08),Me=new T(Math.sin(le),0,Math.cos(le)),me=new T(Math.cos(le),0,-Math.sin(le));for(let ge=0;ge<2;ge+=1){const Oe=k*(ge===0?t.range(.92,1.04):t.range(.72,.9)),Ae=z+t.range(-.4,.4)-(1-Oe/Math.max(k,.05))*.05,Ie=W*t.range(.84,1.14),Ee=new T(Me.x*t.range(.12,.3),t.range(.78,1),Me.z*t.range(.12,.3)).normalize(),ne=Me.clone().applyAxisAngle(new T(0,1,0),t.range(-.22,.22)),pe=Gn(w,t);if(In(s,{position:new T(Me.x*Oe,Ae,Me.z*Oe),normal:Ee,tangent:ne,width:Ie,height:Ie*t.range(.5,.64),tint:pe,roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5}),t.next()<.46){const Z=t.range(-.5,.5);In(s,{position:new T(Me.x*Oe*1.01,Ae+t.range(-.1,.06),Me.z*Oe*1.01),normal:new T(Me.x,t.range(-.22,.22),Me.z).normalize(),tangent:me.clone().applyAxisAngle(new T(0,1,0),Z),width:Ie*t.range(.48,.68),height:Ie*t.range(.46,.58),tint:pe.clone().multiplyScalar(t.range(.8,.96)),roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5})}}for(let ge=0;ge<2;ge+=1){if(t.next()>.64)continue;const Oe=k*t.range(.36,.86),Ae=new T(Me.x*t.range(.18,.42),t.range(.55,.9),Me.z*t.range(.18,.42)).normalize(),Ie=W*t.range(.86,1.06);In(s,{position:new T(Me.x*Oe,z+t.range(-.3,.06),Me.z*Oe),normal:Ae,tangent:Me.clone().applyAxisAngle(new T(0,1,0),t.range(-.3,.3)),width:Ie,height:Ie*t.range(.5,.64),tint:Gn(w,t,!0).multiplyScalar(1.55),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}if(t.next()<.9){const ge=k*t.range(.9,1.07),Oe=t.range(.28,.46);In(r,{position:new T(Me.x*ge,z-t.range(.02,.14),Me.z*ge),normal:new T(Me.x,t.range(-.4,.4),Me.z).normalize(),tangent:me.clone().applyAxisAngle(new T(0,1,0),t.range(-.6,.6)),width:Oe,height:Oe*t.range(.58,.8),tint:Gn(w,t).multiplyScalar(t.range(.86,1.05)),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}}}for(let H=0;H<24;H+=1){const w=H/24*xi+t.range(-.09,.09),z=t.range(1.7,2.35),k=t.range(.95,1.35);In(s,{position:new T(Math.sin(w)*z,t.range(.3,.68),Math.cos(w)*z),normal:new T(Math.sin(w)*.2,1,Math.cos(w)*.2).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:k,height:k*t.range(.46,.6),tint:Gn(.05,t).multiplyScalar(.9),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}for(let H=0;H<20;H+=1){const w=H/20*xi+t.range(-.12,.12),z=t.range(1.35,2.35),k=t.range(1,1.4);In(s,{position:new T(Math.sin(w)*z,t.range(.1,.3),Math.cos(w)*z),normal:new T(Math.sin(w)*.16,1,Math.cos(w)*.16).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:k,height:k*t.range(.44,.56),tint:Gn(.02,t,!0).multiplyScalar(1.05),roll:t.range(-.35,.35),seed:t.next(),flip:t.next()<.5})}for(let H=0;H<190;H+=1){const w=t.range(.03,.93),z=Pt(w),k=t.range(0,xi),K=z*t.range(1,1.16),oe=t.range(.3,.52);In(r,{position:new T(Math.sin(k)*K,Vt(w)+t.range(-.2,.16),Math.cos(k)*K),normal:new T(Math.sin(k),t.range(-.45,.35),Math.cos(k)).normalize(),tangent:new T(Math.cos(k),0,-Math.sin(k)),width:oe,height:oe*t.range(.52,.76),tint:Gn(w,t).multiplyScalar(t.range(.9,1.08)),roll:t.range(-.7,.7),seed:t.next(),flip:t.next()<.5})}for(let H=0;H<380;H+=1){const w=t.range(.02,.94),z=Pt(w),k=t.range(0,xi),K=z*t.range(.82,1),oe=t.range(.5,.82)*(.75+Math.min(.25,z*.06));In(s,{position:new T(Math.sin(k)*K,Vt(w)+t.range(-.52,.52),Math.cos(k)*K),normal:new T(Math.sin(k),t.range(-.4,.45),Math.cos(k)).normalize(),tangent:new T(Math.cos(k),0,-Math.sin(k)),width:oe,height:oe*t.range(.46,.64),tint:Gn(w,t),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}for(let H=0;H<52;H+=1){const w=t.range(.07,.88),z=Pt(w),k=t.range(0,xi),K=new T(Math.sin(k),0,Math.cos(k)),oe=new T(Math.cos(k),0,-Math.sin(k)),W=t.range(.9,1.5)*(.7+Math.min(.45,z*.13));In(r,{position:new T(K.x*(z*.98+W*.3),Vt(w)-t.range(.08,.28),K.z*(z*.98+W*.3)),normal:new T(oe.x,t.range(-.1,.2),oe.z).normalize(),tangent:K,width:W,height:W*t.range(.3,.45),tint:Gn(w,t).multiplyScalar(t.range(.88,1.02)),roll:t.range(-.16,.16),seed:t.next(),flip:t.next()<.5})}const o=Math.round(420*e);for(let H=0;H<o;H+=1){const w=t.range(.02,.93),z=Pt(w),k=t.range(0,xi),K=z*t.range(.08,.6),oe=t.range(.45,.78);In(s,{position:new T(Math.sin(k)*K,Vt(w)+t.range(-.18,.18),Math.cos(k)*K),normal:new T(Math.sin(k)*t.range(.4,1),t.range(-.6,.6),Math.cos(k)*t.range(.4,1)).normalize(),tangent:new T(Math.cos(k),0,-Math.sin(k)),width:oe,height:oe*t.range(.55,.75),tint:Gn(w,t,!0),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}for(let H=0;H<34;H+=1){const w=t.range(0,xi),z=t.range(.01,.1),k=t.range(.16,.3);In(r,{position:new T(Math.sin(w)*z,Mt.baseY+Mt.height-t.range(.05,.6),Math.cos(w)*z),normal:new T(Math.sin(w),t.range(.2,.8),Math.cos(w)).normalize(),tangent:new T(Math.cos(w),0,-Math.sin(w)),width:k,height:k*t.range(.7,1),tint:Gn(.9,t).multiplyScalar(1.06),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}const c=new It;c.name="tree";const l=H=>{const w=new xa().load(new URL(Object.assign({"../assets/v4/fir-cluster-a.webp":Ox,"../assets/v4/fir-cluster-b.webp":Bx})[`../assets/v4/${H}`],import.meta.url).href);return w.colorSpace=pt,w.anisotropy=8,w},h=l("fir-cluster-a.webp"),u=l("fir-cluster-b.webp"),d={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}};function f(H,w){const z=new Qe({map:H,color:"#ffffff",alphaTest:.34,alphaToCoverage:!1,transparent:!1,side:mt,roughness:.82,metalness:.01,envMapIntensity:.55,emissive:new _e("#123522"),emissiveIntensity:.7});return z.onBeforeCompile=k=>{Object.assign(k.uniforms,d),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
${zx}`).replace("#include <project_vertex>",kx),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
${Gx}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Hx}`)},z.customProgramCacheKey=()=>`evergreen-v4-${w}`,z}const m=f(h,"a"),v=f(u,"b");function p(H,w,z){const k=Vx(),K=new zt(k,z,H.length),oe=new Float32Array(H.length*4);return H.forEach((W,ae)=>{K.setMatrixAt(ae,W.matrix),K.setColorAt(ae,W.color),oe[ae*4]=W.seed,oe[ae*4+1]=t.next(),oe[ae*4+2]=.5,oe[ae*4+3]=t.next()}),k.setAttribute("aSeed",new Di(oe,4)),K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0,K.frustumCulled=!1,K.name=w,K.castShadow=!1,K.receiveShadow=!1,K}const g=s.filter((H,w)=>w%2===0),x=s.filter((H,w)=>w%2===1),b=r.filter((H,w)=>w%2===0),S=r.filter((H,w)=>w%2===1),R=p(g,"foliage-a",m),E=p(x,"foliage-b",v),_=p(b,"fine-foliage-a",m),y=p(S,"fine-foliage-b",v);c.add(R,E,_,y);const N=[],L=28;for(let H=0;H<=L;H+=1){const w=H/L;N.push(new de(Math.max(.015,Pt(w)*.5),Math.max(.62,Vt(w)-.04)))}const I=new Gi(N,20),O=new Qe({color:"#123123",roughness:.98,metalness:0,side:mt,emissive:"#071a10",emissiveIntensity:.55}),Y=new Re(I,O);Y.name="tree-core",c.add(Y);const C=.95,B=new bt(.16,.26,C,10,3),D=new Qe({color:"#1a120c",roughness:.96,metalness:0}),U=new Re(B,D);return U.position.y=Mt.baseY+C*.5-.08,U.name="tree-trunk",c.add(U),{group:c,foliage:R,fineFoliage:_,core:Y,trunk:U,uniforms:d,tips:n,scheme:"v4",cardCount:s.length+r.length,setNeedleRatio(H){const w=Be(H,.65,1);_.count=Math.max(20,Math.floor(b.length*w)),y.count=Math.max(20,Math.floor(S.length*w))},setWave(H,w){d.uWave.value=H,d.uWaveStrength.value=w},setWarm(H){d.uWarm.value=Be(H,0,1)},update(H){d.uTime.value=H},dispose(){[R,E,_,y].forEach(H=>H.geometry.dispose()),m.dispose(),v.dispose(),h.dispose(),u.dispose(),I.dispose(),O.dispose(),B.dispose(),D.dispose()}}}const hn=Math.PI*2,da=new T(0,1,0),Xx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,qx=`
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
`,Yx=`
  uniform float uWarm;
  uniform float uWaveY;
  uniform float uWaveStrength;
  uniform float uBulbWarm;
  uniform float uTime;
  varying vec3 vTreePos;
`,$x=`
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
`;function el(i,e=new T){const t=Math.abs(i.y)<.86?da:new T(1,0,0);return e.crossVectors(i,t).normalize()}function Zx(i,{position:e,tangent:t,normal:n,width:s,height:r,tint:a,seed:o}){const c=n.clone().normalize(),l=t.clone().normalize(),h=new T().crossVectors(l,c);if(h.lengthSq()<1e-6)return;h.normalize(),l.crossVectors(c,h).normalize();const u=new ot().makeBasis(h.multiplyScalar(s*.46),l.multiplyScalar(r*1.85),c);u.setPosition(e),i.push({matrix:u,color:a,seed:o})}function Hn(i,e,t=!1){const n=new _e;return t?n.setHSL(.335+e.range(-.014,.016),.3,e.range(.16,.3)):(n.setHSL(.335+e.range(-.02,.02),.34,e.range(.46,.76)),i<.12&&n.offsetHSL(0,.02,-.05),i>.72&&n.offsetHSL(0,0,(i-.72)*.1)),n}function as(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=el(n);for(let c=0;c<4;c+=1){const l=n.clone().addScaledVector(o,e.range(-.16,.16)).add(new T(0,e.range(-.12,.12),0)).normalize(),h=el(l).applyAxisAngle(l,e.range(0,hn)+c*1.57),u=s*e.range(.78,1.12);Zx(i,{position:t.clone().add(new T(e.range(-.04,.04),e.range(-.04,.04),e.range(-.04,.04))),tangent:l,normal:h,width:u,height:u*e.range(.66,.76),tint:r.clone().multiplyScalar(e.range(.88,1.08)),seed:e.next()})}}function Jx(i=10){const e=[],t=[],n=[];let s=0;for(let a=0;a<i;a+=1){const o=(a+.5)/i,c=.035+o*.93,l=4;for(let h=0;h<l;h+=1){const u=h/l*hn+a*.62,d=new T(Math.cos(u),0,Math.sin(u)),f=.2-o*.44,m=d.clone().add(new T(0,f,0)).normalize(),v=.125*(.76+.24*Math.sin(a*1.7+h*2.3))*(1-o*.12),p=d.clone().multiplyScalar(.007).add(new T(0,c,0)),g=p.clone().addScaledVector(m,v);g.y-=v*.16;const x=new T().crossVectors(m,da);x.lengthSq()<1e-5&&x.set(1,0,0),x.normalize().multiplyScalar(.0062),e.push(p.x-x.x,p.y-x.y,p.z-x.z,p.x+x.x,p.y+x.y,p.z+x.z,g.x,g.y,g.z);const b=.82+.24*((a*7+h*3)%5)/4;t.push(b,b,b,b,b,b,b,b,b),n.push(s,s+1,s+2),s+=3}}const r=new dt;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function Wr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=n.clone().normalize(),c=el(o),l=new T().crossVectors(c,o).normalize(),h=e.range(0,hn);c.applyAxisAngle(o,h),l.applyAxisAngle(o,h);const u=new ot().makeBasis(c.multiplyScalar(s*.72),o.multiplyScalar(s),l.multiplyScalar(s*.72));u.setPosition(t),i.push({matrix:u,color:r,seed:a})}function Kx(i={}){const e=Be(i.density??1,.64,1.2),t=Ft(i.seed??20261225),n=[],s=[],r=[],a=[],o=[],c=[],l=31;function h({start:M,end:F,radiusStart:J,radiusEnd:q,segments:re=6}){const ce=M.clone().lerp(F,.58);ce.y+=(F.y-M.y)*.18+.06;const j=new va(M,ce,F);let te=j.getPoint(0);for(let xe=1;xe<=re;xe+=1){const G=j.getPoint(xe/re),ue=te.clone().add(G).multiplyScalar(.5),ie=G.clone().sub(te),we=ie.length();if(we>1e-4){ie.normalize();const ye=new Zn().setFromUnitVectors(da,ie),Te=An(J,q,xe/re)*.62,qe=new ot().compose(ue,ye,new T(Te,we*1.03,Te));c.push({matrix:qe,color:new _e("#2a3623")})}te=G}return j}function u(M,F,J,q=!0){const re=Math.max(12,Math.round(An(22,16,J)*(q?1:.82)*e));for(let te=0;te<re;te+=1){const xe=Be(.12+(te+t.range(.04,.92))/re*.88,.1,.995),G=M.getPoint(xe),ue=M.getTangent(xe).normalize(),ie=new T(G.x,0,G.z);ie.lengthSq()<1e-5&&ie.copy(ue),ie.normalize();const we=xe>.58;q&&we&&te%3===1&&o.push({position:G.clone().addScaledVector(ie,.07).add(new T(0,.04,0))});const ye=(q?.48:.35)*(.86+Math.min(.28,F*.07))*t.range(.82,1.14);if(as(n,t,{position:G.clone().addScaledVector(ie,t.range(-.02,.06)),tangent:ue,scale:ye,tint:Hn(J,t,!we).multiplyScalar(t.range(.9,1.06)),seed:t.next()}),q&&(te%3===0||we)&&Wr(r,t,{position:G.clone().addScaledVector(ie,t.range(.05,.16)),tangent:ue,scale:ye*t.range(.62,.86),tint:Hn(J,t,!1).multiplyScalar(t.range(.88,1.06)),seed:t.next()}),q&&te%3===1){const Te=ue.clone().applyAxisAngle(da,t.range(.32,.72)*(t.next()<.5?-1:1));Te.y-=t.range(.04,.18),Te.normalize();const qe=F*t.range(.24,.42),st=G.clone().addScaledVector(Te,qe);st.y-=t.range(.03,.15);const be=h({start:G.clone(),end:st,radiusStart:.009,radiusEnd:.003,segments:3});u(be,qe,J,!1)}}const ce=M.getPoint(t.range(.9,1)),j=M.getTangent(1).normalize();as(n,t,{position:ce,tangent:j,scale:.26*t.range(.8,1.2),tint:Hn(J,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),Wr(r,t,{position:ce.clone().addScaledVector(j,.03),tangent:j,scale:.4*t.range(.8,1.2),tint:Hn(J,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),a.push({position:ce.clone(),t:J,angle:Math.atan2(ce.z,ce.x)})}for(let M=0;M<l;M+=1){const F=.06+M/(l-1)*.94,J=Vt(F),q=Pt(F),re=Math.max(8,Math.round(An(16,8,Math.pow(F,.58))*e)),ce=M*2.399963+t.range(-.16,.16);for(let j=0;j<re;j+=1){const te=ce+j/re*hn+t.range(-.16,.16),xe=new T(Math.sin(te),0,Math.cos(te)),G=q*t.range(.8,1.16);if(G<.08)continue;const ue=new T(xe.x*.08,J+t.range(-.34,.34),xe.z*.08),ie=Math.min(G*t.range(.2,.5),Math.max(.06,J-.2)),we=new T(xe.x*G,J-ie-(F<.12?.02:0),xe.z*G),ye=h({start:ue,end:we,radiusStart:.018+q*.004,radiusEnd:.004,segments:6});u(ye,G,F,!0)}for(let j=0;j<3;j+=1){const te=t.range(0,hn);as(n,t,{position:new T(Math.cos(te)*t.range(.02,.1),J+t.range(-.12,.12),Math.sin(te)*t.range(.02,.1)),tangent:new T(Math.cos(te),t.range(.15,.5),Math.sin(te)).normalize(),scale:t.range(.3,.42),tint:Hn(F,t,!1).multiplyScalar(.84),seed:t.next()})}}const d=Ft(31415926),f=Math.round(2400*e);for(let M=0;M<f;M+=1){const F=d.range(.06,.9),J=Pt(F),q=d.range(0,hn),re=new T(Math.sin(q),0,Math.cos(q)),ce=re.clone();ce.y=d.range(-.28,-.06),ce.normalize(),as(s,d,{position:new T(re.x*J*d.range(.62,.99),Vt(F)+d.range(-.22,.18),re.z*J*d.range(.62,.99)),tangent:ce,scale:d.range(.19,.32),tint:Hn(F,d,!1).multiplyScalar(d.range(.82,.98)),seed:d.next()})}const m=[],v=Ft(8675309),p=Math.round(1500*e);for(let M=0;M<p;M+=1){const F=v.range(.025,.24),J=Pt(F),q=v.range(0,hn),re=new T(Math.sin(q),0,Math.cos(q)),ce=re.clone();ce.y=v.range(-.34,-.08),ce.normalize(),as(m,v,{position:new T(re.x*J*v.range(.82,1.06),Vt(F)+v.range(-.18,.14),re.z*J*v.range(.82,1.06)),tangent:ce,scale:v.range(.25,.4),tint:Hn(F,v,!1).multiplyScalar(v.range(.86,1.04)),seed:v.next()})}for(let M=0;M<Math.round(1200*e);M+=1){const F=t.range(.02,.94),J=Pt(F),q=t.range(0,hn),re=J*t.range(.12,.86),ce=new T(Math.cos(q),t.range(-.5,.5),-Math.sin(q)).normalize();as(s,t,{position:new T(Math.sin(q)*re,Vt(F)+t.range(-.24,.24),Math.cos(q)*re),tangent:ce,scale:t.range(.3,.52),tint:Hn(F,t,!0).multiplyScalar(t.range(.7,.9)),seed:t.next()})}for(let M=0;M<Math.round(2e3*e);M+=1){const F=t.range(.02,.94),J=Pt(F),q=t.range(0,hn),re=J*t.range(.22,.96),ce=new T(Math.cos(q),t.range(-.6,.3),-Math.sin(q)).normalize();Wr(r,t,{position:new T(Math.sin(q)*re,Vt(F)+t.range(-.24,.24),Math.cos(q)*re),tangent:ce,scale:t.range(.34,.52),tint:Hn(F,t,!1).multiplyScalar(t.range(.74,.96)),seed:t.next()})}for(let M=0;M<32;M+=1){const F=t.range(0,hn),J=new T(Math.sin(F)*t.range(.01,.12),Mt.baseY+Mt.height-t.range(.02,.62),Math.cos(F)*t.range(.01,.12));Wr(r,t,{position:J,tangent:new T(Math.sin(F),.55,Math.cos(F)).normalize(),scale:t.range(.26,.4),tint:Hn(.92,t).multiplyScalar(1.08),seed:t.next()})}const g=[],x=4;for(let M=0;M<x;M+=1){const F=M/x*hn+t.range(-.18,.18),J=68;for(let q=0;q<J;q+=1){const ce=.07+(q+.5)/J*.9,j=Vt(ce),te=F+ce*hn*3.15+Math.sin(ce*7.2+M*1.7)*.08,xe=Math.max(.16,Pt(ce)*1.055+.05+t.range(-.03,.04));g.push({position:new T(Math.cos(te)*xe,j+t.range(-.07,.07),Math.sin(te)*xe),phase:t.range(0,hn),speed:t.range(.22,2.15),warm:t.next(),strand:M,index:q})}}for(let M=0;M<100;M+=1){const F=a[t.int(0,a.length-1)];if(!F)break;const J=new T(F.position.x,0,F.position.z).normalize();g.push({position:F.position.clone().addScaledVector(J,.03).add(new T(0,t.range(-.12,-.03),0)),phase:t.range(0,hn),speed:t.range(.22,2.3),warm:t.next()})}const b=new It;b.name="tree";const S=i.assets||null,R=vh(0),E=vh(1);let _=R,y=E;const N=new URL(""+new URL("fir-tuft-a-B2KsQus-.png",import.meta.url).href,import.meta.url).href,L=new URL(""+new URL("fir-tuft-b-DMk9cF_e.png",import.meta.url).href,import.meta.url).href,I=(M,F,J)=>{if(!S){const q=new xa;return new Promise(re=>{q.load(M,ce=>{ce.colorSpace=pt,ce.anisotropy=8,ce.minFilter=En,ce.magFilter=Jt,J(ce),re(ce)},void 0,()=>re(F))})}return S.loadTexture(M===N?"fir-tuft-a":"fir-tuft-b",M,{fallback:F,anisotropy:8,timeout:8500,retries:2}).then(q=>(J(q),q))},O={uTime:{value:0},uSway:{value:1},uWarm:{value:0},uWaveY:{value:-20},uWaveStrength:{value:0},uBulbWarm:{value:1}};function Y(M,F){const J=new Qe({map:M,color:"#ffffff",alphaTest:.16,transparent:!1,side:mt,roughness:.72,metalness:.01,envMapIntensity:.38,emissive:new _e("#14351f"),emissiveIntensity:.48});return J.onBeforeCompile=q=>{Object.assign(q.uniforms,O),q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
${Xx}`).replace("#include <project_vertex>",qx),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
${Yx}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${$x}`)},J.customProgramCacheKey=()=>`evergreen-v5-${F}`,J}const C=Y(_,"a"),B=Y(y,"b");let D;const U=new Promise(M=>{D=M});let H=0;const w=()=>{H+=1,!(H<2)&&(_===R&&y!==E?(_=y,C.map=y,C.needsUpdate=!0):y===E&&_!==R&&(y=_,B.map=_,B.needsUpdate=!0),D({a:_,b:y,fallbackA:_===R,fallbackB:y===E}))},z=I(N,R,M=>{_=M||R,_!==R&&(C.map=_,C.needsUpdate=!0)}).finally(w),k=I(L,E,M=>{y=M||E,y!==E&&(B.map=y,B.needsUpdate=!0)}).finally(w);for(let M=r.length-1;M>0;M-=1){const F=t.int(0,M);[r[M],r[F]]=[r[F],r[M]]}const K=Be(Math.round(i.needleTiers??10),6,10),oe=Jx(K),W=new Qe({color:"#ffffff",vertexColors:!0,roughness:.76,metalness:0,side:mt,emissive:new _e("#0a2416"),emissiveIntensity:.42,envMapIntensity:.32}),ae=new zt(oe,W,Math.max(1,r.length));r.forEach((M,F)=>{ae.setMatrixAt(F,M.matrix),ae.setColorAt(F,M.color)}),r.length===0&&(ae.count=0),ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),ae.frustumCulled=!1,ae.name="v5-needles",b.add(ae);function le(M,F,J){const q=new Ct(1,1,1,1),re=new zt(q,J,Math.max(1,M.length)),ce=new Float32Array(Math.max(1,M.length)*4);return M.forEach((j,te)=>{re.setMatrixAt(te,j.matrix),re.setColorAt(te,j.color),ce[te*4]=j.seed,ce[te*4+1]=t.next(),ce[te*4+2]=.5,ce[te*4+3]=t.next()}),M.length===0&&(re.count=0),q.setAttribute("aSeed",new Di(ce,4)),re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0),re.frustumCulled=!1,re.name=F,re}for(const M of[n,s])for(let F=M.length-1;F>0;F-=1){const J=t.int(0,F);[M[F],M[J]]=[M[J],M[F]]}const Me=n.filter((M,F)=>F%2===0),me=n.filter((M,F)=>F%2===1),ge=s.filter((M,F)=>F%2===0),Oe=s.filter((M,F)=>F%2===1),Ae=m.filter((M,F)=>F%2===0),Ie=m.filter((M,F)=>F%2===1),Ee=le(Me,"v5-foliage-a",C),ne=le(me,"v5-foliage-b",B),pe=le(ge,"v5-fine-a",C),Z=le(Oe,"v5-fine-b",B),fe=le(Ae,"v5-skirt-a",C),$=le(Ie,"v5-skirt-b",B);b.add(Ee,ne,pe,Z,fe,$);const ve=new bt(1,1,1,5,1,!0),Ce=new Qe({color:"#1c2118",roughness:.96,metalness:0}),Ue=new zt(ve,Ce,c.length);c.forEach((M,F)=>{Ue.setMatrixAt(F,M.matrix),Ue.setColorAt(F,M.color)}),Ue.instanceMatrix.needsUpdate=!0,Ue.instanceColor&&(Ue.instanceColor.needsUpdate=!0),Ue.frustumCulled=!1,Ue.name="v5-branches",b.add(Ue);const Ge=[];for(let M=0;M<=22;M+=1){const F=M/22;Ge.push(new de(Math.max(.012,Pt(F)*.42),Math.max(.58,Vt(F)-.03)))}const ze=new Gi(Ge,18),V=new Qe({color:"#1d3824",roughness:.96,metalness:0,side:mt,emissive:"#102b1a",emissiveIntensity:.55}),Xe=new Re(ze,V);Xe.name="v5-core",b.add(Xe);const $e=new bt(.14,.3,.78,10,2),je=new Qe({color:"#21160e",roughness:.97,metalness:0}),Se=new Re($e,je);Se.position.y=Mt.baseY+.34,Se.name="v5-trunk",b.add(Se);const vt=new Lt(1,6,4),He=new Qe({color:"#e6f2f1",roughness:.9,metalness:0,emissive:"#375355",emissiveIntensity:.26,flatShading:!0}),he=Math.round(140*e),P=new zt(vt,He,Math.max(1,he));for(let M=0;M<he;M+=1){const F=o.length?o[t.int(0,o.length-1)]:{position:a[t.int(0,a.length-1)].position},J=t.range(.055,.105),q=new ot().compose(F.position.clone().add(new T(t.range(-.06,.06),t.range(.015,.045),t.range(-.06,.06))),new Zn().setFromEuler(new Jn(0,t.range(0,hn),0)),new T(J,J*t.range(.2,.34),J*t.range(1,1.65)));P.setMatrixAt(M,q)}return he===0&&(P.count=0),P.instanceMatrix.needsUpdate=!0,P.name="v5-snow-caps",b.add(P),{group:b,foliage:Ee,fineFoliage:pe,branches:Ue,core:Xe,trunk:Se,uniforms:O,tips:a,lightPoints:g,branchCount:c.length,cardCount:n.length+s.length,sprayCount:r.length,getInstanceStats(){return{foliageCards:{visible:Ee.count+ne.count,total:Me.length+me.length},fineCards:{visible:pe.count+Z.count,total:ge.length+Oe.length},skirtCards:{visible:fe.count+$.count,total:Ae.length+Ie.length},needles:{visible:ae.count,total:r.length},branches:{visible:Ue.count,total:c.length}}},scheme:"v5",ready:U,texturePromise:Promise.all([z,k]),get textureState(){return{a:{ready:_!==R,fallback:_===R,width:_?.image?.width||0},b:{ready:y!==E,fallback:y===E,width:y?.image?.width||0}}},getTextureSnapshot(){return[{name:"fir-tuft-a",map:C.map,fallback:_===R},{name:"fir-tuft-b",map:B.map,fallback:y===E}].map(M=>({name:M.name,fallback:M.fallback,width:M.map?.image?.width||0,height:M.map?.image?.height||0,complete:M.map?.image?.complete??null}))},setNeedleRatio(M,F=null){const J=Be(M,.55,1),q=F==null?J<.95?J:1:Be(F,.45,1);Ee.count=Math.max(4e3,Math.floor(Me.length*q)),ne.count=Math.max(4e3,Math.floor(me.length*q)),ae.count=Math.max(200,Math.floor(r.length*J)),Ue.count=Math.max(1200,Math.floor(c.length*(.62+.38*J)));const re=.6+.4*J;pe.count=Math.max(1800,Math.floor(ge.length*re)),Z.count=Math.max(1800,Math.floor(Oe.length*re)),fe.count=Math.max(10,Math.floor(Ae.length*Math.max(.92,J))),$.count=Math.max(10,Math.floor(Ie.length*Math.max(.92,J))),P.count=Math.min(he,Math.max(12,Math.floor(he*(.55+.45*J))))},setWave(M=-20,F=0){O.uWaveY.value=Number.isFinite(M)?M:-20,O.uWaveStrength.value=Be(Number(F)||0,0,2.2)},setWarm(M){O.uWarm.value=Be(M,0,1)},setBulbWarm(M){O.uBulbWarm.value=Be(Number(M)||0,0,1.6)},update(M){O.uTime.value=M},dispose(){[Ee,ne,pe,Z,fe,$,Ue,P].forEach(F=>F.geometry.dispose()),oe.dispose(),W.dispose(),C.dispose(),B.dispose();const M=new Set([_,y,R,E]);for(const F of M)F?.dispose?.();Ce.dispose(),ze.dispose(),V.dispose(),$e.dispose(),je.dispose(),He.dispose()}}}function Os(i,e,t,n,s,r,a,o,c=0){const l=new T().crossVectors(t,n).normalize(),h=t.clone().multiplyScalar(s*.5),u=n.clone().multiplyScalar(r*.5),d=[e.clone().sub(h).sub(u),e.clone().add(h).sub(u),e.clone().add(h).add(u),e.clone().sub(h).add(u)],f=[[0,0],[1,0],[1,1],[0,1]],m=Be(.3+.7*o,0,1),v=[0,1,2,0,2,3];for(const p of v)i.position.push(d[p].x,d[p].y,d[p].z),i.normal.push(l.x,l.y,l.z),i.uv.push(f[p][0],f[p][1]),i.color.push(a.r*m,a.g*m,a.b*m),i.phase.push(c)}function Fl(i,e=1.03){const t=[];for(let r=0;r<3;r+=1){const a=r/3*Math.PI*2;for(let o=0;o<268;o+=1){const c=o/267,l=.52+c*(Mt.height-.62),u=a+c*Math.PI*2*2.9+Math.sin(c*7.4+r*1.7)*.09+i.range(-.05,.05),d=Tx(l)*e+.04+i.range(-.05,.06);t.push({position:new T(Math.cos(u)*d,l+i.range(-.07,.07),Math.sin(u)*d),phase:i.range(0,Math.PI*2),speed:i.range(.35,1.5),warm:i.next()})}}return t}function Qx(i={}){const e=Be(i.density??1,.5,1.2),t=Ft(11),n=new It;n.name="tree";const s={position:[],normal:[],uv:[],color:[],phase:[]},r=new _e(ft.theme.treeDeep),a=new _e(ft.theme.treeMid),o=new _e(ft.theme.treeLight),c=new _e(ft.theme.frost),l=new _e("#7b4a26"),h=[],u=[],d=Math.max(20,Math.round(Mt.tiers*(.82+e*.18)));for(let L=0;L<d;L+=1){const I=L/(d-1),O=Vt(I),Y=Pt(I),C=Math.max(5,Math.round(An(22,6,Math.pow(I,.68))*e)),B=L*2.399963+t.range(-.3,.3);for(let D=0;D<C;D+=1){const U=B+D/C*Math.PI*2+t.range(-.09,.09),H=new T(Math.cos(U),0,Math.sin(U)),w=Y*t.range(.9,1.05)*(L<3?1.08:1);if(w<.1)continue;const z=w*t.range(.1,.24)+(L<4?.08:0),k=new T(H.x*.1,O+t.range(-.04,.04),H.z*.1),K=new T(H.x*w*.62,O+w*.12-z*.08,H.z*w*.62),oe=new T(H.x*w,O-z,H.z*w),W=new va(k,K,oe),ae=Math.max(12,Math.round(An(22,32,Be(w/Mt.baseRadius,0,1))*t.range(.9,1.1)));for(let Me=0;Me<ae;Me+=1){const me=Be(.2+(Me+t.range(-.3,.3))/ae*.82,.16,1),ge=W.getPoint(me),Oe=W.getTangent(me).normalize(),Ae=new T(ge.x,0,ge.z);Ae.lengthSq()<1e-5&&Ae.copy(H),Ae.normalize();const Ie=t.range(-.9,.9),Ee=Ae.clone().applyAxisAngle(Oe,Ie),ne=new T().crossVectors(Oe,Ee).normalize(),pe=new T().crossVectors(Ee,ne).normalize(),fe=(.56+w/Mt.baseRadius*.3)*t.range(.88,1.18)*(.86+Math.sin(me*Math.PI)*.2);let $=r.clone().lerp(a,t.range(.35,.95));me>.7&&$.lerp(o,t.range(.08,.42)),me<.32&&$.lerp(l,t.range(.02,.1)),$.multiplyScalar(t.range(.86,1.12));const ve=Be(.32+Math.pow(me,.7)*.7,0,1)*t.range(.9,1),Ce=t.range(0,Math.PI*2);Os(s,ge,ne,pe,fe*1.02,fe*1.08,$,ve,Ce);const Ue=Ie+t.range(1.15,1.75),Ge=Ae.clone().applyAxisAngle(Oe,Ue),ze=new T().crossVectors(Oe,Ge).normalize(),V=new T().crossVectors(Ge,ze).normalize(),Xe=$.clone().multiplyScalar(t.range(.78,.96));if(Os(s,ge,ze,V,fe*.94,fe,Xe,ve*.92,Ce+1.7),me>.8&&t.next()<.12){const $e=$.clone().lerp(c,t.range(.34,.62));Os(s,ge.clone().add(new T(0,.03,0)),ne,pe,fe*.62,fe*.44,$e,ve,Ce)}}for(let Me=0;Me<3;Me+=1){const me=.88+Me*.045,ge=W.getPoint(me),Oe=W.getTangent(me).normalize(),Ie=new T(ge.x,0,ge.z).normalize().clone().applyAxisAngle(Oe,t.range(-.5,.5)),Ee=new T().crossVectors(Oe,Ie).normalize(),ne=new T().crossVectors(Ie,Ee).normalize(),pe=(.76+w/Mt.baseRadius*.34)*t.range(.95,1.2),Z=a.clone().lerp(o,t.range(.25,.55));Os(s,ge,Ee,ne,pe*1.05,pe*1.12,Z,.92,t.range(0,6.2))}h.push({curve:W,t:I,angle:U,length:w});const le=W.getPoint(t.range(.84,.98));u.push({position:le,t:I,angle:U})}}for(let L=0;L<12;L+=1){const I=L/12*Math.PI*2,O=new T(Math.cos(I),0,Math.sin(I)),Y=new T(O.x*.06,Mt.baseY+Mt.height+t.range(-.06,.16),O.z*.06),C=O.clone(),B=new T().crossVectors(new T(0,1,0),C).normalize(),D=new T().crossVectors(C,B).normalize();Os(s,Y,B,D,.34,.78,a.clone().lerp(o,.4),.86,t.range(0,6.28))}const f=Fl(t);for(let L=0;L<150;L+=1){const I=u[t.int(0,u.length-1)];if(!I)break;f.push({position:I.position.clone().add(new T(t.range(-.05,.05),t.range(-.16,-.04),t.range(-.05,.05))),phase:t.range(0,Math.PI*2),speed:t.range(.5,1.5),warm:t.next()})}const m=new dt;m.setAttribute("position",new Ze(s.position,3)),m.setAttribute("normal",new Ze(s.normal,3)),m.setAttribute("uv",new Ze(s.uv,2)),m.setAttribute("color",new Ze(s.color,3)),m.computeBoundingSphere();const v=Du(512);v.wrapS=dn,v.wrapT=dn;const p=new Qe({map:v,color:"#ffffff",vertexColors:!0,alphaTest:.28,transparent:!1,side:mt,roughness:.74,metalness:.02,emissive:new _e("#0a2419"),emissiveIntensity:.38,envMapIntensity:.32}),g=new Re(m,p);g.name="foliage",n.add(g);const x=[],b=16;for(let L=0;L<=b;L+=1){const I=L/b;x.push(new de(Math.max(.02,Pt(I)*.5),Vt(I)))}const S=new Gi(x,24),R=new Qe({color:"#06140f",roughness:1,metalness:0,side:mt}),E=new Re(S,R);E.name="tree-core",n.add(E);const _=new bt(.09,.34,2.2,12,1),y=new Qe({color:"#1a110b",roughness:.98,metalness:0}),N=new Re(_,y);return N.position.y=1.05,n.add(N),{group:n,foliage:g,core:E,trunk:N,branches:h,tips:u,lightPoints:f,scheme:"card",setNeedleRatio(){},setWave(){},setWarm(){},update(){},dispose(){m.dispose(),S.dispose(),_.dispose(),p.dispose(),R.dispose(),y.dispose(),v.dispose()}}}function jx(i={}){const e=Ft(11),t=Be(i.density??1,.4,1.2),n=i.needleCount??62e3,s=Fx({count:Math.round(n*t),seed:i.seed??20261225}),r=Fl(e,1.08);for(let a=0;a<150;a+=1){const o=s.tips[e.int(0,s.tips.length-1)];if(!o)break;r.push({position:o.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...s,lightPoints:r,branches:s.branches,scheme:"needle"}}function e_(i={}){const e=Ft(11),t=Be(i.density??1,.55,1.2),n=Wx({density:t,style:i.style==="cluster"?"cluster":"photo",seed:i.seed??20261225}),s=Fl(e,1.08);for(let r=0;r<150;r+=1){const a=n.tips[e.int(0,n.tips.length-1)];if(!a)break;s.push({position:a.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...n,lightPoints:s,scheme:"v4"}}function t_(i={}){return{...Kx({density:Be(i.density??1,.6,1.2),seed:i.seed??20261225,assets:i.assets,needleTiers:i.needleTiers}),scheme:"v5"}}function n_(i={}){return i.scheme==="card"?Qx(i):i.scheme==="needle"?jx(i):i.scheme==="v4"?e_(i):t_(i)}function Kn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new dt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Sh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const m=Sh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Sh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new it(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function i_(i,e,t=8.85){const s=(.12+t*i-e)/.7;return Math.exp(-s*s)}const s_=`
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
`,r_=`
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
`,a_={gold:{color:"#d8a63e",metalness:1,roughness:.17,clearcoat:.4,envMapIntensity:1.6},glass:{color:"#14614c",metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.3},pearl:{color:"#d8c6a4",metalness:.22,roughness:.42,clearcoat:.5,envMapIntensity:1.2},wine:{color:"#6e2430",metalness:.38,roughness:.15,clearcoat:.9,envMapIntensity:1.7}};function o_(i=.11,e=.045){const t=new On;for(let n=0;n<10;n+=1){const s=n%2===0?i:e,r=n/10*Math.PI*2-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}function l_(){const i=[new de(.01,0),new de(.065,.012),new de(.085,.07),new de(.055,.12),new de(.022,.14)],e=new Gi(i,14),t=new oi(.022,.0065,4,10);t.translate(0,.155,0);const n=new Lt(.024,8,6);n.translate(0,.035,0);const s=Kn([e,t,n].map(r=>r.toNonIndexed()),!1);return e.dispose(),t.dispose(),n.dispose(),s.computeVertexNormals(),s}function c_(){const i=[],e=new Lt(.15,9,8);e.scale(1,1.55,1),i.push(e);const t=new T,n=new Zn,s=new ot,r=new T(0,1,0);for(let c=0;c<4;c+=1){const l=-.17+c*.115,h=.145-Math.abs(l+.02)*.16,u=7+c%2;for(let d=0;d<u;d+=1){const f=d/u*Math.PI*2+c*.55;t.set(Math.cos(f)*.92,-.28,Math.sin(f)*.92).normalize();const m=new Fi(.034,.085,3,1);m.translate(0,.038,0),n.setFromUnitVectors(r,t),s.compose(new T(Math.cos(f)*h,l,Math.sin(f)*h),n,new T(1,1,1)),m.applyMatrix4(s),i.push(m)}}const a=new bt(.022,.028,.08,5);a.translate(0,.26,0),i.push(a);const o=Kn(i.map(c=>c.toNonIndexed()),!1);return i.forEach(c=>c.dispose()),o.scale(3.4,3.4,3.4),o.computeVertexNormals(),o}function h_({low:i=!1}={}){const e=[],t=i?7:24,n=i?1:2;for(const c of[-1,1])for(let l=0;l<2;l+=1){const h=l===0?1:.82,u=new On;if(u.absellipse(0,0,.19*h,.115*h,0,Math.PI*2,!1,0),!i){const f=new gs;f.absellipse(0,0,.125*h,.06*h,0,Math.PI*2,!0,0),u.holes.push(f)}const d=new Yn(u,{depth:.024,bevelEnabled:!i,bevelSize:.006,bevelThickness:.005,bevelSegments:n,curveSegments:t,steps:1});d.translate(0,0,-.012),d.rotateZ(c*(.18+l*.28)),d.rotateY(c*(l===0?-.38:.28)),d.rotateX(-.16-l*.08),d.translate(c*(.115+l*.025),.04+l*.028,l===0?.015:-.012),e.push(d)}const s=new Lt(1,i?10:18,i?7:12);s.scale(.082,.058,.055),s.translate(0,.045,.02),e.push(s);const r=new On;r.moveTo(-.045,0),r.lineTo(.045,0),r.lineTo(.062,-.26),r.lineTo(.018,-.225),r.lineTo(0,-.285),r.lineTo(-.018,-.225),r.lineTo(-.062,-.26),r.closePath();for(const c of[-1,1]){const l=new Yn(r,{depth:.02,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:4,steps:1});l.translate(0,0,-.01),l.rotateZ(c*.26),l.rotateY(c*.16),l.translate(c*.065,-.015,0),e.push(l)}const a=e.map(c=>{if(!c.index)return c;const l=c.toNonIndexed();return c.dispose(),l}),o=Kn(a,!1);return a.forEach(c=>c.dispose()),o}function u_(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,"rgba(255,196,128,0.62)"),t.addColorStop(.3,"rgba(255,168,92,0.3)"),t.addColorStop(.62,"rgba(255,142,70,0.08)"),t.addColorStop(1,"rgba(255,142,70,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new Bt(i);return n.colorSpace=pt,n}function d_(i,{mobile:e=!1}={}){const t=new It;t.name="decor-v5";const n=Ft(2301),s=i.lightPoints??[],r=[];let a=-20,o=0;const c=[],l=[],h=[],u=[],d=[],f=[],m=[],v=["#ffd7a1","#ffc46b","#ff9f58","#ffe6bb","#bcefe6"];s.forEach((he,P)=>{const M=n.next(),F=new _e(v[M<.4?0:M<.7?1:M<.88?2:M<.96?3:4]);c.push(he.position.x,he.position.y,he.position.z),l.push(F.r,F.g,F.b),h.push(he.phase),u.push(he.speed),d.push(n.range(.07,.13));const J=n.range(.016,.032),q=new ot().compose(he.position.clone(),new Zn().setFromEuler(new Jn(n.range(-.35,.35),n.range(0,Math.PI*2),n.range(-.35,.35))),new T(J,J*n.range(1,1.5),J));f.push(q),m.push(F)});const p=new dt;p.setAttribute("position",new Ze(c,3)),p.setAttribute("aColor",new Ze(l,3)),p.setAttribute("aPhase",new Ze(h,1)),p.setAttribute("aSpeed",new Ze(u,1)),p.setAttribute("aSize",new Ze(d,1));const g=(he,P)=>new Tt({uniforms:{uTime:xn.time,uViewScale:{value:1e3},uSizeMul:{value:he},uOpacity:{value:P},uWaveY:{value:-20},uWaveStrength:{value:0}},vertexShader:s_,fragmentShader:r_,transparent:!0,depthWrite:!1,depthTest:!0,blending:Et}),x=g(1.12,.1),b=g(.4,.36),S=new Un(p,x);S.name="v5-lights-halo",S.frustumCulled=!1;const R=new Un(p,b);R.name="v5-lights-core",R.frustumCulled=!1,t.add(S,R);const E=new Qe({color:"#6d4a24",emissive:"#c07a35",emissiveIntensity:.45,roughness:.52,metalness:.35,toneMapped:!0}),_=[];for(let he=0;he<4;he+=1){const P=s.filter(q=>q.strand===he).sort((q,re)=>(q.index??0)-(re.index??0)).map((q,re,ce)=>{const j=q.position.clone(),te=ce.length>1?re/(ce.length-1):0;return j.y-=Math.sin(te*Math.PI)*.032,j});if(P.length<3)continue;const M=new js(P,!1,"catmullrom",.08),F=new xs(M,P.length*2,.006,5,!1),J=new Re(F,E);J.name=`v5-light-wire-${he}`,J.frustumCulled=!1,_.push(J),t.add(J)}const y=new Lt(1,e?6:8,e?4:6),N=new Qe({color:"#ffe0ad",emissive:"#ffb15c",emissiveIntensity:1.12,roughness:.28,metalness:.08,toneMapped:!1}),L=new zt(y,N,f.length);f.forEach((he,P)=>{L.setMatrixAt(P,he),L.setColorAt(P,m[P])}),L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.name="v5-bulbs",L.frustumCulled=!1,t.add(L);const I=new an("#ffbd72",0,5.2,2);I.name="v5-wave-light",I.position.set(0,5.5,5.8),e||t.add(I);const O=[];(e?[.18,.5,.84]:[.14,.3,.47,.64,.81,.93]).forEach((he,P)=>{const M=P%4,F=.12+8.85*he,J=P*2.3999632+.35;let q=null,re=1/0;for(const j of s){if(j.strand!==void 0&&j.strand!==M)continue;const te=Math.atan2(j.position.z,j.position.x),xe=Math.abs(Math.atan2(Math.sin(te-J),Math.cos(te-J))),G=Math.abs(j.position.y-F)+xe*1.35;G<re&&(re=G,q=j)}if(!q)return;const ce=new an("#ffc178",0,5.2,1.8);ce.name=`v8-bulb-light-${P}`,ce.position.copy(q.position),ce.position.multiplyScalar(1.035),ce.userData.baseIntensity=2.35+he*.9,ce.userData.phase=he*5.1,ce.userData.band=he,t.add(ce),O.push(ce)});const C=new an("#ff9d54",1.45,5.4,1.75);C.name="v8-inner-ember",C.position.set(.1,4.35,.2),e||t.add(C);const B=new an("#ffb066",.78,7.2,2);B.name="v8-ground-warm",B.position.set(.3,1.78,2.82),t.add(B);const D=u_(),U=new Re(new Ct(9.6,9.6),new kt({map:D,color:"#ffb36e",transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:Et}));U.name="v8-warm-pool",U.rotation.x=-Math.PI/2,U.position.set(0,.16,.4),U.renderOrder=2,t.add(U);let H=!0;const w=[...i.tips??[]].filter(he=>he.t<.93&&he.position.y>.72).map(he=>({...he,score:n.next()})).sort((he,P)=>he.score-P.score),z=[];for(const he of w){if(z.length>=68)break;const P=he.position;let M=!1;for(const ce of z)if(ce.position.distanceToSquared(P)<.52*.52){M=!0;break}if(M)continue;const F=new T(P.x,0,P.z);F.lengthSq()<1e-4&&F.set(0,0,1),F.normalize();const J=Be(.12+n.next()*.095,.12,.215),q=n.next(),re=q<.4?"gold":q<.68?"wine":q<.88?"glass":"pearl";z.push({position:P.clone().addScaledVector(F,.13).add(new T(0,-J*1.15,0)),anchor:P.clone(),radius:J,family:re})}const k=new Lt(1,e?12:20,e?8:14),K=new bt(.2,.26,.2,8),oe=new un({color:"#c9a45c",metalness:1,roughness:.26,envMapIntensity:1.4}),W=new zt(K,oe,z.length);W.name="v5-ornament-caps";const ae=[],le=new Rt;let Me=0;for(const[he,P]of Object.entries(a_)){const M=z.filter(q=>q.family===he);if(M.length===0)continue;const F=new un({color:P.color,metalness:P.metalness,roughness:P.roughness,clearcoat:P.clearcoat,clearcoatRoughness:.08,envMapIntensity:P.envMapIntensity,emissive:new _e(P.color).multiplyScalar(.08),emissiveIntensity:.16}),J=new zt(k,F,M.length);J.name=`v5-ornaments-${he}`,M.forEach((q,re)=>{le.position.copy(q.position),le.scale.setScalar(q.radius),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),J.setMatrixAt(re,le.matrix),le.position.copy(q.position).add(new T(0,q.radius*.92,0)),le.scale.setScalar(q.radius),le.rotation.set(0,0,0),le.updateMatrix(),W.setMatrixAt(Me,le.matrix),Me+=1,ae.push(q.anchor.x,q.anchor.y-.03,q.anchor.z),ae.push(q.position.x,q.position.y+q.radius*1.1,q.position.z)}),J.instanceMatrix.needsUpdate=!0,r.push(J),t.add(J)}W.instanceMatrix.needsUpdate=!0,t.add(W);const me=new dt;me.setAttribute("position",new Ze(ae,3));const ge=new wl({color:"#b99758",transparent:!0,opacity:.42,depthWrite:!1}),Oe=new ru(me,ge);Oe.name="v5-ornament-hangers",t.add(Oe);const Ae=c_(),Ie=new Qe({color:"#5a3a24",roughness:.9,metalness:0,flatShading:!0}),Ee=(i.tips??[]).filter(he=>he.position.z>.12&&he.position.y>1.1),ne=36,pe=new zt(Ae,Ie,ne);for(let he=0;he<ne;he+=1){const P=Ee[n.int(0,Math.max(0,Ee.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},M=new T(P.position.x,0,P.position.z);M.lengthSq()<1e-4&&M.set(0,0,1),M.normalize();const F=n.range(.09,.14);le.position.copy(P.position).addScaledVector(M,.22).add(new T(n.range(-.04,.04),-F*1.6,n.range(-.04,.04))),le.scale.set(F*.7,F*1.05,F*.7),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),pe.setMatrixAt(he,le.matrix)}pe.instanceMatrix.needsUpdate=!0,pe.name="v5-pinecones",t.add(pe);const Z=l_(),fe=new un({color:"#c9a45c",metalness:1,roughness:.24,clearcoat:.35,envMapIntensity:1.4}),$=18,ve=new zt(Z,fe,$);for(let he=0;he<$;he+=1){const P=Ee[n.int(0,Math.max(0,Ee.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},M=new T(P.position.x,0,P.position.z);M.lengthSq()<1e-4&&M.set(0,0,1),M.normalize();const F=n.range(1.4,1.9);le.position.copy(P.position).addScaledVector(M,.2).add(new T(n.range(-.06,.06),-.24,n.range(-.06,.06))),le.scale.setScalar(F),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),ve.setMatrixAt(he,le.matrix)}ve.instanceMatrix.needsUpdate=!0,ve.name="v5-bells",t.add(ve);const Ce=new js([new T(0,-.14,0),new T(.015,.02,0),new T(.04,.14,0),new T(.11,.18,0),new T(.16,.12,0)]),Ue=new xs(Ce,12,.018,5,!1),Ge=new un({color:"#7c2638",roughness:.3,metalness:.05,clearcoat:.5,clearcoatRoughness:.15,sheen:.7,sheenColor:new _e("#d98c9a")}),ze=new zt(Ue,Ge,10);for(let he=0;he<10;he+=1){const P=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(P.position).add(new T(n.range(-.1,.1),-.16,n.range(-.1,.1))),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(0,n.range(0,Math.PI*2),n.range(-.2,.2)),le.updateMatrix(),ze.setMatrixAt(he,le.matrix)}ze.instanceMatrix.needsUpdate=!0,ze.name="v5-candy-canes",t.add(ze);const V=new Cl(o_(.1,.042)),Xe=new un({color:"#d8b06a",metalness:.9,roughness:.24,clearcoat:.3,side:mt,envMapIntensity:1.4}),$e=new zt(V,Xe,10);for(let he=0;he<10;he+=1){const P=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(P.position).add(new T(n.range(-.06,.06),-.18,n.range(-.06,.06))),le.scale.setScalar(n.range(.75,1.1)),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),$e.setMatrixAt(he,le.matrix)}$e.instanceMatrix.needsUpdate=!0,$e.name="v5-little-stars",t.add($e);const je=h_({low:e}),Se=new un({color:"#6e1f2f",roughness:.52,metalness:0,clearcoat:.18,clearcoatRoughness:.5,sheen:1,sheenRoughness:.58,sheenColor:new _e("#d78a98"),side:mt}),vt=(i.tips??[]).filter(he=>he.t>.28&&he.t<.78),He=new zt(je,Se,12);for(let he=0;he<12;he+=1){const P=vt.length?vt[n.int(0,vt.length-1)]:{position:new T(0,3,0)},M=new T(P.position.x,0,P.position.z).normalize();le.position.copy(P.position).addScaledVector(M,.2),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),He.setMatrixAt(he,le.matrix)}return He.instanceMatrix.needsUpdate=!0,He.name="v5-velvet-bows",t.add(He),{group:t,ornamentMeshes:r,bulbs:L,corePoints:R,haloPoints:S,setEnvironment(he){N.envMap=he,N.needsUpdate=!0;for(const P of r)P.material.envMap=he,P.material.needsUpdate=!0;oe.envMap=he,oe.needsUpdate=!0,fe.envMap=he,fe.needsUpdate=!0,Xe.envMap=he,Xe.needsUpdate=!0,Se.envMap=he,Se.needsUpdate=!0},setWave(he=-20,P=0){a=Number.isFinite(he)?he:-20,o=Be(Number(P)||0,0,2.2),x.uniforms.uWaveY.value=a,x.uniforms.uWaveStrength.value=o,b.uniforms.uWaveY.value=a,b.uniforms.uWaveStrength.value=o,I.position.y=a,I.intensity=o*.16},setBulbLighting(he){H=!!he;for(const P of O)P.visible=H;C.visible=H,B.visible=H,U.visible=H,N.emissiveIntensity=H?1.12:.18,x.uniforms.uOpacity.value=H?.085:0,b.uniforms.uOpacity.value=H?.36:0,i.setBulbWarm?.(H?1:0)},update(he,P,M=0){const F=vn.degToRad(he.fov),J=P/(2*Math.tan(F/2));if(x.uniforms.uViewScale.value=J,b.uniforms.uViewScale.value=J,x.uniforms.uOpacity.value=H?.085+M*.028+o*.008:0,b.uniforms.uOpacity.value=H?.36+M*.08+o*.05:0,N.emissiveIntensity=H?1.02+Math.sin(xn.time.value*1.8)*.06+o*.15:.16,I.position.z=5.8+Math.sin(xn.time.value*2.2)*.2,H){for(let q=0;q<O.length;q+=1){const re=O[q],ce=.92+Math.sin(xn.time.value*.62+re.userData.phase)*.07,j=i_(re.userData.band,a,8.85)*o;re.intensity=re.userData.baseIntensity*ce*(1+j*.55)+j*1.8}C.intensity=1.35+Math.sin(xn.time.value*.43)*.1+M*.28,B.intensity=.7+M*.28,B.position.z=2.82+Math.sin(xn.time.value*.8)*.08}},dispose(){p.dispose(),x.dispose(),b.dispose(),y.dispose(),N.dispose(),E.dispose();for(const he of _)he.geometry.dispose();k.dispose(),K.dispose(),oe.dispose();for(const he of r)he.material.dispose();me.dispose(),ge.dispose(),Ae.dispose(),Ie.dispose(),Z.dispose(),fe.dispose(),Ue.dispose(),Ge.dispose(),V.dispose(),Xe.dispose(),je.dispose(),Se.dispose()}}}const f_=new _e("#f4c66d"),p_=new _e("#a8761f");function m_(i=.49,e=.194,t=.15){const n=new On;for(let r=0;r<10;r+=1){const a=r%2===0?i:e,o=Math.PI/2+r/10*Math.PI*2,c=Math.cos(o)*a,l=Math.sin(o)*a;r===0?n.moveTo(c,l):n.lineTo(c,l)}n.closePath();const s=new Yn(n,{depth:t,bevelEnabled:!0,bevelThickness:.026,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:2});return s.center(),s}const g_=`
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
`,v_=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (0.8 + 1.4 * core), core * vAlpha);
  }
`;function x_(i={}){const e=new It;e.name="top-star";const t=i.touch??!1,n=Mt.baseY+Mt.height+.52;e.position.set(0,n,0);const s=m_(),r=new un({color:"#d9a44f",metalness:.72,roughness:.34,clearcoat:.18,clearcoatRoughness:.3,envMapIntensity:1,emissive:"#c98534",emissiveIntensity:.16,flatShading:!0}),a=new Re(s,r);a.name="star-solid",e.add(a);const o=new pf(s,34),c=new wl({color:"#ffe1a1",transparent:!0,opacity:.26,depthWrite:!1,blending:Et,toneMapped:!1}),l=new ru(o,c);l.name="star-edge",l.scale.setScalar(1.002),l.renderOrder=2,a.add(l);const h=new Sn({map:Bn(128),color:"#ffe9bf",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Et}),u=new Tn(h);u.scale.set(.62,.62,1),u.position.z=.12,e.add(u);const d=new Sn({map:Bn(128),color:"#ffcf8d",transparent:!0,opacity:.035,depthWrite:!1,depthTest:!0,blending:Et}),f=new Tn(d);f.scale.set(1.05,1.05,1),e.add(f);const m=Nu(256),v=new Sn({map:m,color:"#ffe2b0",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Et}),p=new Tn(v);p.scale.set(1.3,1.3,1),e.add(p);const g=new Lt(t?1.08:.82,12,8),x=new kt({visible:!1}),b=new Re(g,x);b.name="star-hit",e.add(b);const S=new oi(.74,.009,6,72),R=new kt({color:"#ffd79a",transparent:!0,opacity:0,depthWrite:!1,blending:Et}),E=new Re(S,R);E.name="star-ring",e.add(E);const _=26,y=new dt,N=new Float32Array(_),L=new Float32Array(_),I=new Float32Array(_),O=new Float32Array(_),Y=new Float32Array(_*3);for(let w=0;w<_;w+=1)N[w]=Math.random()*Math.PI*2,L[w]=.72+Math.random()*.5,I[w]=.35+Math.random()*.5,O[w]=.035+Math.random()*.03;y.setAttribute("position",new it(Y,3)),y.setAttribute("aPhase",new it(N,1)),y.setAttribute("aRadius",new it(L,1)),y.setAttribute("aSpeed",new it(I,1)),y.setAttribute("aSize",new it(O,1));const C=new Tt({uniforms:{uTime:{value:0},uScale:{value:1e3}},vertexShader:g_,fragmentShader:v_,transparent:!0,depthWrite:!1,blending:Et}),B=new Un(y,C);B.name="star-sparkles",e.add(B);const D=new an("#ffc27a",0,11,2);D.position.set(0,.05,.55),e.add(D);const U={flash:0,hover:0,egg:0,pulse:0,charge:0,chargeTarget:0},H=1;return{group:e,mesh:a,glow:f,flare:p,light:D,hit:b,material:r,ring:E,get position(){return e.position},get pulse(){return U.pulse},update(w,z,k=1/60){w&&(e.rotation.y=Math.atan2(w.position.x-e.position.x,w.position.z-e.position.z)),a.rotation.y=Math.sin(z*.42)*.24,a.rotation.z=Math.sin(z*.27)*.03,U.flash=Zt(U.flash,0,1.9,k),U.hover=Zt(U.hover,i.hovered?1:0,6,k),U.charge=Zt(U.charge,U.chargeTarget||0,8,k);const K=.5+.5*Math.sin(z*1.1);U.pulse=K;const oe=U.flash,W=U.charge;r.emissiveIntensity=.16+K*.04+oe*.7+W*.55,r.emissive.lerpColors(p_,f_,Be(.55+oe+W*.2,0,1)),c.opacity=.2+K*.05+oe*.18+W*.24;const ae=1+K*.012+oe*.1-W*.055;a.scale.setScalar(H*ae),a.rotation.z=Math.sin(z*.27)*.03+Math.sin(z*15)*W*.018,d.opacity=.028+K*.012+oe*.1+W*.12,f.scale.setScalar(1.04+K*.04+oe*.3-W*.12),h.opacity=K*.008+oe*.05+W*.08,u.scale.setScalar(.5+K*.02+oe*.1-W*.06),v.opacity=oe*.08+W*.04,p.scale.setScalar(1.15+K*.06+oe*.35-W*.2),R.opacity=U.hover*.18+oe*.1+W*.12,E.scale.setScalar(1+U.hover*.04+K*.008-W*.08),E.quaternion.copy(w.quaternion),D.intensity=.28+K*.1+oe*1.8+W*1.4,D.distance=10+oe*6+W*2,C.uniforms.uTime.value=z,C.uniforms.uScale.value=(w.userData.viewScale??900)*1,e.updateMatrixWorld()},setHovered(w){i.hovered=!!w},setEgg(w){U.egg=Be(w,0,1)},setCharge(w){U.chargeTarget=Be(Number(w)||0,0,1)},flash(w=1){U.flash=Math.min(2.2,U.flash+w)},dispose(){s.dispose(),r.dispose(),o.dispose(),c.dispose(),h.map?.dispose(),h.dispose(),d.map?.dispose(),d.dispose(),m.dispose(),v.dispose(),g.dispose(),x.dispose(),S.dispose(),R.dispose(),y.dispose(),C.dispose()}}}const yh={desktop:{tStart:.15,tEnd:.9,turns:1.18,startAngle:.26,radiusScale:1,radiusPad:1.12,cardWidth:.9,maxHeight:1.24,minHeight:.62,roll:.16},compact:{tStart:.17,tEnd:.88,turns:1.4,startAngle:.26,radiusScale:.9,radiusPad:1,cardWidth:.74,maxHeight:1,minHeight:.56,roll:.14},landscape:{tStart:.16,tEnd:.88,turns:1.42,startAngle:.26,radiusScale:1,radiusPad:1.24,cardWidth:.8,maxHeight:1.14,minHeight:.6,roll:.15}};function tl(i,e=1){const t=i/Math.max(1,e);return i<780&&t<.85?"compact":t>1.95?"landscape":"desktop"}function __(i){return Math.round(Math.min(1.8,Math.max(.55,i))*100)/100}function bh({count:i,aspects:e=[],preset:t="desktop"}){const n=yh[t]||yh.desktop,s=Math.max(1,i),r=n.tEnd-n.tStart,a=Math.pow(12/s,.34),o=s<=2?Math.max(n.turns,1.25):Math.max(2.15,Math.min(3,.95+s*.082)),c=n.cardWidth*Math.max(.66,Math.min(1.12,a)),l=Math.max(.12,Math.min(.24,2.6/s)),h=.42,u=.78,d=[];for(let p=0;p<s;p+=1){const g=s===1?.5:p/(s-1),x=n.tStart+r*g,b=Vt(x),S=Pt(x)*n.radiusScale+n.radiusPad,R=n.startAngle+o*Math.PI*2*x,E=Math.sin(R)*S,_=Math.cos(R)*S,y={x:Math.sin(R),y:0,z:Math.cos(R)},N={x:Math.cos(R),y:0,z:-Math.sin(R)},L=e[p]??.8,I=Math.min(1.8,Math.max(.55,L)),O=c,Y=Math.min(n.maxHeight,Math.max(n.minHeight,O/I));d.push({index:p,t:x,y:b,angle:R,radius:S,position:{x:E,y:b,z:_},outward:y,tangent:N,width:O,height:Y,aspect:I,roll:Math.sin(R*1.7)*n.roll,revealOrder:p,revealDelay:p*l})}const f=h+(s-1)*l+u,m=Math.max(2.35,f+.12),v=Math.max(2.95,m+.55);return{preset:t,items:d,startT:n.tStart,endT:n.tEnd,turns:o,startAngle:n.startAngle,cardWidth:c,radiusPad:n.radiusPad,radiusScale:n.radiusScale,revealStep:l,revealDuration:u,leadIn:h,revealTiming:{count:s,leadIn:h,step:l,duration:u,lastRevealEnd:f,panelAt:m,done:v}}}function wh(i,e){const t=i.startAngle+i.turns*Math.PI*2*e,n=Pt(e)*(i.radiusScale??1)+(i.radiusPad??.52);return{x:Math.sin(t)*n,y:Vt(e)+.02,z:Math.cos(t)*n,angle:t,radius:n}}const M_=`
  varying vec2 vUv;
  varying float vFacing;

  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 n = normalize(mat3(modelMatrix) * vec3(0.0, 0.0, 1.0));
    vec3 toCamera = normalize(cameraPosition - world.xyz);
    vFacing = dot(n, toCamera);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,S_=`
  precision highp float;
  uniform sampler2D uPhoto;
  uniform float uOpacity;
  uniform float uFocus;
  uniform float uTime;
  uniform float uImageAspect;
  uniform float uSlotAspect;
  varying vec2 vUv;
  varying float vFacing;

  vec2 coverUv(vec2 uv) {
    float imageA = max(0.2, uImageAspect);
    float slotA = max(0.2, uSlotAspect);
    if (imageA > slotA) {
      float k = slotA / imageA;
      uv.x = 0.5 + (uv.x - 0.5) * k;
    } else {
      float k = imageA / slotA;
      uv.y = 0.5 + (uv.y - 0.5) * k;
    }
    return uv;
  }

  void main() {
    vec2 uv = coverUv(vUv);
    // 背面不采样照片，压成深色纸背，避免镜像穿帮
    vec3 color = texture2D(uPhoto, uv).rgb;
    float facing = smoothstep(-0.06, 0.16, vFacing);
    vec3 paper = vec3(0.035, 0.075, 0.062);
    color = mix(paper, color, facing);

    // 极轻的暖色调和暗角，让生成照片和场景的色温一致
    color *= vec3(1.035, 0.995, 0.94);
    vec2 d = vUv - 0.5;
    float vignette = 1.0 - dot(d, d) * (0.26 - uFocus * 0.16);
    color *= vignette;
    color *= 0.9 + 0.1 * smoothstep(0.0, 0.35, vUv.y);

    gl_FragColor = vec4(color, uOpacity);
  }
`,y_=`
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
`,b_=`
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
    // 斜向织纹，避免丝带是一块纯色塑料
    float weave = 0.94 + 0.06 * sin((vUv.x * 240.0 + vUv.y * 26.0));
    velvet *= weave;
    vec3 color = mix(velvet, uGold, edge * 0.62);
    color += uGold * vRipple * 0.55;
    // 照片显形前，丝带先是魔法金光；第一张照片清晰后，再慢慢回到酒红绒布。
    color = mix(color, uGold * (0.52 + 0.2 * facing), uMagic * 0.9);
    float alpha = uOpacity * (1.0 - smoothstep(0.46, 0.5, abs(vUv.y - 0.5)) * 0.1);
    gl_FragColor = vec4(color, alpha * 0.86);
  }
`;function Eh(i){const t=[],n=[],s=[],r=[],a=[];for(let c=0;c<620;c+=1){const l=.1+c/619*.8,h=wh(i,l),u=wh(i,Math.min(.905,l+.004));new T(u.x-h.x,u.y-h.y,u.z-h.z).normalize();const d=new T(Math.sin(h.angle),0,Math.cos(h.angle)),f=l>.86?Math.max(.08,1-(l-.86)/.045):1,m=(.24+.05*Math.sin(l*Math.PI)+(l<.14?(.14-l)*3.2:0))*f;for(const v of[-1,1]){const p=new T(h.x-d.x*.012,h.y+v*m*.5,h.z-d.z*.012);t.push(p.x,p.y,p.z),s.push(d.x,.25,d.z),n.push(c/619,v<0?0:1),r.push(l)}if(c>0){const v=(c-1)*2;a.push(v,v+1,v+2,v+1,v+3,v+2)}}const o=new dt;return o.setAttribute("position",new Ze(t,3)),o.setAttribute("normal",new Ze(s,3)),o.setAttribute("uv",new Ze(n,2)),o.setAttribute("aT",new Ze(r,1)),o.setIndex(a),o.computeBoundingSphere(),o}let os=null;function w_(){if(os)return os;const i=512,e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#efe1c9",t.fillRect(0,0,i,i);let n=9173;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<900;a+=1){const o=s()*i,c=s()*i,l=4+s()*28;t.strokeStyle=s()>.45?`rgba(255,252,243,${.02+s()*.05})`:`rgba(118,92,60,${.015+s()*.035})`,t.lineWidth=.5+s()*.8,t.beginPath(),t.moveTo(o,c),t.lineTo(o+l,c+(s()-.5)*4),t.stroke()}for(let a=0;a<2200;a+=1)t.fillStyle=s()>.5?"rgba(255,255,255,0.035)":"rgba(90,68,42,0.025)",t.fillRect(s()*i,s()*i,1,1);const r=t.createLinearGradient(0,i*.42,0,i*.58);return r.addColorStop(0,"rgba(255,255,255,0)"),r.addColorStop(.48,"rgba(112,87,55,0.05)"),r.addColorStop(.52,"rgba(255,252,244,0.10)"),r.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(0,i*.42,i,i*.16),os=new Bt(e),os.colorSpace=pt,os.anisotropy=4,os}function E_(i,e){const o=-i/2,c=-e/2,l=o+.034,h=c+.062,u=i-.034-.034,d=e-.038-.062,f=new On;f.moveTo(o+.024,c),f.lineTo(o+i-.024,c),f.quadraticCurveTo(o+i,c,o+i,c+.024),f.lineTo(o+i,c+e-.024),f.quadraticCurveTo(o+i,c+e,o+i-.024,c+e),f.lineTo(o+.024,c+e),f.quadraticCurveTo(o,c+e,o,c+e-.024),f.lineTo(o,c+.024),f.quadraticCurveTo(o,c,o+.024,c);const m=new gs,v=.012;m.moveTo(l+v,h),m.lineTo(l+u-v,h),m.quadraticCurveTo(l+u,h,l+u,h+v),m.lineTo(l+u,h+d-v),m.quadraticCurveTo(l+u,h+d,l+u-v,h+d),m.lineTo(l+v,h+d),m.quadraticCurveTo(l,h+d,l,h+d-v),m.lineTo(l,h+v),m.quadraticCurveTo(l,h,l+v,h),f.holes.push(m);const p=new Yn(f,{depth:.014,bevelEnabled:!0,bevelSegments:2,bevelSize:.004,bevelThickness:.004,curveSegments:3});return p.translate(0,0,-.007),p}function T_(){const i=new Fn(.145,.026,.014);i.translate(0,.012,0);const e=new Fn(.012,.082,.014);e.translate(-.062,-.026,0);const t=new Fn(.012,.082,.014);t.translate(.062,-.026,0);const n=Kn([i,e,t],!1);return i.dispose(),e.dispose(),t.dispose(),n}function A_(i,e={}){const t=i.map(w=>w.aspect??.8);let n=bh({count:i.length,aspects:t,preset:e.preset??"desktop"});const s=new It;s.name="ribbon";const r=[],a=new Map;let o=null,c=null;const l=[],h=[],u=Eh(n),d={uProgress:{value:-1},uReveal:{value:0},uOpacity:{value:0},uWine:{value:new _e("#511722")},uWineDeep:{value:new _e("#1d060b")},uGold:{value:new _e("#c9a45c")},uMagic:{value:0},uTime:{value:0}},f=new Tt({uniforms:d,vertexShader:y_,fragmentShader:b_,transparent:!0,depthWrite:!1,side:mt}),m=new Re(u,f);m.name="ribbon-band",m.renderOrder=0,s.add(m);const v=Bn(128),p=new xa,g=(w,z)=>{const k=`${__(w/z)}:${w.toFixed(2)}:${z.toFixed(2)}`;return a.has(k)||a.set(k,E_(w,z)),a.get(k)};i.forEach((w,z)=>{const k=n.items[z],K=new It;K.name=`photo-${z}`,K.position.set(k.position.x,k.position.y,k.position.z);const oe=g(k.width,k.height),W=new kt({map:w_(),color:"#fff8eb",transparent:!0,opacity:0,side:mt,depthWrite:!0}),ae=new Re(oe,W);ae.renderOrder=3,ae.name="frame";const le=k.width-.068,Me=k.height-.1,me=new Qe({color:"#dfcfb3",roughness:.9,metalness:.01,emissive:"#2b2318",emissiveIntensity:.04,transparent:!0,opacity:0,side:mt}),ge=new Re(new Ct(k.width-.048,k.height-.076),me);ge.position.z=.012,ge.renderOrder=2,ge.name="photo-mat";const Oe=new Tt({uniforms:{uPhoto:{value:null},uOpacity:{value:0},uFocus:{value:0},uTime:{value:0},uImageAspect:{value:k.aspect},uSlotAspect:{value:k.width/k.height}},vertexShader:M_,fragmentShader:S_,transparent:!0,side:mt,depthWrite:!1}),Ae=new Re(new Ct(le,Me),Oe);Ae.position.z=.024,Ae.renderOrder=4,Ae.name="photo-surface";const Ie=new Qe({map:Ex(z,i.length,256),roughness:.86,metalness:.05,transparent:!0,opacity:0,side:mt});h.push(Ie.map);const Ee=new Re(new Ct(le,Me),Ie);Ee.position.z=-.026,Ee.rotation.y=Math.PI,Ee.name="photo-back";const ne=new Sn({map:v,color:"#ffbf76",transparent:!0,opacity:0,depthWrite:!1,blending:Et}),pe=new Tn(ne);pe.scale.set(k.width*2.5,k.height*2.1,1),pe.position.z=-.06;const Z=new Re(new Ct(k.width*1.12,k.height*1.1),new kt({visible:!1}));Z.position.z=.04,Z.name="hit",Z.userData.index=z,o||(o=T_()),c||(c=new Qe({color:"#c69a5b",roughness:.32,metalness:.8,envMapIntensity:.5,emissive:"#6f4c22",emissiveIntensity:.22,transparent:!0,opacity:0}));const fe=new Re(o,c);fe.position.set(0,k.height/2-.018,.018),fe.renderOrder=5,fe.name="photo-clip",fe.rotation.z=(z%3-1)*.03,K.add(pe,ae,ge,Ae,Ee,Z,fe),s.add(K);const $={index:z,group:K,frame:ae,mat:ge,photo:Ae,back:Ee,glow:pe,hit:Z,clip:fe,layout:k,width:k.width,height:k.height,reveal:0,revealTarget:0,opacity:0,frontFactor:1,basePosition:new T(k.position.x,k.position.y,k.position.z),baseScale:1,focusAmount:0,hoverAmount:0,haloMix:0,haloPosition:new T,haloOutward:new T(k.outward.x,0,k.outward.z),outward:new T(k.outward.x,0,k.outward.z),loaded:!1,failed:!1,hasFull:!!w.thumb,fullRequested:!1,fullLoaded:!1,photoSrc:w.src},ve=e.preset==="compact"?3:4.05,Ce=z/i.length*Math.PI*2+.25;$.haloPosition.set(Math.sin(Ce)*ve,Mt.baseY+Mt.height*.56+Math.sin(z*1.7)*.12,Math.cos(Ce)*ve*.62),$.haloOutward.set(Math.sin(Ce),0,Math.cos(Ce));const Ue=V=>{V.colorSpace=pt,V.anisotropy=e.anisotropy??8,V.minFilter=En,V.magFilter=Jt,l.push(V),Oe.uniforms.uPhoto.value=V,Oe.uniforms.uImageAspect.value=V.image?.width&&V.image?.height?V.image.width/V.image.height:k.aspect,Oe.needsUpdate=!0,$.loaded=!0,e.onPhotoReady?.(z)},Ge=V=>{$.failed=!0,e.onPhotoError?.(z,V)},ze=w.thumb||w.src;p.load(ze,Ue,void 0,V=>{w.src&&w.src!==ze?p.load(w.src,Ue,void 0,Ge):Ge(V)}),r.push($)});const x={preset:n.preset,revealed:!1,revealing:!1,revealClock:0,revealDelay:0,collapsing:!1,collapseClock:0,visibleCount:0,focusIndex:-1,orbit:0,haloMode:!1,haloAmount:0,haloMixTarget:0,hoverIndex:-1},b=new T,S=new T,R=new T,E=[];let _=0,y=1,N=1;const L=new T,I=new T,O=new T;function Y(w){!w||!w.hasFull||w.fullRequested||w.failed||(w.fullRequested=!0,p.load(w.photoSrc,z=>{z.colorSpace=pt,z.anisotropy=e.anisotropy??8,z.minFilter=En,z.magFilter=Jt,l.push(z),w.photo.material.uniforms.uPhoto.value=z,w.photo.material.uniforms.uImageAspect.value=z.image?.width&&z.image?.height?z.image.width/z.image.height:w.layout.aspect,w.photo.material.needsUpdate=!0,w.fullLoaded=!0,e.onFullPhotoReady?.(w.index)},void 0,()=>{w.fullRequested=!1}))}function C(w,z,k){const K=b;x.haloAmount>.001?K.copy(w.basePosition).lerp(w.haloPosition,x.haloAmount):K.copy(w.basePosition);const oe=w.reveal,W=w.focusAmount,ae=w.outward;w.group.position.copy(K);const le=(.58+.42*oe)*(1+W*.24)*w.baseScale;w.group.scale.setScalar(Math.max(.001,le));const Me=S.copy(K).addScaledVector(ae,.32).lerp(k.position,.86);w.group.lookAt(Me),w.group.rotateZ(w.layout.roll*(1-W*.85)*(1-x.haloAmount*.6)),w.group.translateZ(.06);const me=w.outward.dot(R.copy(k.position).sub(K).normalize()),ge=Xn(-.42,.12,me),Oe=x.haloAmount>.01?Xn(-.3,.2,w.haloOutward.dot(R)):1;w.frontFactor=An(ge,Oe,x.haloAmount);const Ae=oe*(.72+.28*w.frontFactor),Ie=x.focusIndex===-1||x.focusIndex===w.index?1:1-W*.92,Ee=x.focusIndex===w.index;w.opacity=Ee?1:Ae*Ie*(1-x.haloAmount*.1),w.frame.material.opacity=Math.min(1,w.opacity*1.32),w.mat.material.opacity=Math.min(1,w.opacity*1),w.clip.material.opacity=Math.min(1,w.opacity*1.2);const ne=Xn(.06,.72,oe);w.photo.material.uniforms.uOpacity.value=w.opacity*ne,w.photo.material.uniforms.uFocus.value=W,w.back.material.opacity=w.opacity*ne,w.frame.material.emissiveIntensity=.05+(1-ne)*.34+W*.08,w.glow.material.opacity=w.opacity*(.1+W*.24)+oe*(1-oe)*.55,w.group.visible=Ee||w.reveal>.006&&w.opacity>.004&&w.frontFactor>.38}function B(w){if(x.preset!=="compact"||x.focusIndex!==-1||x.haloMode)return;const z=Math.max(1,y),k=Math.max(1,N);O.setFromMatrixColumn(w.matrixWorld,0);const K=[],oe=r.filter(W=>W.group.visible&&W.frontFactor>.32).sort((W,ae)=>ae.frontFactor-W.frontFactor);for(const W of oe){W.group.getWorldPosition(L),L.project(w),W.group.getWorldPosition(I),I.addScaledVector(O,W.width*.5).project(w);const ae=Math.hypot((I.x-L.x)*z*.5,(I.y-L.y)*k*.5),le=(L.x*.5+.5)*z,Me=(-L.y*.5+.5)*k;K.some(ge=>Math.hypot(le-ge.x,Me-ge.y)<(ae+ge.radius)*1.02)?W.group.visible=!1:K.push({x:le,y:Me,radius:ae})}}function D(w){if(x.revealed){x.revealClock+=w;const z=n.leadIn+(i.length-1)*n.revealStep+n.revealDuration;x.revealClock>=z&&(x.revealClock=z,x.revealing=!1)}else x.collapsing&&(x.collapseClock+=w);r.forEach((z,k)=>{if(x.revealed){const W=Be((x.revealClock-n.leadIn-k*n.revealStep)/n.revealDuration,0,1);z.revealTarget=W}else if(x.collapsing){const W=(i.length-1-k)*.055;z.revealTarget=1-Be((x.collapseClock-W)/.46,0,1)}else z.revealTarget=0;const K=x.revealed?6.5:7.5;z.reveal=Zt(z.reveal,z.revealTarget,K,w);const oe=x.focusIndex===k?1:0;z.focusAmount=Zt(z.focusAmount,oe,5.2,w),z.haloMix=Zt(z.haloMix,x.haloMixTarget,3.4,w)}),x.visibleCount=r.filter(z=>z.group.visible&&z.reveal>.06).length,x.haloAmount=r.length>0?r[0].haloMix:0}function U(w,z){d.uTime.value=z;const k=x.revealed?x.revealClock:-1;d.uProgress.value=An(d.uProgress.value,k,1-Math.exp(-6*w));const K=x.revealed?1:0;d.uReveal.value=Zt(d.uReveal.value,K,2.2,w);const oe=x.revealed&&x.revealClock>=0,W=x.revealed?Xn(n.leadIn+.55,n.leadIn+1.05,x.revealClock):0,ae=oe?(x.focusIndex>=0?.42:.66)*W:0;d.uOpacity.value=Zt(d.uOpacity.value,ae,3,w);const le=1-Xn(n.leadIn+.55,n.leadIn+1.5,x.revealClock);d.uMagic.value=Zt(d.uMagic.value,le,2.6,w)}const H={group:s,items:r,layout:n,state:x,preset:n.preset,pendingPreset:null,get baseScale(){return 1},get visibleCount(){return x.visibleCount},get revealed(){return x.revealed},get hoverIndex(){return x.hoverIndex},get revealTiming(){return n.revealTiming},setViewport(w,z){y=w,N=z;const k=tl(w,z);k!==x.preset&&(H.pendingPreset=k)},setEnvironment(w){for(const z of r)z.frame.material.envMap=w,z.frame.material.needsUpdate=!0},setHaloMode(w){x.haloMode=!!w,x.haloMixTarget=x.haloMode?1:0,x.haloMode&&H.setRevealed(!0)},setRevealed(w,{delay:z=0}={}){const k=!!w;k!==x.revealed&&(k?(x.revealed=!0,x.revealing=!0,x.revealDelay=Math.max(0,Number(z)||0),x.revealClock=-x.revealDelay,x.collapsing=!1,x.focusIndex=-1,E.length=0,r.forEach(K=>{K.hasFull&&E.push(K)}),E.length&&Y(E.shift())):(x.revealed=!1,x.revealing=!1,x.collapsing=!0,x.revealDelay=0,x.collapseClock=0,x.revealClock=0,x.focusIndex=-1))},setFocus(w){x.focusIndex=w,m.visible=w<0},setHover(w){x.hoverIndex=w;for(const z of r)z.hoverAmount=z.index===w?1:0},photoWorldPosition(w){return r[w]?.group.position??null},update(w,z,k){const K=x.focusIndex>=0?x.orbit:Math.sin(z*.057)*(x.hoverIndex>=0?.035:.18);x.orbit=Zt(x.orbit,K,x.focusIndex>=0?3:.55,w),s.rotation.y=x.orbit,D(w),U(w,z),x.revealed&&(_+=w,_>.09&&E.length&&(_=0,Y(E.shift())));for(const oe of r)(oe.group.visible||oe.revealTarget>.001)&&C(oe,w,k),oe.photo.material.uniforms.uTime.value=z;B(k)},relayout(w){if(w===x.preset)return!1;const z=bh({count:i.length,aspects:t,preset:w});n=z,H.layout=z,H.preset=w,x.preset=w;const k=m.geometry;return m.geometry=Eh(z),k.dispose(),r.forEach((K,oe)=>{const W=z.items[oe];K.layout=W,K.width=W.width,K.height=W.height,K.basePosition.set(W.position.x,W.position.y,W.position.z),K.frame.geometry=g(W.width,W.height),K.photo.geometry.dispose(),K.photo.geometry=new Ct(W.width-.068,W.height-.1),K.back.geometry.dispose(),K.back.geometry=new Ct(W.width-.068,W.height-.1),K.mat.geometry.dispose(),K.mat.geometry=new Ct(W.width-.048,W.height-.076),K.clip.position.y=W.height/2-.018,K.hit.geometry.dispose(),K.hit.geometry=new Ct(W.width*1.12,W.height*1.1),K.glow.scale.set(W.width*2.5,W.height*2.1,1),K.photo.material.uniforms.uSlotAspect.value=W.width/W.height;const ae=z.preset==="compact"?3:4.05,le=oe/i.length*Math.PI*2+.25;K.haloPosition.set(Math.sin(le)*ae,Mt.baseY+Mt.height*.56+Math.sin(oe*1.7)*.12,Math.cos(le)*ae*.62),K.outward.set(W.outward.x,0,W.outward.z),K.haloOutward.set(Math.sin(le),0,Math.cos(le))}),!0},dispose(){u.dispose(),f.dispose(),v.dispose();for(const w of a.values())w.dispose();for(const w of l)w.dispose();for(const w of h)w.dispose();for(const w of r)w.frame.material.dispose(),w.mat.geometry.dispose(),w.mat.material.dispose(),w.photo.geometry.dispose(),w.photo.material.dispose(),w.back.geometry.dispose(),w.back.material.dispose(),w.glow.material.dispose(),w.hit.geometry.dispose(),w.hit.material.dispose();o?.dispose(),c?.dispose()}};for(const w of r)w.group.visible=!1;return H}const R_=`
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
`,C_=`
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
`;function so(i,e,{near:t=!1,far:n=!1}={}){const s=Ft(e),r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i*3);for(let f=0;f<i;f+=1){const m=n?s.range(18,58):t?s.range(1.2,4.2):s.range(3.6,18),v=s.range(0,Math.PI*2);r[f*3]=Math.cos(v)*m,r[f*3+1]=s.range(0,16),r[f*3+2]=Math.sin(v)*m-2,a[f]=n?s.range(.35,.72):t?s.range(.12,.28):s.range(.42,.95),o[f]=s.range(0,Math.PI*2),c[f]=n?s.range(.03,.055):t?s.range(.03,.058):s.range(.03,.062),l[f]=n?s.range(.24,.48):t?s.range(.1,.2):s.range(.22,.42);const g=new _e(n?"#b8d4da":"#edf7f6").clone().lerp(new _e("#fff0da"),t?.2:s.range(0,.08));u[f*3]=g.r,u[f*3+1]=g.g,u[f*3+2]=g.b;const x=Math.hypot(r[f*3],r[f*3+2]);h[f]=n?0:Math.max(0,1-x/15)*s.range(.2,.9)}const d=new dt;return d.setAttribute("position",new it(r,3)),d.setAttribute("aSpeed",new it(a,1)),d.setAttribute("aPhase",new it(o,1)),d.setAttribute("aSize",new it(c,1)),d.setAttribute("aOpacity",new it(l,1)),d.setAttribute("aWarm",new it(h,1)),d.setAttribute("aTint",new it(u,3)),d}function P_(i=1){const e=new It;e.name="snow-v5";const t=Math.min(1.15,Math.max(.45,i)),n={far:Math.round(1900*t),mid:Math.round(1150*t),near:Math.round(48*t)},s=so(n.far,61,{far:!0}),r=so(n.mid,89,{}),a=so(n.near,137,{near:!0}),o={value:0},c=(v,p,g,x)=>new Tt({uniforms:{uTime:o,uViewScale:{value:1e3},uSizeMul:{value:p},uOpacity:{value:v},uWarm:{value:g},uMaxSize:{value:x}},vertexShader:R_,fragmentShader:C_,transparent:!0,depthWrite:!1,blending:yi}),l=c(.72,.86,0,3.2),h=c(.58,.78,.3,4.8),u=c(.4,1,.3,10),d=new Un(s,l);d.name="snow-far",d.frustumCulled=!1;const f=new Un(r,h);f.name="snow-mid",f.frustumCulled=!1;const m=new Un(a,u);return m.name="snow-near",m.frustumCulled=!1,e.add(d,f,m),{group:e,far:d,mid:f,near:m,count:n.far+n.mid+n.near,nearCount:n.near,rate:1,targetRate:1,setDensity(v){const p=Math.min(1,Math.max(.2,v));s.setDrawRange(0,Math.max(1,Math.floor(n.far*p))),r.setDrawRange(0,Math.max(1,Math.floor(n.mid*p))),a.setDrawRange(0,Math.max(1,Math.floor(n.near*Math.max(.55,p))))},update(v,p,g,x=1){this.rate+=(this.targetRate-this.rate)*Math.min(1,v*2.2),o.value+=v*x*this.rate;const b=vn.degToRad(p.fov),S=g/(2*Math.tan(b/2));for(const R of[l,h,u])R.uniforms.uViewScale.value=S;m.position.set(p.position.x,0,p.position.z),h.uniforms.uOpacity.value=.92+Math.sin(o.value*.7)*.05},setRate(v){this.targetRate=Math.min(1.6,Math.max(.05,v))},dispose(){s.dispose(),r.dispose(),a.dispose(),l.dispose(),h.dispose(),u.dispose()}}}const L_=`
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,I_=`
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
`;function D_(){const i=new Lt(70,48,32),e=new Tt({uniforms:{uTop:{value:new _e(ft.theme.skyTop)},uHorizon:{value:new _e(ft.theme.skyHorizon)},uHaze:{value:new _e(ft.theme.haze)},uWarm:{value:new _e(ft.theme.warm)},uCool:{value:new _e(ft.theme.cool)},uTime:xn.time,uEgg:xn.egg},vertexShader:L_,fragmentShader:I_,side:jt,depthWrite:!1,depthTest:!1}),t=new Re(i,e);t.name="sky",t.renderOrder=-10,t.frustumCulled=!1;const n=150,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let l=0;l<n;l+=1){const h=Math.random()*Math.PI*2,u=22+Math.random()*18;s[l*3]=Math.cos(h)*u,s[l*3+1]=-.4+Math.random()*3.4,s[l*3+2]=Math.sin(h)*u;const d=new _e(ft.theme.warm).multiplyScalar(.8+Math.random()*.5);r[l*3]=d.r,r[l*3+1]=d.g,r[l*3+2]=d.b}const a=new dt;a.setAttribute("position",new it(s,3)),a.setAttribute("aColor",new it(r,3));const o=new Tt({uniforms:{uPixelRatio:xn.pixelRatio,uTime:xn.time},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Et}),c=new Un(a,o);return c.name="horizon-lights",c.frustumCulled=!1,{mesh:t,dots:c,dispose(){i.dispose(),e.dispose(),a.dispose(),o.dispose()}}}function cs(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function ro(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=cs(t,n),l=cs(t+1,n),h=cs(t,n+1),u=cs(t+1,n+1);return c*(1-a)*(1-o)+l*a*(1-o)+h*(1-a)*o+u*a*o}function Ss(i,e){return ro(i,e)*.55+ro(i*2.02+4.2,e*2.02-1.7)*.28+ro(i*4.13-9.1,e*4.13+6.4)*.17}function N_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Ft(8841),s=t.createImageData(512,512);for(let a=0;a<512;a+=1)for(let o=0;o<512;o+=1){const c=o/512,l=a/512,h=Ss(c*5,l*5),u=cs(o*1.7,a*1.9),d=126+h*42+(u-.5)*20,f=(a*512+o)*4;s.data[f]=d,s.data[f+1]=d,s.data[f+2]=d,s.data[f+3]=255}t.putImageData(s,0,0);for(let a=0;a<760;a+=1){const o=n.range(0,512),c=n.range(0,512);t.fillStyle=`rgba(255,255,255,${n.range(.14,.34)})`,t.beginPath(),t.arc(o,c,n.range(.45,1),0,Math.PI*2),t.fill()}const r=new Bt(e);return r.wrapS=Ot,r.wrapT=Ot,r.repeat.set(8,8),r.colorSpace=Wn,r}function U_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512);for(let r=0;r<512;r+=1)for(let a=0;a<512;a+=1){const o=a/512,c=r/512,l=Ss(o*4.2+3.1,c*4.2-5.8),h=Ss(o*13-2,c*13+7.4),u=214+(l-.5)*34+(h-.5)*18,d=(r*512+a)*4;n.data[d]=u+4,n.data[d+1]=u+5,n.data[d+2]=u+3,n.data[d+3]=255}t.putImageData(n,0,0);const s=new Bt(e);return s.colorSpace=pt,s.wrapS=Ot,s.wrapT=Ot,s.repeat.set(7,7),s}function F_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512),s=(o,c,l)=>{const h=o*l,u=c*l,d=Math.floor(h),f=Math.floor(u),m=h-d,v=u-f,p=m*m*(3-2*m),g=v*v*(3-2*v),x=y=>(y%l+l)%l,b=(y,N)=>cs(x(y),x(N)),S=b(d,f),R=b(d+1,f),E=b(d,f+1),_=b(d+1,f+1);return S*(1-p)*(1-g)+R*p*(1-g)+E*(1-p)*g+_*p*g},r=(o,c)=>{const l=o/512,h=c/512;return s(l,h,5)*.55+s(l,h,11)*.3+s(l,h,23)*.15};for(let o=0;o<512;o+=1)for(let c=0;c<512;c+=1){const l=(r(c+1,o)-r(c-1,o))*3.2,h=(r(c,o+1)-r(c,o-1))*3.2,u=Math.hypot(l,h,1),d=(o*512+c)*4;n.data[d]=Math.round((-l/u*.5+.5)*255),n.data[d+1]=Math.round((-h/u*.5+.5)*255),n.data[d+2]=Math.round((1/u*.5+.5)*255),n.data[d+3]=255}t.putImageData(n,0,0);const a=new Bt(e);return a.wrapS=Ot,a.wrapT=Ot,a.repeat.set(12,12),a.colorSpace=Wn,a}function ao(i,e){const t=Math.hypot(i,e),n=vn.smoothstep(t,2.2,10.5),s=Ss(i*.09+2.1,e*.09-4.3),r=Ss(i*.34-7.2,e*.34+3.8);let a=(s-.42)*.62+(r-.5)*.14;a*=n;const o=Math.sin(i*.72+Math.sin(e*.22)*2.1+e*.34)*.5+Math.sin(i*1.63-e*.87+1.7)*.24;a+=o*.11*vn.smoothstep(t,3.2,10);const c=Math.sin(i*2.7+e*1.9)*Math.sin(e*2.3-i*.8);a+=c*.028*vn.smoothstep(t,3,10);const l=[[7,-6,2.8,.2],[-9,-2,3.2,.16],[10,4,2.4,.14],[-4,-10,3.6,.13],[2,-18,4.2,.11],[-16.4,-5.4,3.6,.44],[13.2,-11,3.1,.36],[7.8,8.6,2.8,.3],[-6.8,10.2,3.4,.32],[18.5,-21,4.4,.5],[-22,-14,4,.42],[11,-27,5,.46]];for(const[f,m,v,p]of l){const g=((i-f)*(i-f)+(e-m)*(e-m))/(v*v);a+=p*Math.exp(-g)}{const f=Math.abs(i+12.4)-3.15,m=Math.abs(e+18.2)-2.05,v=Math.max(f,m),p=vn.smoothstep(v,-.35,-.02)*(1-vn.smoothstep(v,.05,1.25));a+=p*.16}a+=Math.exp(-Math.pow(t/2.6,2))*.008;const h=vn.clamp((-e-3.2)/11.8,0,1),u=-2.2-h*9.3+Math.sin(h*Math.PI)*.35,d=Math.exp(-Math.pow((i-u)/1.75,2))*vn.smoothstep(-e,2.4,3.8)*(1-vn.smoothstep(-e,15,17.2));return a-=d*.055,a}function O_({mobile:i=!1}={}){const e=new It;e.name="ground-v5";const t=i?96:220,n=new Ct(150,150,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=new _e("#dfe9e4"),o=new _e("#efe7d6"),c=new _e("#9bb2b8");for(let b=0;b<s.count;b+=1){const S=s.getX(b),R=s.getZ(b),E=ao(S,R);s.setY(b,E);const _=.585+(Ss(S*.3,R*.3)-.5)*.09,y=c.clone().lerp(a,vn.clamp(_,0,1));y.lerp(o,.018),E<-.02&&y.lerp(c,Math.min(.24,Math.abs(E)*.7)),r[b*3]=y.r,r[b*3+1]=y.g,r[b*3+2]=y.b}n.setAttribute("color",new it(r,3)),n.computeVertexNormals();const l=N_(),h=F_(),u=U_(),d=new Qe({color:"#ffffff",map:u,vertexColors:!0,roughness:.9,metalness:0,bumpMap:l,bumpScale:.055,normalMap:h,normalScale:new de(.9,.9),envMapIntensity:.24}),f=new Re(n,d);f.name="snow-terrain",f.receiveShadow=!0,e.add(f);const m=Ul(256),v=new kt({map:m,transparent:!0,opacity:.18,depthWrite:!1}),p=new Ct(11.4,11.4,18,18);p.rotateX(-Math.PI/2);const g=p.attributes.position;for(let b=0;b<g.count;b+=1)g.setY(b,ao(g.getX(b),g.getZ(b))+.012);p.computeVertexNormals();const x=new Re(p,v);return x.renderOrder=1,e.add(x),{group:e,mesh:f,sampleHeight:ao,dispose(){n.dispose(),d.dispose(),l.dispose(),h.dispose(),u.dispose(),m.dispose(),v.dispose(),p.dispose()}}}const Bs=new T;function bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Bs.copy(e),Bs[n]=0,Bs.normalize();const l=.5*a/(a+o),h=1-Bs.angleTo(i)/c;return Math.sign(Bs[t])===1?h*l:o/(a+o)+l+l*(1-h)}class Mi extends Fn{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new T,l=new T,h=new T(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new T,p=.5/a;for(let g=0,x=0;g<u.length;g+=3,x+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[x+0]=bn(v,l,"z","y",r,n),f[x+1]=1-bn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[x+0]=1-bn(v,l,"z","y",r,n),f[x+1]=1-bn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[x+0]=1-bn(v,l,"x","z",r,e),f[x+1]=bn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[x+0]=1-bn(v,l,"x","z",r,e),f[x+1]=1-bn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[x+0]=1-bn(v,l,"x","y",r,e),f[x+1]=1-bn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[x+0]=bn(v,l,"x","y",r,e),f[x+1]=1-bn(v,l,"y","x",r,t);break}}static fromJSON(e){return new Mi(e.width,e.height,e.depth,e.segments,e.radius)}}function Fu(i,{name:e="merged-static"}={}){if(!i)return 0;i.updateWorldMatrix(!0,!0);const t=new ot().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!a.material||a.morphTargetInfluences?.length||a.userData?.noStaticMerge)return;const o=a.geometry;if(!o?.attributes?.position)return;const c=a.material,l=[c.uuid,a.renderOrder,o.index?"indexed":"plain"].join("|");let h=n.get(l);h||(h={material:c,renderOrder:a.renderOrder,geometries:[],objects:[],castShadow:!1,receiveShadow:!1},n.set(l,h));const u=o.clone(),d=new ot().multiplyMatrices(t,a.matrixWorld);u.applyMatrix4(d),u.attributes.normal||u.computeVertexNormals(),h.geometries.push(u),h.objects.push(a),h.castShadow||(h.castShadow=a.castShadow),h.receiveShadow||(h.receiveShadow=a.receiveShadow)});let r=0;for(const a of n.values()){if(a.geometries.length<2){a.geometries.forEach(l=>l.dispose());continue}const o=Kn(a.geometries,!1);if(a.geometries.forEach(l=>l.dispose()),!o)continue;o.computeBoundingSphere();const c=new Re(o,a.material);c.name=`${e}-${r}`,c.renderOrder=a.renderOrder,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.frustumCulled=!1,i.add(c),s.push(...a.objects),r+=1}if(r>0)for(const a of s)a.parent&&a.parent.remove(a);return r}function Xr(i,e,t=1,n="dots"){const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=Ft(t);a.fillStyle=i,a.fillRect(0,0,256,256);for(let l=0;l<2600;l+=1){const h=o.range(0,256),u=o.range(0,256),d=o.range(1,7);a.strokeStyle=o.next()<.5?`rgba(255,255,255,${o.range(.018,.055)})`:`rgba(0,0,0,${o.range(.015,.045)})`,a.lineWidth=o.range(.4,1.1),a.beginPath(),a.moveTo(h,u),a.lineTo(h+d,u+o.range(-.8,.8)),a.stroke()}if(n==="stripes"){a.strokeStyle="rgba(232,196,132,0.42)",a.lineWidth=5;for(let l=-256;l<256*2;l+=34)a.beginPath(),a.moveTo(l,0),a.lineTo(l+256*.55,256),a.stroke()}else if(n==="snowflakes"){a.strokeStyle="rgba(226,190,122,0.5)",a.lineWidth=2.6;const l=22;for(let h=0;h<l;h+=1){const u=o.range(16,240),d=o.range(16,240),f=o.range(9,16);for(let m=0;m<6;m+=1){const v=m/6*Math.PI*2;a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(v)*f,d+Math.sin(v)*f),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v+.55)*f*.82,d+Math.sin(v+.55)*f*.82),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v-.55)*f*.82,d+Math.sin(v-.55)*f*.82),a.stroke()}}}else if(n==="dots"){a.fillStyle=e,a.globalAlpha=.55;for(let l=0;l<288;l+=32)for(let h=0;h<288;h+=32){const u=Math.floor(l/32)%2*16;a.beginPath(),a.arc(h+u,l+16,4.2,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(e){a.fillStyle=e;for(let l=0;l<34;l+=1){const h=o.range(8,248),u=o.range(8,248),d=o.range(.35,.9);a.globalAlpha=o.range(.18,.42),a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}a.globalAlpha=1}const c=new Bt(r);return c.colorSpace=pt,c.wrapS=Ot,c.wrapT=Ot,c.repeat.set(2,2),c.anisotropy=4,c}function B_(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#b8b8b8",e.fillRect(0,0,128,128);const t=Ft(913);e.lineWidth=1;for(let s=0;s<260;s+=1){const r=t.range(0,128),a=Math.round(t.range(120,225));e.strokeStyle=`rgba(${a},${a},${a},0.18)`,e.beginPath(),e.moveTo(0,r),e.lineTo(128,r+t.range(-1.2,1.2)),e.stroke()}const n=new Bt(i);return n.wrapS=Ot,n.wrapT=Ot,n.repeat.set(6,2),n}function nl(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=Kn(e,!1);return i.forEach(n=>n.dispose()),e.forEach(n=>{i.includes(n)||n.dispose()}),t}function z_(i,e,t,n=1,s=!1){const r=Math.max(.55,Math.min(1.05,Math.min(i,e)*.85*n)),a=[];for(const c of[-1,1]){const l=new On;l.absellipse(0,0,.27*r,.12*r,0,Math.PI*2,!1,0);const h=new gs;h.absellipse(0,0,.145*r,.052*r,0,Math.PI*2,!0,0),l.holes.push(h);const u=new Yn(l,{depth:.036*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.011*r,bevelThickness:.011*r,curveSegments:s?10:24});u.rotateZ(c*.44),u.rotateY(c*-.34),u.rotateX(-.18),u.translate(c*.15*r,t+.12*r,.02*r),a.push(u);const d=new On;d.absellipse(0,0,.17*r,.072*r,0,Math.PI*2,!1,0);const f=new gs;f.absellipse(0,0,.072*r,.024*r,0,Math.PI*2,!0,0),d.holes.push(f);const m=new Yn(d,{depth:.03*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.009*r,bevelThickness:.009*r,curveSegments:s?8:20});m.rotateZ(c*.78),m.rotateY(c*.14),m.rotateX(-.26),m.translate(c*.08*r,t+.145*r,.072*r),a.push(m)}for(const c of[-1,1]){const l=new On;l.moveTo(-.055*r,0),l.lineTo(.055*r,0),l.lineTo(.085*r,-.2*r),l.lineTo(.05*r,-.4*r),l.lineTo(.015*r,-.32*r),l.lineTo(0,-.45*r),l.lineTo(-.015*r,-.32*r),l.lineTo(-.05*r,-.4*r),l.lineTo(-.085*r,-.2*r),l.closePath();const h=new Yn(l,{depth:.026*r,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.007*r,bevelThickness:.007*r,curveSegments:8});h.rotateZ(c*.3),h.rotateX(.12),h.translate(c*.06*r,t-.02,.03),a.push(h)}const o=new Mi(.13*r,.1*r,.085*r,s?2:3,.028*r);return o.rotateY(.2),o.translate(0,t+.04*r,.055*r),a.push(o),nl(a)}function k_({x:i,z:e,w:t,h:n,d:s,baseY:r=0,rotation:a=0,paper:o,ribbon:c,bowScale:l=1,shadowTexture:h,low:u=!1}){const d=new It;d.position.set(i,r,e),d.rotation.y=a;const f=[],m=new Mi(t,n,s,u?2:4,Math.min(.055,n*.12));m.translate(0,n*.5,0),f.push(m);const v=Math.max(.07,n*.17),p=new Mi(t*1.045,v,s*1.045,u?2:3,Math.min(.035,v*.28));p.translate(0,n-v*.5+.004,0),f.push(p);const g=new Re(nl(f),o);d.add(g);const x=[],b=new Mi(t*1.015,n*.135,s*1.015,u?1:2,.018);b.translate(0,n*.49,0),x.push(b);const S=new Mi(t*.14,n*1.012,s*1.015,u?1:2,.016);S.translate(0,n*.5,0),x.push(S);const R=new Mi(t*1.02,.014,s*.14,u?1:2,.006);R.translate(0,n+.01,0),x.push(R),x.push(z_(t,s,n,l,u));const E=new Re(nl(x),c);d.add(E);const _=new Re(new Ct(t*2.05,s*2.05),new kt({map:h,transparent:!0,opacity:.46,depthWrite:!1}));return _.rotation.x=-Math.PI/2,_.position.y=.008,d.add(_),d.userData.size={w:t,h:n,d:s},d}function G_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256*.5);n.addColorStop(0,"#ffffff"),n.addColorStop(.52,"#e8e8e8"),n.addColorStop(.82,"#5a5a5a"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new Bt(e);return s.wrapS=dn,s.wrapT=dn,s}function H_(i,e,t){const n=new Ct(1,1,32,24),s=n.attributes.position;for(let r=0;r<s.count;r+=1){const a=s.getX(r),o=s.getY(r),c=Math.min(1,Math.hypot(a*2,o*2)),l=t*Math.pow(1-c*c,2);s.setZ(r,l)}return n.rotateX(-Math.PI/2),n.scale(i,1,e),n.computeVertexNormals(),n}function V_({sampleHeight:i=()=>0,low:e=!1}={}){const t=new It;t.name="winter-scenery";const n=Ul(256),s=Bn(128),r=[],a=G_(),o=new Qe({color:"#d8e3df",roughness:.93,metalness:0,alphaMap:a,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c=[{x:0,z:0,sx:2.25,sz:1.75,sy:.16},{x:-.55,z:.5,sx:1.45,sz:1.1,sy:.12},{x:.7,z:-.35,sx:1.5,sz:1.15,sy:.11}];for(const S of c){const R=new Re(H_(S.sx,S.sz,S.sy),o);R.position.set(S.x,i(S.x,S.z)+.005,S.z),R.name="tree-snow-mound",t.add(R)}const l={cranberry:new un({map:Xr("#6e2230","#d6ad69",3,"dots"),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,sheen:.35,sheenColor:new _e("#b86a70"),bumpMap:null,bumpScale:.012}),cream:new un({map:Xr("#cdbb9f","#b48b4f",7,"stripes"),roughness:.7,metalness:0,clearcoat:.03,sheen:.22,sheenColor:new _e("#efe3cd"),bumpScale:.014}),pine:new un({map:Xr("#1d3c31","#c5a264",13,"snowflakes"),roughness:.6,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new _e("#6c9a7d"),bumpScale:.012}),plum:new un({map:Xr("#432d3e","#c7a66a",19,"dots"),roughness:.58,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new _e("#9b7894"),bumpScale:.012})};for(const S of Object.values(l))S.bumpMap=S.map;const h=new un({color:"#c9a25c",roughness:.42,metalness:.26,clearcoat:.16,clearcoatRoughness:.3,sheen:.6,sheenColor:new _e("#ffe2a4")}),u=new un({color:"#7c2638",roughness:.38,metalness:.08,clearcoat:.2,sheen:.9,sheenColor:new _e("#d98c9a")});for(const S of[h,u])S.side=mt;const d=new un({color:"#d9c7a9",roughness:.42,metalness:.06,clearcoat:.16,sheen:.75,sheenColor:new _e("#fff4de"),side:mt}),f=B_();for(const S of[h,u,d])S.roughnessMap=f,S.bumpMap=f,S.bumpScale=.004;const m=new It;m.name="presents";const v=[{x:-3.72,z:1.35,w:1.06,h:.7,d:.88,rotation:.2,paper:l.cranberry,ribbon:h},{x:-3.58,z:1.36,w:.58,h:.42,d:.52,rotation:-.12,baseY:.7,paper:l.cream,ribbon:u},{x:-2.86,z:2.05,w:.62,h:.5,d:.58,rotation:-.38,paper:l.pine,ribbon:d},{x:-4.22,z:.78,w:.56,h:.46,d:.58,rotation:.48,paper:l.cream,ribbon:h},{x:3.08,z:1.6,w:1.18,h:.82,d:.96,rotation:-.14,paper:l.pine,ribbon:h},{x:4,z:.82,w:.66,h:.54,d:.62,rotation:.36,paper:l.cranberry,ribbon:d},{x:2.18,z:2.35,w:.76,h:.58,d:.68,rotation:.1,paper:l.cream,ribbon:u},{x:4.26,z:1.75,w:.48,h:.42,d:.48,rotation:-.24,paper:l.plum,ribbon:h}];for(const S of v)m.add(k_({...S,baseY:i(S.x,S.z)+(S.baseY||0)-.012,shadowTexture:n,low:e}));Fu(m,{name:"v8-gift-merged"}),t.add(m);const p=new Re(new Ct(9.4,9.4),new kt({map:n,transparent:!0,opacity:.42,depthWrite:!1}));p.name="tree-contact-shadow",p.rotation.x=-Math.PI/2,p.position.y=i(0,0)+.012,p.renderOrder=-1,t.add(p);const g=new Set,x=new Set,b=new Set([n,s,a]);return t.traverse(S=>{S.geometry&&g.add(S.geometry);const R=Array.isArray(S.material)?S.material:[S.material];for(const E of R)E&&(x.add(E),E.map&&b.add(E.map))}),{group:t,gifts:m,setViewport(S,R=1){const E=S<780&&R>S*1.2;m.scale.setScalar(E?.86:1.06),m.position.set(E?.1:0,0,E?.2:0),p.scale.setScalar(E?.86:1)},update(S,R){for(const E of r)E.sprite.position.x=E.baseX+Math.sin(R*.015+E.phase)*.9,E.sprite.position.z=E.baseZ+Math.cos(R*.012+E.phase)*.5,E.sprite.material.opacity=E.baseOpacity*(.8+.2*Math.sin(R*.05+E.phase))},dispose(){for(const S of g)S.dispose();for(const S of x)S.dispose();for(const S of b)S.dispose()}}}const W_=[[-2.35,-3.15],[-3.3,-4.5],[-4.6,-5.9],[-6.1,-7.4],[-7.6,-9.4],[-9.1,-11.4],[-10.4,-13.2],[-11.25,-14.55],[-11.6,-15.35]];function X_(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8c8880",t.fillRect(0,0,i,i);let n=7717;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=.4+s()*1.8,h=s();t.fillStyle=h>.5?`rgba(255,255,255,${.03+s()*.09})`:`rgba(24,24,22,${.03+s()*.1})`,t.beginPath(),t.arc(o,c,l,0,Math.PI*2),t.fill()}for(let a=0;a<14;a+=1){let o=s()*i,c=s()*i;t.strokeStyle=`rgba(28,27,25,${.12+s()*.16})`,t.lineWidth=.6+s(),t.beginPath(),t.moveTo(o,c);for(let l=0;l<4;l+=1)o+=(s()-.5)*18,c+=(s()-.5)*18,t.lineTo(o,c);t.stroke()}const r=new Bt(e);return r.colorSpace=pt,r.wrapS=Ot,r.wrapT=Ot,r.repeat.set(1.4,1.4),r.anisotropy=4,r}function q_(){const i=new bt(1,1.04,1,7,1,!1),e=i.attributes.position;for(let t=0;t<e.count;t+=1){const n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(Math.hypot(n,r)<1e-5)continue;const o=Math.atan2(r,n),c=1+Math.sin(o*3+.8)*.055+Math.sin(o*5-1.7)*.035+(s>0?Math.sin(n*6.2+r*4.1)*.03:0);e.setX(t,n*c),e.setZ(t,r*c),s>0&&e.setY(t,s+Math.sin(o*4+.4)*.04)}return i.computeVertexNormals(),i}function Y_({sampleHeight:i,mobile:e=!1}={}){const t=new It;t.name="v92-stone-path";const n=W_.map(([I,O])=>new T(I,0,O)),s=new js(n,!1,"catmullrom",.35),r=s.getLength(),a=e?21:28,o=q_(),c=X_(),l=new Qe({color:"#cfcbc3",map:c,bumpMap:c,bumpScale:.014,roughness:.93,metalness:.02,envMapIntensity:.14}),h=new zt(o,l,a);h.name="v92-path-slabs",h.receiveShadow=!0;const u=new Lt(1,7,5),d=new Qe({color:"#d5e2de",roughness:.92,metalness:0,envMapIntensity:.18}),f=a*2,m=new zt(u,d,f);m.name="v92-path-snow-edges",m.receiveShadow=!0;const v=new Rt,p=new _e;let g=0;const x=1/Math.max(1,a-1),b=e?.045:.04;for(let I=0;I<a;I+=1){const O=vn.clamp(I*x+.015,0,.995),Y=s.getPoint(O),C=s.getTangent(O).setY(0).normalize(),B=Math.atan2(C.x,C.z),D=I>=a-3?(I-(a-4))*b:0,U=(e?.43:.46)*(.9+I*37%11/55),H=U*(.8+I*17%7/30),w=.1;v.position.set(Y.x+(I%2?.03:-.026),i(Y.x,Y.z)-.012+D,Y.z+(I%3?.014:-.022)),v.rotation.set(Math.sin(I*1.7)*.012,B+(I*23%9-4)*.04,(I*13%7-3)*.009),v.scale.set(U,w,H),v.updateMatrix(),h.setMatrixAt(I,v.matrix),p.setHSL(.085+I*31%13/1500,.012,.43+I*19%9/240),h.setColorAt(I,p);const z=new T(-C.z,0,C.x);for(let k=0;k<2;k+=1){const K=k===0?-1:1,oe=Y.x+z.x*K*U*.68+C.x*.02,W=Y.z+z.z*K*U*.68+C.z*.02,ae=U*.3;v.position.set(oe,i(oe,W)+.002+D*.5,W),v.rotation.set(0,B+k*.9,0),v.scale.set(ae,.012,ae*.86),v.updateMatrix(),m.setMatrixAt(g,v.matrix),g+=1}}h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),m.instanceMatrix.needsUpdate=!0,t.add(h,m);const S=[],R=[],E=[],_=e?34:56;for(let I=0;I<=_;I+=1){const O=I/_,Y=s.getPoint(O),C=s.getTangent(O).setY(0).normalize(),B=new T(-C.z,0,C.x);for(const D of[-1,1]){const U=Y.x+B.x*.62*D,H=Y.z+B.z*.62*D;S.push(U,i(U,H)+.006,H),R.push(D<0?0:1,O*6)}if(I<_){const D=I*2;E.push(D,D+1,D+2,D+1,D+3,D+2)}}const y=new dt;y.setAttribute("position",new Ze(S,3)),y.setAttribute("uv",new Ze(R,2)),y.setIndex(E),y.computeVertexNormals();const N=new Qe({color:"#aebbbb",transparent:!0,opacity:.1,roughness:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),L=new Re(y,N);return L.name="v92-path-worn-snow",L.renderOrder=1,t.add(L),{group:t,curve:s,length:r,dispose(){o.dispose(),c.dispose(),l.dispose(),u.dispose(),d.dispose(),y.dispose(),N.dispose()}}}function Ou(){const i=new Ct(1,1,1,1);i.translate(0,.5,0);const e=i.clone();e.rotateY(Math.PI/2);const t=Kn([i,e],!1);return i.dispose(),e.dispose(),t}function zs({sampleHeight:i,texture:e,radius:t,count:n,minHeight:s,maxHeight:r,color:a,seed:o,jitter:c=3}){const l=Ft(o),h=new zt(Ou(),new kt({map:e,alphaTest:.26,transparent:!1,side:mt,depthWrite:!0,fog:!0,color:"#ffffff"}),n);h.name=`v5-photo-forest-${t}`;const u=new Rt,d=new _e;for(let f=0;f<n;f+=1){const m=Math.PI*2/n,v=f/n*Math.PI*2+l.range(-.52,.52)*m,p=Math.sin(v*3+o*.73)*2.6+Math.sin(v*7+o*1.9)*1,g=t+p+l.range(-c,c),x=Math.cos(v)*g,b=Math.sin(v)*g,S=l.next()<.035?.001:l.range(s,r),R=S*l.range(.56,.7);u.position.set(x,i(x,b)-.16,b),u.rotation.set(0,v+l.range(-.12,.12),0),u.scale.set(R*(l.next()<.34?-1:1),S,R),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.set(a).offsetHSL(l.range(-.012,.012),l.range(-.04,.04),l.range(-.035,.035)),h.setColorAt(f,d)}return h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}function Th({sampleHeight:i,texture:e,specs:t}){const n=new zt(Ou(),new kt({map:e,alphaTest:.28,transparent:!1,side:mt,depthWrite:!0,fog:!0,color:"#748b93"}),t.length);n.name="v5-photo-midground";const s=new Rt,r=new _e;return t.forEach((a,o)=>{const c=a.h*.66;s.position.set(a.x,i(a.x,a.z)-.08,a.z),s.rotation.set(0,a.seed*1.71%(Math.PI*2),0),s.scale.set(c,a.h,c),s.updateMatrix(),n.setMatrixAt(o,s.matrix),r.setHSL(.36,.04,.72+o%3*.032),n.setColorAt(o,r)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n}function jr({width:i=2048,height:e=512,treeCount:t=90,seed:n=1,color:s="#1b383b",snow:r="#9fb6b8",minHeight:a=.32,maxHeight:o=.8,blur:c=1.1}={}){const l=document.createElement("canvas");l.width=i,l.height=e;const h=l.getContext("2d"),u=Ft(n),d=(p,g,x,b)=>{h.fillStyle=s,h.fillRect(p-Math.max(1,b*.014),g-x*.86,Math.max(1,b*.028),x*.86);const S=24,R=u.range(0,6.28);for(let E=0;E<S;E+=1){const _=E/S,y=g-x*(.09+_*.88),N=Math.pow(1-_,.8),L=Math.max(1,b*.5*N*(.84+.2*Math.sin(_*19+R))),I=x*(.014+.012*Math.pow(1-_,2));for(const O of[-1,1])h.beginPath(),h.moveTo(p,y+x*.006),h.lineTo(p+O*L*.62,y-x*.005),h.lineTo(p+O*L,y+I),h.lineTo(p+O*L*.7,y+I*1.55),h.lineTo(p,y+x*.002),h.closePath(),h.fill(),h.strokeStyle=r,h.globalAlpha=.09+.1*Math.pow(1-_,1.4),h.lineWidth=Math.max(.7,x*.0018),h.beginPath(),h.moveTo(p+O*L*.34,y+I*.5),h.lineTo(p+O*L*.94,y+I*1.15),h.stroke(),h.globalAlpha=1}h.globalAlpha*=.75,h.beginPath(),h.moveTo(p-b*.13,g-x*.06),h.lineTo(p,g-x*.97),h.lineTo(p+b*.13,g-x*.06),h.closePath(),h.fill(),h.globalAlpha/=.75},f=(i-40)/t;for(let p=0;p<t;p+=1){const g=20+p*f+u.range(-f*.45,f*.45),x=e*u.range(a,o),b=e*u.range(.95,1.02),S=x*u.range(.1,.17);d(g,b,x,S),g<i*.14&&d(g+i,b,x,S),g>i*.86&&d(g-i,b,x,S)}let m=l;if(c>0){const p=document.createElement("canvas");p.width=i,p.height=e;const g=p.getContext("2d");g.filter=`blur(${c}px)`,g.drawImage(l,0,0),m=p}const v=new Bt(m);return v.colorSpace=pt,v.wrapS=Ot,v.wrapT=dn,v.anisotropy=4,v}function Ah(){return new Qe({color:"#dbe6e5",roughness:.9,metalness:0,envMapIntensity:.2})}function nt(i,e,t,n,s,r,a,o=0,c=0,l=0){const h=new Re(new Fn(i,e,t),n);return h.position.set(s,r,a),h.rotation.set(o,c,l),h}function $_(i,e){const t=new Fn(7.2,.28,3.38,40,1,18),n=t.attributes.position;for(let l=0;l<n.count;l+=1){const h=n.getX(l),u=n.getY(l),d=n.getZ(l);if(u>0){const f=.015+Math.sin(h*1.7+d*2.3)*.052+Math.sin(h*4.6-d*3.1+1.7)*.03+Math.sin(d*9.4+h*.7)*.014;n.setY(l,.14+f)}Math.abs(h)>3.55&&n.setX(l,h+Math.sign(h)*Math.sin(d*3.1)*.025)}t.computeVertexNormals(),t.rotateX(i*.61),t.translate(0,4.3,i*1.25);const s=new Re(t,e);s.name=`v5-roof-snow-${i}`;const r=new It;r.name=`v5-roof-snow-group-${i}`,r.add(s);const a=[];for(let l=0;l<19;l+=1){const u=-3.35+l/18*6.7+(l*17%7-3)*.016,d=.26+l*13%7*.024,f=new Lt(1,10,7);f.scale(d*1.48,.065+l%4*.01,.16+l%5*.011),f.translate(u,3.4+l%4*.008,i*(2.86+l%3*.016)),a.push(f)}for(let l=0;l<13;l+=1){const h=-3.2+l/12*6.4,u=new Lt(1,10,7),d=.28+l*7%5*.022;u.scale(d*1.35,.1,.22),u.translate(h,4.8+l%2*.006,(l%3-1)*.04),a.push(u)}const o=Kn(a,!1);a.forEach(l=>l.dispose());const c=new Re(o,e);return c.name=`v5-roof-snow-lumps-${i}`,r.add(c),r}function Z_(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);for(let s=0;s<7;s+=1){const r=i*(.36+Math.random()*.28),a=i*(.36+Math.random()*.28),o=i*(.16+Math.random()*.22),c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(214,224,220,0.20)"),c.addColorStop(.55,"rgba(190,204,203,0.10)"),c.addColorStop(1,"rgba(180,195,195,0)"),t.fillStyle=c,t.fillRect(0,0,i,i)}const n=new Bt(e);return n.colorSpace=pt,n.needsUpdate=!0,n}function J_(i=1024){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=Ft(811),s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#936648"),s.addColorStop(.28,"#7a5138"),s.addColorStop(.62,"#5c3d2b"),s.addColorStop(1,"#3f2a1f"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<150;a+=1){const o=n.range(0,i),c=n.range(1,7),l=n.range(.018,.13);t.strokeStyle=n.next()>.5?`rgba(14,7,4,${l})`:`rgba(214,164,116,${l*.5})`,t.lineWidth=n.range(.5,2.4),t.beginPath();for(let h=-20;h<=i+20;h+=12){const u=o+Math.sin(h*.019+a*.7)*c+Math.sin(h*.063+a*2.7)*c*.32;h<0?t.moveTo(h,u):t.lineTo(h,u)}t.stroke()}for(let a=0;a<46;a+=1){const o=n.range(20,i-20),c=n.range(20,i-20),l=n.range(8,34);t.strokeStyle=`rgba(12,6,4,${n.range(.08,.2)})`,t.lineWidth=n.range(.5,1.4),t.beginPath(),t.moveTo(o,c),t.quadraticCurveTo(o+n.range(-3,3),c+l*.5,o+n.range(-5,5),c+l),t.stroke()}for(let a=0;a<11;a+=1){const o=n.range(60,i-60),c=n.range(60,i-60),l=n.range(5,13);t.fillStyle="rgba(31,17,10,0.34)",t.beginPath(),t.ellipse(o,c,l,l*.5,n.range(-.3,.3),0,Math.PI*2),t.fill();for(let h=1;h<=3;h+=1)t.strokeStyle=`rgba(18,9,5,${.2-h*.04})`,t.lineWidth=1.1,t.beginPath(),t.ellipse(o,c,l*(h+.9),l*(h+.9)*.52,0,0,Math.PI*2),t.stroke();for(let h=0;h<5;h+=1){const u=n.range(0,Math.PI*2),d=n.range(l*3,l*6);t.strokeStyle="rgba(20,10,6,0.13)",t.lineWidth=.9,t.beginPath(),t.moveTo(o+Math.cos(u)*l,c+Math.sin(u)*l*.5),t.lineTo(o+Math.cos(u)*d,c+Math.sin(u)*d*.45),t.stroke()}}for(let a=0;a<3;a+=1){const o=i*(.18+a*.31)+n.range(-16,16);t.strokeStyle="rgba(10,5,3,0.38)",t.lineWidth=2.4,t.beginPath(),t.moveTo(o,0),t.lineTo(o+n.range(-4,4),i),t.stroke(),t.strokeStyle="rgba(206,158,112,0.1)",t.lineWidth=1.2,t.beginPath(),t.moveTo(o+3,0),t.lineTo(o+3+n.range(-4,4),i),t.stroke()}const r=new Bt(e);return r.colorSpace=pt,r.wrapS=Ot,r.wrapT=Ot,r.repeat.set(3,1),r.anisotropy=8,r}function K_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8b8b8b",t.fillRect(0,0,i,i);const n=Ft(4921);for(let r=0;r<2600;r+=1){const a=n.range(0,i),o=n.range(0,i),c=n.range(.4,2.2),l=n.range(.3,1);t.fillStyle=`rgba(255,255,255,${.08+l*.18})`,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill(),t.fillStyle="rgba(0,0,0,0.07)",t.beginPath(),t.arc(a+c*.8,o+c*.6,c*.65,0,Math.PI*2),t.fill()}const s=new Bt(e);return s.wrapS=Ot,s.wrapT=Ot,s.repeat.set(5,3),s}function Q_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8b4a24"),n.addColorStop(.28,"#d98a42"),n.addColorStop(.62,"#ffd18a"),n.addColorStop(.84,"#ffb466"),n.addColorStop(1,"#7d3a22"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=t.createRadialGradient(i*.62,i*.61,2,i*.62,i*.61,i*.36);s.addColorStop(0,"rgba(255,252,226,0.98)"),s.addColorStop(.18,"rgba(255,230,168,0.7)"),s.addColorStop(.55,"rgba(255,180,94,0.18)"),s.addColorStop(1,"rgba(255,150,70,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);for(const c of[0,1]){const l=c===0?0:i,h=c===0?1:-1,u=t.createLinearGradient(l,0,l+h*i*.3,0);u.addColorStop(0,"rgba(55,20,22,0.94)"),u.addColorStop(.55,"rgba(91,33,31,0.82)"),u.addColorStop(.82,"rgba(126,53,40,0.55)"),u.addColorStop(1,"rgba(126,53,40,0)"),t.fillStyle=u,t.beginPath(),t.moveTo(l,0),t.lineTo(l+h*i*(.22+Math.sin(2.7)*.015),0);for(let d=0;d<=i;d+=16){const f=Math.sin(d*.06+c*1.4)*i*.012;t.lineTo(l+h*(i*.2+f),d)}t.lineTo(l,i),t.closePath(),t.fill();for(let d=0;d<4;d+=1){t.strokeStyle=`rgba(28,10,11,${.16+d*.03})`,t.lineWidth=i*.012,t.beginPath();const f=l+h*i*(.035+d*.045);t.moveTo(f,0);for(let m=0;m<=i;m+=18)t.lineTo(f+Math.sin(m*.05+d)*i*.008,m);t.stroke()}}t.fillStyle="rgba(68,29,18,0.55)",t.fillRect(i*.32,i*.74,i*.34,i*.035),t.fillStyle="rgba(64,27,18,0.72)",t.beginPath(),t.moveTo(i*.58,i*.52),t.lineTo(i*.7,i*.52),t.lineTo(i*.74,i*.7),t.lineTo(i*.54,i*.7),t.closePath(),t.fill(),t.fillRect(i*.63,i*.7,i*.025,i*.06);const r=t.createLinearGradient(0,i*.8,0,i);r.addColorStop(0,"rgba(38,14,10,0)"),r.addColorStop(1,"rgba(38,14,10,0.7)"),t.fillStyle=r,t.fillRect(0,i*.8,i,i*.2);const a=t.createLinearGradient(0,0,0,i*.2);a.addColorStop(0,"rgba(255,245,208,0.5)"),a.addColorStop(1,"rgba(255,245,208,0)"),t.fillStyle=a,t.fillRect(0,0,i,i*.2);const o=new Bt(e);return o.colorSpace=pt,o.anisotropy=4,o}function j_(i,{mobile:e=!1}={}){const t=[],n=(C,B,D)=>{for(let U=0;U<D;U+=1){const H=D===1?0:U/(D-1);t.push([C[0]+(B[0]-C[0])*H,C[1]+(B[1]-C[1])*H+Math.sin(H*Math.PI)*.055,C[2]+(B[2]-C[2])*H])}},s=e?14:20,r=e?8:12;n([-3.3,3.18,3.12],[3.3,3.18,3.12],s),n([-3.3,3.18,-3.05],[3.3,3.18,-3.05],s),n([3.58,3.18,-2.9],[3.58,3.18,2.9],r),n([-3.58,3.18,-2.9],[-3.58,3.18,2.9],r);const a=new Lt(.024,6,4),o=new kt({color:"#ffe5bd",toneMapped:!1}),c=new zt(a,o,t.length);c.name="v92-cabin-roof-lights";const l=new Rt;t.forEach(([C,B,D],U)=>{l.position.set(C,B,D);const H=.9+U*13%7/50;l.scale.set(H,H,H),l.updateMatrix(),c.setMatrixAt(U,l.matrix)}),c.instanceMatrix.needsUpdate=!0,i.add(c);const h=new Tn(new Sn({map:Bn(256),color:"#ffb46a",transparent:!0,opacity:.055,depthWrite:!1,blending:Et,toneMapped:!1}));h.position.set(0,3.06,3.14),h.scale.set(6.6,1,1),i.add(h);const u=new Qe({color:"#24432c",roughness:.88,metalness:0}),d=new Fi(.078,.26,6,1),f=[],m=(C,B,D,U=0,H=1)=>{f.push({x:C,y:B,z:D,rz:U,scale:H})},v=e?7:10;for(let C=0;C<v;C+=1){const B=(C+.5)/v;m(-.67+(C%2?.028:-.01),.5+B*1.9,2.79,-.32+C%3*.12,.9+C%2*.18),m(.67-(C%2?.028:-.01),.5+B*1.9,2.79,.32-C%3*.12,.9+C%2*.18)}const p=e?5:8;for(let C=0;C<p;C+=1){const B=(C+.5)/p;m(-.72+B*1.44,2.52,2.79,Math.PI/2+(C%2?.35:-.35),.85+C%2*.2)}const g=new zt(d,u,f.length);g.name="v92-cabin-garland",f.forEach((C,B)=>{l.position.set(C.x,C.y,C.z),l.rotation.set(Math.PI+.22,B%5*.3,C.rz),l.scale.set(C.scale,C.scale,C.scale),l.updateMatrix(),g.setMatrixAt(B,l.matrix)}),g.instanceMatrix.needsUpdate=!0,i.add(g);const x=new Qe({color:"#5a3c26",roughness:.9}),b=new Qe({color:"#97262c",roughness:.5}),S=new Qe({color:"#c9a45c",roughness:.32,metalness:.62,emissive:"#2e1f0c",emissiveIntensity:.12}),R=new Lt(.048,6,5);for(let C=0;C<(e?4:7);C+=1){const B=C%2===0?-1:1,D=new Re(R,x);D.position.set(B*.67,.75+C/7*1.5,2.84),D.scale.set(.75,1.35,.75),D.rotation.z=B*.25,i.add(D)}const E=new Lt(.03,6,5);for(let C=0;C<(e?6:10);C+=1){const B=C%2===0?-1:1,D=new Re(E,b);D.position.set(B*(.6+C%3*.035),.6+C*7%17/17*1.8,2.86),i.add(D)}const _=(C,B,D,U=1)=>{const H=nt(.14*U,.062*U,.022*U,S,C-.064*U,B,D,0,0,.55),w=nt(.14*U,.062*U,.022*U,S,C+.064*U,B,D,0,0,-.55),z=nt(.048*U,.048*U,.028*U,S,C,B,D+.006);i.add(H,w,z)};_(0,2.55,2.82,1.15),_(-.67,1.58,2.86,.8),_(.67,1.58,2.86,.8);const y=new Lt(.052,5,4);for(let C=0;C<16;C+=1){const B=C/16*Math.PI*2,D=new Re(y,u);D.position.set(Math.cos(B)*.245,1.78+Math.sin(B)*.245,2.845),D.scale.set(1.25+C%3*.16,.7,.55),D.rotation.z=B+.35,i.add(D)}_(0,1.52,2.88,.9);const N=new Qe({color:"#6d4a3a",roughness:.82}),L=new Re(new bt(.12,.09,.15,10),N);L.position.set(1.18,.63,3.34),i.add(L);const I=new Re(new bt(.022,.03,.16,6),x);I.position.set(1.18,.79,3.34),i.add(I);const O=new Fi(.17,.2,7,1);for(let C=0;C<3;C+=1){const B=new Re(O,u);B.position.set(1.18,.87+C*.13,3.34),B.scale.setScalar(1-C*.18),i.add(B)}const Y=new Re(new Lt(.026,6,5),new kt({color:"#ffe0a0",toneMapped:!1}));Y.position.set(1.18,1.2,3.34),i.add(Y);for(let C=0;C<5;C+=1){const B=C/5*Math.PI*2,D=new Re(new Lt(.014,5,4),new kt({color:"#ffe4b4",toneMapped:!1}));D.position.set(1.18+Math.cos(B)*(.13-C*.016),.86+C%3*.12,3.34+Math.sin(B)*(.13-C*.016)),i.add(D)}for(const C of[-1.75,1.75]){const B=new Re(new bt(.032,.036,.14,8),new Qe({color:"#efe2c8",roughness:.7}));B.position.set(C+.42,1.3,2.88),i.add(B);const D=new Tn(new Sn({map:Bn(64),color:"#ffc070",transparent:!0,opacity:.55,depthWrite:!1,blending:Et,toneMapped:!1}));D.position.set(C+.42,1.4,2.9),D.scale.set(.11,.16,1),i.add(D)}i.userData.christmas={roofLights:t.length,garlandSprays:f.length,hasWreath:!0,hasPorchTree:!0,hasCandles:!0}}function eM({x:i,z:e,sampleHeight:t,mobile:n=!1}){const s=new It;s.name="v5-cabin";const r=t(i,e)-.01;s.position.set(i,r,e),s.rotation.y=.18;const a=new Re(new Tl(1,36),new kt({map:Ul(256),color:"#020708",transparent:!0,opacity:.28,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.025,.15),a.scale.set(4.7,3.5,1),s.add(a);const o=J_();o.rotation=Math.PI/2,o.center.set(.5,.5);const c=new Qe({color:"#c2ab93",map:o,bumpMap:o,bumpScale:.024,roughness:.9,metalness:0,emissive:"#1d1109",emissiveIntensity:.1,envMapIntensity:.22}),l=new Qe({color:"#8f7460",map:o,bumpMap:o,bumpScale:.022,roughness:.92}),h=new Qe({color:"#6d6962",roughness:.94}),u=Ah(),d=Ah();d.color.set("#b9cfd0"),d.roughness=.84,d.envMapIntensity=.2,d.bumpMap=K_(),d.bumpScale=.075;const f=new Qe({color:"#3c312c",roughness:.86,metalness:.04}),m=Q_(),v=new Qe({color:"#d9b08a",map:m,emissive:"#ffb15e",emissiveMap:m,emissiveIntensity:.52,roughness:.22,metalness:.04,toneMapped:!0});s.add(nt(6.4,.42,5.2,h,0,.21,0));const p=[];for(let D=0;D<14;D+=1){const U=.43+D*.202;for(const H of[-1,1]){const w=new bt(.155,.155,6,14,1);w.rotateZ(Math.PI/2),w.translate(0,U,H*2.58),p.push(w)}for(const H of[-1,1]){const w=new bt(.155,.155,5.1,14,1);w.rotateX(Math.PI/2),w.translate(H*2.98,U,0),p.push(w)}}const g=Kn(p,!1);p.forEach(D=>D.dispose()),s.add(new Re(g,c));for(const D of[-1,1])for(const U of[-1,1])s.add(nt(.22,3.12,.22,l,D*3,1.92,U*2.6));for(const D of[-1,1])s.add(nt(.16,3.06,.18,l,D*3.04,1.9,2.63)),s.add(nt(.18,3.06,.16,l,D*3.04,1.9,-2.63));for(const D of[-1,1]){const U=new On;U.moveTo(-2.56,2.9),U.lineTo(2.56,2.9),U.lineTo(0,4.28);const H=new Yn(U,{depth:.12,bevelEnabled:!1}),w=H.attributes.uv;for(let k=0;k<w.count;k+=1)w.setXY(k,w.getX(k)*.16,w.getY(k)*.16);H.rotateY(Math.PI/2),H.translate(D===1?2.49:-2.61,0,0);const z=new Re(H,c);z.name=`v92-gable-${D}`,s.add(z);for(let k=0;k<7;k+=1){const K=2.99+k*.26,oe=2.56*(1-(K-2.9)/1.38)-.04;oe<=.04||s.add(nt(.02,.018,oe*2,l,D*2.605,K,0))}}for(const D of[-1,1]){const w=D*2.72;s.add(nt(.1,.36,.44,l,w,3.55,0));const z=nt(.06,.26,.32,v,D*2.78,3.55,0);s.add(z),s.add(nt(.08,.26,.04,l,D*2.81,3.55,0)),s.add(nt(.08,.04,.32,l,D*2.81,3.55,0)),s.add(nt(.07,.04,.38,l,D*2.82,3.55+.2,0)),s.add(nt(.07,.04,.38,l,D*2.82,3.55-.2,0)),s.add(nt(.07,.4,.04,l,D*2.82,3.55,0-.19)),s.add(nt(.07,.4,.04,l,D*2.82,3.55,0+.19))}for(const D of[-1,1]){const U=nt(7.1,.22,3.4,f,0,4.12,D*1.24,D*.61,0,0);s.add(U),s.add($_(D,d))}const x=new Re(new bt(.15,.19,7.55,9),d);x.rotation.z=Math.PI/2,x.position.set(0,4.8,0),s.add(x);for(const D of[-1,1]){const U=new Re(new bt(.14,.19,7.15,8),d);U.rotation.z=Math.PI/2,U.position.set(0,3.38,D*2.87),s.add(U)}const b=[];for(const D of[-1,1])for(let U=0;U<9;U+=1){const H=.1+U*7%6*.055+U%2*.035,w=new Fi(.024+U%3*.009,H,5,1);w.rotateX(Math.PI),w.translate(-3.05+U*.76+U*5%3*.035,3.24-H*.5,D*2.88),b.push(w)}const S=Kn(b,!1);b.forEach(D=>D.dispose()),s.add(new Re(S,new Qe({color:"#bed8df",roughness:.22,metalness:.04,transparent:!0,opacity:.82,emissive:"#1d3941",emissiveIntensity:.35})));const R=new Qe({color:"#7d5338",map:o,bumpMap:o,bumpScale:.02,roughness:.84});s.add(nt(1.02,1.9,.16,R,0,1.4,2.7)),s.add(nt(.07,2.02,.2,l,-.56,1.4,2.72)),s.add(nt(.07,2.02,.2,l,.56,1.4,2.72)),s.add(nt(1.22,.09,.2,l,0,2.43,2.72)),s.add(nt(.1,.1,.1,new Qe({color:"#c9a45c",metalness:1,roughness:.3}),.38,1.35,2.8));for(const D of[-.31,0,.31])s.add(nt(.018,1.72,.035,l,D,1.4,2.79));s.add(nt(2,.14,1.25,f,0,2.86,3.15,.08,0,0)),s.add(nt(1.78,.1,1.04,u,0,2.96,3.14,.06,0,0));const E=[[-.84,2.99,3.62,.2,.045,.09],[-.28,2.985,3.63,.28,.04,.11],[.4,2.995,3.62,.24,.045,.09],[.82,2.99,3.6,.16,.035,.08],[-.86,2.99,3.1,.1,.035,.22],[.86,2.99,3.1,.1,.035,.22]],_=new Lt(1,7,5);for(const[D,U,H,w,z,k]of E){const K=new Re(_,u);K.position.set(D,U,H),K.scale.set(w,z,k),s.add(K)}const y=new Re(new bt(.09,.13,2.14,9),u);y.rotation.z=Math.PI/2,y.position.set(0,2.93,3.79),s.add(y);for(const D of[-.82,.82])s.add(nt(.11,1.45,.11,l,D,2.18,3.58)),s.add(nt(.2,.12,.2,h,D,1.47,3.58));s.add(nt(1.5,.12,.65,l,0,.48,3.05)),s.add(nt(1.75,.12,.72,u,0,.56,3.12));const N=new Qe({color:"#1f4a2f",roughness:.86,metalness:0}),L=new Re(new oi(.24,.05,7,22),N);L.position.set(0,1.78,2.83),s.add(L);const I=new Qe({color:"#9d2f34",roughness:.55,metalness:.05});for(let D=0;D<5;D+=1){const U=D*1.26+.3,H=new Re(new Lt(.032,6,5),I);H.position.set(Math.cos(U)*.24,1.78+Math.sin(U)*.24,2.87),s.add(H)}s.add(nt(.16,.05,.05,I,0,2.05,2.87,0,0,.35));for(const D of[-1.75,1.75]){const U=new Tn(new Sn({map:Bn(128),color:"#ffad61",transparent:!0,opacity:.24,depthWrite:!1,blending:Et}));U.position.set(D,1.76,2.9),U.scale.set(2.1,1.5,1),s.add(U)}for(const D of[-1.75,1.75]){s.add(nt(1.15,1.05,.12,l,D,1.75,2.68));const U=nt(.92,.82,.06,v,D,1.75,2.75);s.add(U),s.add(nt(.06,.82,.08,l,D,1.75,2.79)),s.add(nt(.92,.06,.08,l,D,1.75,2.79)),s.add(nt(1.3,.13,.3,u,D,1.19,2.76)),s.add(nt(1.06,.06,.18,l,D,2.29,2.78)),s.add(nt(1.06,.05,.16,l,D,1.25,2.78)),s.add(nt(.09,.92,.18,l,D-.49,1.75,2.78)),s.add(nt(.09,.92,.18,l,D+.49,1.75,2.78))}s.add(nt(.62,2.2,.62,h,-1.72,4.85,-1.55)),s.add(nt(.78,.16,.78,u,-1.72,5.98,-1.55));const O=Z_(128),Y=new Sn({map:O,color:"#c4d1ce",transparent:!0,opacity:.055,depthWrite:!1,blending:yi}),C=[];for(let D=0;D<4;D+=1){const U=new Tn(Y.clone());U.position.set(-1.72,6.05,-1.55),U.scale.set(.8,.9,1),U.userData.phase=D*.23,U.userData.drift=(D-1.5)*.06,s.add(U),C.push(U)}const B=new Tn(new Sn({map:Bn(128),color:"#ff9c4c",transparent:!0,opacity:.06,depthWrite:!1,blending:Et}));if(B.position.set(0,2,3.15),B.scale.set(1.7,1.4,1),s.add(B),s.userData.glow=B,s.userData.warmMat=v,s.userData.smoke=C,!n){const D=new an("#ffd0a2",2.6,11,1.95);D.name="v8-cabin-fill",D.position.set(1.2,3.25,6.1),s.add(D)}return j_(s,{mobile:n}),Fu(s,{name:"v8-cabin-merged"}),{group:s,dispose(){s.traverse(D=>{D.geometry&&D.geometry.dispose(),D.material&&(D.material.map&&D.material.map.dispose(),D.material.dispose())})}}}function oo({x:i,z:e,scale:t=1,sampleHeight:n,mobile:s=!1}){const r=new It;r.name="v92-lantern";const a=n(i,e);r.position.set(i,a,e);const o=new Qe({color:"#241f1b",roughness:.42,metalness:.64,envMapIntensity:.3}),c=new Qe({color:"#352b23",roughness:.6,metalness:.4}),l=new Qe({color:"#b08a4e",roughness:.34,metalness:.86,envMapIntensity:.42}),h=new un({color:"#3d2716",emissive:new _e("#ff8f3c"),emissiveIntensity:.42,roughness:.16,metalness:0,transparent:!0,opacity:.52,depthWrite:!1,side:mt,toneMapped:!0}),u=new kt({color:"#ffbf78",toneMapped:!0}),d=new Re(new bt(.15*t,.21*t,.16*t,10),o);d.position.y=.08*t,r.add(d);const f=new Re(new bt(.115*t,.15*t,.05*t,10),l);f.position.y=.185*t,r.add(f);const m=new Re(new bt(.055*t,.07*t,.98*t,9),o);m.position.y=.7*t,r.add(m);const v=new Re(new bt(.042*t,.052*t,.94*t,9),o);v.position.y=1.66*t,r.add(v);for(const[B,D]of[[.42,.062],[1.2,.056],[2.14,.05]]){const U=new Re(new oi(D*t,.012*t,6,14),l);U.rotation.x=Math.PI/2,U.position.y=B*t,r.add(U)}const p=new Re(new bt(.2*t,.235*t,.035*t,4),o);p.rotation.y=Math.PI/4,p.position.y=2.19*t,r.add(p);const g=new Re(new oi(.2*t,.014*t,5,4),l);g.rotation.x=Math.PI/2,g.rotation.z=Math.PI/4,g.position.y=2.215*t,r.add(g);const x=new Re(new bt(.185*t,.238*t,.44*t,4,1,!0),h);x.rotation.y=Math.PI/4,x.position.y=2.44*t,x.name="v92-lantern-glass",r.add(x);const b=new Re(new Lt(.042*t,8,6),u);b.position.y=2.4*t,r.add(b);const S=new Re(new bt(.012*t,.012*t,.12*t,6),l);S.position.y=2.29*t,r.add(S);for(const B of[-1,1])for(const D of[-1,1]){const U=nt(.028*t,.46*t,.028*t,o,B*.168*t,2.44*t,D*.168*t);r.add(U)}const R=new Re(new bt(.215*t,.215*t,.03*t,4),o);R.rotation.y=Math.PI/4,R.position.y=2.675*t,r.add(R);const E=new Re(new Fi(.27*t,.16*t,4),c);E.rotation.y=Math.PI/4,E.position.y=2.77*t,r.add(E);const _=new Re(new Lt(.038*t,8,6),l);_.position.y=2.88*t,r.add(_);const y=new Re(new oi(.045*t,.01*t,5,10),l);y.position.y=2.95*t,r.add(y);const N=new Tn(new Sn({map:Bn(128),color:"#ffb468",transparent:!0,opacity:.06,depthWrite:!1,blending:Et,toneMapped:!1}));N.position.y=2.44*t,N.scale.set(.42*t,.42*t,1),r.add(N);const L=new Tn(new Sn({map:Bn(128),color:"#ff8a3c",transparent:!0,opacity:.02,depthWrite:!1,blending:Et,toneMapped:!1}));L.position.y=2.42*t,L.scale.set(2.15*t,2.15*t,1),r.add(L);const I=new an("#ffb168",s?2.1:2.8,s?6.8:9,2);I.position.y=2.44*t,I.name="v92-lantern-light",r.add(I);const O=new Qe({color:"#26462f",roughness:.88}),Y=new Qe({color:"#8e2430",roughness:.55}),C=new Re(new oi(.118*t,.028*t,6,14),O);C.rotation.x=Math.PI/2,C.position.y=1.56*t,r.add(C);for(const B of[-1,1]){const D=nt(.13*t,.07*t,.03*t,O,B*.06*t,1.58*t,.095*t,0,0,B*.62);r.add(D);const U=nt(.1*t,.05*t,.02*t,Y,B*.05*t,1.54*t,.115*t,0,0,B*-.6);r.add(U)}return r.userData.glow=N,r.userData.halo=L,r.userData.light=I,r.userData.baseIntensity=I.intensity,r.userData.lampHeight=2.44*t,r.userData.glass=x,r}function ea(i=256){if(ea.cached)return ea.cached;const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,0.95)"),s.addColorStop(.32,"rgba(255,246,228,0.6)"),s.addColorStop(.62,"rgba(255,232,198,0.26)"),s.addColorStop(.86,"rgba(255,220,176,0.07)"),s.addColorStop(1,"rgba(255,210,160,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new Bt(e);return r.colorSpace=pt,r.needsUpdate=!0,ea.cached=r,r}function Rh({x:i,z:e,radius:t,sampleHeight:n,opacity:s=.18,name:r}){const a=new Ct(t*2,t*2,12,12);a.rotateX(-Math.PI/2);const o=a.attributes.position;for(let h=0;h<o.count;h+=1){const u=o.getX(h),d=o.getZ(h);o.setY(h,n(u+i,d+e)+.024)}a.computeVertexNormals();const c=new kt({map:ea(256),color:"#ff9a4e",transparent:!0,opacity:s,depthWrite:!1,blending:Et,toneMapped:!1}),l=new Re(a,c);return l.position.set(i,0,e),l.name=r,l.renderOrder=2,l.userData.baseOpacity=s,l}function tM({mobile:i=!1}={}){const e=new It;e.name="v8-forest-backdrop";const t=[{radius:80,height:31,y:4.2,repeat:3,color:"#263943",opacity:.95,seed:101,blur:1.6,trees:120},{radius:59,height:24,y:.6,repeat:5,color:"#314750",opacity:.9,seed:211,blur:1.1,trees:150}],n=[],s=[];for(const r of t){const a=jr({width:i?2048:4096,height:i?512:1024,treeCount:i?Math.round(r.trees*.62):r.trees,seed:r.seed,color:r.color,snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:i?Math.max(.7,r.blur-.4):r.blur});a.repeat.set(r.repeat,1);const o=new bt(r.radius,r.radius,r.height,96,1,!0),c=new kt({map:a,color:"#ffffff",alphaTest:.16,transparent:!1,side:jt,depthWrite:!0,fog:!0,toneMapped:!0}),l=new Re(o,c);l.position.y=r.y,l.rotation.y=r.seed*.1,l.name=`v8-forest-backdrop-${r.radius}`,l.frustumCulled=!1,e.add(l),n.push(c),s.push(o)}return{group:e,dispose(){for(const r of n)r.map?.dispose(),r.dispose();for(const r of s)r.dispose()}}}function nM({sampleHeight:i=()=>0,mobile:e=!1,assets:t=null}={}){const n=new It;n.name="v5-environment";const s=tM({mobile:e});n.add(s.group);const r=jr({width:512,height:256,treeCount:40,seed:87,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),a=jr({width:512,height:256,treeCount:44,seed:88,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),o=jr({width:512,height:256,treeCount:36,seed:89,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),c={full:r,a,b:o},l={full:{name:"fir-full-photo",status:"fallback",fallback:!0},a:{name:"fir-alt-a",status:"fallback",fallback:!0},b:{name:"fir-alt-b",status:"fallback",fallback:!0}},h={full:[],a:[],b:[]},u=[{slot:"full",name:"fir-full-photo",url:new URL(""+new URL("fir-full-photo-BhxaaM87.png",import.meta.url).href,import.meta.url).href,fallback:r},{slot:"a",name:"fir-alt-a",url:new URL(""+new URL("fir-alt-a-8jfooXSf.png",import.meta.url).href,import.meta.url).href,fallback:a},{slot:"b",name:"fir-alt-b",url:new URL(""+new URL("fir-alt-b-CvEr_s4x.png",import.meta.url).href,import.meta.url).href,fallback:o}],d=(y,N)=>{c[y]=N;for(const L of h[y])L.material&&(L.material.map=N,L.material.needsUpdate=!0)},f=u.map(y=>t?.loadTexture?t.loadTexture(y.name,y.url,{fallback:y.fallback,anisotropy:8,timeout:e?9e3:7500,retries:1}).then(N=>(d(y.slot,N||y.fallback),l[y.slot]={name:y.name,status:N&&N!==y.fallback?"ready":"fallback",fallback:N===y.fallback,width:N?.image?.width||0,height:N?.image?.height||0},N||y.fallback)):Promise.resolve(y.fallback)),m=(y,N)=>(h[y].push(N),n.add(N),c[y]&&N.material.map!==c[y]&&(N.material.map=c[y],N.material.needsUpdate=!0),N),v=Promise.all(f).then(()=>!0);m("a",zs({sampleHeight:i,texture:a,radius:e?35:31,count:e?20:24,minHeight:e?6.6:7.6,maxHeight:e?10.8:12.6,color:"#667f89",seed:27,jitter:4.5})),m("a",zs({sampleHeight:i,texture:a,radius:46,count:68,minHeight:9.2,maxHeight:15.5,color:"#69828c",seed:41})),m("b",zs({sampleHeight:i,texture:o,radius:47,count:68,minHeight:9.6,maxHeight:15.8,color:"#69828c",seed:47,jitter:3.4})),m("full",zs({sampleHeight:i,texture:r,radius:58,count:100,minHeight:13,maxHeight:21,color:"#4f6670",seed:63,jitter:4})),m("a",zs({sampleHeight:i,texture:a,radius:58.5,count:64,minHeight:13.4,maxHeight:20.2,color:"#526a73",seed:71,jitter:4.2}));const p=[{x:-19,z:-22,h:12.8,seed:11},{x:-24.5,z:-30,h:15.2,seed:12},{x:-33,z:-23,h:16.8,seed:13},{x:17,z:-27,h:14.2,seed:14},{x:27,z:-19,h:15.6,seed:15},{x:10.5,z:-36,h:13,seed:16},{x:33,z:-35,h:18,seed:17},{x:-25,z:-8,h:9.6,seed:18},{x:20,z:-6,h:8.8,seed:19}];m("a",Th({sampleHeight:i,texture:a,specs:p.slice(0,5)})),m("b",Th({sampleHeight:i,texture:o,specs:p.slice(5)}));const g=eM({x:-12.4,z:-18.2,sampleHeight:i,mobile:e});g.group.scale.setScalar(.94),n.add(g.group);const x=Y_({sampleHeight:i,mobile:e});n.add(x.group);const b=[oo({x:-6.4,z:-5.8,scale:.94,sampleHeight:i,mobile:e}),oo({x:-9.2,z:-10.2,scale:1.02,sampleHeight:i,mobile:e}),oo({x:-11.4,z:-14.2,scale:1.08,sampleHeight:i,mobile:e})];for(const y of b)n.add(y);const S=[];for(const[y,N]of b.entries()){const L=Rh({x:N.position.x,z:N.position.z,radius:y===2?2.6:2.2,sampleHeight:i,opacity:y===2?.32:.26,name:`v92-lantern-pool-${y}`});n.add(L),S.push(L)}const R=new an("#ffc089",6.8,17,1.9);if(R.position.set(-10.9,3.1,-13.9),n.add(R),!e){const y=new an("#ffc07b",6,10,1.8);y.position.set(-8.2,1.8,-9),n.add(y)}const E=Rh({x:-9.6,z:-11.5,radius:2.9,sampleHeight:i,opacity:.22,name:"v92-cabin-spill"});n.add(E);const _=[];return{group:n,cabin:g,stonePath:x,forestReady:v,getForestStatus(){return{...l}},getForestState(){const y=[];return n.traverse(N=>{if(!N.isMesh||!/forest|midground/.test(N.name))return;const L=N.material,I=N.name.includes("midground")?"a":h.full.includes(N)?"full":h.b.includes(N)?"b":"a";y.push({name:N.name,slot:I,visible:N.visible,instances:N.count??1,textureStatus:l[I]?.status||"unknown",textureFallback:!!l[I]?.fallback,texture:L?.map?.image?{complete:L.map.image.complete??(L.map.isCanvasTexture?!0:null),width:L.map.image.width||0,height:L.map.image.height||0}:null,materialVisible:L?.visible!==!1})}),y},update(y,N){const L=g.group.userData.glow;L&&(L.material.opacity=.06+Math.sin(y*1.3)*.006);const I=g.group.userData.smoke||[];for(let O=0;O<I.length;O+=1){const Y=I[O],C=(y*.045+Y.userData.phase)%1;Y.position.set(-1.72+Y.userData.drift*C+Math.sin(y*.22+O)*.08*C,6.05+C*2.1,-1.55+C*.18);const B=.55+C*1.15;Y.scale.set(B,B*1.1,1),Y.material.opacity=.055*(1-C)*Math.min(1,C*4)}for(let O=0;O<b.length;O+=1){const Y=b[O].userData.glow,C=b[O].userData.halo,B=b[O].userData.light,D=Math.sin(y*(.8+O*.15)+O*2.1)*.02;Y&&(Y.material.opacity=.1+D),C&&(C.material.opacity=.055+D*.4),B&&(B.intensity=b[O].userData.baseIntensity*(.95+Math.sin(y*(.62+O*.11)+O*1.7)*.05));const U=S[O];U&&(U.material.opacity=U.userData.baseOpacity*(.92+Math.sin(y*(.62+O*.11)+O*1.7)*.08))}R.intensity=6.4+Math.sin(y*.7)*.24,N&&(E.material.opacity=E.userData.baseOpacity*(.95+Math.sin(y*.5)*.05))},dispose(){g.dispose(),x.dispose(),s.dispose();for(const y of b)y.traverse(N=>{N.geometry&&N.geometry.dispose(),N.material&&(N.material.map&&N.material.map.dispose(),N.material.dispose())});for(const y of new Set(Object.values(c)))y?.dispose?.();for(const y of n.children)y.isMesh&&(y.geometry?.dispose(),y.material?.dispose());for(const y of _)y.dispose?.()}}}const ri={chargeEnd:.62,burstAt:.55,cascadeStart:1.32,cascadeLength:1.82,revealDelay:2.15,eggPanelAt:4.05,done:5.8,closeLength:1.15};function iM({ribbon:i,star:e,tree:t,decor:n,magic:s,cameraRig:r,ui:a,chime:o,audio:c=null,reducedMotion:l=!1}){const h=Mt.baseY+Mt.height+.52,u=.55,d=i.revealTiming??{},f={...ri,revealDelay:ri.revealDelay,eggPanelAt:Math.max(ri.eggPanelAt,ri.revealDelay+(d.panelAt??0)),done:Math.max(ri.done,ri.revealDelay+(d.done??0)+.35)},m={act:"sealed",clock:0,cascade:0,waveStrength:0},v={burst:!1,flow:!1,reveal:!1,finale:!1};let p=r.baseRadius,g=r.basePhi;function x(){p=r.baseRadius,g=r.basePhi}function b(){v.burst=!1,v.flow=!1,v.reveal=!1,v.finale=!1}function S(){return m.act!=="sealed"?!1:(x(),m.act="igniting",m.clock=0,m.cascade=0,m.waveStrength=0,b(),e.setCharge(.001),e.flash(1.35),o?.star?.(),c?.setScene("igniting",{fade:2.6}),s?.trigger(),i.setRevealed(!0,{delay:f.revealDelay}),r.radiusGoal=Math.min(19.5,p*1.07),r.phiGoal=Be(g+.015,1.13,1.62),a.setHint("星光正在醒来 · 让金色光流经过树冠"),!0)}function R(){return m.act==="sealed"||m.act==="closing"?!1:(m.act="closing",m.clock=0,c?.setScene("closing",{fade:2.2}),i.setRevealed(!1),s?.stop(),e.setCharge(0),a.closeEgg(),a.setHint("拖动旋转 · 轻触照片 · 再次点亮树顶的星"),x(),r.radiusGoal=p,r.phiGoal=g,!0)}function E(){m.act="sealed",m.clock=0,m.cascade=0,m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0),e.setCharge(0),e.setEgg(0),c?.setScene("sealed",{fade:1.8})}function _(y,N,L){if(s?.update(y,N,L),m.act==="sealed"){t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0);return}m.clock+=y;const I=m.clock;if(m.act==="igniting"||m.act==="revealing"){const O=Be(I/ri.chargeEnd,0,1);e.setCharge(I<ri.chargeEnd?O:0),!v.burst&&I>=ri.burstAt&&(v.burst=!0,o?.magicBurst?.());const Y=Be((I-f.cascadeStart)/f.cascadeLength,0,1);if(m.cascade=Y,I>=f.cascadeStart&&Y<1){v.flow||(v.flow=!0,o?.magicFlow?.());const C=An(h,u,Y),B=Math.sin(Math.PI*Y)*1.35;m.waveStrength=B,t.setWave(C,B),n.setWave(C,B*.92)}else Y>=1&&(m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0));t.setWarm(Xn(Be((I-.8)/3.2,0,1))),!v.reveal&&I>=f.revealDelay&&(v.reveal=!0,o?.photoReveal?.()),I>=f.eggPanelAt&&m.act==="igniting"&&(m.act="revealing",c?.setScene("open",{fade:.9}),l||a.openEgg(ft.star),a.setHint("光流经过的地方 · 回忆正在一张一张亮起")),I>=f.done&&(m.act="open",m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(1),e.setCharge(0),e.setEgg(1),v.finale||(v.finale=!0,o?.finale?.()),c?.setScene("open",{fade:.9}),a.setHint("轻触照片 · 再次点亮树顶的星收起回忆"));return}if(m.act==="open"){t.setWarm(1),e.setEgg(1);return}if(m.act==="closing"){const O=Be(I/f.closeLength,0,1);t.setWarm(1-O),n.setWave(-20,0),t.setWave(-20,0),e.setEgg(1-O),e.setCharge(0),O>=1&&E()}}return{get act(){return m.act},get clock(){return m.clock},get cascade(){return m.cascade},get waveStrength(){return m.waveStrength},get open(){return m.act==="open"||m.act==="revealing"},get busy(){return m.act==="igniting"||m.act==="closing"},trigger:S,close:R,update:_,forceClosed:E,timeline:f,magic:s}}const sM=`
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
`,rM=`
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
`,aM=`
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
`,oM=`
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
`,Ch=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ph=`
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
`,lM=`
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
`,cM=`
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
`,hM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,uM=`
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
`;function dM(i,e){const t=Number(i)||2,n=t>=3,s=t===2,r=n?.48:s?.72:1;return{level:t,low:n,chargeCount:Math.round((e?90:150)*r),burstCount:Math.round((e?170:300)*r),trailCount:Math.round((e?100:180)*r),flowCount:Math.round((e?130:260)*r),ribbonCount:n?2:3,ribbonSegments:n?64:s?96:132,ribbonRadial:n?4:6,rings:n?2:4,rays:n?4:7,afterglow:Math.round((e?60:110)*r)}}function fM(i,{topY:e,height:t}){const n=[];for(let r=0;r<=46;r+=1){const a=r/46,o=1-a,c=e-a*(t+.08),l=Pt(o)*1.08+.72+.08*Math.sin(a*Math.PI*5+i),h=i+a*Math.PI*4.55;n.push(new T(Math.cos(h)*l,c,Math.sin(h)*l))}return new js(n,!1,"centripetal",.5)}function pM({topY:i,baseY:e,height:t,quality:n=2,touch:s=!1}={}){const r=dM(n,s),a=new It;a.name="magic-flow-v7",a.visible=!1;const o=Ft(71211),c=Bn(128),l=Nu(256),h=new dt,u=new Float32Array(r.chargeCount*3),d=new Float32Array(r.chargeCount),f=new Float32Array(r.chargeCount);for(let Z=0;Z<r.chargeCount;Z+=1){const fe=o.range(0,Math.PI*2),$=o.range(.55,2.8),ve=o.range(.2,2.8);u[Z*3]=Math.cos(fe)*$,u[Z*3+1]=i-.4+ve,u[Z*3+2]=Math.sin(fe)*$,d[Z]=o.range(.045,.13),f[Z]=o.next()}h.setAttribute("position",new it(u,3)),h.setAttribute("aStart",new it(u,3)),h.setAttribute("aSize",new it(d,1)),h.setAttribute("aSeed",new it(f,1));const m=new Tt({uniforms:{uCharge:{value:0},uOpacity:{value:0},uScale:{value:900},uTopY:{value:i}},vertexShader:sM,fragmentShader:rM,transparent:!0,depthWrite:!1,blending:Et}),v=new Un(h,m);v.frustumCulled=!1,a.add(v);const p=new dt,g=new Float32Array(r.burstCount*3),x=new Float32Array(r.burstCount*3),b=new Float32Array(r.burstCount),S=new Float32Array(r.burstCount),R=new Float32Array(r.burstCount),E=new Float32Array(r.burstCount);for(let Z=0;Z<r.burstCount;Z+=1){const fe=o.range(0,Math.PI*2),$=o.range(-.55,1),ve=Math.hypot(1,$);x[Z*3]=Math.cos(fe)*(1-Math.abs($)*.36)/ve,x[Z*3+1]=($*.8+.18)/ve,x[Z*3+2]=Math.sin(fe)*(1-Math.abs($)*.36)/ve,b[Z]=o.range(.38,1.5),S[Z]=o.next()*.2,R[Z]=o.range(.045,.12),E[Z]=o.next()}p.setAttribute("position",new it(g,3)),p.setAttribute("aDir",new it(x,3)),p.setAttribute("aSpeed",new it(b,1)),p.setAttribute("aDelay",new it(S,1)),p.setAttribute("aSize",new it(R,1)),p.setAttribute("aSeed",new it(E,1));const _=new Tt({uniforms:{uProgress:{value:0},uScale:{value:900},uOrigin:{value:new T(0,i,0)}},vertexShader:aM,fragmentShader:oM,transparent:!0,depthWrite:!1,blending:Et}),y=new Un(p,_);y.frustumCulled=!1,a.add(y);const N=[];for(let Z=0;Z<r.rays;Z+=1){const fe=new Sn({map:l,color:Z%3===0?"#ffe4af":"#ffc979",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Et}),$=new Tn(fe);$.position.set(0,i,0),$.scale.setScalar(4.2),a.add($),N.push({sprite:$,material:fe,angle:Z/r.rays*Math.PI*2+o.range(-.2,.2),speed:o.range(.7,1.25),size:o.range(2.8,5.4)})}const L=new Ct(1,1),I=[];for(let Z=0;Z<r.rings;Z+=1){const fe=new Tt({uniforms:{uOpacity:{value:0},uColor:{value:new _e(Z%2===0?"#ffd38c":"#fff0cd")}},vertexShader:hM,fragmentShader:uM,transparent:!0,depthWrite:!1,depthTest:!1,side:mt,blending:Et}),$=new Re(L,fe);Z%2===0?$.rotation.x=-Math.PI/2:$.rotation.set(0,0,Z/r.rings*Math.PI+.2),$.position.y=i-.15-Z*.36,$.visible=!1,$.renderOrder=5,a.add($),I.push({mesh:$,material:fe,delay:Z*.11,span:Z<2?1:1.35})}const O=[],Y=[],C=[],B=[],D=[],U=Math.max(1,Math.round(r.flowCount/r.ribbonCount));for(let Z=0;Z<r.ribbonCount;Z+=1){const fe=fM(Z*(Math.PI*2/r.ribbonCount)+.36,{topY:i,height:t}),$=new xs(fe,r.ribbonSegments,(r.low?.058:.075)+Z%2*.011,r.ribbonRadial,!1),ve=new Tt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Ch,fragmentShader:Ph,transparent:!0,depthWrite:!1,blending:yi,side:mt}),Ce=new Re($,ve);if(Ce.renderOrder=3,a.add(Ce),O.push({mesh:Ce,material:ve,curve:fe,offset:Z*.16}),!r.low&&r.level===0){const Ue=new xs(fe,Math.max(28,Math.round(r.ribbonSegments*.6)),.12,4,!1),Ge=new Tt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Ch,fragmentShader:Ph,transparent:!0,depthWrite:!1,blending:Et,side:mt}),ze=new Re(Ue,Ge);ze.renderOrder=2,a.add(ze),Y.push({mesh:ze,material:Ge,offset:Z*.16})}for(let Ue=0;Ue<U;Ue+=1){const Ge=(Ue+o.range(.15,.85))/U,ze=fe.getPointAt(Be(Ge,0,1));C.push(ze.x+o.range(-.12,.12),ze.y,ze.z+o.range(-.12,.12)),B.push(Ge),D.push(o.next())}}const H=new dt,w=new Float32Array(C),z=new Float32Array(B),k=new Float32Array(D),K=new Float32Array(B.length);for(let Z=0;Z<K.length;Z+=1)K[Z]=o.range(.035,.095);H.setAttribute("position",new it(w,3)),H.setAttribute("aT",new it(z,1)),H.setAttribute("aSeed",new it(k,1)),H.setAttribute("aSize",new it(K,1));const oe=new Tt({uniforms:{uProgress:{value:0},uTime:{value:0},uScale:{value:900},uOpacity:{value:0}},vertexShader:lM,fragmentShader:cM,transparent:!0,depthWrite:!1,blending:Et}),W=new Un(H,oe);W.frustumCulled=!1,a.add(W);const ae=new dt,le=new Float32Array(r.afterglow*3),Me=new Float32Array(r.afterglow),me=new Float32Array(r.afterglow);for(let Z=0;Z<r.afterglow;Z+=1){const fe=o.next(),$=o.range(0,Math.PI*2),ve=Pt(fe)+o.range(.2,1.3);le[Z*3]=Math.cos($)*ve,le[Z*3+1]=e+fe*t+o.range(-.2,.3),le[Z*3+2]=Math.sin($)*ve,Me[Z]=o.next(),me[Z]=o.range(.03,.075)}ae.setAttribute("position",new it(le,3)),ae.setAttribute("aSeed",new it(Me,1)),ae.setAttribute("aSize",new it(me,1));const ge=new Tt({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:900}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Et}),Oe=new Un(ae,ge);Oe.frustumCulled=!1,a.add(Oe);const Ae=new an("#ffc77a",0,9.5,2);Ae.position.set(0,i-.25,1.1),a.add(Ae);let Ie=!1,Ee=0;const ne=6.9,pe={charge:0,burst:0,flow:0,afterglow:0};return{group:a,duration:ne,preset:r,get active(){return Ie},get clock(){return Ee},trigger(){Ie=!0,Ee=0,a.visible=!0,m.uniforms.uCharge.value=0,m.uniforms.uOpacity.value=0,_.uniforms.uProgress.value=0,oe.uniforms.uProgress.value=0,oe.uniforms.uOpacity.value=0,I.forEach(Z=>{Z.mesh.visible=!0,Z.mesh.scale.setScalar(.2)}),N.forEach(Z=>{Z.sprite.visible=!0,Z.material.opacity=0}),Ae.intensity=0},stop(){Ie=!1,Ee=0,a.visible=!1,I.forEach(Z=>{Z.mesh.visible=!1}),N.forEach(Z=>{Z.sprite.visible=!1})},update(Z,fe,$){if(!Ie)return;Ee+=Z;const ve=Be(Ee/.62,0,1),Ce=1-Be((Ee-.54)/.22,0,1),Ue=Be((Ee-.55)/1.12,0,1),Ge=Be((Ee-1.28)/2.08,0,1),ze=Be((Ee-4.7)/1.4,0,1);pe.charge=ve,pe.burst=Ue,pe.flow=Ge,pe.afterglow=ze,m.uniforms.uCharge.value=ve,m.uniforms.uOpacity.value=Ce*.8*(r.low?.8:1),m.uniforms.uScale.value=$,_.uniforms.uProgress.value=Ue,_.uniforms.uScale.value=$,Ae.intensity=Ue>0?(1-Math.min(1,Math.max(0,(Ee-.55-.9)/.8)))*(r.low?3.4:7.2):0,N.forEach((Xe,$e)=>{const je=Be((Ee-.56-$e*.025)/.75,0,1),Se=1-Be((Ee-1)/.7,0,1);Xe.material.opacity=je*Se*(r.low?.22:.35),Xe.material.rotation=Xe.angle+je*.6,Xe.sprite.scale.setScalar(Xe.size*(.48+je*1.25))}),I.forEach((Xe,$e)=>{const je=Be((Ee-.58-Xe.delay)/Xe.span,0,1);Xe.material.uniforms.uOpacity.value=je>0&&je<1?Math.sin(Math.PI*je)*(r.low?.12:.16):0;const Se=.2+je*(r.low?.9:1);Xe.mesh.scale.setScalar(Se),je>=1&&(Xe.mesh.visible=!1)});const V=mM((Ee-1.22)/.4)*(1-Be((Ee-4.55)/1.55,0,1));O.forEach(Xe=>{const $e=Be(Ge-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=$e,Xe.material.uniforms.uTime.value=fe,Xe.material.uniforms.uOpacity.value=V*(r.low?.55:.58),Xe.mesh.visible=$e>.001&&V>.01}),Y.forEach(Xe=>{const $e=Be(Ge-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=$e,Xe.material.uniforms.uTime.value=fe,Xe.material.uniforms.uOpacity.value=V*.05,Xe.mesh.visible=$e>.001&&V>.01}),oe.uniforms.uProgress.value=Ge,oe.uniforms.uTime.value=fe,oe.uniforms.uScale.value=$,oe.uniforms.uOpacity.value=V*(r.low?.7:1),ge.uniforms.uTime.value=fe,ge.uniforms.uScale.value=$,ge.uniforms.uOpacity.value=ze*(.28+.28*Math.sin(fe*.5)),Oe.visible=ze>.01,Ee>ne&&(Ie=!1,a.visible=!1,I.forEach(Xe=>{Xe.mesh.visible=!1}),N.forEach(Xe=>{Xe.sprite.visible=!1}))},debug(){return{active:Ie,clock:Number(Ee.toFixed(2)),...pe,ribbons:O.length,burst:r.burstCount,charge:r.chargeCount,quality:r.level}},dispose(){h.dispose(),m.dispose(),p.dispose(),_.dispose(),L.dispose(),I.forEach(Z=>Z.material.dispose()),N.forEach(Z=>Z.material.dispose()),O.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),Y.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),H.dispose(),oe.dispose(),ae.dispose(),ge.dispose(),c.dispose(),l.dispose()}}}function mM(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}class Lh{constructor(){this.el={loading:document.getElementById("loading"),loadingBar:document.getElementById("loading-bar"),loadingTrack:document.querySelector(".loading-track"),loadingDetail:document.getElementById("loading-detail"),masthead:document.getElementById("masthead"),eyebrow:document.getElementById("masthead-eyebrow"),title:document.getElementById("masthead-title"),lede:document.getElementById("masthead-lede"),hint:document.getElementById("hint"),caption:document.getElementById("caption"),capIndex:document.getElementById("cap-index"),capTitle:document.getElementById("cap-title"),capDate:document.getElementById("cap-date"),capNote:document.getElementById("cap-note"),capClose:document.getElementById("cap-close"),egg:document.getElementById("egg"),eggClose:document.getElementById("egg-close"),eggLines:Array.from(document.querySelectorAll(".egg-line")),eggSign:document.querySelector(".egg-sign"),letterOpen:document.getElementById("letter-open"),sound:document.getElementById("sound"),soundLabel:document.querySelector(".sound-label"),soundCue:document.getElementById("sound-cue"),volume:document.getElementById("volume"),toast:document.getElementById("toast"),fallback:document.getElementById("fallback"),starKey:document.getElementById("star-key"),a11y:document.getElementById("a11y-photos"),foot:document.getElementById("foot"),footMark:document.getElementById("foot-mark")},this.toastTimer=0,this.abort=new AbortController,this.lastFocus=null,this.el.caption.inert=!0,this.el.egg.inert=!0,this.applyContent(ft)}applyContent(e){document.title=`${e.title} · Evergreen Nocturne`,this.el.eyebrow.textContent=e.eyebrow,this.el.title.textContent=e.title,this.el.lede.textContent=e.subtitle,this.el.footMark.textContent=e.footer,this.el.letterOpen.textContent=e.letter?.hint||"还有一封信",this.el.letterOpen.hidden=!e.letter?.enabled,this.el.hint.textContent=e.star?.hint||"点亮树顶的星"}bind({onClosePhoto:e,onCloseEgg:t,onToggleSound:n,onVolume:s,onStarKey:r,onOpenLetter:a}){const o=this.abort.signal;this.el.capClose.addEventListener("click",()=>e?.(),{signal:o}),this.el.eggClose.addEventListener("click",()=>t?.(),{signal:o}),this.el.sound.addEventListener("click",()=>n?.(),{signal:o}),this.el.soundCue.addEventListener("click",()=>n?.(),{signal:o}),this.el.volume.addEventListener("input",c=>s?.(Number(c.target.value)),{signal:o}),this.el.starKey.addEventListener("click",()=>r?.(),{signal:o}),this.el.letterOpen.addEventListener("click",()=>a?.(),{signal:o})}setLoading(e){const t=Math.round(e*100);this.el.loadingBar.style.width=`${t}%`,this.el.loadingTrack?.classList.toggle("is-busy",e>.58&&e<1)}setLoadingDetail(e){this.el.loadingDetail&&(this.el.loadingDetail.textContent=e||"")}finishLoading(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showRecovering(){document.body.classList.add("is-booting"),this.el.loading.classList.remove("is-done"),this.setLoading(.34),this.setLoadingDetail("画面暂时中断，正在恢复这一夜的光")}hideRecovering(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showFallback(){this.el.fallback.hidden=!1}showCompatibilityPrompt(e="",t=null){if(document.getElementById("compat-prompt"))return;const n=document.createElement("aside");n.id="compat-prompt",n.className="compat-prompt",n.setAttribute("role","status"),n.innerHTML=`
      <p class="compat-kicker">为了让这封信完整抵达</p>
      <p class="compat-copy">${e?`${String(e)}。`:""}当前 3D 场景对这台手机负担较重，可以换成同样完整的轻量礼物。</p>
      <div class="compat-actions">
        <button type="button" data-compat-accept>打开轻量版</button>
        <button type="button" data-compat-dismiss>继续看 3D</button>
      </div>
    `,(document.getElementById("stage")||document.body).appendChild(n),n.querySelector("[data-compat-accept]")?.addEventListener("click",()=>{n.remove(),t?.()}),n.querySelector("[data-compat-dismiss]")?.addEventListener("click",()=>n.remove())}showStaticCard({onStar:e,onPhoto:t,onOpenLetter:n,onToggleSound:s}={}){const r=ft.letter||{},a=ft.blessing||"愿这一夜的光，留到很远的以后。",c=window.__EVERGREEN_STATIC_SCENE__||"./fallback-scene.webp",l=!!window.__EVERGREEN_STANDALONE__;this.el.fallback.hidden=!1,this.el.fallback.classList.add("is-card"),this.el.fallback.innerHTML=`
      <img class="static-scene" src="${c}" alt="雪夜里的常青圣诞树" />
      <div class="static-snow" aria-hidden="true"></div>
      <div class="static-veil" aria-hidden="true"></div>
      <div class="static-content">
        <p class="eyebrow">${ft.eyebrow||"EVERGREEN · NOCTURNE"}</p>
        <h1>${ft.title||"长夜常青"}</h1>
        <p class="static-lede">${ft.subtitle||"一棵属于你的圣诞树"}</p>
        <p class="static-blessing">${a}</p>
        <button class="static-star" id="static-star" type="button" aria-label="点亮树顶的星">
          <span aria-hidden="true">✦</span>
          <b>点亮树顶的星</b>
        </button>
        <p class="static-hint" id="static-hint">轻触星星，让这个圣诞夜亮起来</p>
        <div class="static-actions">
          <button id="static-album" type="button" hidden>打开回忆相册</button>
          ${r.enabled?'<button id="static-letter" type="button" hidden>还有一封信</button>':""}
          <button id="static-sound" type="button">开启声音</button>
        </div>
        <p class="static-foot">MERRY CHRISTMAS &middot; ${ft.year||"2026"}</p>
        <p class="static-links">
          ${l?'<span class="static-standalone-note">离线单文件 · 相册与信已内置</span><span aria-hidden="true">·</span>':'<a href="./lite.html">轻量版礼物</a><span aria-hidden="true">·</span>'}
          <a href="?diag=1">查看诊断</a>
        </p>
      </div>
    `,document.getElementById("static-star")?.addEventListener("click",()=>e?.()),document.getElementById("static-album")?.addEventListener("click",()=>t?.(0)),document.getElementById("static-letter")?.addEventListener("click",()=>n?.()),document.getElementById("static-sound")?.addEventListener("click",()=>s?.())}playStaticMagic(){const e=this.el.fallback;if(!e)return;e.classList.remove("is-magic"),e.offsetWidth,e.classList.add("is-magic");const t=document.getElementById("static-hint");t&&(t.textContent="金色星尘正沿着树冠落下来"),clearTimeout(this.staticRevealTimer),this.staticRevealTimer=setTimeout(()=>{const n=document.getElementById("static-album"),s=document.getElementById("static-letter");n&&(n.hidden=!1),s&&(s.hidden=!1),t&&(t.textContent="轻触照片，慢慢看这一晚的回忆")},1150),clearTimeout(this.staticMagicTimer),this.staticMagicTimer=setTimeout(()=>{e.classList.remove("is-magic")},5200)}setSoundState(e){const t=!!e?.playing,n=!!e?.loading,s=!!e?.error&&!t&&!n,r=t?"音乐开启":n?"正在开启":s?"音乐加载失败 · 重试":"开启声音";this.el.sound.setAttribute("aria-pressed",String(t)),this.el.sound.classList.toggle("is-on",t),this.el.sound.classList.toggle("is-loading",n),this.el.sound.classList.toggle("is-error",s),this.el.soundLabel.textContent=r;const a=!!(e?.enabled&&!t&&!n&&!s&&(e?.blocked||!e?.unlocked));this.el.soundCue.hidden=!a,a&&(this.el.soundCue.lastElementChild.textContent="开启声音，聆听这个圣诞夜");const o=document.getElementById("static-sound");if(o&&(o.textContent=s?"音乐加载失败 · 重试":r,o.setAttribute("aria-pressed",String(t)),o.classList.toggle("is-error",s)),e&&Number.isFinite(e.volume)){const c=String(Math.round(e.volume*100)/100);this.el.volume.value!==c&&(this.el.volume.value=c)}}setHint(e){this.el.hint.textContent=e}hideMasthead(){this.el.masthead.style.opacity="0",this.el.masthead.style.transform="translateY(-8px)"}openCaption(e,t){const n=this.el;this.lastFocus=document.activeElement,n.caption.inert=!1,n.capIndex.textContent=sx(e.index,t),n.capTitle.textContent=e.title,n.capDate.textContent=e.date||"",n.capNote.textContent=e.note||"",n.capDate.style.display=e.date?"":"none",n.capNote.style.display=e.note?"":"none",n.caption.classList.add("is-open"),n.caption.setAttribute("aria-hidden","false"),n.capClose.focus({preventScroll:!0})}closeCaption(){this.el.caption.classList.remove("is-open"),this.el.caption.setAttribute("aria-hidden","true"),this.el.caption.inert=!0,this.restoreFocus()}openEgg(e){const t=this.el;this.lastFocus=document.activeElement,t.egg.inert=!1;const n=t.eggLines;n[0]&&(n[0].textContent=e.lines?.[0]||""),n[1]&&(n[1].textContent=e.lines?.[1]||""),t.eggSign&&(t.eggSign.textContent=e.signature||""),t.letterOpen.hidden=!ft.letter?.enabled,t.egg.classList.add("is-open"),t.egg.setAttribute("aria-hidden","false"),t.eggClose.focus({preventScroll:!0})}closeEgg(){this.el.egg.classList.remove("is-open"),this.el.egg.setAttribute("aria-hidden","true"),this.el.egg.inert=!0,this.el.letterOpen.hidden=!0,this.restoreFocus()}restoreFocus(){const e=this.lastFocus;this.lastFocus=null,e&&e.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}toast(e,t=2600){const n=this.el.toast;n.textContent=e,n.classList.add("is-open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("is-open"),t)}buildA11y(e,t){const n=this.el.a11y;n.innerHTML="",e.forEach((s,r)=>{const a=document.createElement("button");a.type="button",a.textContent=`打开照片 ${r+1}：${s.title}`,a.addEventListener("click",()=>t(r)),n.appendChild(a)})}setStarKeyVisible(e){this.el.starKey.style.display=e?"":"none"}setFocusModeUI(e){this.el.masthead.style.opacity=e?"0":"",this.el.masthead.style.transform=e?"translateY(-8px)":"",this.el.foot.style.opacity=e?"0":"",this.el.hint.style.opacity=e?"0":"",this.el.starKey.style.display=e?"none":"";const t=this.el.egg.classList.contains("is-open");this.el.egg.style.opacity=e?"0":"",this.el.egg.style.pointerEvents=e?"none":"",this.el.egg.inert=e?!0:!t}destroy(){this.abort.abort(),clearTimeout(this.toastTimer),clearTimeout(this.staticMagicTimer),clearTimeout(this.staticRevealTimer),this.el.a11y.innerHTML=""}}class Ih{constructor({music:e=null}={}){this.music=e,this.context=null,this.master=null,this.enabled=!1}attach(e){this.music=e}ensure(){if(this.music){const e=this.music.ensureContext();return e?(this.context=e,this.master=this.music.sfxBus,e):null}if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.35,this.master.connect(this.context.destination)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}setEnabled(e){this.enabled=e}bell(e,t=0,n=.5,s=1.4){const r=this.context;if(!r||!this.master)return;const a=r.currentTime+t,o=r.createOscillator(),c=r.createOscillator(),l=r.createGain(),h=r.createBiquadFilter();o.type="sine",o.frequency.value=e,c.type="sine",c.frequency.value=e*.5,h.type="lowpass",h.frequency.value=e*3.2,h.Q.value=.7,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.04),l.gain.exponentialRampToValueAtTime(1e-4,a+s),o.connect(h),c.connect(h),h.connect(l),l.connect(this.master),o.start(a),c.start(a),o.stop(a+s+.05),c.stop(a+s+.05)}star(){if(!this.enabled||!this.ensure())return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.bell(n,s*.16,.35-s*.05,1.6)),this.bell(1318.5,.72,.18,2.2)}charge(){!this.enabled||!this.ensure()||[1567.98,1975.53,2349.32].forEach((t,n)=>{this.bell(t,n*.09,.07-n*.015,.8)})}magicBurst(){!this.enabled||!this.ensure()||[523.25,659.25,987.77,1318.5].forEach((t,n)=>{this.bell(t,n*.055,.2-n*.025,1.5)})}magicFlow(){!this.enabled||!this.ensure()||[1046.5,880,783.99,659.25,523.25].forEach((t,n)=>{this.bell(t,n*.19,.12,1.2)})}photoReveal(){!this.enabled||!this.ensure()||(this.bell(783.99,0,.11,1),this.bell(1174.66,.08,.08,1.1))}finale(){!this.enabled||!this.ensure()||[392,523.25,659.25,783.99].forEach((t,n)=>{this.bell(t,n*.12,.11-n*.018,2)})}photo(){!this.enabled||!this.ensure()||this.bell(880,0,.16,.9)}click(){!this.enabled||!this.ensure()||this.bell(660,0,.08,.5)}dispose(){this.enabled=!1,!this.music&&this.context&&this.context.close?.().catch(()=>{}),this.context=null,this.master=null}}const gM="拖动旋转 · 点亮树顶的星";function vM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))}catch{return!1}}function xM(i){try{const e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)}catch{return!1}}class _M{constructor(){this.stage=document.getElementById("stage"),this.canvas=document.getElementById("scene"),this.params=new URLSearchParams(window.location.search);const e=(()=>{try{return localStorage.getItem("evergreen-quality")}catch{return null}})();if(this.forcedQuality=this.params.get("quality")||(e==="high"||e==="low"?e:null),this.forceFallback=this.params.get("fallback")==="1",this.treeScheme=this.params.get("tree")==="card"?"card":this.params.get("tree")==="needle"?"needle":this.params.get("tree")==="v4"?"v4":"v5",this.haloMode=this.params.get("ring")==="1",this.errors=[],this.health=new yx,this.fallbackMode=!1,this.photoLoaded=0,this.ready=!1,this.focusIndex=-1,this.timeScale=1,this.elapsed=0,this.realElapsed=0,this.fps=60,this.lastRawDelta=0,this.lastSimDelta=0,this.frameCount=0,this.visibleSince=performance.now(),this.idleTime=0,this.resizePending=!0,this.hoverDirty=!1,this.pointerInside=!1,this.lastPointer={x:0,y:0},this.destroyed=!1,this.contextLost=!1,this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raycaster=new op,this.ndc=new de,this.tmpVec=new T,this.tmpVecB=new T,this.abort=new AbortController,this.onWindowError=t=>{const n=String(t.message||t.error||"unknown error");this.errors.push(n),this.health.record("window-error",{message:n.slice(0,400)})},!vM()||this.forceFallback){this.startFallback().catch(t=>{console.error("[evergreen] static fallback failed",t),this.errors.push(String(t?.message||t)),this.ui?.showFallback?.(),this.ui?.finishLoading?.()});return}try{this.init().catch(t=>{console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)})}catch(t){console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)}}get mode(){return this.fallbackMode?"fallback":this.ready?this.focusIndex>=0?"focus":this.egg&&this.egg.act!=="sealed"?"egg":"idle":this.bootMode||"boot"}get act(){return this.egg?.act??"boot"}async startFallback(e){if(this.fallbackMode){e&&console.error("[evergreen]",e);return}this.fallbackMode=!0,this.bootMode="fallback",this.bootToken=(this.bootToken||0)+1,this.ready=!1,this.stopLoop(),this.health.record("static-fallback",{error:String(e?.message||e||"WebGL unavailable")}),e&&console.warn("[evergreen]",e),this.ui=this.ui||new Lh,this.ui.setLoading(.12),this.ui.setLoadingDetail("正在准备一张可以打开的圣诞贺卡"),this.viewer=this.viewer||new Ql({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=this.letter||new jl({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music||(this.music=new ec({enabled:!!ft.options.sound,volume:ft.options.musicVolume??1,onState:t=>this.ui.setSoundState(t)})),this.chimes=this.chimes||new Ih({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state);try{this.photos=await tc({deferAspect:!0,onProgress:t=>this.ui.setLoading(.18+t*.68)})}catch(t){this.errors.push(`fallback photos: ${t}`),this.photos=Vu()}this.egg={act:"open",open:!0,busy:!1,update(){},trigger(){return!1},close(){return!1}},this.ui.showStaticCard({onStar:()=>this.staticMagic(),onPhoto:t=>this.showStaticPhoto(t),onOpenLetter:()=>this.openLetter(),onToggleSound:()=>this.toggleSound()}),this.ui.setSoundState(this.music.state),this.ui.setLoading(1),this.ui.setLoadingDetail(""),this.ui.finishLoading(),this.ready=!0,this.music.tryAutoplay().catch(()=>{}),this.exposeApi()}staticMagic(){this.ui?.playStaticMagic?.(),this.chimes?.star?.(),this.music?.setScene("open",{fade:2.2})}showStaticPhoto(e){this.photos?.length&&(this.focusIndex=Math.max(0,Math.min(this.photos.length-1,Number(e)||0)),this.viewer?.show(this.focusIndex,this.photos),this.chimes?.photo?.(),this.stage?.classList.add("is-focus"))}showFallback(e){if(this.fallbackMode){this.ui?.toast?.("贺卡模式已经打开",1800);return}this.startFallback(e)}offerLite(e=""){if(!this.liteOffered){if(this.liteOffered=!0,window.__EVERGREEN_STANDALONE__){this.health.record("compatibility-suggested",{reason:e,standalone:!0});return}this.health.record("compatibility-suggested",{reason:e}),this.ui?.showCompatibilityPrompt?.(e,()=>this.switchToLite(e))}}switchToLite(e=""){if(window.__EVERGREEN_STANDALONE__){this.ui?.toast?.("当前是离线单文件，轻量贺卡已内置",2200);return}try{sessionStorage.setItem("evergreen-lite-handoff",JSON.stringify({reason:e,at:Date.now(),track:this.music?.state?.currentTrack||this.music?.state?.desiredTrack||"christmas",unlocked:!!this.music?.state?.unlocked,eggOpen:this.egg?.act==="open"||this.egg?.act==="revealing",photoIndex:Number.isInteger(this.focusIndex)?this.focusIndex:-1,photoOpen:!!this.viewer?.open,letterStage:this.letter?.stage||"closed",letterScroll:this.letter?.el?.paper?.scrollTop||0,quality:this.quality?.level||3}))}catch{}const t=new URL("./lite.html",window.location.href);t.searchParams.set("from","auto"),window.location.href=t.href}async init(){this.bootPhases={};const e=r=>{this.bootPhases[r]=Math.round(performance.now())};this._mark=e,e("start"),this.ui=new Lh,this.boot=new Sx({ui:this.ui,health:this.health,marks:e}),this.boot.set(.04,"正在准备第一束灯光"),this.mobile=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.adaptive=this.params.get("adaptive")!=="0",this.dprCap=this.mobile?ft.performance.maxPixelRatioMobile:ft.performance.maxPixelRatioDesktop,this.initialLevel=Iu({mobile:this.mobile,forced:this.forcedQuality}),this.viewer=new Ql({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new jl({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music=new ec({enabled:!!ft.options.sound,volume:ft.options.musicVolume??1,onState:r=>this.ui.setSoundState(r)}),this.chimes=new Ih({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state),this.photos=await tc({deferAspect:!0,onProgress:r=>this.boot.set(.05+r*.09,"正在整理回忆的照片")}),this.boot.set(.14,"正在搭建冬夜"),this.renderer=new tx({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=pt,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(new _e(ft.theme.ink),1);const t=Math.max(1,this.stage.clientWidth),n=Math.max(1,this.stage.clientHeight);this.renderer.setSize(t,n,!1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(r,a,o,c)=>{const l=r.getProgramInfoLog(a)||"",h=r.getShaderInfoLog(o)||"",u=r.getShaderInfoLog(c)||"";this.health.record("shader-error",{program:String(l).slice(0,500),vertex:String(h).slice(0,500),fragment:String(u).slice(0,500)}),this.errors.push(`shader: ${String(l||h||u).slice(0,240)}`)},this.assets=new Mx({renderer:this.renderer,health:this.health,retries:1,timeout:this.mobile?9e3:7e3}),e("renderer"),this.scene=new eu,this.scene.fog=new yl("#0a2024",.021),this.scene.background=new _e(ft.theme.ink),this.camera=new wn(38,t/n,.1,140),this.cameraRig=new rx(this.camera),this.cameraRig.setAspect(t/n),this.cameraRig.autoRotate=!!ft.options.autoRotate,this.cameraRig.autoSpeed=ft.options.idleSpeed??.035,e("preWorld"),this.post=new gx(this.renderer,this.scene,this.camera,{mobile:this.mobile,grain:this.params.get("grain")}),this.setupLights(),this.setupWorld(),e("world"),this.quality=new xx({renderer:this.renderer,post:this.post,forced:this.forcedQuality,onLevelChange:r=>{this.post.setQuality(r),this.stage.classList.toggle("is-direct",r>=3),this.applySnowDensity(r),this.applyNeedleDensity(r),this.resizePending=!0},onCompatibility:r=>this.offerLite(r)}),this.mobile=this.quality.mobile,this.quality.apply(),this.ui.bind({onClosePhoto:()=>this.closeFocus(),onCloseEgg:()=>this.exitEgg(),onToggleSound:()=>this.toggleSound(),onVolume:r=>this.music.setVolume(r),onStarKey:()=>this.illuminate(),onOpenLetter:()=>this.openLetter()}),this.bindSettings(),this.ui.setSoundState(this.music.state),this.ui.setStarKeyVisible(!1),e("quality"),this.egg=iM({star:this.star,ribbon:this.ribbon,tree:this.tree,decor:this.decor,magic:this.magic,cameraRig:this.cameraRig,ui:this.ui,chime:this.chimes,audio:this.music,reducedMotion:this.reduceMotion}),this.input=new ax(this.canvas,{onDrag:(r,a)=>{this.focusIndex<0&&this.cameraRig.drag(r,a)},onZoom:r=>{this.focusIndex<0&&this.cameraRig.zoomBy(r)},onTap:(r,a)=>this.handleTap(r,a),onPointerMove:(r,a,o,c,l)=>this.handlePointerMove(r,a,o,c,l),onPointerLeave:()=>this.handlePointerLeave(),onPointerUp:()=>{this.hoverDirty=!0}}),this.bindWindowEvents(),this.resize(),this.applySnowDensity(this.quality.level),this.applyNeedleDensity(this.quality.level),this.ui.buildA11y(this.photos,r=>this.focusPhoto(r)),this.cameraRig.update(.016,0);const s=this.compileBootShaders().finally(()=>{this.destroyed||(this.startLoop(),e("loop"))});this.clock=null,this.lastFrame=performance.now(),this.boot.set(.3,"正在准备灯光与树影"),this.finishBoot(s),e("finishBoot"),this.exposeApi()}setupLights(){this.hemi=new tp("#7fa8ad","#040d11",.78),this.scene.add(this.hemi),this.keyLight=new to("#c4d9de",1.35),this.keyLight.position.set(-5.5,10,7),this.scene.add(this.keyLight),this.treeGlow=new an("#ffb26e",7.2,13,2),this.treeGlow.position.set(0,3.9,4.8),this.scene.add(this.treeGlow),this.mobile||(this.treeTopGlow=new an("#ffc07a",4.6,8,2),this.treeTopGlow.position.set(-.4,6.5,4.2),this.scene.add(this.treeTopGlow),this.fillLight=new an("#ffd0a3",2.8,13,2),this.fillLight.position.set(3.6,2.2,6.2),this.scene.add(this.fillLight)),this.rimLight=new an("#70c9c3",5.6,16,2),this.rimLight.position.set(-5.5,4.2,-6),this.scene.add(this.rimLight),this.mobile||(this.baseGlow=new an("#ffc185",2.2,6.2,2),this.baseGlow.position.set(.9,2.35,4.2),this.scene.add(this.baseGlow),this.leftFill=new an("#b9dcd6",2.5,14,2),this.leftFill.position.set(-5.6,5.2,5.4),this.scene.add(this.leftFill)),this.moonLight=new to("#8fc6d2",.8),this.moonLight.position.set(-12,16,-18),this.scene.add(this.moonLight),this.snowRake=new to("#a9cdd5",.68),this.snowRake.position.set(-14,4,7),this.scene.add(this.snowRake)}setupWorld(){const e=this.initialLevel,t=e===3?.82:e===2?.92:1,n=this.mobile?54e3:9e4,s=Number(this.params.get("photos"));if(this.params.get("stress")==="1"&&s>this.photos.length&&s<=48){const c=this.photos.slice();this.photos=Array.from({length:s},(l,h)=>{const u=c[h%c.length];return{...u,id:`${u.id}-stress-${h+1}`,index:h,title:`${u.title} · ${String(h+1).padStart(2,"0")}`}})}this.tree=n_({scheme:this.treeScheme,density:t,needleCount:n,needleTiers:this.mobile?7:10,seed:20261225,assets:this.assets}),this.scene.add(this.tree.group),this.decor=d_(this.tree,{mobile:this.mobile}),this.scene.add(this.decor.group),this.params.get("bulblights")==="0"&&this.decor.setBulbLighting(!1),this.star=x_({touch:this.mobile}),this.scene.add(this.star.group);const r=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight);this.ribbon=A_(this.photos,{preset:tl(r,a),anisotropy:this.renderer.capabilities.getMaxAnisotropy(),onPhotoReady:()=>{this.photoLoaded+=1},onPhotoError:c=>{this.errors.push(`photo ${c+1} failed to decode`),this.health.record("photo-error",{index:c,source:"ribbon-thumb"})}}),this.scene.add(this.ribbon.group);const o=e===3?.55:e===2?.8:1;this.snow=P_(o),this.scene.add(this.snow.group),this.reduceMotion&&(this.cameraRig.autoRotate=!1,this.snow.setRate(.3)),this.sky=D_(),this.scene.add(this.sky.mesh),this.scene.add(this.sky.dots),this.ground=O_({mobile:this.mobile}),this.scene.add(this.ground.group),this.winter=V_({sampleHeight:this.ground.sampleHeight,low:this.initialLevel===3}),this.winter.setViewport(r,a),this.scene.add(this.winter.group),this.environmentV5=nM({sampleHeight:this.ground.sampleHeight,mobile:this.mobile,assets:this.assets}),this.scene.add(this.environmentV5.group),this.magic=pM({topY:Mt.baseY+Mt.height+.52,baseY:.55,height:Mt.height,quality:this.initialLevel,touch:this.mobile}),this.magic.group.visible=!1,this.scene.add(this.magic.group),this.softwareRenderer=xM(this.renderer),this.environment=this.softwareRenderer?wx():bx(this.renderer),this.decor.setEnvironment(this.environment.texture),this.ribbon.setEnvironment(this.environment.texture),this.star.material.envMap=this.environment.texture,this.star.material.needsUpdate=!0,this.haloMode&&this.ribbon.setHaloMode(!0)}applySnowDensity(e){this.snow&&this.snow.setDensity(e===3?.55:e===2?.8:1)}applyNeedleDensity(e){if(this.tree){if(this.tree.scheme==="v5"){this.tree.setNeedleRatio(e===3?.78:e===2?.9:1,e===3?.62:e===2?.84:1);return}if(this.tree.scheme==="v4"){this.tree.setNeedleRatio(e===3?.82:e===2?.92:1);return}this.tree.scheme==="needle"&&this.tree.setNeedleRatio(e===3?.48:e===2?.74:1)}}bindWindowEvents(){const e=this.abort.signal;this.onResize=()=>{this.resizePending=!0},window.addEventListener("resize",this.onResize,{signal:e}),window.visualViewport?.addEventListener("resize",this.onResize,{signal:e}),window.addEventListener("keydown",n=>{if(this.letter?.open){n.key==="Escape"&&this.closeLetter();return}if(this.viewer?.open){n.key==="Escape"?this.closeFocus():n.key==="ArrowLeft"?this.stepFocus(-1):n.key==="ArrowRight"&&this.stepFocus(1);return}n.key==="Escape"&&(this.focusIndex>=0?this.closeFocus():this.egg&&this.egg.act!=="sealed"&&this.exitEgg())},{signal:e});const t=()=>{this.music?.state.enabled&&!this.music.state.playing&&this.music.unlock().catch(()=>{})};window.addEventListener("pointerdown",t,{signal:e,once:!0}),window.addEventListener("keydown",t,{signal:e,once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.stopLoop(),this.music?.setHidden(!0)):this.contextLost||(this.lastFrame=performance.now(),this.startLoop(),this.music?.setHidden(!1))},{signal:e}),this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.health.record("context-lost",{}),this.stopLoop(),this.ui?.showRecovering?.(),this.ui.toast("画面暂时中断，正在等待图形上下文恢复…",4e3),this.errors.push("webgl context lost"),clearTimeout(this.recoveryTimer),this.recoveryTimer=setTimeout(()=>{this.contextLost&&!this.fallbackMode&&this.startFallback(new Error("WebGL context did not recover")).catch(()=>{})},3200)},{signal:e}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,clearTimeout(this.recoveryTimer),this.lastFrame=performance.now(),this.health.record("context-restored",{}),this.ui?.hideRecovering?.();const n=this.tree?.getTextureSnapshot?.()??[];for(const r of n)if(r.map&&this.renderer?.initTexture)try{this.renderer.initTexture(r.map)}catch{}(this.renderer.compileAsync?this.renderer.compileAsync(this.scene,this.camera).catch(()=>null):Promise.resolve(null)).finally(()=>{this.health.record("context-restore-render",{textures:n.length,treeReady:this.tree?.ready?"promise":"unknown"}),this.startLoop(),this.ui.toast("画面已恢复")})},{signal:e}),window.addEventListener("error",this.onWindowError,{signal:e}),window.addEventListener("unhandledrejection",n=>{this.errors.push(`promise: ${n.reason}`),this.health.record("unhandled-rejection",{reason:String(n.reason).slice(0,400)})},{signal:e})}resize(){if(!this.renderer)return;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);if(this.lastWidth=e,this.lastHeight=t,this.renderer.setPixelRatio(this.quality?this.quality.dpr:Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cameraRig.setAspect(e/t),this.post.setSize(e,t),this.ribbon){this.ribbon.setViewport(e,t);const n=tl(e,t);this.ribbon.state.preset!==n&&this.ribbon.relayout(n)}this.winter?.setViewport(e,t),xn.pixelRatio.value=this.renderer.getPixelRatio(),this.resizePending=!1}needsResize(){if(!this.renderer)return!1;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);return this.resizePending||e!==this.lastWidth||t!==this.lastHeight}startLoop(){if(this.rafId||this.destroyed)return;this.lastFrame=performance.now();const e=()=>{if(this.destroyed)return;this.rafId=requestAnimationFrame(e);const t=performance.now(),n=Math.max(0,(t-this.lastFrame)/1e3),s=Math.min(n,.05);this.lastFrame=t,this.lastRawDelta=n,this.lastSimDelta=s,this.frameCount+=1,n>.5&&this.health.record("long-frame",{ms:Math.round(n*1e3)});const r=document.visibilityState==="visible"&&n<1.5;r&&(this.realElapsed+=n,this.fps=this.fps*.9+1/Math.max(n,.001)*.1);const a=s*this.timeScale;r&&(this.elapsed+=a),xn.time.value=this.elapsed,this.renderTick(a,r?n:0)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0}viewScale(){const e=vn.degToRad(this.camera.fov);return this.renderer.domElement.height/(2*Math.tan(e/2))}renderTick(e,t){this.needsResize()&&this.resize(),this.stepWorld(e),this.hoverDirty&&this.focusIndex<0&&this.updateHover(),this.renderer.info.reset(),this.post.render(t),this.captureInfo(),this.ready&&this.adaptive&&this.timeScale>0&&this.quality.tick(t)}stepWorld(e){this.cameraRig.update(e,this.elapsed);const t=this.viewScale();if(this.egg.update(e,this.elapsed,t),this.camera.userData.viewScale=t,this.star.update(this.camera,this.elapsed,e),this.decor.update(this.camera,this.renderer.domElement.height,this.egg.open?.7:0),this.ribbon.update(e,this.elapsed,this.camera),this.snow.update(e,this.camera,this.renderer.domElement.height,1),this.winter.update(e,this.elapsed),this.environmentV5.update(this.elapsed,this.camera),this.focusIndex>=0&&this.ribbon?.group.visible){const n=this.photoScreenRect(this.focusIndex);n?this.post.setFocus(!0,n.cx,n.cy,n.hx,n.hy):this.post.setFocus(!1)}else this.post.setFocus(!1);this.post.updateFocus(e),document.body.dataset.act!==this.egg.act&&(document.body.dataset.act=this.egg.act)}advance(e){this.needsResize()&&this.resize();const t=Be(Number(e)||0,0,16),n=1/60;let s=0;for(;s<t;){const r=Math.min(n,t-s);this.elapsed+=r,xn.time.value=this.elapsed,this.realElapsed+=r,this.stepWorld(r),s+=r}this.renderer.info.reset(),this.post.render(n),this.captureInfo()}captureInfo(){const e=this.renderer.info;this.lastInfo={drawCalls:e.render.calls,triangles:e.render.triangles,points:e.render.points,lines:e.render.lines,programs:e.programs?.length??0,geometries:e.memory.geometries,textures:e.memory.textures}}handlePointerMove(e,t,n,s,r){this.pointerInside=!0,this.hoverDirty=!0,this.lastPointer.x=n,this.lastPointer.y=s,r==="mouse"&&this.cameraRig.setPointer(e,t)}handlePointerLeave(){this.pointerInside=!1,this.hoverDirty=!1,this.cameraRig.setPointer(0,0),this.ribbon.setHover(-1),this.star.setHovered(!1),this.canvas.classList.remove("is-pointing")}updateHover(){if(this.hoverDirty=!1,!this.pointerInside)return;const e=this.pick(this.lastPointer.x,this.lastPointer.y);this.star.setHovered(e?.type==="star"),e?.type==="photo"?(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(e.index)):(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(-1)),e||this.canvas.classList.remove("is-pointing")}pick(e,t){if(!this.ribbon||!this.star)return null;const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.scene.updateMatrixWorld(!0);const s=[...this.ribbon.items.filter(a=>a.reveal>.72).map(a=>a.hit),this.star.hit],r=this.raycaster.intersectObjects(s,!1);for(const a of r){const o=a.object;let c=o,l=!0;for(;c;){if(c.visible===!1){l=!1;break}c=c.parent}if(l){if(o===this.star.hit)return{type:"star"};if(typeof o.userData.index=="number")return{type:"photo",index:o.userData.index}}}return null}handleTap(e,t){if(!this.ready)return;const n=this.pick(e,t);if(n?.type==="star"){this.toggleStar();return}if(n?.type==="photo"){this.focusPhoto(n.index);return}this.focusIndex>=0&&this.closeFocus()}toggleStar(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}(this.egg.act==="open"||this.egg.act==="revealing")&&this.exitEgg()}}illuminate(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}this.egg.act==="sealed"&&(this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0)}}focusPhoto(e){if(!this.ready)return;if(this.fallbackMode){this.showStaticPhoto(e);return}const t=this.ribbon?.items[e];if(!t||!t.loaded||this.egg.act==="sealed")return;if(this.focusIndex>=0){this.focusIndex=e,this.viewer.show(e,this.photos),this.chimes.photo();return}const n=this.cameraRig.target.clone().sub(this.camera.position).normalize(),s=this.camera.position.clone().addScaledVector(n,.82);this.cameraRig.setOverride(s,this.cameraRig.target.clone()),this.focusIndex=e,this.ribbon.setFocus(e),this.ribbon.group.visible=!1,this.tree&&(this.tree.group.visible=!1),this.decor&&(this.decor.group.visible=!1),this.star&&(this.star.group.visible=!1),this.magic&&(this.magic.group.visible=!1),this.ui.setFocusModeUI(!0),this.stage.classList.add("is-focus"),this.viewer.show(e,this.photos),this.chimes.photo(),this.canvas.classList.remove("is-pointing"),this.ribbon.setHover(-1),this.post.setFocus(!1)}stepFocus(e){this.focusIndex<0||!this.viewer?.open||(e>0?this.viewer.next():this.viewer.prev(),this.focusIndex=this.viewer.currentIndex,this.chimes.photo())}closeFocus(){this.focusIndex<0&&!this.viewer?.open||(this.viewer?.close(),this.ribbon?.setFocus(-1),this.ribbon&&(this.ribbon.group.visible=!0),this.tree&&(this.tree.group.visible=!0),this.decor&&(this.decor.group.visible=!0),this.star&&(this.star.group.visible=!0),this.magic&&(this.magic.group.visible=!!(this.egg&&this.egg.act!=="sealed")),this.ui?.setFocusModeUI(!1),this.stage?.classList.remove("is-focus"),this.cameraRig?.clearOverride(),this.focusIndex=-1,this.idleTime=0,this.chimes?.click(),this.post?.setFocus(!1),!this.fallbackMode&&this.egg&&this.egg.act!=="sealed"&&(this.cameraRig.radiusGoal=Math.min(19.5,this.cameraRig.baseRadius*1.07),this.cameraRig.phiGoal=this.cameraRig.basePhi+.015))}bindSettings(){const e=document.getElementById("settings-toggle"),t=document.getElementById("settings-menu");if(!e||!t)return;const n=()=>{t.hidden=!0,e.setAttribute("aria-expanded","false")},s=()=>{for(const r of t.querySelectorAll("[data-quality]")){const a=Number(r.dataset.quality)==="high"?1:3;r.classList.toggle("is-active",this.quality?.level===a)}};e.addEventListener("click",r=>{r.stopPropagation();const a=t.hidden;t.hidden=!a,e.setAttribute("aria-expanded",String(a)),a&&s()},{signal:this.abort.signal}),t.addEventListener("click",r=>{const a=r.target.closest("[data-quality]");if(a){const o=a.dataset.quality==="high"?1:3;this.quality?.setUserLevel(o);try{localStorage.setItem("evergreen-quality",a.dataset.quality)}catch{}s(),this.chimes?.click(),this.ui?.toast?.(o===1?"已切换到高清模式":"已切换到流畅模式",1600),n();return}if(r.target.closest("[data-compat]")){const o=new URL(window.location.href);o.searchParams.set("fallback","1"),o.searchParams.delete("quality"),window.location.href=o.toString()}},{signal:this.abort.signal}),document.addEventListener("click",r=>{r.target.closest(".settings")||n()},{signal:this.abort.signal}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n()},{signal:this.abort.signal})}openLetter(){this.letter?.enabled&&(!this.fallbackMode&&this.egg?.act==="sealed"||((this.viewer?.open||this.focusIndex>=0)&&this.closeFocus(),this.quality?.setLocked(!0),this.stage?.classList.add("is-letter"),this.letter.show(),this.chimes?.click()))}closeLetter(){this.letter?.close(),this.quality?.setLocked(!1),this.stage?.classList.remove("is-letter"),this.chimes?.click()}getPhotoPose(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.photos[e],s=new T;t.group.getWorldDirection(s),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize();const r=t.group.getWorldPosition(new T),a=this.camera.position.clone().sub(r);return s.dot(a)<0&&s.negate(),{index:e,position:r,normal:s,title:n?.title||ft.defaultPhotoTitle,date:n?.date||"",note:n?.note||"",width:t.width,height:t.height}}exitEgg(){!this.egg||this.egg.act==="sealed"||(this.focusIndex>=0&&this.closeFocus(),this.egg.close(),this.idleTime=0,this.ribbon?.setHaloMode(!1))}async toggleSound(){if(this.music.state.playing){this.music.disable(),this.chimes.setEnabled(!1),this.ui.toast("声音已关闭",1600);return}this.chimes.setEnabled(!0),await this.music.enable()?(this.chimes.click(),this.ui.toast("声音已开启",1600)):this.music.state.error?this.ui.toast("音乐加载失败，请检查网络后再点一次重试",2800):this.ui.toast("浏览器还在等待一次点击，再试一次即可",2400)}photoScreenPosition(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return this.tmpVec.setFromMatrixPosition(t.group.matrixWorld),this.tmpVec.project(this.camera),{x:n.left+(this.tmpVec.x*.5+.5)*n.width,y:n.top+(-this.tmpVec.y*.5+.5)*n.height,visible:this.tmpVec.z<1&&t.group.visible&&t.group.scale.x>.1&&t.reveal>.72&&t.opacity>.2,reveal:t.reveal,opacity:t.opacity,width:t.width,height:t.height}}photoScreenRect(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();if(n.width<1||n.height<1)return null;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const s=t.width*.56,r=t.height*.6,a=[[-s,-r],[s,-r],[s,r],[-s,r]];let o=1/0,c=1/0,l=-1/0,h=-1/0;for(const[d,f]of a){this.tmpVec.set(d,f,.05).applyMatrix4(t.group.matrixWorld).project(this.camera);const m=this.tmpVec.x*.5+.5,v=-this.tmpVec.y*.5+.5;o=Math.min(o,m),l=Math.max(l,m),c=Math.min(c,v),h=Math.max(h,v)}const u=.025;return{cx:(o+l)*.5,cy:(c+h)*.5,hx:(l-o)*.5+u,hy:(h-c)*.5+u}}async finishBoot(e=Promise.resolve(null)){const t=(this.bootToken||0)+1;this.bootToken=t,this.boot.transition("CORE_ASSET_LOADING","正在展开树冠");const n=this.tree?.ready||this.tree?.texturePromise||Promise.resolve(!0),s=await this.boot.wait(n,{timeout:this.mobile?6500:6e3,fallback:!1,label:"正在展开树冠",weight:.34}),r=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("CORE_ASSET_LOADING","正在唤醒远处森林");const a=await this.boot.wait(this.environmentV5?.forestReady||Promise.resolve(!1),{timeout:this.mobile?4500:3500,fallback:!1,label:"正在唤醒远处森林",weight:.08}),o=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("SHADER_PREPARING","正在编译第一束灯光");const c=await this.boot.wait(e,{timeout:this.mobile?4200:6500,fallback:!1,label:"正在点亮灯饰",weight:.22}),l=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("RENDER_VALIDATING","正在检查树冠与森林");const h=await this.boot.wait(this.waitForFirstFrame(3500),{timeout:4200,fallback:!1,label:"正在调整最后一束光",weight:.12}),u=this.boot.lastWait;if(t!==this.bootToken)return;const d=this.validateBootRender({treeResult:s,treeWait:r,forestResult:a,forestWait:o,compileResult:c,compileWait:l,frameResult:h,frameWait:u});if(!d.ok){this.boot.transition("FAILED_RECOVERABLE",d.reason),this.health.record("boot-validation-failed",d),await this.startFallback(new Error(`首屏未通过渲染校验: ${d.reason}`));return}this.boot.transition(d.degraded?"READY_DEGRADED_3D":"READY_3D",d.reason),this.boot.finish("圣诞夜准备好了"),this.ready=!0,this.ui.finishLoading(),this.ui.setStarKeyVisible(!0),this.ui.setHint(ft.star?.hint||gM),this.ui.setFocusModeUI(!1),this.scheduleMagicPrecompile(),this.music.tryAutoplay().catch(()=>{}),this.ui.setSoundState(this.music.state),this.reduceMotion?(this.cameraRig.radius=this.cameraRig.baseRadius,this.cameraRig.phi=this.cameraRig.basePhi,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi):(this.cameraRig.radius=this.cameraRig.baseRadius*1.16,this.cameraRig.phi=1.41,this.cameraRig.theta=this.cameraRig.theta+.28,this.cameraRig.thetaGoal=this.cameraRig.theta-.28,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi)}validateBootRender({treeResult:e,treeWait:t,forestResult:n,forestWait:s,compileResult:r,compileWait:a,frameResult:o,frameWait:c}){const l=this.lastInfo||{},h=this.renderer?.getContext?.(),u=this.renderer?.domElement,d=[];this.tree?.group?.traverse?.(_=>{_.isMesh&&_.geometry&&d.push(_)});const f=!!(this.tree?.textureState?.a?.ready||this.tree?.textureState?.b?.ready||d.some(_=>_.material?.map?.image)),m=this.environmentV5?.getForestState?.()||[],v=m.some(_=>_.visible&&_.materialVisible&&_.texture),p=m.some(_=>/backdrop/.test(_.name)&&_.visible&&_.texture),g=!!o&&(l.drawCalls||0)>0&&(l.triangles||0)>2e3,x=!!(h?.isContextLost?.()||this.contextLost),b=!!(this.tree?.group?.visible&&d.length>0&&d.some(_=>_.visible)),S=[];(t?.timedOut||t?.rejected)&&!f&&S.push("树冠纹理超时且没有兜底"),a?.timedOut&&!g&&S.push("Shader 编译超时且没有可验证首帧"),(a?.rejected||r===!1)&&(g||S.push("Shader 编译失败且没有可验证首帧")),(c?.timedOut||!g)&&S.push("首帧没有可验证的绘制"),b||S.push("主树冠对象不可见"),f||S.push("树冠没有可用纹理"),x&&S.push("WebGL 上下文丢失"),(!u||u.width<2||u.height<2)&&S.push("画布尺寸无效"),v||p||S.push("森林与森林兜底都不可见");const E=!!(!e||t?.timedOut||s?.timedOut||!n||a?.timedOut||r===!1||!v);return{ok:S.length===0,degraded:E,reason:S.length?S.join("；"):E?"主场景已渲染，部分资源使用了兜底":"主树冠、森林与首帧均已验证",checks:{treeWait:t,compileWait:a,frameWait:c,hasFrame:g,drawCalls:l.drawCalls||0,triangles:l.triangles||0,treeVisible:b,treeHasTexture:f,forestVisible:v,backdrop:p,contextLost:x,canvas:u?[u.width,u.height]:null,bootHistory:this.boot.history.slice(-8)}}}waitForFirstFrame(e=3500){return new Promise(t=>{const n=performance.now(),s=()=>{if((this.lastInfo?.drawCalls||0)>0&&(this.lastInfo?.triangles||0)>0){this.health.record("first-frame",{drawCalls:this.lastInfo.drawCalls,triangles:this.lastInfo.triangles,textures:this.lastInfo.textures,programs:this.lastInfo.programs}),t(!0);return}if(performance.now()-n>e){this.health.record("first-frame-timeout",{timeout:e}),t(!1);return}requestAnimationFrame(s)};s()})}async compileBootShaders(){let e=!0;if(!this.renderer?.compileAsync)return!0;await Promise.race([Promise.resolve(this.tree?.ready).catch(()=>null),new Promise(a=>setTimeout(a,this.mobile?6e3:7e3))]);const t=[];for(const a of[this.ribbon?.group,this.magic?.group])a?.parent===this.scene&&(this.scene.remove(a),t.push(a));const n=this.renderer.getRenderTarget(),s=this.post?.composer?.renderTarget1??null;s&&this.renderer.setRenderTarget(s);const r=performance.now();try{if(this.params.get("shaderfail")==="1")throw new Error("injected shader compile failure");await this.renderer.compileAsync(this.scene,this.camera),this.health.record("shader-compiled",{group:"core-scene",ms:Math.round(performance.now()-r),programs:this.renderer.info.programs?.length??0}),await this.warmGroupTextures(this.scene,"core-scene")}catch(a){e=!1,this.health.record("shader-compile-error",{group:"core-scene",error:String(a?.message||a)})}finally{this.renderer.setRenderTarget(n);for(const a of t)this.scene.add(a)}return this.params.get("prof")==="1"&&(this.health.record("program-keys-boot",{keys:(this.renderer.info.programs??[]).map(a=>String(a.cacheKey))}),this._bootMaterialKeys=new Map,this.scene.traverse(a=>{const o=Array.isArray(a.material)?a.material:[a.material];for(const c of o){if(!c)continue;const l=this.renderer.properties.get(c).currentProgram;l&&this._bootMaterialKeys.set(c.uuid,{object:a.name||a.type,key:String(l.cacheKey),version:c.version,hasMap:!!c.map,type:c.type})}})),e}async warmGroupTextures(e,t=""){if(!this.renderer?.initTexture)return;const n=new Set,s=o=>{o?.isTexture&&o.image&&n.add(o)};if(e.traverse(o=>{const c=Array.isArray(o.material)?o.material:[o.material];for(const l of c)if(l){for(const h of["map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","bumpMap","aoMap","envMap","lightMap"])s(l[h]);if(l.uniforms)for(const h of Object.values(l.uniforms))h?.value?.isTexture&&s(h.value)}}),!n.size)return;const r=performance.now();let a=0;for(const o of n){try{this.renderer.initTexture(o)}catch{}a+=1,a%4===0&&await new Promise(c=>requestAnimationFrame(c))}this.health.record("textures-warmed",{group:t,count:n.size,ms:Math.round(performance.now()-r)})}scheduleMagicPrecompile(){if(!this.renderer?.compileAsync||!this.magic)return;const e=setTimeout(async()=>{if(this.disposed)return;if(this.ribbon?.group){const n=performance.now();try{await this.renderer.compileAsync(this.ribbon.group,this.camera,this.scene),await this.warmGroupTextures(this.ribbon.group,"ribbon-deferred"),this.health.record("ribbon-precompiled",{ms:Math.round(performance.now()-n),programs:this.renderer.info.programs?.length??0})}catch{this.health.record("ribbon-precompile-skipped",{ms:Math.round(performance.now()-n)})}}if(this.disposed||this.magic.active)return;this.magic.group.visible=!0;const t=performance.now();this.renderer.compileAsync(this.magic.group,this.camera,this.scene).then(()=>this.warmGroupTextures(this.magic.group,"magic-deferred")).catch(()=>null).finally(()=>{this.magic?.active||(this.magic.group.visible=!1),this.health.record("magic-precompiled",{ms:Math.round(performance.now()-t),programs:this.renderer.info.programs?.length??0})})},1600);this.timers?.add?.(e),this.magicPrecompileTimer=e}waitForPhotos(e=15e3){return new Promise(t=>{const n=performance.now(),s=()=>{const r=this.photos.length?this.photoLoaded/this.photos.length:1;if(this.ui.setLoading(.3+r*.62),this.photoLoaded>=this.photos.length||performance.now()-n>e){t();return}setTimeout(s,80)};s()})}stats(){const e=this.lastInfo||{};return{ready:this.ready,mode:this.mode,act:this.act,bootState:this.boot?.state||(this.fallbackMode?"READY_LITE":"BOOT"),bootHistory:this.boot?.history?.slice(-12)||[],fps:Number(this.fps.toFixed(1)),lastRawDelta:Number(this.lastRawDelta.toFixed(4)),lastSimDelta:Number(this.lastSimDelta.toFixed(4)),frameCount:this.frameCount,camera:this.camera?this.camera.position.toArray().map(t=>Number(t.toFixed(2))):null,drawCalls:e.drawCalls??0,triangles:e.triangles??0,points:e.points??0,lines:e.lines??0,geometries:e.geometries??0,textures:e.textures??0,programs:e.programs??0,lights:(()=>{let t=0,n=0;return this.scene?.traverse(s=>{s.isLight&&s.visible&&(t+=1,s.isPointLight&&(n+=1))}),{total:t,point:n}})(),dpr:this.renderer?.getPixelRatio()??0,size:[this.renderer?.domElement.width??0,this.renderer?.domElement.height??0],canvasCss:this.renderer?[this.renderer.domElement.clientWidth,this.renderer.domElement.clientHeight]:null,qualityInfo:this.quality?.snapshot?.()??null,forest:this.environmentV5?.getForestState?.()??null,forestStatus:this.environmentV5?.getForestStatus?.()??null,compatibility:{offered:!!this.liteOffered,suggested:!!this.quality?.compatSuggested,reason:this.quality?.lastAdvice||"",lowSince:Number(this.quality?.lowSince?.toFixed?.(1)||0)},photos:this.photos?.length??0,loaded:this.photoLoaded,photoAspects:this.photos?.map(t=>Number(Number(t.aspect).toFixed(3)))??[],visiblePhotos:this.ribbon?.visibleCount??0,revealed:this.ribbon?.revealed??!1,needles:this.tree?.getInstanceStats?.().needles.visible??0,treeInstances:this.tree?.getInstanceStats?.()??null,treeScheme:this.tree?.scheme??"",halo:!!this.haloMode,quality:this.quality?.level??0,software:!!this.softwareRenderer,music:this.music?.state??null,musicContext:this.music?.contextState??"none",bootPhases:this.bootPhases||null,assets:this.assets?.snapshot?.()??null,health:this.health?.snapshot?.()??null,treeTextures:this.tree?.getTextureSnapshot?.()??null,loading:{progress:this.boot?.progress??null,detail:this.boot?.detail??"",visible:!this.ui?.el?.loading?.classList.contains("is-done")},errors:this.errors.slice(),heapMB:performance.memory&&performance.memory.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576):null}}exposeApi(){const e=this;window.__evergreen={app:e,get ready(){return e.ready},get mode(){return e.mode},get act(){return e.act},get focusIndex(){return e.focusIndex},stats:()=>e.stats(),focusPhoto:t=>e.focusPhoto(t),closeFocus:()=>e.closeFocus(),nextPhoto:()=>e.stepFocus(1),prevPhoto:()=>e.stepFocus(-1),toggleSound:()=>e.toggleSound(),setSound:async t=>t?e.music.enable():(e.music.disable(),!1),setVolume:t=>e.music.setVolume(t),musicState:()=>e.music?.debugState(),captureStream:()=>e.music?.captureStream??null,openLetter:()=>e.openLetter(),closeLetter:()=>e.closeLetter(),triggerStar:()=>e.toggleStar(),enterEgg:()=>e.illuminate(),exitEgg:()=>e.exitEgg(),photoScreenPosition:t=>e.photoScreenPosition(t),setQuality:t=>{e.quality&&(e.quality.level=Be(Number(t)||1,1,3),e.quality.apply())},freeze:()=>{e.timeScale=0},unfreeze:()=>{e.timeScale=1},setTimeScale:t=>{e.timeScale=Number(t)||0},advance:t=>e.advance(t),hoverPhoto:t=>e.ribbon?.setHover(t),setHalo:t=>{e.haloMode=!!t,e.ribbon?.setHaloMode(e.haloMode)},resetCamera:()=>{e.cameraRig&&(e.cameraRig.clearOverride(),e.cameraRig.thetaGoal=.22,e.cameraRig.radiusGoal=e.cameraRig.baseRadius,e.cameraRig.phiGoal=e.cameraRig.basePhi)},setView:(t={})=>{const n=e.cameraRig;n&&(n.autoRotate=!1,n.clearOverride(),Number.isFinite(t.theta)&&(n.theta=n.thetaGoal=t.theta),Number.isFinite(t.radius)&&(n.radius=n.radiusGoal=t.radius),Number.isFinite(t.phi)&&(n.phi=n.phiGoal=t.phi),Number.isFinite(t.targetY)&&(n.target.y=t.targetY),Number.isFinite(t.targetX)&&(n.target.x=t.targetX),Number.isFinite(t.targetZ)&&(n.target.z=t.targetZ),Number.isFinite(t.fov)&&(n.fov=n.fovGoal=t.fov))},errors:e.errors}}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.abort.abort(),this.magicPrecompileTimer&&clearTimeout(this.magicPrecompileTimer),this.input?.destroy(),this.ribbon?.dispose(),this.tree?.dispose(),this.decor?.dispose(),this.star?.dispose(),this.magic?.dispose(),this.snow?.dispose(),this.sky?.dispose(),this.ground?.dispose(),this.winter?.dispose(),this.environmentV5?.dispose(),this.environment?.dispose(),this.post?.dispose(),this.viewer?.destroy(),this.letter?.destroy(),this.chimes?.dispose(),this.music?.dispose(),this.ui?.destroy(),this.renderer?.dispose(),this.renderer?.forceContextLoss?.())}}const ta="9.3.0",Dh=`V${ta}`;function MM(i){return/MicroMessenger/i.test(i)?"WeChat":/Edg\//i.test(i)?"Edge":/Chrome\//i.test(i)?"Chrome":/Safari\//i.test(i)&&!/Chrome/i.test(i)?"Safari":/Firefox\//i.test(i)?"Firefox":"Unknown"}function Nh(){try{const i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl");if(!e)return{supported:!1,version:0};const t=e.getExtension("WEBGL_debug_renderer_info");return{supported:!0,version:e instanceof WebGL2RenderingContext?2:1,vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxRenderbufferSize:e.getParameter(e.MAX_RENDERBUFFER_SIZE)}}catch(i){return{supported:!1,version:0,error:String(i)}}}function SM(){try{return performance.getEntriesByType("resource").map(e=>({name:e.name.split("/").pop()?.split("?")[0]||"",type:e.initiatorType,ms:Math.round(e.duration),bytes:e.transferSize||0,status:e.responseStatus||null})).filter(e=>/\.(js|css|png|jpg|webp|m4a|woff2?|html)$/i.test(e.name)||e.bytes>0)}catch{return[]}}function yM(){try{const i=performance.getEntriesByType("navigation")[0];return i?{ttfbMs:Math.round(i.responseStart),htmlMs:Math.round(i.responseEnd),domReadyMs:Math.round(i.domContentLoadedEventEnd),loadMs:Math.round(i.loadEventEnd),transferBytes:i.transferSize||0}:null}catch{return null}}function bM(){if(new URLSearchParams(window.location.search).get("diag")!=="1")return null;const e=[];window.addEventListener("error",v=>{e.push({type:"error",message:String(v.message||v.error||"").slice(0,500),source:v.filename?String(v.filename).split("/").pop():"",line:v.lineno||null})}),window.addEventListener("unhandledrejection",v=>{e.push({type:"rejection",message:String(v.reason||"").slice(0,500)})});const t=document.createElement("section");t.className="diag",t.id="diag",t.setAttribute("role","dialog"),t.setAttribute("aria-label",`长夜常青 ${Dh} 诊断报告`);const n=!!window.__EVERGREEN_STANDALONE__;t.innerHTML=`
    <div class="diag-shell">
      <header class="diag-head">
        <div>
          <p class="diag-kicker">EVERGREEN · NOCTURNE ${Dh}</p>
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
  `,document.body.appendChild(t);const s=t.querySelector("#diag-output"),r=t.querySelector(".diag-close"),a=t.querySelector(".diag-refresh"),o=t.querySelector(".diag-copy"),c=t.querySelector(".diag-download");let l=null;function h(){const v=window.__evergreen?.app,p=v?.stats?.()||{},g=v?.renderer?.domElement||document.getElementById("scene"),x=v?.quality?.snapshot?.()||null;let b=null;try{const S=v?.renderer?.getContext?.();if(S){const R=S.getExtension("WEBGL_debug_renderer_info");b={vendor:R?S.getParameter(R.UNMASKED_VENDOR_WEBGL):S.getParameter(S.VENDOR),renderer:R?S.getParameter(R.UNMASKED_RENDERER_WEBGL):S.getParameter(S.RENDERER),version:S.getParameter(S.VERSION),shading:S.getParameter(S.SHADING_LANGUAGE_VERSION),maxTextureSize:S.getParameter(S.MAX_TEXTURE_SIZE),contextLost:S.isContextLost()}}}catch(S){b={error:String(S)}}return{version:ta,generatedAt:new Date().toISOString(),url:location.href.split("?")[0],mode:window.__evergreen?.mode||(v?v.mode:"app-not-started"),ready:!!window.__evergreen?.ready,failureLayer:v?p.health?.contextLostCount?"graphics-context":p.software?"software-renderer":"none-detected":"page-startup",userAgent:navigator.userAgent,browser:MM(navigator.userAgent),isWeChat:/MicroMessenger/i.test(navigator.userAgent),language:navigator.language,online:navigator.onLine,screen:{dpr:window.devicePixelRatio||1,viewport:[window.innerWidth,window.innerHeight],canvasCss:g?[g.clientWidth,g.clientHeight]:null,canvasBuffer:g?[g.width,g.height]:null,rendererPixelRatio:v?.renderer?.getPixelRatio?.()??null},webgl:b||Nh(),quality:x,scene:v?{fps:p.fps,drawCalls:p.drawCalls,triangles:p.triangles,points:p.points,textures:p.textures,programs:p.programs,geometries:p.geometries,treeScheme:p.treeScheme,dpr:p.dpr,size:p.size}:null,forest:v?.environmentV5?.getForestState?.()||null,treeTextures:v?.tree?.getTextureSnapshot?.()||null,assets:v?.assets?.snapshot?.()||null,audio:p.music||v?.music?.state||null,boot:{phases:v?.bootPhases||null,firstFrameAt:p.health?.firstFrameAt??null,loading:p.loading||null},health:p.health||null,navigation:yM(),resources:SM(),errors:[...e||[],...p.errors||[]].slice(-30),privacy:"No photo bytes, letter text, location or account identifiers included."}}function u(){try{l=h(),s.textContent=JSON.stringify(l,null,2)}catch(v){s.textContent=JSON.stringify({version:ta,generatedAt:new Date().toISOString(),fatal:String(v),userAgent:navigator.userAgent,webgl:Nh()},null,2)}}async function d(){const v=s.textContent||"";try{await navigator.clipboard.writeText(v),o.textContent="已复制"}catch{const p=document.createElement("textarea");p.value=v,p.style.position="fixed",p.style.opacity="0",document.body.appendChild(p),p.select(),document.execCommand("copy"),p.remove(),o.textContent="已复制"}setTimeout(()=>{o.textContent="复制报告"},1800)}function f(){const v=new Blob([s.textContent||""],{type:"application/json"}),p=URL.createObjectURL(v),g=document.createElement("a");g.href=p,g.download=`evergreen-v${ta}-diag-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.json`,g.click(),setTimeout(()=>URL.revokeObjectURL(p),1e3)}r.addEventListener("click",()=>{t.classList.add("is-hidden")}),a.addEventListener("click",u),o.addEventListener("click",d),c.addEventListener("click",f),u();const m=window.setInterval(u,1500);return window.addEventListener("pagehide",()=>window.clearInterval(m),{once:!0}),{refresh:u,get report(){return l}}}bM();function Uh(){window.__EVERGREEN_MAIN_LOADED__=!0;try{const i=new _M;Wu()}catch(i){console.error("[evergreen] failed to start",i);const e=document.getElementById("fallback"),t=document.getElementById("loading");e&&(e.hidden=!1),t&&t.classList.add("is-done")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Uh,{once:!0}):Uh();
