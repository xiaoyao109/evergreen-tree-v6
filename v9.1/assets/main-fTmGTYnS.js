import"./modulepreload-polyfill-B5Qt9EMX.js";import{c as pt,P as Zl,L as Jl,M as Kl,b as Ql,p as zu,a as ku}from"./preload-BKRK1f5E.js";const tl="187",Gu=0,jl=1,Hu=2,qr=1,Vu=2,Bs=3,Di=0,Kt=1,gt=2,Li=0,Mi=1,At=2,ec=3,tc=4,Wu=5,rs=100,Xu=101,qu=102,Yu=103,$u=104,Zu=200,Ju=201,Ku=202,Qu=203,Ih=204,Dh=205,ju=206,ed=207,td=208,nd=209,id=210,sd=211,rd=212,ad=213,od=214,ao=0,oo=1,lo=2,Ws=3,co=4,ho=5,uo=6,fo=7,Nh=0,ld=1,cd=2,ii=0,nl=1,il=2,sl=3,da=4,rl=5,al=6,ol=7,Uh=300,hs=301,Xs=302,ya=303,ba=304,Ut=1e3,un=1001,po=1002,Jt=1003,hd=1004,lr=1005,$t=1006,wa=1007,bn=1008,xn=1009,Fh=1010,Oh=1011,qs=1012,ll=1013,Wn=1014,Pn=1015,fn=1016,cl=1017,hl=1018,us=1020,Bh=35902,zh=35899,kh=1021,Gh=1022,kn=1023,Si=1026,_i=1027,ul=1028,dl=1029,Ni=1030,fl=1031,pl=1033,Yr=33776,$r=33777,Zr=33778,Jr=33779,mo=35840,go=35841,vo=35842,xo=35843,_o=36196,Mo=37492,So=37496,yo=37488,bo=37489,ea=37490,wo=37491,Eo=37808,To=37809,Ao=37810,Ro=37811,Co=37812,Po=37813,Lo=37814,Io=37815,Do=37816,No=37817,Uo=37818,Fo=37819,Oo=37820,Bo=37821,zo=36492,ko=36494,Go=36495,Ho=36283,Vo=36284,ta=36285,Wo=36286,ud=3200,Xo=0,dd=1,Bn="",xt="srgb",na="srgb-linear",ia="linear",St="srgb",Ea=7680,fd=519,pd=512,md=513,gd=514,Hh=515,vd=516,xd=517,Vh=518,Wh=519,Xh=35044,nc="300 es",Ln=2e3,Ys=2001;function _d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){const i=$s("canvas");return i.style.display="block",i}const ic={};function sa(...i){const e="THREE."+i.shift();console.log(e,...i)}function qh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ke(...i){i=qh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function mt(...i){i=qh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function os(...i){const e=i.join(" ");e in ic||(ic[e]=!0,Ke(...i))}function Sd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const yd={[ao]:ao,[lo]:uo,[co]:co,[Ws]:ho,[oo]:oo,[uo]:lo,[fo]:fo,[ho]:Ws};class Fi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let sc=1234567;const ls=Math.PI/180,Zs=180/Math.PI;function li(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function ml(i,e){return(i%e+e)%e}function bd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wd(i,e,t){return i!==e?(t-i)/(e-i):0}function Gs(i,e,t){return(1-t)*i+t*e}function Ed(i,e,t,n){return Gs(i,e,1-Math.exp(-t*n))}function Td(i,e=1){return e-Math.abs(ml(i,e*2)-e)}function Ad(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Rd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Cd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Pd(i,e){return i+Math.random()*(e-i)}function Ld(i){return i*(.5-Math.random())}function Id(i){i!==void 0&&(sc=i);let e=sc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dd(i){return i*ls}function Nd(i){return i*Zs}function Ud(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Fd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Od(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fa(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gl(i,e){if(e.constructor===Float32Array)return i;const t=fa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function vl(i,e){if(e.constructor===Float32Array)return i;const t=fa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ti={DEG2RAD:ls,RAD2DEG:Zs,generateUUID:li,clamp:lt,euclideanModulo:ml,mapLinear:bd,inverseLerp:wd,lerp:Gs,damp:Ed,pingpong:Td,smoothstep:Ad,smootherstep:Rd,randInt:Cd,randFloat:Pd,randFloatSpread:Ld,seededRandom:Id,degToRad:Dd,radToDeg:Nd,isPowerOfTwo:Ud,ceilPowerOfTwo:Fd,floorPowerOfTwo:Yh,setQuaternionFromProperEuler:Od,normalize:vl,denormalize:gl},Nl=class Nl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nl.prototype.isVector2=!0;let ue=Nl;class Xn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*x;p<0&&(d=-d,f=-f,m=-m,x=-x,p=-p);let g=1-o;if(p<.9995){const M=Math.acos(p),y=Math.sin(M);g=Math.sin(g*M)/y,o=Math.sin(o*M)/y,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+x*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+x*o;const M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ul=class Ul{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ul.prototype.isVector3=!0;let T=Ul;const Ta=new T,rc=new Xn,Fl=class Fl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],p=s[3],g=s[6],M=s[1],y=s[4],_=s[7],R=s[2],w=s[5],v=s[8];return r[0]=a*x+o*M+c*R,r[3]=a*p+o*y+c*w,r[6]=a*g+o*_+c*v,r[1]=l*x+h*M+u*R,r[4]=l*p+h*y+u*w,r[7]=l*g+h*_+u*v,r[2]=d*x+f*M+m*R,r[5]=d*p+f*y+m*w,r[8]=d*g+f*_+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Aa.makeScale(e,t)),this}rotate(e){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Aa.makeRotation(-e)),this}translate(e,t){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Aa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fl.prototype.isMatrix3=!0;let Qe=Fl;const Aa=new Qe,ac=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bd(){const i={enabled:!0,workingColorSpace:na,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=cs(s.r),s.g=cs(s.g),s.b=cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[na]:{primaries:e,whitePoint:n,transfer:ia,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}const dt=Bd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ki;class zd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ki===void 0&&(ki=$s("canvas")),ki.width=e.width,ki.height=e.height;const s=ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=$s("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kd=0;class xl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ra(s[a].image)):r.push(Ra(s[a]))}else r=Ra(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}let Gd=0;const Ca=new T;class Qt extends Fi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=un,s=un,r=$t,a=bn,o=kn,c=xn,l=Qt.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=li(),this.name="",this.source=new xl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ca).x}get height(){return this.source.getSize(Ca).y}get depth(){return this.source.getSize(Ca).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Uh;Qt.DEFAULT_ANISOTROPY=1;const Ol=class Ol{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,_=(f+1)/2,R=(g+1)/2,w=(h+d)/4,v=(u+x)/4,E=(m+p)/4;return y>_&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=v/n):_>R?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=w/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-m)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ol.prototype.isVector4=!0;let Lt=Ol;class Hd extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new xl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends Hd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class $h extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vd extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ua=class ua{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,x,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ua().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Gi.setFromMatrixColumn(e,0).length(),r=1/Gi.setFromMatrixColumn(e,1).length(),a=1/Gi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d+x*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*c,f=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wd,e,Xd)}lookAt(e,t,n){const s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ui.crossVectors(n,mn),ui.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ui.crossVectors(n,mn)),ui.normalize(),cr.crossVectors(mn,ui),s[0]=ui.x,s[4]=cr.x,s[8]=mn.x,s[1]=ui.y,s[5]=cr.y,s[9]=mn.y,s[2]=ui.z,s[6]=cr.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],p=n[10],g=n[14],M=n[3],y=n[7],_=n[11],R=n[15],w=s[0],v=s[4],E=s[8],F=s[12],L=s[1],I=s[5],z=s[9],Z=s[13],N=s[2],U=s[6],G=s[10],C=s[14],D=s[3],P=s[7],V=s[11],X=s[15];return r[0]=a*w+o*L+c*N+l*D,r[4]=a*v+o*I+c*U+l*P,r[8]=a*E+o*z+c*G+l*V,r[12]=a*F+o*Z+c*C+l*X,r[1]=h*w+u*L+d*N+f*D,r[5]=h*v+u*I+d*U+f*P,r[9]=h*E+u*z+d*G+f*V,r[13]=h*F+u*Z+d*C+f*X,r[2]=m*w+x*L+p*N+g*D,r[6]=m*v+x*I+p*U+g*P,r[10]=m*E+x*z+p*G+g*V,r[14]=m*F+x*Z+p*C+g*X,r[3]=M*w+y*L+_*N+R*D,r[7]=M*v+y*I+_*U+R*P,r[11]=M*E+y*z+_*G+R*V,r[15]=M*F+y*Z+_*C+R*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],M=c*f-l*d,y=o*f-l*u,_=o*d-c*u,R=a*f-l*h,w=a*d-c*h,v=a*u-o*h;return t*(x*M-p*y+g*_)-n*(m*M-p*R+g*w)+s*(m*y-x*R+g*v)-r*(m*_-x*w+p*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],M=t*o-n*a,y=t*c-s*a,_=t*l-r*a,R=n*c-s*o,w=n*l-r*o,v=s*l-r*c,E=h*x-u*m,F=h*p-d*m,L=h*g-f*m,I=u*p-d*x,z=u*g-f*x,Z=d*g-f*p,N=M*Z-y*z+_*I+R*L-w*F+v*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*Z-c*z+l*I)*U,e[1]=(s*z-n*Z-r*I)*U,e[2]=(x*v-p*w+g*R)*U,e[3]=(d*w-u*v-f*R)*U,e[4]=(c*L-a*Z-l*F)*U,e[5]=(t*Z-s*L+r*F)*U,e[6]=(p*_-m*v-g*y)*U,e[7]=(h*v-d*_+f*y)*U,e[8]=(a*z-o*L+l*E)*U,e[9]=(n*L-t*z-r*E)*U,e[10]=(m*w-x*_+g*M)*U,e[11]=(u*_-h*w-f*M)*U,e[12]=(o*F-a*I-c*E)*U,e[13]=(t*I-n*F+s*E)*U,e[14]=(x*y-m*R-p*M)*U,e[15]=(h*R-u*y+d*M)*U,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,x=a*h,p=a*u,g=o*u,M=c*l,y=c*h,_=c*u,R=n.x,w=n.y,v=n.z;return s[0]=(1-(x+g))*R,s[1]=(f+_)*R,s[2]=(m-y)*R,s[3]=0,s[4]=(f-_)*w,s[5]=(1-(d+g))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(m+y)*v,s[9]=(p-M)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),c=Gi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Tn.copy(this);const l=1/a,h=1/o,u=1/c;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Ln,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Ln)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ys)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Ln)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ys)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ua.prototype.isMatrix4=!0;let rt=ua;const Gi=new T,Tn=new rt,Wd=new T(0,0,0),Xd=new T(1,1,1),ui=new T,cr=new T,mn=new T,lc=new rt,cc=new Xn;class qn{constructor(e=0,t=0,n=0,s=qn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qn.DEFAULT_ORDER="XYZ";class _l{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let qd=0;const hc=new T,Hi=new Xn,Zn=new rt,hr=new T,ys=new T,Yd=new T,$d=new Xn,uc=new T(1,0,0),dc=new T(0,1,0),fc=new T(0,0,1),pc={type:"added"},Zd={type:"removed"},Vi={type:"childadded",child:null},Pa={type:"childremoved",child:null};class Tt extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new T,t=new qn,n=new Xn,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Qe}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _l,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(uc,e)}rotateY(e){return this.rotateOnAxis(dc,e)}rotateZ(e){return this.rotateOnAxis(fc,e)}translateOnAxis(e,t){return hc.copy(e).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uc,e)}translateY(e){return this.translateOnAxis(dc,e)}translateZ(e){return this.translateOnAxis(fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hr.copy(e):hr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ys,hr,this.up):Zn.lookAt(hr,ys,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(mt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pc),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,e,Yd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,$d,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new T(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Jd={type:"move"};class La{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ia(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=ml(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ia(a,r,e+1/3),this.g=Ia(a,r,e),this.b=Ia(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){const n=Zh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.workingToColorSpace(nn.copy(this),e),Math.round(lt(nn.r*255,0,255))*65536+Math.round(lt(nn.g*255,0,255))*256+Math.round(lt(nn.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=xt){dt.workingToColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(di),this.setHSL(di.h+e,di.s+t,di.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(di),e.getHSL(ur);const n=Gs(di.h,ur.h,t),s=Gs(di.s,ur.s,t),r=Gs(di.l,ur.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new xe;xe.NAMES=Zh;class Ml{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Ml(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Jh extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const An=new T,Jn=new T,Da=new T,Kn=new T,Wi=new T,Xi=new T,mc=new T,Na=new T,Ua=new T,Fa=new T,Oa=new Lt,Ba=new Lt,za=new Lt;class _n{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),An.subVectors(e,t),s.cross(An);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){An.subVectors(s,t),Jn.subVectors(n,t),Da.subVectors(e,t);const a=An.dot(An),o=An.dot(Jn),c=An.dot(Da),l=Jn.dot(Jn),h=Jn.dot(Da),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oa.setScalar(0),Ba.setScalar(0),za.setScalar(0),Oa.fromBufferAttribute(e,t),Ba.fromBufferAttribute(e,n),za.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oa,r.x),a.addScaledVector(Ba,r.y),a.addScaledVector(za,r.z),a}static isFrontFacing(e,t,n,s){return An.subVectors(n,t),Jn.subVectors(e,t),An.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return _n.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return _n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Wi.subVectors(s,n),Xi.subVectors(r,n),Na.subVectors(e,n);const c=Wi.dot(Na),l=Xi.dot(Na);if(c<=0&&l<=0)return t.copy(n);Ua.subVectors(e,s);const h=Wi.dot(Ua),u=Xi.dot(Ua);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Wi,a);Fa.subVectors(e,r);const f=Wi.dot(Fa),m=Xi.dot(Fa);if(m>=0&&f<=m)return t.copy(r);const x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Xi,o);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return mc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(mc,o);const g=1/(p+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(Wi,a).addScaledVector(Xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Oi{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(bs),fr.subVectors(this.max,bs),qi.subVectors(e.a,bs),Yi.subVectors(e.b,bs),$i.subVectors(e.c,bs),fi.subVectors(Yi,qi),pi.subVectors($i,Yi),Ai.subVectors(qi,$i);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-Ai.z,Ai.y,fi.z,0,-fi.x,pi.z,0,-pi.x,Ai.z,0,-Ai.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-Ai.y,Ai.x,0];return!ka(t,qi,Yi,$i,fr)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,qi,Yi,$i,fr))?!1:(pr.crossVectors(fi,pi),t=[pr.x,pr.y,pr.z],ka(t,qi,Yi,$i,fr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Qn=[new T,new T,new T,new T,new T,new T,new T,new T],Rn=new T,dr=new Oi,qi=new T,Yi=new T,$i=new T,fi=new T,pi=new T,Ai=new T,bs=new T,fr=new T,pr=new T,Ri=new T;function ka(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ri.fromArray(i,r);const o=s.x*Math.abs(Ri.x)+s.y*Math.abs(Ri.y)+s.z*Math.abs(Ri.z),c=e.dot(Ri),l=t.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ot=new T,mr=new ue;let Kd=0;class tt extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?fa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)mr.fromBufferAttribute(this,t),mr.applyMatrix3(e),this.setXY(t,mr.x,mr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.array)}}class Kh extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Qh extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ze extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Qd=new Oi,ws=new T,Ga=new T;class Bi{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ws.subVectors(e,this.center);const t=ws.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ws.copy(e.center).add(Ga)),this.expandByPoint(ws.copy(e.center).sub(Ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let jd=0;const Mn=new rt,Ha=new Tt,Zi=new T,gn=new Oi,Es=new Oi,Wt=new T;class ft extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_d(e)?Qh:Kh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){const n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Es.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(gn.min,Es.min),gn.expandByPoint(Wt),Wt.addVectors(gn.max,Es.max),gn.expandByPoint(Wt)):(gn.expandByPoint(Es.min),gn.expandByPoint(Es.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(Zi.fromBufferAttribute(e,l),Wt.add(Zi)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new T,c[F]=new T;const h=new T,u=new T,d=new T,f=new ue,m=new ue,x=new ue,p=new T,g=new T;function M(F,L,I){l[F]=l[L]=l[I]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,L),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),m.sub(f),x.sub(f);const z=1/(m.x*x.y-x.x*m.y);isFinite(z)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(z),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(z),o[F].add(p),o[L].add(p),o[I].add(p),c[F].add(g),c[L].add(g),c[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,L=y.length;F<L;++F){const I=y[F],z=I.start,Z=I.count;for(let N=z,U=z+Z;N<U;N+=3)M(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const _=new T,R=new T,w=new T,v=new T;function E(F){w.fromBufferAttribute(s,F),v.copy(w);const L=o[F];_.copy(L),_.sub(w.multiplyScalar(w.dot(L))).normalize(),R.crossVectors(v,L);const z=R.dot(c[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,z)}for(let F=0,L=n.count;F<L;++F)l[F]&&E(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new T,r=new T,a=new T,o=new T,c=new T,l=new T,h=new T,u=new T;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new tt(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ef{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=gc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=li()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const an=new T;class ra{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?fa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):vl(e,this.data.array)}}const Va=new T,tf=new T,nf=new Qe;class vi{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Va.subVectors(n,t).cross(tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Va),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||nf.getNormalMatrix(e),s=this.coplanarPoint(Va).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let sf=0;class yi extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=li(),this.name="",this.type="Material",this.blending=Mi,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Dh,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ea,this.stencilZFail=Ea,this.stencilZPass=Ea,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Gn extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ji;const Ts=new T,Ki=new T,Qi=new T,ji=new ue,As=new ue,jh=new rt,gr=new T,Rs=new T,vr=new T,vc=new ue,Wa=new ue,xc=new ue;class ri extends Tt{constructor(e=new Gn){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ef(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new ra(n,3,0,!1)),Ji.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&mt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),jh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Qi.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;xr(gr.set(-.5,-.5,0),Qi,a,Ki,s,r),xr(Rs.set(.5,-.5,0),Qi,a,Ki,s,r),xr(vr.set(.5,.5,0),Qi,a,Ki,s,r),vc.set(0,0),Wa.set(1,0),xc.set(1,1);let o=e.ray.intersectTriangle(gr,Rs,vr,!1,Ts);if(o===null&&(xr(Rs.set(-.5,.5,0),Qi,a,Ki,s,r),Wa.set(0,1),o=e.ray.intersectTriangle(gr,vr,Rs,!1,Ts),o===null))return;const c=e.ray.origin.distanceTo(Ts);c<e.near||c>e.far||t.push({distance:c,point:Ts.clone(),uv:_n.getInterpolation(Ts,gr,Rs,vr,vc,Wa,xc,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function xr(i,e,t,n,s,r){ji.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(As.x=r*ji.x-s*ji.y,As.y=s*ji.x+r*ji.y):As.copy(ji),i.copy(e),i.x+=As.x,i.y+=As.y,i.applyMatrix4(jh)}const jn=new T,Xa=new T,_r=new T,Mr=new T;class pa{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xa.copy(e).add(t).multiplyScalar(.5),_r.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Xa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(_r),o=Mr.dot(this.direction),c=-Mr.dot(_r),l=Mr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(_r,d),f}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,x=t.y-a.y,p=t.z-a.z,g=n.x-a.x,M=n.y-a.y,y=n.z-a.z,_=Math.abs(c),R=Math.abs(l),w=Math.abs(h);let v,E,F,L,I,z,Z,N,U,G,C,D;if(_>=R&&_>=w?(F=c,z=u,U=m,D=g,c>=0?(v=l,E=h,L=d,I=f,Z=x,N=p,G=M,C=y):(v=h,E=l,L=f,I=d,Z=p,N=x,G=y,C=M)):R>=w?(F=l,z=d,U=x,D=M,l>=0?(v=h,E=c,L=f,I=u,Z=p,N=m,G=y,C=g):(v=c,E=h,L=u,I=f,Z=m,N=p,G=g,C=y)):(F=h,z=f,U=p,D=y,h>=0?(v=c,E=l,L=u,I=d,Z=m,N=x,G=g,C=M):(v=l,E=c,L=d,I=u,Z=x,N=m,G=M,C=g)),F===0)return null;const P=v/F,V=E/F,X=1/F,K=L-P*z,ae=I-V*z,q=Z-P*U,he=N-V*U,le=G-P*D,ve=C-V*D,ge=le*he-ve*q,_e=K*ve-ae*le,Oe=q*ae-he*K;if(s){if(ge<0||_e<0||Oe<0)return null}else if((ge<0||_e<0||Oe<0)&&(ge>0||_e>0||Oe>0))return null;const Te=ge+_e+Oe;if(Te===0)return null;const Pe=X*(ge*z+_e*U+Oe*D);return(Te>0?Pe<0:Pe>0)?null:this.at(Pe/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sn extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _c=new rt,Ci=new pa,Sr=new Bi,Mc=new T,yr=new T,br=new T,wr=new T,qa=new T,Er=new T,Sc=new T,Tr=new T;class We extends Tt{constructor(e=new ft,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(qa.fromBufferAttribute(u,e),a?Er.addScaledVector(qa,h):Er.addScaledVector(qa.sub(t),h))}t.add(Er)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Ci.copy(e.ray).recast(e.near),!(Sr.containsPoint(Ci.origin)===!1&&(Ci.intersectSphere(Sr,Mc)===null||Ci.origin.distanceToSquared(Mc)>(e.far-e.near)**2))&&(_c.copy(r).invert(),Ci.copy(e.ray).applyMatrix4(_c),!(n.boundingBox!==null&&Ci.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ci)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,R=y;_<R;_+=3){const w=o.getX(_),v=o.getX(_+1),E=o.getX(_+2);s=Ar(this,g,e,n,l,h,u,w,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const M=o.getX(p),y=o.getX(p+1),_=o.getX(p+2);s=Ar(this,a,e,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const p=d[m],g=a[p.materialIndex],M=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let _=M,R=y;_<R;_+=3){const w=_,v=_+1,E=_+2;s=Ar(this,g,e,n,l,h,u,w,v,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){const M=p,y=p+1,_=p+2;s=Ar(this,a,e,n,l,h,u,M,y,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function rf(i,e,t,n,s,r,a,o){let c;if(e.side===Kt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Di,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,yr),i.getVertexPosition(c,br),i.getVertexPosition(l,wr);const h=rf(i,e,t,n,yr,br,wr,Sc);if(h){const u=new T;_n.getBarycoord(Sc,yr,br,wr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,u,new ue)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,u,new ue)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new T,materialIndex:0};_n.getNormal(yr,br,wr,d.normal),h.face=d,h.barycoord=u}return h}class eu extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Jt,h=Jt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ii extends tt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const es=new rt,yc=new rt,Rr=[],bc=new Oi,af=new rt,Cs=new We,Ps=new Bi;class Xt extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ii(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,af)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),bc.copy(e.boundingBox).applyMatrix4(es),this.boundingBox.union(bc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,es),Ps.copy(e.boundingSphere).applyMatrix4(es),this.boundingSphere.union(Ps)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(n),e.ray.intersectsSphere(Ps)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,es),yc.multiplyMatrices(n,es),Cs.matrixWorld=yc,Cs.raycast(e,Rr);for(let a=0,o=Rr.length;a<o;a++){const c=Rr[a];c.instanceId=r,c.object=this,t.push(c)}Rr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ii(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new eu(new Float32Array(s*this.count),s,this.count,ul,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Pi=new Bi,of=new ue(.5,.5),Cr=new T;class Js{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],p=r[10],g=r[11],M=r[12],y=r[13],_=r[14],R=r[15];if(s[0].setComponents(l-a,f-h,g-m,R-M).normalize(),s[1].setComponents(l+a,f+h,g+m,R+M).normalize(),s[2].setComponents(l+o,f+u,g+x,R+y).normalize(),s[3].setComponents(l-o,f-u,g-x,R-y).normalize(),n)s[4].setComponents(c,d,p,_).normalize(),s[5].setComponents(l-c,f-d,g-p,R-_).normalize();else if(s[4].setComponents(l-c,f-d,g-p,R-_).normalize(),t===Ln)s[5].setComponents(l+c,f+d,g+p,R+_).normalize();else if(t===Ys)s[5].setComponents(c,d,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Pi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Pi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Pi)}intersectsSprite(e){Pi.center.set(0,0,0);const t=of.distanceTo(e.center);return Pi.radius=.7071067811865476+t,Pi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Pi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Cr.x=s.normal.x>0?e.max.x:e.min.x,Cr.y=s.normal.y>0?e.max.y:e.min.y,Cr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const wc=new rt;class Sl{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];wc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(wc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Sl().copy(this)}}class yl extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const aa=new T,oa=new T,Ec=new rt,Ls=new pa,Pr=new Bi,Ya=new T,Tc=new T;class lf extends Tt{constructor(e=new ft,t=new yl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),oa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=aa.distanceTo(oa);e.setAttribute("lineDistance",new Ze(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(s),Pr.radius+=r,e.ray.intersectsSphere(Pr)===!1)return;Ec.copy(s).invert(),Ls.copy(e.ray).applyMatrix4(Ec);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){const g=h.getX(x),M=h.getX(x+1),y=Lr(this,e,Ls,c,g,M,x);y&&t.push(y)}if(this.isLineLoop){const x=h.getX(m-1),p=h.getX(f),g=Lr(this,e,Ls,c,x,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let x=f,p=m-1;x<p;x+=l){const g=Lr(this,e,Ls,c,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){const x=Lr(this,e,Ls,c,m-1,f,m-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Lr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),oa.fromBufferAttribute(o,r),t.distanceSqToSegment(aa,oa,Ya,Tc)>n)return;Ya.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Ya);if(!(l<e.near||l>e.far))return{distance:l,point:Tc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Ac=new T,Rc=new T;class tu extends lf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ac.fromBufferAttribute(t,s),Rc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ac.distanceTo(Rc);e.setAttribute("lineDistance",new Ze(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cf extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Cc=new rt,qo=new pa,Ir=new Bi,Dr=new T;class In extends Tt{constructor(e=new ft,t=new cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;Cc.copy(s).invert(),qo.copy(e.ray).applyMatrix4(Cc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,x=f;m<x;m++){const p=l.getX(m);Dr.fromBufferAttribute(u,p),Pc(Dr,p,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,x=f;m<x;m++)Dr.fromBufferAttribute(u,m),Pc(Dr,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Pc(i,e,t,n,s,r,a){const o=qo.distanceSqToPoint(i);if(o<t){const c=new T;qo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class bl extends Qt{constructor(e=[],t=hs,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zt extends Qt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ds extends Qt{constructor(e,t,n=Wn,s,r,a,o=Jt,c=Jt,l,h=Si,u=1){if(h!==Si&&h!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class nu extends ds{constructor(e,t=Wn,n=hs,s,r,a=Jt,o=Jt,c,l=Si){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iu extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class bi extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2));function m(x,p,g,M,y,_,R,w,v,E,F){const L=_/v,I=R/E,z=_/2,Z=R/2,N=w/2,U=v+1,G=E+1;let C=0,D=0;const P=new T;for(let V=0;V<G;V++){const X=V*I-Z;for(let K=0;K<U;K++){const ae=K*L-z;P[x]=ae*M,P[p]=X*y,P[g]=N,l.push(P.x,P.y,P.z),P[x]=0,P[p]=0,P[g]=w>0?1:-1,h.push(P.x,P.y,P.z),u.push(K/v),u.push(1-V/E),C+=1}}for(let V=0;V<E;V++)for(let X=0;X<v;X++){const K=d+X+U*V,ae=d+X+U*(V+1),q=d+(X+1)+U*(V+1),he=d+(X+1)+U*V;c.push(K,ae,he),c.push(ae,q,he),D+=6}o.addGroup(f,D,F),f+=D,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ma extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new T,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const x=[],p=n/2;let g=0;M(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function M(){const _=new T,R=new T;let w=0;const v=(t-e)/n;for(let E=0;E<=r;E++){const F=[],L=E/r,I=L*(t-e)+e;for(let z=0;z<=s;z++){const Z=z/s,N=Z*c+o,U=Math.sin(N),G=Math.cos(N);R.x=I*U,R.y=-L*n+p,R.z=I*G,u.push(R.x,R.y,R.z),_.set(U,v,G).normalize(),d.push(_.x,_.y,_.z),f.push(Z,1-L),F.push(m++)}x.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){const L=x[F][E],I=x[F+1][E],z=x[F+1][E+1],Z=x[F][E+1];(e>0||F!==0)&&(h.push(L,I,Z),w+=3),(t>0||F!==r-1)&&(h.push(I,z,Z),w+=3)}l.addGroup(g,w,0),g+=w}function y(_){const R=m,w=new ue,v=new T;let E=0;const F=_===!0?e:t,L=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),m++;const I=m;for(let z=0;z<=s;z++){const N=z/s*c+o,U=Math.cos(N),G=Math.sin(N);v.x=F*G,v.y=p*L,v.z=F*U,u.push(v.x,v.y,v.z),d.push(0,L,0),w.x=U*.5+.5,w.y=G*.5*L+.5,f.push(w.x,w.y),m++}for(let z=0;z<s;z++){const Z=R+z,N=I+z;_===!0?h.push(N,N+1,Z):h.push(N+1,N,Z),E+=3}l.addGroup(g,E,_===!0?1:2),g+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ir extends Yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ir(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Nr=new T,Ur=new T,$a=new T,Fr=new _n;class hf extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(ls*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:x,b:p,c:g}=Fr;if(x.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),Fr.getNormal($a),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const y=(M+1)%3,_=u[M],R=u[y],w=Fr[h[M]],v=Fr[h[y]],E=`${_}_${R}`,F=`${R}_${_}`,L=d.get(F);L?($a.dot(L.normal)<=r&&(f.push(w.x,w.y,w.z),f.push(v.x,v.y,v.z)),d.set(F,null)):d.has(E)||d.set(E,{index0:l[M],index1:l[y],normal:$a.clone()})}}for(const m of d.values())if(m){const{index0:x,index1:p}=m;Nr.fromBufferAttribute(o,x),Ur.fromBufferAttribute(o,p),f.push(Nr.x,Nr.y,Nr.z),f.push(Ur.x,Ur.y,Ur.z)}this.setAttribute("position",new Ze(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new T);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new T,s=[],r=[],a=[],o=new T,c=new rt;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new T)}r[0]=new T,a[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(lt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(lt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class wl extends Yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uf extends wl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function El(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Lc=new T,Ic=new T,Za=new El,Ja=new El,Ka=new El;class Ks extends Yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Ic.subVectors(s[0],s[1]).add(s[0]),l=Ic);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Za.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,p),Ja.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,p),Ka.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ka.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Za.calc(c),Ja.calc(c),Ka.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Dc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function df(i,e){const t=1-i;return t*t*e}function ff(i,e){return 2*(1-i)*i*e}function pf(i,e){return i*i*e}function Hs(i,e,t,n){return df(i,e)+ff(i,t)+pf(i,n)}function mf(i,e){const t=1-i;return t*t*t*e}function gf(i,e){const t=1-i;return 3*t*t*i*e}function vf(i,e){return 3*(1-i)*i*i*e}function xf(i,e){return i*i*i*e}function Vs(i,e,t,n,s){return mf(i,e)+gf(i,t)+vf(i,n)+xf(i,s)}class su extends Yn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(e,s.x,r.x,a.x,o.x),Vs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _f extends Yn{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Vs(e,s.x,r.x,a.x,o.x),Vs(e,s.y,r.y,a.y,o.y),Vs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ru extends Yn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mf extends Yn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class au extends Yn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ga extends Yn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Hs(e,s.x,r.x,a.x),Hs(e,s.y,r.y,a.y),Hs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ou extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Dc(o,c.x,l.x,h.x,u.x),Dc(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var la=Object.freeze({__proto__:null,ArcCurve:uf,CatmullRomCurve3:Ks,CubicBezierCurve:su,CubicBezierCurve3:_f,EllipseCurve:wl,LineCurve:ru,LineCurve3:Mf,QuadraticBezierCurve:au,QuadraticBezierCurve3:ga,SplineCurve:ou});class Sf extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new la[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class fs extends Sf{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new ru(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new au(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new su(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new ou(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new wl(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Hn extends fs{constructor(e){super(e),this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new fs().fromJSON(s))}return this}}function yf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=lu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Af(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){const f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return Qs(r,a,t,o,c,l,0),a}function lu(i,e,t,n,s){let r;if(s===Bf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nc(a/n|0,i[a],i[a+1],r);return r&&ps(r,r.next)&&(er(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ps(t,t.next)||It(t.prev,t,t.next)===0)){if(er(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qs(i,e,t,n,s,r,a){if(!i)return;!a&&r&&If(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?wf(i,n,s,r):bf(i)){e.push(c.i,i.i,l.i),er(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Ef(Ui(i),e),Qs(i,e,t,n,s,r,2)):a===2&&Tf(i,e,t,n,s,r):Qs(Ui(i),e,t,n,s,r,1);break}}}function bf(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&zs(s,o,r,c,a,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),x=Math.max(o,c,l),p=Math.max(h,u,d),g=Yo(f,m,e,t,n),M=Yo(x,p,e,t,n);let y=i.prevZ,_=i.nextZ;for(;y&&y.z>=g&&_&&_.z<=M;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&zs(o,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&zs(o,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=x&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&zs(o,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=M;){if(_.x>=f&&_.x<=x&&_.y>=m&&_.y<=p&&_!==s&&_!==a&&zs(o,h,c,u,l,d,_.x,_.y)&&It(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ef(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ps(n,s)&&hu(n,t,t.next,s)&&js(n,s)&&js(s,n)&&(e.push(n.i,t.i,s.i),er(t),er(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function Tf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Uf(a,o)){let c=uu(a,o);a=Ui(a,a.next),c=Ui(c,c.next),Qs(a,e,t,n,s,r,0),Qs(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Af(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=lu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Nf(l))}s.sort(Rf);for(let r=0;r<s.length;r++)t=Cf(s[r],t);return t}function Rf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Cf(i,e){const t=Pf(i,e);if(!t)return e;const n=uu(t,i);return Ui(n,n.next),Ui(t,t.next)}function Pf(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ps(i,t))return t;do{if(ps(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&cu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);js(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Lf(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Lf(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function If(i,e,t,n){let s=i;do s.z===0&&(s.z=Yo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Df(s)}function Df(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Yo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Nf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function zs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&cu(i,e,t,n,s,r,a,o)}function Uf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Ff(i,e)&&(js(i,e)&&js(e,i)&&Of(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||ps(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ps(i,e){return i.x===e.x&&i.y===e.y}function hu(i,e,t,n){const s=Br(It(i,e,t)),r=Br(It(i,e,n)),a=Br(It(t,n,i)),o=Br(It(t,n,e));return!!(s!==r&&a!==o||s===0&&Or(i,t,e)||r===0&&Or(i,n,e)||a===0&&Or(t,i,n)||o===0&&Or(t,e,n))}function Or(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Br(i){return i>0?1:i<0?-1:0}function Ff(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function js(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Of(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function uu(i,e){const t=$o(i.i,i.x,i.y),n=$o(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nc(i,e,t,n){const s=$o(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $o(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class zf{static triangulate(e,t,n=2){return yf(e,t,n)}}class ni{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ni.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Uc(e),Fc(n,e);let a=e.length;t.forEach(Uc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Fc(n,t[c]);const o=zf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Uc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class ai extends ft{constructor(e=new Hn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:kf;let y,_=!1,R,w,v,E;if(g){y=g.getSpacedPoints(h),_=!0,d=!1;const ie=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,ie),w=new T,v=new T,E=new T}d||(p=0,f=0,m=0,x=0);const F=o.extractPoints(l);let L=F.shape;const I=F.holes;if(!ni.isClockWise(L)){L=L.reverse();for(let ie=0,fe=I.length;ie<fe;ie++){const J=I[ie];ni.isClockWise(J)&&(I[ie]=J.reverse())}}function Z(ie){const J=10000000000000001e-36;let pe=ie[0];for(let $=1;$<=ie.length;$++){const me=$%ie.length,Re=ie[me],ze=Re.x-pe.x,Ie=Re.y-pe.y,Ge=ze*ze+Ie*Ie,H=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(pe.x),Math.abs(pe.y)),Xe=J*H*H;if(Ge<=Xe){ie.splice(me,1),$--;continue}pe=Re}}Z(L),I.forEach(Z);const N=I.length,U=L;for(let ie=0;ie<N;ie++){const fe=I[ie];L=L.concat(fe)}function G(ie,fe,J){return fe||mt("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(fe,J)}const C=L.length;function D(ie,fe,J){let pe,$,me;const Re=ie.x-fe.x,ze=ie.y-fe.y,Ie=J.x-ie.x,Ge=J.y-ie.y,H=Re*Re+ze*ze,Xe=Re*Ge-ze*Ie;if(Math.abs(Xe)>Number.EPSILON){const qe=Math.sqrt(H),je=Math.sqrt(Ie*Ie+Ge*Ge),Me=fe.x-ze/qe,ct=fe.y+Re/qe,Fe=J.x-Ge/je,k=J.y+Ie/je,b=((Fe-Me)*Ge-(k-ct)*Ie)/(Re*Ge-ze*Ie);pe=Me+Re*b-ie.x,$=ct+ze*b-ie.y;const S=pe*pe+$*$;if(S<=2)return new ue(pe,$);me=Math.sqrt(S/2)}else{let qe=!1;Re>Number.EPSILON?Ie>Number.EPSILON&&(qe=!0):Re<-Number.EPSILON?Ie<-Number.EPSILON&&(qe=!0):Math.sign(ze)===Math.sign(Ge)&&(qe=!0),qe?(pe=-ze,$=Re,me=Math.sqrt(H)):(pe=Re,$=ze,me=Math.sqrt(H/2))}return new ue(pe/me,$/me)}const P=[];for(let ie=0,fe=U.length,J=fe-1,pe=ie+1;ie<fe;ie++,J++,pe++)J===fe&&(J=0),pe===fe&&(pe=0),P[ie]=D(U[ie],U[J],U[pe]);const V=[];let X,K=P.concat();for(let ie=0,fe=N;ie<fe;ie++){const J=I[ie];X=[];for(let pe=0,$=J.length,me=$-1,Re=pe+1;pe<$;pe++,me++,Re++)me===$&&(me=0),Re===$&&(Re=0),X[pe]=D(J[pe],J[me],J[Re]);V.push(X),K=K.concat(X)}let ae;if(p===0)ae=ni.triangulateShape(U,I);else{const ie=[],fe=[];for(let J=0;J<p;J++){const pe=J/p,$=f*Math.cos(pe*Math.PI/2),me=m*Math.sin(pe*Math.PI/2)+x;for(let Re=0,ze=U.length;Re<ze;Re++){const Ie=G(U[Re],P[Re],me);_e(Ie.x,Ie.y,-$),pe===0&&ie.push(Ie)}for(let Re=0,ze=N;Re<ze;Re++){const Ie=I[Re];X=V[Re];const Ge=[];for(let H=0,Xe=Ie.length;H<Xe;H++){const qe=G(Ie[H],X[H],me);_e(qe.x,qe.y,-$),pe===0&&Ge.push(qe)}pe===0&&fe.push(Ge)}}ae=ni.triangulateShape(ie,fe)}const q=ae.length,he=m+x;for(let ie=0;ie<C;ie++){const fe=d?G(L[ie],K[ie],he):L[ie];_?(v.copy(R.normals[0]).multiplyScalar(fe.x),w.copy(R.binormals[0]).multiplyScalar(fe.y),E.copy(y[0]).add(v).add(w),_e(E.x,E.y,E.z)):_e(fe.x,fe.y,0)}for(let ie=1;ie<=h;ie++)for(let fe=0;fe<C;fe++){const J=d?G(L[fe],K[fe],he):L[fe];_?(v.copy(R.normals[ie]).multiplyScalar(J.x),w.copy(R.binormals[ie]).multiplyScalar(J.y),E.copy(y[ie]).add(v).add(w),_e(E.x,E.y,E.z)):_e(J.x,J.y,u/h*ie)}for(let ie=p-1;ie>=0;ie--){const fe=ie/p,J=f*Math.cos(fe*Math.PI/2),pe=m*Math.sin(fe*Math.PI/2)+x;for(let $=0,me=U.length;$<me;$++){const Re=G(U[$],P[$],pe);_e(Re.x,Re.y,u+J)}for(let $=0,me=I.length;$<me;$++){const Re=I[$];X=V[$];for(let ze=0,Ie=Re.length;ze<Ie;ze++){const Ge=G(Re[ze],X[ze],pe);_?_e(Ge.x,Ge.y+y[h-1].y,y[h-1].x+J):_e(Ge.x,Ge.y,u+J)}}}le(),ve();function le(){const ie=s.length/3;if(d){let fe=0,J=C*fe;for(let pe=0;pe<q;pe++){const $=ae[pe];Oe($[2]+J,$[1]+J,$[0]+J)}fe=h+p*2,J=C*fe;for(let pe=0;pe<q;pe++){const $=ae[pe];Oe($[0]+J,$[1]+J,$[2]+J)}}else{for(let fe=0;fe<q;fe++){const J=ae[fe];Oe(J[2],J[1],J[0])}for(let fe=0;fe<q;fe++){const J=ae[fe];Oe(J[0]+C*h,J[1]+C*h,J[2]+C*h)}}n.addGroup(ie,s.length/3-ie,0)}function ve(){const ie=s.length/3;let fe=0;ge(U,fe),fe+=U.length;for(let J=0,pe=I.length;J<pe;J++){const $=I[J];ge($,fe),fe+=$.length}n.addGroup(ie,s.length/3-ie,1)}function ge(ie,fe){let J=ie.length;for(;--J>=0;){const pe=J;let $=J-1;$<0&&($=ie.length-1);for(let me=0,Re=h+p*2;me<Re;me++){const ze=C*me,Ie=C*(me+1),Ge=fe+pe+ze,H=fe+$+ze,Xe=fe+$+Ie,qe=fe+pe+Ie;Te(Ge,H,Xe,qe)}}}function _e(ie,fe,J){c.push(ie),c.push(fe),c.push(J)}function Oe(ie,fe,J){Pe(ie),Pe(fe),Pe(J);const pe=s.length/3,$=M.generateTopUV(n,s,pe-3,pe-2,pe-1);Ae($[0]),Ae($[1]),Ae($[2])}function Te(ie,fe,J,pe){Pe(ie),Pe(fe),Pe(pe),Pe(fe),Pe(J),Pe(pe);const $=s.length/3,me=M.generateSideWallUV(n,s,$-6,$-3,$-2,$-1);Ae(me[0]),Ae(me[1]),Ae(me[3]),Ae(me[1]),Ae(me[2]),Ae(me[3])}function Pe(ie){s.push(c[ie*3+0]),s.push(c[ie*3+1]),s.push(c[ie*3+2])}function Ae(ie){r.push(ie.x),r.push(ie.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Gf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new la[s.type]().fromJSON(s)),new ai(n,e.options)}}const kf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],x=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-u),new ue(d,1-m),new ue(x,1-g)]:[new ue(o,1-c),new ue(h,1-u),new ue(f,1-m),new ue(p,1-g)]}};function Gf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zi extends ft{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=lt(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new T,d=new ue,f=new T,m=new T,x=new T;let p=0,g=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-p,f.z=g*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=e[M+1].x-e[M].x,g=e[M+1].y-e[M].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(m)}for(let M=0;M<=t;M++){const y=n+M*h*s,_=Math.sin(y),R=Math.cos(y);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*_,u.y=e[w].y,u.z=e[w].x*R,a.push(u.x,u.y,u.z),d.x=M/t,d.y=w/(e.length-1),o.push(d.x,d.y);const v=c[3*w+0]*_,E=c[3*w+1],F=c[3*w+0]*R;l.push(v,E,F)}}for(let M=0;M<t;M++)for(let y=0;y<e.length-1;y++){const _=y+M*e.length,R=_,w=_+e.length,v=_+e.length+1,E=_+1;r.push(R,w,E),r.push(v,E,w)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zi(e.points,e.segments,e.phiStart,e.phiLength)}}class Pt extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],x=[],p=[];for(let g=0;g<h;g++){const M=g*d-a;for(let y=0;y<l;y++){const _=y*u-r;m.push(_,-M,0),x.push(0,0,1),p.push(y/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){const y=M+l*g,_=M+l*(g+1),R=M+1+l*(g+1),w=M+1+l*g;f.push(y,_,w),f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Tl extends ft{constructor(e=new Hn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function l(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const m=d.holes;ni.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const M=m[p];ni.isClockWise(M)===!0&&(m[p]=M.reverse())}const x=ni.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const M=m[p];f=f.concat(M)}for(let p=0,g=f.length;p<g;p++){const M=f[p];s.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let p=0,g=x.length;p<g;p++){const M=x[p],y=M[0]+u,_=M[1]+u,R=M[2]+u;n.push(y,_,R),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Hf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Tl(n,e.curveSegments)}}function Hf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class dn extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new T,d=new T,f=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){const M=[],y=g/n,_=a+y*o,R=e*Math.cos(_),w=Math.sqrt(e*e-R*R);let v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){const F=E/t,L=s+F*r;u.x=-w*Math.cos(L),u.y=R,u.z=w*Math.sin(L),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(F+v,1-y),M.push(l++)}h.push(M)}for(let g=0;g<n;g++)for(let M=0;M<t;M++){const y=h[g][M+1],_=h[g][M],R=h[g+1][M],w=h[g+1][M+1];(g!==0||a>0)&&f.push(y,_,w),(g!==n-1||c<Math.PI)&&f.push(_,R,w)}this.setIndex(f),this.setAttribute("position",new Ze(m,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class sr extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new T,f=new T,m=new T;for(let x=0;x<=n;x++){const p=a+x/n*o;for(let g=0;g<=s;g++){const M=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(M),f.y=(e+t*Math.cos(p))*Math.sin(M),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(M),d.y=e*Math.sin(M),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){const g=(s+1)*x+p-1,M=(s+1)*(x-1)+p-1,y=(s+1)*(x-1)+p,_=(s+1)*x+p;c.push(g,M,_),c.push(M,y,_)}this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class ms extends ft{constructor(e=new ga(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new T,c=new T,l=new ue;let h=new T;const u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ze(u,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(f,2));function x(){for(let y=0;y<t;y++)p(y);p(r===!1?t:0),M(),g()}function p(y){h=e.getPointAt(y/t,h);const _=a.normals[y],R=a.binormals[y];for(let w=0;w<=s;w++){const v=w/s*Math.PI*2,E=Math.sin(v),F=-Math.cos(v);c.x=F*_.x+E*R.x,c.y=F*_.y+E*R.y,c.z=F*_.z+E*R.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let _=1;_<=s;_++){const R=(s+1)*(y-1)+(_-1),w=(s+1)*y+(_-1),v=(s+1)*y+_,E=(s+1)*(y-1)+_;m.push(R,w,E),m.push(w,v,E)}}function M(){for(let y=0;y<=t;y++)for(let _=0;_<=s;_++)l.x=y/t,l.y=_/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ms(new la[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(Oc(s))s.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){const e={};for(let t=0;t<i.length;t++){const n=gs(i[t]);for(const s in n)e[s]=n[s]}return e}function Oc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function du(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const tr={clone:gs,merge:on};var Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new T().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class fu extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class cn extends ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){os('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qf extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Yf extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Qa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class $f{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Zf=new $f;class Al{constructor(e){this.manager=e!==void 0?e:Zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Al.DEFAULT_MATERIAL_NAME="__DEFAULT";const ts=new WeakMap;class Jf extends Al{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Qa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ts.get(a);u===void 0&&(u=[],ts.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=$s("img");function c(){h(),t&&t(this);const u=ts.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ts.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Qa.remove(`image:${e}`);const d=ts.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Qa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class va extends Al{constructor(e){super(e)}load(e,t,n,s){const r=new Qt,a=new Jf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Rl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Kf extends Rl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ja=new rt,zc=new T,kc=new T;class pu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;zc.setFromMatrixPosition(e.matrixWorld),t.position.copy(zc),kc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ja,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const zr=new T,kr=new Xn,Dn=new T;class mu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zr,kr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,Dn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zr,kr,Dn),Dn.x===1&&Dn.y===1&&Dn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zr,kr,Dn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const mi=new T,Gc=new ue,Hc=new ue;class yn extends mu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Hc),t.subVectors(Hc,Gc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ls*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qf extends pu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class hn extends Rl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Cl extends mu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class jf extends pu{constructor(){super(new Cl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eo extends Rl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new jf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ns=-90,is=1;class Zo extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ns,is,e,t);s.layers=this.layers,this.add(s);const r=new yn(ns,is,e,t);r.layers=this.layers,this.add(r);const a=new yn(ns,is,e,t);a.layers=this.layers,this.add(a);const o=new yn(ns,is,e,t);o.layers=this.layers,this.add(o);const c=new yn(ns,is,e,t);c.layers=this.layers,this.add(c);const l=new yn(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ep extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class tp{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=np.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function np(){this._document.hidden===!1&&this.reset()}const Vc=new rt;class ip{constructor(e,t,n=0,s=1/0){this.ray=new pa(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new _l,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):mt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vc),this}intersectObject(e,t=!0,n=[]){return Jo(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jo(e[s],this,n,t);return n.sort(Wc),n}}function Wc(i,e){return i.distance-e.distance}function Jo(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Jo(r[a],e,t,!0)}}function Xc(i,e,t,n){const s=sp(n);switch(t){case kh:return i*e;case ul:return i*e/s.components*s.byteLength;case dl:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case fl:return i*e*2/s.components*s.byteLength;case Gh:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case pl:return i*e*4/s.components*s.byteLength;case Yr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case go:case xo:return Math.max(i,16)*Math.max(e,8)/4;case mo:case vo:return Math.max(i,8)*Math.max(e,8)/2;case _o:case Mo:case yo:case bo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case ea:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case zo:case ko:case Go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ho:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ta:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sp(i){switch(i){case xn:case Fh:return{byteLength:1,components:1};case qs:case Oh:case fn:return{byteLength:2,components:1};case cl:case hl:return{byteLength:2,components:4};case Wn:case ll:case Pn:return{byteLength:4,components:1};case Bh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tl}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tl);function gu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rp(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,op=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,Mp=`#ifdef USE_BUMPMAP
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
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cp=`#define PI 3.141592653589793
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
} // validated`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nm=`PhysicalMaterial material;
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
#endif`,im=`uniform sampler2D dfgLUT;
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
}`,sm=`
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_m=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Dm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,km=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wm=`float getShadowMask() {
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
}`,Xm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform float backgroundBlurriness;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u0=`#include <common>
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
}`,d0=`#if DEPTH_PACKING == 3200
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
}`,f0=`#define DISTANCE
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
}`,p0=`#define DISTANCE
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,g0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`uniform float scale;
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
}`,x0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,b0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,A0=`#define PHONG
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
}`,R0=`#define PHONG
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
}`,C0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,L0=`#define TOON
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
}`,I0=`#define TOON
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
}`,D0=`uniform float size;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 color;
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
}`,O0=`uniform float rotation;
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
}`,B0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:ap,alphahash_pars_fragment:op,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:vp,bsdfs:xp,iridescence_fragment:_p,bumpmap_pars_fragment:Mp,clipping_planes_fragment:Sp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:bp,clipping_planes_vertex:wp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:Ap,color_vertex:Rp,common:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Lp,displacementmap_vertex:Ip,emissivemap_fragment:Dp,emissivemap_pars_fragment:Np,colorspace_fragment:Up,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:Bp,envmap_pars_fragment:zp,envmap_pars_vertex:kp,envmap_physical_pars_fragment:Kp,envmap_vertex:Gp,fog_vertex:Hp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_pars_fragment:Yp,lights_lambert_fragment:$p,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:em,lights_phong_pars_fragment:tm,lights_physical_fragment:nm,lights_physical_pars_fragment:im,lights_fragment_begin:sm,lights_fragment_maps:rm,lights_fragment_end:am,lightprobes_pars_fragment:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:um,map_fragment:dm,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:vm,morphinstance_vertex:xm,morphcolor_vertex:_m,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:ym,normal_fragment_begin:bm,normal_fragment_maps:wm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Cm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Im,opaque_fragment:Dm,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:Fm,dithering_fragment:Om,dithering_pars_fragment:Bm,roughnessmap_fragment:zm,roughnessmap_pars_fragment:km,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Wm,skinbase_vertex:Xm,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:$m,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:Km,tonemapping_pars_fragment:Qm,transmission_fragment:jm,transmission_pars_fragment:e0,uv_pars_fragment:t0,uv_pars_vertex:n0,uv_vertex:i0,worldpos_vertex:s0,background_vert:r0,background_frag:a0,backgroundCube_vert:o0,backgroundCube_frag:l0,cube_vert:c0,cube_frag:h0,depth_vert:u0,depth_frag:d0,distance_vert:f0,distance_frag:p0,equirect_vert:m0,equirect_frag:g0,linedashed_vert:v0,linedashed_frag:x0,meshbasic_vert:_0,meshbasic_frag:M0,meshlambert_vert:S0,meshlambert_frag:y0,meshmatcap_vert:b0,meshmatcap_frag:w0,meshnormal_vert:E0,meshnormal_frag:T0,meshphong_vert:A0,meshphong_frag:R0,meshphysical_vert:C0,meshphysical_frag:P0,meshtoon_vert:L0,meshtoon_frag:I0,points_vert:D0,points_frag:N0,shadow_vert:U0,shadow_frag:F0,sprite_vert:O0,sprite_frag:B0},Ne={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},On={basic:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:on([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:on([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:on([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new xe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:on([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:on([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:on([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:on([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:on([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:on([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:on([Ne.common,Ne.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:on([Ne.lights,Ne.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};On.physical={uniforms:on([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Gr={r:0,b:0,g:0},z0=new rt,vu=new Qe;vu.set(-1,0,0,0,1,0,0,0,1);function k0(i,e,t,n,s,r){const a=new xe(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(M){let y=M.isScene===!0?M.background:null;if(y&&y.isTexture){const _=M.backgroundBlurriness>0;y=e.get(y,_)}return y}function m(M){let y=!1;const _=f(M);_===null?p(a,o):_&&_.isColor&&(p(_,1),y=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(M,y){const _=f(y);_&&_.isCubeTexture?(l===void 0&&(l=new We(new bi(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:gs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=_,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(z0.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(vu),l.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new We(new Pt(2,2),new wt({name:"BackgroundMaterial",uniforms:gs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=dt.getTransfer(_.colorSpace)!==St,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,y){M.getRGB(Gr,du(i)),t.buffers.color.setClear(Gr.r,Gr.g,Gr.b,y,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,y=1){a.set(M),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:m,addToRenderList:x,dispose:g}}function G0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(I,z,Z,N,U){let G=!1;const C=u(I,N,Z,z);r!==C&&(r=C,l(r.object)),G=f(I,N,Z,U),G&&m(I,N,Z,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(I,z,Z,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,z,Z,N){const U=N.wireframe===!0;let G=n[z.id];G===void 0&&(G={},n[z.id]=G);const C=I.isInstancedMesh===!0?I.id:0;let D=G[C];D===void 0&&(D={},G[C]=D);let P=D[Z.id];P===void 0&&(P={},D[Z.id]=P);let V=P[U];return V===void 0&&(V=d(c()),P[U]=V),V}function d(I){const z=[],Z=[],N=[];for(let U=0;U<t;U++)z[U]=0,Z[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:Z,attributeDivisors:N,object:I,attributes:{},index:null}}function f(I,z,Z,N){const U=r.attributes,G=z.attributes;let C=0;const D=Z.getAttributes();for(const P in D)if(D[P].location>=0){const X=U[P];let K=G[P];if(K===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(K=I.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;C++}return r.attributesNum!==C||r.index!==N}function m(I,z,Z,N){const U={},G=z.attributes;let C=0;const D=Z.getAttributes();for(const P in D)if(D[P].location>=0){let X=G[P];X===void 0&&(P==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),P==="instanceColor"&&I.instanceColor&&(X=I.instanceColor));const K={};K.attribute=X,X&&X.data&&(K.data=X.data),U[P]=K,C++}r.attributes=U,r.attributesNum=C,r.index=N}function x(){const I=r.newAttributes;for(let z=0,Z=I.length;z<Z;z++)I[z]=0}function p(I){g(I,0)}function g(I,z){const Z=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;Z[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),U[I]!==z&&(i.vertexAttribDivisor(I,z),U[I]=z)}function M(){const I=r.newAttributes,z=r.enabledAttributes;for(let Z=0,N=z.length;Z<N;Z++)z[Z]!==I[Z]&&(i.disableVertexAttribArray(Z),z[Z]=0)}function y(I,z,Z,N,U,G,C){C===!0?i.vertexAttribIPointer(I,z,Z,U,G):i.vertexAttribPointer(I,z,Z,N,U,G)}function _(I,z,Z,N){x();const U=N.attributes,G=Z.getAttributes(),C=z.defaultAttributeValues;for(const D in G){const P=G[D];if(P.location>=0){let V=U[D];if(V===void 0&&(D==="instanceMatrix"&&I.instanceMatrix&&(V=I.instanceMatrix),D==="instanceColor"&&I.instanceColor&&(V=I.instanceColor)),V!==void 0){const X=V.normalized,K=V.itemSize,ae=e.get(V);if(ae===void 0)continue;const q=ae.buffer,he=ae.type,le=ae.bytesPerElement,ve=he===i.INT||he===i.UNSIGNED_INT||V.gpuType===ll;if(V.isInterleavedBufferAttribute){const ge=V.data,_e=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Oe=V.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Te=0;Te<P.locationSize;Te++)g(P.location+Te,ge.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Te=0;Te<P.locationSize;Te++)p(P.location+Te);i.bindBuffer(i.ARRAY_BUFFER,q);for(let Te=0;Te<P.locationSize;Te++)y(P.location+Te,K/P.locationSize,he,X,_e*le,(Oe+K/P.locationSize*Te)*le,ve)}else{if(V.isInstancedBufferAttribute){for(let ge=0;ge<P.locationSize;ge++)g(P.location+ge,V.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<P.locationSize;ge++)p(P.location+ge);i.bindBuffer(i.ARRAY_BUFFER,q);for(let ge=0;ge<P.locationSize;ge++)y(P.location+ge,K/P.locationSize,he,X,K*le,K/P.locationSize*ge*le,ve)}}else if(C!==void 0){const X=C[D];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(P.location,X);break;case 3:i.vertexAttrib3fv(P.location,X);break;case 4:i.vertexAttrib4fv(P.location,X);break;default:i.vertexAttrib1fv(P.location,X)}}}}M()}function R(){F();for(const I in n){const z=n[I];for(const Z in z){const N=z[Z];for(const U in N){const G=N[U];for(const C in G)h(G[C].object),delete G[C];delete N[U]}}delete n[I]}}function w(I){if(n[I.id]===void 0)return;const z=n[I.id];for(const Z in z){const N=z[Z];for(const U in N){const G=N[U];for(const C in G)h(G[C].object),delete G[C];delete N[U]}}delete n[I.id]}function v(I){for(const z in n){const Z=n[z];for(const N in Z){const U=Z[N];if(U[I.id]===void 0)continue;const G=U[I.id];for(const C in G)h(G[C].object),delete G[C];delete U[I.id]}}}function E(I){for(const z in n){const Z=n[z],N=I.isInstancedMesh===!0?I.id:0,U=Z[N];if(U!==void 0){for(const G in U){const C=U[G];for(const D in C)h(C[D].object),delete C[D];delete U[G]}delete Z[N],Object.keys(Z).length===0&&delete n[z]}}}function F(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:M}}function H0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function V0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==kn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==xn&&v!==Pn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Ke("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,maxSamples:R,samples:w}}function W0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new vi,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const M=r?0:n,y=M*4;let _=g.clippingState||null;c.value=_,_=h(m,d,y,f);for(let R=0;R!==y;++R)_[R]=t[R];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,m!==!0||p===null){const g=f+x*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,_=f;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(M,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}class Pl extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new bl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Li});r.uniforms.tEquirect.value=t;const a=new We(s,r),o=t.minFilter;return t.minFilter===bn&&(t.minFilter=$t),new Zo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const qc=256,X0=3,q0=20,xu=256,_u=16,Y0=3,$0=new T,Z0=new xe;class nr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zo(1,10,null),this._boxMesh=new We(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=$0}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Z0));const p=new Zo(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$c(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qc,Yh(e))}_fromTexture(e,t){e.mapping===hs||e.mapping===Xs?this._setSize(e.image.length===0?qc:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Yc(e,!1,!1),n=Math.log2(e)-X0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===hs||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=$c()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=K0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_u);for(let a=0;a<=n;a++){const o=nr.lodToRoughness(a,n);if(a>n-Y0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(xu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Q0());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Yc(i,e,t){return new Pl(i,{minFilter:bn,generateMipmaps:e,type:fn,colorSpace:na,depthBuffer:t})}function rr(i,e,t){return new wt({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Kt,blending:Li,depthTest:!1,depthWrite:!1})}function J0(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xu}u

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
	`)}function K0(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_u}},`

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
	`)}function Q0(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${q0}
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
	`)}function $c(){return rr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zc(){return rr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function j0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ya||f===ba)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const x=new Pl(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ya||f===ba,x=f===hs||f===Xs;if(m||x){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new nr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const M=d.image;return m&&M&&M.height>0||x&&M&&c(M)?(n===null&&(n=new nr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ya?d.mapping=hs:f===ba&&(d.mapping=Xs),d}function c(d){let f=0;const m=6;for(let x=0;x<m;x++)d[x]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){const x=m.attributes;for(const p in x)e.update(x[p],i.ARRAY_BUFFER)}function u(m){const x=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const M=x!==null?x.array.length:p.array.length/3-1,y=p.count>=65535?Qh:Kh,_=new y(Math.ceil(M/3)*6,1),R=_.array;if(x!==null){const v=x.array;g=x.version;for(let E=0,F=0;E<M;E+=3){const L=v[E+0],I=v[E+1],z=v[E+2];R[F++]=L,R[F++]=I,R[F++]=I,R[F++]=z,R[F++]=z,R[F++]=L}}else{g=p.version;for(let v=0,E=0;v<M;v+=3){const F=v+0,L=v+1,I=v+2;R[E++]=F,R[E++]=L,R[E++]=L,R[E++]=I,R[E++]=I,R[E++]=F}}_.version=g;const w=r.get(m);w&&e.remove(w),r.set(m,_)}function d(m){const x=r.get(m);if(x){const p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function ng(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let p=0;p<f;p++)x+=d[p];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ig(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:mt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function sg(i,e,t){const n=new WeakMap,s=new Lt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let F=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,R=1;_>e.maxTextureSize&&(R=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*R*4*u),v=new $h(w,_,R,u);v.type=Pn,v.needsUpdate=!0;const E=y*4;for(let L=0;L<u;L++){const I=p[L],z=g[L],Z=M[L],N=_*R*4*L;for(let U=0;U<I.count;U++){const G=U*E;f===!0&&(s.fromBufferAttribute(I,U),w[N+G+0]=s.x,w[N+G+1]=s.y,w[N+G+2]=s.z,w[N+G+3]=0),m===!0&&(s.fromBufferAttribute(z,U),w[N+G+4]=s.x,w[N+G+5]=s.y,w[N+G+6]=s.z,w[N+G+7]=0),x===!0&&(s.fromBufferAttribute(Z,U),w[N+G+8]=s.x,w[N+G+9]=s.y,w[N+G+10]=s.z,w[N+G+11]=Z.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new ue(_,R)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function rg(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const ag={[nl]:"LINEAR_TONE_MAPPING",[il]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[da]:"ACES_FILMIC_TONE_MAPPING",[al]:"AGX_TONE_MAPPING",[ol]:"NEUTRAL_TONE_MAPPING",[rl]:"CUSTOM_TONE_MAPPING"};function og(i,e,t,n,s,r){const a=new pn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ft;h.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ze([0,2,0,0,2,0],2));const u=new fu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new We(h,u),f=new Cl(-1,1,1,-1,0,1);let m=null,x=null,p=!1,g,M=null,y=[],_=!1;this.setSize=function(R,w){a.setSize(R,w),o!==null&&o.setSize(R,w),c!==null&&c.setSize(R,w);for(let v=0;v<y.length;v++){const E=y[v];E.setSize&&E.setSize(R,w)}},this.setEffects=function(R){y=R,_=y.length>0&&y[0].isRenderPass===!0;const w=a.width,v=a.height;y.length>0&&o===null&&(o=new pn(w,v,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new pn(w,v,{type:fn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&y.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new ds(w,v),r===!0&&(l.format=_i,l.type=us)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<y.length;F++){const L=y[F];L.setSize&&L.setSize(w,v),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(R,w){if(p||R.toneMapping===ii&&y.length===0)return!1;if(M=w,w!==null){const v=w.width,E=w.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return _===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=ii,!0},this.hasRenderPass=function(){return _},this.end=function(R,w){R.toneMapping=g,p=!0;let v=a,E=o;for(let F=0;F<y.length;F++){const L=y[F];L.enabled!==!1&&(L.render(R,E,v,w),L.needsSwap!==!1&&(v=E,E=E===o?c:o))}if(m!==R.outputColorSpace||x!==R.toneMapping){m=R.outputColorSpace,x=R.toneMapping,u.defines={},dt.getTransfer(m)===St&&(u.defines.SRGB_TRANSFER="");const F=ag[x];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(M),R.render(d,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Mu=new Qt,Su=new ds(1,1),yu=new nu(1),bu=new $h,wu=new Vd,Eu=new bl,Jc=[],Kc=[],Qc=new Float32Array(16),jc=new Float32Array(9),eh=new Float32Array(4);function _s(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Jc[s];if(r===void 0&&(r=new Float32Array(s),Jc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=Kc[e];t===void 0&&(t=new Int32Array(e),Kc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function cg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function dg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;eh.set(n),i.uniformMatrix2fv(this.addr,!1,eh),Gt(t,n)}}function fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;jc.set(n),i.uniformMatrix3fv(this.addr,!1,jc),Gt(t,n)}}function pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;Qc.set(n),i.uniformMatrix4fv(this.addr,!1,Qc),Gt(t,n)}}function mg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function _g(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function _a(i){return i.version===0&&(i.compareFunction=Wh,i.needsUpdate=!0),i}function bg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_a(Su):r=Mu,t.setTexture2D(e||r,s)}function wg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function Eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_a(yu):r=Eu,t.setTextureCube(e||r,s)}function Tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bu,s)}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return Mg;case 36295:return Sg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Rg(i,e){i.uniform1fv(this.addr,e)}function Cg(i,e){const t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function Pg(i,e){const t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function Lg(i,e){const t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function Ig(i,e){const t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dg(i,e){const t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ng(i,e){const t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ug(i,e){i.uniform1iv(this.addr,e)}function Fg(i,e){i.uniform2iv(this.addr,e)}function Og(i,e){i.uniform3iv(this.addr,e)}function Bg(i,e){i.uniform4iv(this.addr,e)}function zg(i,e){i.uniform1uiv(this.addr,e)}function kg(i,e){i.uniform2uiv(this.addr,e)}function Gg(i,e){i.uniform3uiv(this.addr,e)}function Hg(i,e){i.uniform4uiv(this.addr,e)}function Vg(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_a(Su):a=Mu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Wg(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function Xg(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_a(yu):a=Eu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function qg(i,e,t){const n=this.cache,s=e.length,r=xa(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||bu,r[a])}function Yg(i){switch(i){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Lg;case 35674:return Ig;case 35675:return Dg;case 35676:return Ng;case 5124:case 35670:return Ug;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return Bg;case 5125:return zg;case 36294:return kg;case 36295:return Gg;case 36296:return Hg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class $g{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class Zg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yg(t.type)}}class Jg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const to=/(\w+)(\])?(\[|\.)?/g;function th(i,e){i.seq.push(e),i.map[e.id]=e}function Kg(i,e,t){const n=i.name,s=n.length;for(to.lastIndex=0;;){const r=to.exec(n),a=to.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){th(t,l===void 0?new $g(o,i,e):new Zg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Jg(o),th(t,u)),t=u}}}class Kr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Kg(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function nh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Qg=37297;let jg=0;function ev(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const ih=new Qe;function tv(i){dt._getMatrix(ih,dt.workingColorSpace,i);const e=`mat3( ${ih.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ia:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function sh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),o)}else return r}function nv(i,e){const t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const iv={[nl]:"Linear",[il]:"Reinhard",[sl]:"Cineon",[da]:"ACESFilmic",[al]:"AgX",[ol]:"Neutral",[rl]:"Custom"};function sv(i,e){const t=iv[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Hr=new T;function rv(){dt.getLuminanceCoefficients(Hr);const i=Hr.x.toFixed(4),e=Hr.y.toFixed(4),t=Hr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function ov(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ks(i){return i!==""}function rh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ah(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(i){return i.replace(cv,hv)}function hv(i,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ko(t)}const uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(i){return i.replace(uv,dv)}function dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const fv={[qr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function pv(i){return fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const mv={[Xs]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const vv={[Nh]:"ENVMAP_BLENDING_MULTIPLY",[ld]:"ENVMAP_BLENDING_MIX",[cd]:"ENVMAP_BLENDING_ADD"};function xv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vv[i.combine]||"ENVMAP_BLENDING_NONE"}function _v(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=pv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(t),u=xv(t),d=av(t),f=ov(r),m=s.createProgram();let x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ks).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(x=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[lh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?st.tonemapping_pars_fragment:"",t.toneMapping!==ii?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=Ko(a),a=rh(a,t),a=ah(a,t),o=Ko(o),o=rh(o,t),o=ah(o,t),a=oh(a),o=oh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=g+x+a,y=g+p+o,_=nh(s,s.VERTEX_SHADER,M),R=nh(s,s.FRAGMENT_SHADER,y);s.attachShader(m,_),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function w(L){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(m)||"",z=s.getShaderInfoLog(_)||"",Z=s.getShaderInfoLog(R)||"",N=I.trim(),U=z.trim(),G=Z.trim();let C=!0,D=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,R);else{const P=sh(s,_,"vertex"),V=sh(s,R,"fragment");mt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+P+`
`+V)}else N!==""?Ke("WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(D=!1);D&&(L.diagnostics={runnable:C,programLog:N,vertexShader:{log:U,prefix:x},fragmentShader:{log:G,prefix:p}})}s.deleteShader(_),s.deleteShader(R),v=new Kr(s,m),E=lv(s,m)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,Qg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=jg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=R,this}let Mv=0;class Sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new yv(e),t.set(e,n)),n}}class yv{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}}function bv(i){return i===Ni||i===ea||i===ta}function wv(i,e,t,n,s,r){const a=new _l,o=new Sv,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,E,F,L,I,z){const Z=L.fog,N=I.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,C=e.get(v.envMap||U,G),D=d[v.type];let P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&Ke("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,X=V!==void 0?V.length:0;let K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let ae,q,he,le;if(D){const De=On[D];ae=De.vertexShader,q=De.fragmentShader}else{ae=v.vertexShader,q=v.fragmentShader;const De=o.getVertexShaderStage(v),yt=o.getFragmentShaderStage(v);o.update(v,De,yt),he=De.id,le=yt.id}const ve=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),_e=I.isInstancedMesh===!0,Oe=I.isBatchedMesh===!0,Te=!!v.map,Pe=!!v.matcap,Ae=!!C,ie=Ae&&C.isPMREMTexture===!0,fe=!!v.aoMap,J=!!v.lightMap,pe=!!v.bumpMap&&v.wireframe===!1,$=!!v.normalMap,me=!!v.displacementMap,Re=!!v.emissiveMap,ze=!!v.metalnessMap,Ie=!!v.roughnessMap,Ge=v.anisotropy>0,H=v.clearcoat>0,Xe=v.diffuseRoughness>0,qe=v.dispersion>0,je=v.retroreflectivity>0,Me=v.iridescence>0,ct=v.sheen>0,Fe=v.transmission>0,k=Ge&&!!v.anisotropyMap,b=H&&!!v.clearcoatMap,S=H&&!!v.clearcoatNormalMap,B=H&&!!v.clearcoatRoughnessMap,j=Xe&&!!v.diffuseRoughnessMap,Y=Me&&!!v.iridescenceMap,de=Me&&!!v.iridescenceThicknessMap,ce=ct&&!!v.sheenColorMap,te=ct&&!!v.sheenRoughnessMap,ne=!!v.specularMap,Se=!!v.specularColorMap,O=!!v.specularIntensityMap,oe=Fe&&!!v.transmissionMap,re=Fe&&!!v.thicknessMap,we=!!v.gradientMap,ye=!!v.alphaMap,Ee=v.alphaTest>0,$e=!!v.alphaHash,at=!!v.extensions;let be=ii;v.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(be=i.toneMapping);const Je=ie?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,it={shaderID:D,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:q,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:le,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:Oe,batchingColor:Oe&&I._colorsTexture!==null,instancing:_e,instancingColor:_e&&I.instanceColor!==null,instancingMorph:_e&&I.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Te,matcap:Pe,envMap:Ae,envMapMode:Ae&&C.mapping,envMapPMREM:ie,envMapMaxLod:ie?Je.length-1:null,envMapSize:ie?Je[0].width:null,aoMap:fe,lightMap:J,bumpMap:pe,normalMap:$,displacementMap:me,emissiveMap:Re,normalMapObjectSpace:$&&v.normalMapType===dd,normalMapTangentSpace:$&&v.normalMapType===Xo,packedNormalMap:$&&v.normalMapType===Xo&&bv(v.normalMap.format),metalnessMap:ze,roughnessMap:Ie,anisotropy:Ge,anisotropyMap:k,clearcoat:H,clearcoatMap:b,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:Xe,diffuseRoughnessMap:j,dispersion:qe,retroreflection:je,iridescence:Me,iridescenceMap:Y,iridescenceThicknessMap:de,sheen:ct,sheenColorMap:ce,sheenRoughnessMap:te,specularMap:ne,specularColorMap:Se,specularIntensityMap:O,transmission:Fe,transmissionMap:oe,thicknessMap:re,gradientMap:we,opaque:v.transparent===!1&&v.blending===Mi&&v.alphaToCoverage===!1,alphaMap:ye,alphaTest:Ee,alphaHash:$e,combine:v.combine,mapUv:Te&&f(v.map.channel),aoMapUv:fe&&f(v.aoMap.channel),lightMapUv:J&&f(v.lightMap.channel),bumpMapUv:pe&&f(v.bumpMap.channel),normalMapUv:$&&f(v.normalMap.channel),displacementMapUv:me&&f(v.displacementMap.channel),emissiveMapUv:Re&&f(v.emissiveMap.channel),metalnessMapUv:ze&&f(v.metalnessMap.channel),roughnessMapUv:Ie&&f(v.roughnessMap.channel),anisotropyMapUv:k&&f(v.anisotropyMap.channel),clearcoatMapUv:b&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(v.sheenRoughnessMap.channel),specularMapUv:ne&&f(v.specularMap.channel),specularColorMapUv:Se&&f(v.specularColorMap.channel),specularIntensityMapUv:O&&f(v.specularIntensityMap.channel),transmissionMapUv:oe&&f(v.transmissionMap.channel),thicknessMapUv:re&&f(v.thicknessMap.channel),alphaMapUv:ye&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&($||Ge),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Te||ye),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&$===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Te&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===St,decodeVideoTextureEmissive:Re&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===St,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===gt,flipSided:v.side===Kt,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:at&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&v.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function x(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)E.push(F),E.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(p(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function p(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const E=d[v.type];let F;if(E){const L=On[E];F=tr.clone(L.uniforms)}else F=v.uniforms;return F}function y(v,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new _v(i,E,v,s),l.push(F),h.set(E,F)),F}function _(v){if(--v.usedTimes===0){const E=l.indexOf(v);l[E]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:_,releaseShaderCache:R,programs:l,dispose:w}}function Ev(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ch(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function hh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,x,p,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:p,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=m,M.materialVariant=a(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=p,M.group=g),e++,M}function c(d,f,m,x,p,g,M){M.reversedDepth===!0&&(p=-p);const y=o(d,f,m,x,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):t.push(y)}function l(d,f,m,x,p,g){const M=o(d,f,m,x,p,g);m.transmission>0?n.unshift(M):m.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||Tv),n.length>1&&n.sort(f||ch),s.length>1&&s.sort(f||ch)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Av(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new hh,i.set(n,[a])):s>=r.length?(a=new hh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Rv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new T,color:new xe};break;case"SpotLight":t={position:new T,direction:new T,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function Cv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Pv=0;function Lv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){const e=new Rv,t=Cv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new rt,a=new rt;function o(l){let h=0,u=0,d=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,M=0,y=0,_=0,R=0,w=0,v=0,E=0,F=0,L=0;l.sort(Lv);for(let z=0,Z=l.length;z<Z;z++){const N=l[z],U=N.color,G=N.intensity,C=N.distance;let D=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ni?D=N.shadow.map.texture:D=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*G,u+=U.g*G,d+=U.b*G;else if(N.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(N.sh.coefficients[P],G);L++}else if(N.isSunLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=D;const K=V.getViewportCount();for(let ae=0;ae<K;ae++)n.sunShadowMatrix[x+ae]=V.getMatrix(ae),n.sunShadowCascade[x+ae]=V._cascadeData[ae];x+=K,m++}n.sun[f]=P,f++}else if(N.isDirectionalLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=N.shadow.matrix,R++}n.directional[p]=P,p++}else if(N.isSpotLight){const P=e.get(N);P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(U).multiplyScalar(G),P.distance=C,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,n.spot[M]=P;const V=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,V.updateMatrices(N),N.castShadow&&F++),n.spotLightMatrix[M]=V.matrix,N.castShadow){const X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=D,v++}M++}else if(N.isRectAreaLight){const P=e.get(N);P.color.copy(U).multiplyScalar(G),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=P,y++}else if(N.isPointLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),P.distance=N.distance,P.decay=N.decay,N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=P,g++}else if(N.isHemisphereLight){const P=e.get(N);P.skyColor.copy(N.color).multiplyScalar(G),P.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[_]=P,_++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.sunLength!==f||I.directionalLength!==p||I.pointLength!==g||I.spotLength!==M||I.rectAreaLength!==y||I.hemiLength!==_||I.numSunShadows!==m||I.numDirectionalShadows!==R||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==E||I.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=y,n.point.length=g,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=L,I.sunLength=f,I.directionalLength=p,I.pointLength=g,I.spotLength=M,I.rectAreaLength=y,I.hemiLength=_,I.numSunShadows=m,I.numDirectionalShadows=R,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=E,I.numLightProbes=L,n.version=Pv++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,p=0;const g=h.matrixWorldInverse;for(let M=0,y=l.length;M<y;M++){const _=l[M];if(_.isSunLight){const R=n.sun[u];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),u++}else if(_.isDirectionalLight){const R=n.directional[d];R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(_.isSpotLight){const R=n.spot[m];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const R=n.rectArea[x];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(_.width*.5,0,0),R.halfHeight.set(0,_.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(_.matrixWorld),R.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const R=n.hemi[p];R.direction.setFromMatrixPosition(_.matrixWorld),R.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function uh(i){const e=new Iv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new uh(i),e.set(s,[o])):r>=a.length?(o=new uh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Uv=`uniform sampler2D shadow_pass;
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
}`,Fv=[new T(1,0,0),new T(-1,0,0),new T(0,1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1)],Ov=[new T(0,-1,0),new T(0,-1,0),new T(0,0,1),new T(0,0,-1),new T(0,-1,0),new T(0,-1,0)],dh=new rt,Is=new T,no=new T;function Bv(i,e,t){let n=new Js;const s=new ue,r=new ue,a=new Lt,o=new qf,c=new Yf,l={},h=t.maxTextureSize,u={[Di]:Kt,[Kt]:Di,[gt]:gt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Nv,fragmentShader:Uv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ft;m.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new We(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qr;let g=this.type;this.render=function(w,v,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Vu&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qr);const F=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Li),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const Z=g!==this.type;Z&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=w.length;N<U;N++){const G=w[N],C=G.shadow;if(C===void 0){Ke("WebGLShadowMap:",G,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const D=C.getFrameExtents();s.multiply(D),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,C.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=P,C.map===null||Z===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Bs){if(G.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new pn(s.x,s.y,{format:Ni,type:fn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),C.map.texture.name=G.name+".shadowMap",C.map.depthTexture=new ds(s.x,s.y,Pn),C.map.depthTexture.name=G.name+".shadowMapDepth",C.map.depthTexture.format=Si,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt}else G.isPointLight?(C.map=new Pl(s.x),C.map.depthTexture=new nu(s.x,Wn)):(C.map=new pn(s.x,s.y),C.map.depthTexture=new ds(s.x,s.y,Wn)),C.map.depthTexture.name=G.name+".shadowMap",C.map.depthTexture.format=Si,this.type===qr?(C.map.depthTexture.compareFunction=P?Vh:Hh,C.map.depthTexture.minFilter=$t,C.map.depthTexture.magFilter=$t):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const V=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();G.isPointLight!==!0&&C.updateMatrices(G,E);const X=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:E.layers;for(let K=0;K<V;K++){const ae=C.getCamera(K);if(G.isPointLight){const q=C.camera,he=C.matrix,le=G.distance||q.far;le!==q.far&&(q.far=le,q.updateProjectionMatrix()),Is.setFromMatrixPosition(G.matrixWorld),q.position.copy(Is),no.copy(q.position),no.add(Fv[K]),q.up.copy(Ov[K]),q.lookAt(no),q.updateMatrixWorld(),he.makeTranslation(-Is.x,-Is.y,-Is.z),dh.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),C._frustum.setFromProjectionMatrix(dh,q.coordinateSystem,q.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,K),i.clear();else{K===0&&(i.setRenderTarget(C.map),i.clear());const q=C.getViewport(K);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(a)}n=C.getFrustum(K),_(v,E,ae,G,X,this.type)}C.isPointLightShadow!==!0&&this.type===Bs&&M(C,E),C.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,L,I)};function M(w,v){const E=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new pn(s.x,s.y,{format:Ni,type:fn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,E,f,x,null)}function y(w,v,E,F){let L=null;const I=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)L=I;else if(L=E.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const z=L.uuid,Z=v.uuid;let N=l[z];N===void 0&&(N={},l[z]=N);let U=N[Z];U===void 0&&(U=L.clone(),N[Z]=U,v.addEventListener("dispose",R)),L=U}if(L.visible=v.visible,L.wireframe=v.wireframe,F===Bs?L.side=v.shadowSide!==null?v.shadowSide:v.side:L.side=v.shadowSide!==null?v.shadowSide:u[v.side],L.alphaMap=v.alphaMap,L.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,L.map=v.map,L.clipShadows=v.clipShadows,L.clippingPlanes=v.clippingPlanes,L.clipIntersection=v.clipIntersection,L.displacementMap=v.displacementMap,L.displacementScale=v.displacementScale,L.displacementBias=v.displacementBias,L.wireframeLinewidth=v.wireframeLinewidth,L.linewidth=v.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const z=i.properties.get(L);z.light=E}return L}function _(w,v,E,F,L,I){if(w.visible===!1)return;if(w.layers.test(L)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===Bs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const N=e.update(w),U=w.material;if(Array.isArray(U)){const G=N.groups;for(let C=0,D=G.length;C<D;C++){const P=G[C],V=U[P.materialIndex];if(V&&V.visible){const X=y(w,V,F,I);w.onBeforeShadow(i,w,v,E,N,X,P),i.renderBufferDirect(E,null,N,X,w,P),w.onAfterShadow(i,w,v,E,N,X,P)}}}else if(U.visible){const G=y(w,U,F,I);w.onBeforeShadow(i,w,v,E,N,G,null),i.renderBufferDirect(E,null,N,G,w,null),w.onAfterShadow(i,w,v,E,N,G,null)}}const Z=w.children;for(let N=0,U=Z.length;N<U;N++)_(Z[N],v,E,F,L,I)}function R(w){w.target.removeEventListener("dispose",R);for(const E in l){const F=l[E],L=w.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function zv(i,e){function t(){let O=!1;const oe=new Lt;let re=null;const we=new Lt(0,0,0,0);return{setMask:function(ye){re!==ye&&!O&&(i.colorMask(ye,ye,ye,ye),re=ye)},setLocked:function(ye){O=ye},setClear:function(ye,Ee,$e,at,be){be===!0&&(ye*=at,Ee*=at,$e*=at),oe.set(ye,Ee,$e,at),we.equals(oe)===!1&&(i.clearColor(ye,Ee,$e,at),we.copy(oe))},reset:function(){O=!1,re=null,we.set(-1,0,0,0)}}}function n(){let O=!1,oe=!1,re=null,we=null,ye=null;return{setReversed:function(Ee){if(oe!==Ee){const $e=e.get("EXT_clip_control");Ee?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),oe=Ee;const at=ye;ye=null,this.setClear(at)}},getReversed:function(){return oe},setTest:function(Ee){Ee?ge(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Ee){re!==Ee&&!O&&(i.depthMask(Ee),re=Ee)},setFunc:function(Ee){if(oe&&(Ee=yd[Ee]),we!==Ee){switch(Ee){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case Ws:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}we=Ee}},setLocked:function(Ee){O=Ee},setClear:function(Ee){ye!==Ee&&(ye=Ee,oe&&(Ee=1-Ee),i.clearDepth(Ee))},reset:function(){O=!1,re=null,we=null,ye=null,oe=!1}}}function s(){let O=!1,oe=null,re=null,we=null,ye=null,Ee=null,$e=null,at=null,be=null;return{setTest:function(Je){O||(Je?ge(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Je){oe!==Je&&!O&&(i.stencilMask(Je),oe=Je)},setFunc:function(Je,it,De){(re!==Je||we!==it||ye!==De)&&(i.stencilFunc(Je,it,De),re=Je,we=it,ye=De)},setOp:function(Je,it,De){(Ee!==Je||$e!==it||at!==De)&&(i.stencilOp(Je,it,De),Ee=Je,$e=it,at=De)},setLocked:function(Je){O=Je},setClear:function(Je){be!==Je&&(i.clearStencil(Je),be=Je)},reset:function(){O=!1,oe=null,re=null,we=null,ye=null,Ee=null,$e=null,at=null,be=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],x=null,p=!1,g=null,M=null,y=null,_=null,R=null,w=null,v=null,E=new xe(0,0,0),F=0,L=!1,I=null,z=null,Z=null,N=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,D=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(P)[1]),C=D>=1):P.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),C=D>=2);let V=null,X={};const K=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),q=new Lt().fromArray(K),he=new Lt().fromArray(ae);function le(O,oe,re,we){const ye=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(O,Ee),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $e=0;$e<re;$e++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,we,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(oe+$e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return Ee}const ve={};ve[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(Ws),pe(!1),$(jl),ge(i.CULL_FACE),fe(Li);function ge(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function _e(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Oe(O,oe){return d[O]!==oe?(i.bindFramebuffer(O,oe),d[O]=oe,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=oe),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Te(O,oe){let re=m,we=!1;if(O){re=f.get(oe),re===void 0&&(re=[],f.set(oe,re));const ye=O.textures;if(re.length!==ye.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,$e=ye.length;Ee<$e;Ee++)re[Ee]=i.COLOR_ATTACHMENT0+Ee;re.length=ye.length,we=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,we=!0);we&&i.drawBuffers(re)}function Pe(O){return x!==O?(i.useProgram(O),x=O,!0):!1}const Ae={[rs]:i.FUNC_ADD,[Xu]:i.FUNC_SUBTRACT,[qu]:i.FUNC_REVERSE_SUBTRACT};Ae[Yu]=i.MIN,Ae[$u]=i.MAX;const ie={[Zu]:i.ZERO,[Ju]:i.ONE,[Ku]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[id]:i.SRC_ALPHA_SATURATE,[td]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Qu]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[nd]:i.ONE_MINUS_DST_COLOR,[ed]:i.ONE_MINUS_DST_ALPHA,[sd]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[ad]:i.CONSTANT_ALPHA,[od]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,oe,re,we,ye,Ee,$e,at,be,Je){if(O===Li){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(ge(i.BLEND),p=!0),O!==Wu){if(O!==g||Je!==L){if((M!==rs||R!==rs)&&(i.blendEquation(i.FUNC_ADD),M=rs,R=rs),Je)switch(O){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:mt("WebGLState: Invalid blending: ",O);break}else switch(O){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",O);break}y=null,_=null,w=null,v=null,E.set(0,0,0),F=0,g=O,L=Je}return}ye=ye||oe,Ee=Ee||re,$e=$e||we,(oe!==M||ye!==R)&&(i.blendEquationSeparate(Ae[oe],Ae[ye]),M=oe,R=ye),(re!==y||we!==_||Ee!==w||$e!==v)&&(i.blendFuncSeparate(ie[re],ie[we],ie[Ee],ie[$e]),y=re,_=we,w=Ee,v=$e),(at.equals(E)===!1||be!==F)&&(i.blendColor(at.r,at.g,at.b,be),E.copy(at),F=be),g=O,L=!1}function J(O,oe){O.side===gt?_e(i.CULL_FACE):ge(i.CULL_FACE);let re=O.side===Kt;oe&&(re=!re),pe(re),O.blending===Mi&&O.transparent===!1?fe(Li):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const we=O.stencilWrite;o.setTest(we),we&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){I!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),I=O)}function $(O){O!==Gu?(ge(i.CULL_FACE),O!==z&&(O===jl?i.cullFace(i.BACK):O===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),z=O}function me(O){O!==Z&&(C&&i.lineWidth(O),Z=O)}function Re(O,oe,re){O?(ge(i.POLYGON_OFFSET_FILL),(N!==oe||U!==re)&&(N=oe,U=re,a.getReversed()&&(oe=-oe,re=-re),i.polygonOffset(oe,re))):_e(i.POLYGON_OFFSET_FILL)}function ze(O){O?ge(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=i.TEXTURE0+G-1),V!==O&&(i.activeTexture(O),V=O)}function Ge(O,oe,re){re===void 0&&(V===null?re=i.TEXTURE0+G-1:re=V);let we=X[re];we===void 0&&(we={type:void 0,texture:void 0},X[re]=we),(we.type!==O||we.texture!==oe)&&(V!==re&&(i.activeTexture(re),V=re),i.bindTexture(O,oe||ve[O]),we.type=O,we.texture=oe)}function H(){const O=X[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Xe(){try{i.compressedTexImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function qe(){try{i.compressedTexImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function je(){try{i.texSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Me(){try{i.texSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function ct(){try{i.compressedTexSubImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function k(){try{i.texStorage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function b(){try{i.texStorage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function S(){try{i.texImage2D(...arguments)}catch(O){mt("WebGLState:",O)}}function B(){try{i.texImage3D(...arguments)}catch(O){mt("WebGLState:",O)}}function j(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function Y(O,oe){u[O]!==oe&&(i.pixelStorei(O,oe),u[O]=oe)}function de(O){q.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),q.copy(O))}function ce(O){he.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function te(O,oe){let re=l.get(oe);re===void 0&&(re=new WeakMap,l.set(oe,re));let we=re.get(O);we===void 0&&(we=i.getUniformBlockIndex(oe,O.name),i.uniformBlockBinding(oe,we,we),re.set(O,we))}function ne(O,oe,re){const ye=l.get(oe).get(O);c[ye]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,re),c[ye]=re)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,X={},d={},c={},f=new WeakMap,m=[],x=null,p=!1,g=null,M=null,y=null,_=null,R=null,w=null,v=null,E=new xe(0,0,0),F=0,L=!1,I=null,z=null,Z=null,N=null,U=null,q.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:_e,bindFramebuffer:Oe,drawBuffers:Te,useProgram:Pe,setBlending:fe,setMaterial:J,setFlipSided:pe,setCullFace:$,setLineWidth:me,setPolygonOffset:Re,setScissorTest:ze,activeTexture:Ie,bindTexture:Ge,unbindTexture:H,compressedTexImage2D:Xe,compressedTexImage3D:qe,texImage2D:S,texImage3D:B,pixelStorei:Y,getParameter:j,updateUBOMapping:te,uniformBlockBinding:ne,texStorage2D:k,texStorage3D:b,texSubImage2D:je,texSubImage3D:Me,compressedTexSubImage2D:ct,compressedTexSubImage3D:Fe,scissor:de,viewport:ce,reset:Se}}function kv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,x=new FinalizationRegistry(b=>m.delete(b));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,S){return p?new OffscreenCanvas(b,S):$s("canvas")}function M(b,S,B){let j=1;const Y=k(b);if((Y.width>B||Y.height>B)&&(j=B/Math.max(Y.width,Y.height)),j<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const de=Math.floor(j*Y.width),ce=Math.floor(j*Y.height);d===void 0&&(d=g(de,ce));const te=S?g(de,ce):d;return te.width=de,te.height=ce,te.getContext("2d").drawImage(b,0,0,de,ce),Ke("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+de+"x"+ce+")."),te}else return"data"in b&&Ke("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),b;return b}function y(b){return b.generateMipmaps}function _(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(b,S,B,j,Y,de=!1){if(b!==null){if(i[b]!==void 0)return i[b];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;j&&(ce=e.get("EXT_texture_norm16"),ce||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=S;if(S===i.RED&&(B===i.FLOAT&&(te=i.R32F),B===i.HALF_FLOAT&&(te=i.R16F),B===i.UNSIGNED_BYTE&&(te=i.R8),B===i.UNSIGNED_SHORT&&ce&&(te=ce.R16_EXT),B===i.SHORT&&ce&&(te=ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.R8UI),B===i.UNSIGNED_SHORT&&(te=i.R16UI),B===i.UNSIGNED_INT&&(te=i.R32UI),B===i.BYTE&&(te=i.R8I),B===i.SHORT&&(te=i.R16I),B===i.INT&&(te=i.R32I)),S===i.RG&&(B===i.FLOAT&&(te=i.RG32F),B===i.HALF_FLOAT&&(te=i.RG16F),B===i.UNSIGNED_BYTE&&(te=i.RG8),B===i.UNSIGNED_SHORT&&ce&&(te=ce.RG16_EXT),B===i.SHORT&&ce&&(te=ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RG8UI),B===i.UNSIGNED_SHORT&&(te=i.RG16UI),B===i.UNSIGNED_INT&&(te=i.RG32UI),B===i.BYTE&&(te=i.RG8I),B===i.SHORT&&(te=i.RG16I),B===i.INT&&(te=i.RG32I)),S===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RGB8UI),B===i.UNSIGNED_SHORT&&(te=i.RGB16UI),B===i.UNSIGNED_INT&&(te=i.RGB32UI),B===i.BYTE&&(te=i.RGB8I),B===i.SHORT&&(te=i.RGB16I),B===i.INT&&(te=i.RGB32I)),S===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(te=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(te=i.RGBA16UI),B===i.UNSIGNED_INT&&(te=i.RGBA32UI),B===i.BYTE&&(te=i.RGBA8I),B===i.SHORT&&(te=i.RGBA16I),B===i.INT&&(te=i.RGBA32I)),S===i.RGB&&(B===i.UNSIGNED_SHORT&&ce&&(te=ce.RGB16_EXT),B===i.SHORT&&ce&&(te=ce.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(te=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(te=i.R11F_G11F_B10F)),S===i.RGBA){const ne=de?ia:dt.getTransfer(Y);B===i.FLOAT&&(te=i.RGBA32F),B===i.HALF_FLOAT&&(te=i.RGBA16F),B===i.UNSIGNED_BYTE&&(te=ne===St?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ce&&(te=ce.RGBA16_EXT),B===i.SHORT&&ce&&(te=ce.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(te=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(te=i.RGB5_A1)}return(te===i.R16F||te===i.R32F||te===i.RG16F||te===i.RG32F||te===i.RGBA16F||te===i.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function v(b,S){let B;return b?S===null||S===Wn||S===us?B=i.DEPTH24_STENCIL8:S===Pn?B=i.DEPTH32F_STENCIL8:S===qs&&(B=i.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Wn||S===us?B=i.DEPTH_COMPONENT24:S===Pn?B=i.DEPTH_COMPONENT32F:S===qs&&(B=i.DEPTH_COMPONENT16),B}function E(b,S){return y(b)===!0||b.isFramebufferTexture&&b.minFilter!==Jt&&b.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?S.mipmaps.length:1}function F(b){const S=new WeakRef(b);n.get(b).__ref=S,m.add(S),x.register(b,S,S)}function L(b){const S=n.get(b).__ref;S!==void 0&&(m.delete(S),x.unregister(S))}function I(b){Z(b.target)}function z(b){N(b.target)}function Z(b){b.removeEventListener("dispose",I),L(b),G(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function N(b){b.removeEventListener("dispose",z),L(b),D(b)}function U(){for(const b of m){const S=b.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):Z(S))}m.clear(),u.clear()}function G(b){const S=n.get(b);if(S.__webglInit===void 0)return;const B=b.source,j=f.get(B);if(j){const Y=j[S.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&C(b),Object.keys(j).length===0&&f.delete(B)}n.remove(b)}function C(b){const S=n.get(b);i.deleteTexture(S.__webglTexture);const B=b.source,j=f.get(B);delete j[S.__cacheKey],a.memory.textures--}function D(b){const S=n.get(b);S.__depthDisposeCallback&&S.__depthDisposeCallback();const B=b.depthTexture;if(B&&B.renderTarget===b&&Z(B),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(S.__webglFramebuffer[Y]))for(let de=0;de<S.__webglFramebuffer[Y].length;de++)i.deleteFramebuffer(S.__webglFramebuffer[Y][de]);else i.deleteFramebuffer(S.__webglFramebuffer[Y]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Y])}else{if(Array.isArray(S.__webglFramebuffer))for(let Y=0;Y<S.__webglFramebuffer.length;Y++)i.deleteFramebuffer(S.__webglFramebuffer[Y]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Y=0;Y<S.__webglColorRenderbuffer.length;Y++)S.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Y]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const j=b.textures;for(let Y=0,de=j.length;Y<de;Y++){const ce=n.get(j[Y]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(j[Y])}n.remove(b)}let P=0;function V(){P=0}function X(){return P}function K(b){P=b}function ae(){const b=P;return b>=s.maxTextures&&Ke("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,b}function q(b){const S=[];return S.push(b.wrapS),S.push(b.wrapT),S.push(b.wrapR||0),S.push(b.magFilter),S.push(b.minFilter),S.push(b.anisotropy),S.push(b.internalFormat),S.push(b.format),S.push(b.type),S.push(b.generateMipmaps),S.push(b.mipmapsAutoUpdate),S.push(b.premultiplyAlpha),S.push(b.flipY),S.push(b.unpackAlignment),S.push(b.colorSpace),S.join()}function he(b,S){const B=n.get(b);if(b.isVideoTexture&&ct(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){const j=b.image;if(j===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{J(B,b,S);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+S)}function le(b,S){const B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){J(B,b,S);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+S)}function ve(b,S){const B=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){J(B,b,S);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+S)}function ge(b,S){const B=n.get(b);if(b.version>0&&B.__version!==b.version){pe(B,b,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+S)}const _e={[Ut]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[po]:i.MIRRORED_REPEAT},Oe={[Jt]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[wa]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},Te={[pd]:i.NEVER,[Wh]:i.ALWAYS,[md]:i.LESS,[Hh]:i.LEQUAL,[gd]:i.EQUAL,[Vh]:i.GEQUAL,[vd]:i.GREATER,[xd]:i.NOTEQUAL};function Pe(b,S){if(S.type===Pn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===wa||S.magFilter===lr||S.magFilter===bn||S.minFilter===$t||S.minFilter===wa||S.minFilter===lr||S.minFilter===bn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,_e[S.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,_e[S.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,_e[S.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Oe[S.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Oe[S.minFilter]),S.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Te[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==lr&&S.minFilter!==bn||S.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ae(b,S){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,S.addEventListener("dispose",I),F(S));const j=S.source;let Y=f.get(j);Y===void 0&&(Y={},f.set(j,Y));const de=q(S);if(de!==b.__cacheKey){Y[de]===void 0&&(Y[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Y[de].usedTimes++;const ce=Y[b.__cacheKey];ce!==void 0&&(Y[b.__cacheKey].usedTimes--,ce.usedTimes===0&&C(S)),b.__cacheKey=de,b.__webglTexture=Y[de].texture}return B}function ie(b,S,B){return Math.floor(Math.floor(b/B)/S)}function fe(b,S,B,j){const de=b.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,B,j,S.data);else{de.sort((O,oe)=>O.start-oe.start);let ce=0;for(let O=1;O<de.length;O++){const oe=de[ce],re=de[O],we=oe.start+oe.count,ye=ie(re.start,S.width,4),Ee=ie(oe.start,S.width,4);re.start<=we+1&&ye===Ee&&ie(re.start+re.count-1,S.width,4)===ye?oe.count=Math.max(oe.count,re.start+re.count-oe.start):(++ce,de[ce]=re)}de.length=ce+1;const te=t.getParameter(i.UNPACK_ROW_LENGTH),ne=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,oe=de.length;O<oe;O++){const re=de[O],we=Math.floor(re.start/4),ye=Math.ceil(re.count/4),Ee=we%S.width,$e=Math.floor(we/S.width),at=ye,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,$e),t.texSubImage2D(i.TEXTURE_2D,0,Ee,$e,at,be,B,j,S.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,te),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function J(b,S,B){let j=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=i.TEXTURE_3D);const Y=Ae(b,S),de=S.source;t.bindTexture(j,b.__webglTexture,i.TEXTURE0+B);const ce=n.get(de);if(de.version!==ce.__version||Y===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const be=dt.getPrimaries(dt.workingColorSpace),Je=S.colorSpace===Bn?null:dt.getPrimaries(S.colorSpace),it=S.colorSpace===Bn||be===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ne=M(S.image,!1,s.maxTextureSize);ne=Fe(S,ne);const Se=r.convert(S.format,S.colorSpace),O=r.convert(S.type);let oe=w(S.internalFormat,Se,O,S.normalized,S.colorSpace,S.isVideoTexture);Pe(j,S);let re;const we=S.mipmaps,ye=S.isVideoTexture!==!0,Ee=ce.__version===void 0||Y===!0,$e=de.dataReady,at=E(S,ne);if(S.isDepthTexture)oe=v(S.format===_i,S.type),Ee&&(ye?t.texStorage2D(i.TEXTURE_2D,1,oe,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,oe,ne.width,ne.height,0,Se,O,null));else if(S.isDataTexture)if(we.length>0){ye&&Ee&&t.texStorage2D(i.TEXTURE_2D,at,oe,we[0].width,we[0].height);for(let be=0,Je=we.length;be<Je;be++)re=we[be],ye?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,O,re.data):t.texImage2D(i.TEXTURE_2D,be,oe,re.width,re.height,0,Se,O,re.data);S.generateMipmaps=!1}else ye?(Ee&&t.texStorage2D(i.TEXTURE_2D,at,oe,ne.width,ne.height),$e&&fe(S,ne,Se,O)):t.texImage2D(i.TEXTURE_2D,0,oe,ne.width,ne.height,0,Se,O,ne.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ye&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,oe,we[0].width,we[0].height,ne.depth);for(let be=0,Je=we.length;be<Je;be++)if(re=we[be],S.format!==kn)if(Se!==null)if(ye){if($e)if(S.layerUpdates.size>0){const it=Xc(re.width,re.height,S.format,S.type);for(const De of S.layerUpdates){const yt=re.data.subarray(De*it/re.data.BYTES_PER_ELEMENT,(De+1)*it/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,De,re.width,re.height,1,Se,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ne.depth,Se,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,oe,re.width,re.height,ne.depth,0,re.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?$e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ne.depth,Se,O,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,oe,re.width,re.height,ne.depth,0,Se,O,re.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ye&&Ee&&t.texStorage2D(i.TEXTURE_2D,at,oe,we[0].width,we[0].height);for(let be=0,Je=we.length;be<Je;be++)re=we[be],S.format!==kn?Se!==null?ye?$e&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,re.data):t.compressedTexImage2D(i.TEXTURE_2D,be,oe,re.width,re.height,0,re.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,O,re.data):t.texImage2D(i.TEXTURE_2D,be,oe,re.width,re.height,0,Se,O,re.data)}else if(S.isDataArrayTexture)if(ye){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,oe,ne.width,ne.height,ne.depth),$e)if(S.layerUpdates.size>0){const be=Xc(ne.width,ne.height,S.format,S.type);for(const Je of S.layerUpdates){const it=ne.data.subarray(Je*be/ne.data.BYTES_PER_ELEMENT,(Je+1)*be/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,ne.width,ne.height,1,Se,O,it)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Se,O,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,ne.width,ne.height,ne.depth,0,Se,O,ne.data);else if(S.isData3DTexture)ye?(Ee&&t.texStorage3D(i.TEXTURE_3D,at,oe,ne.width,ne.height,ne.depth),$e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Se,O,ne.data)):t.texImage3D(i.TEXTURE_3D,0,oe,ne.width,ne.height,ne.depth,0,Se,O,ne.data);else if(S.isFramebufferTexture){if(Ee)if(ye)t.texStorage2D(i.TEXTURE_2D,at,oe,ne.width,ne.height);else{let be=ne.width,Je=ne.height;for(let it=0;it<at;it++)t.texImage2D(i.TEXTURE_2D,it,oe,be,Je,0,Se,O,null),be>>=1,Je>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ne.parentNode!==be){be.appendChild(ne),u.add(S),be.onpaint=Je=>{const it=Je.changedElements;for(const De of u)it.includes(De.image)&&(De.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ne);else{const it=i.RGBA,De=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,it,De,yt,ne)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(we.length>0){if(ye&&Ee){const be=k(we[0]);t.texStorage2D(i.TEXTURE_2D,at,oe,be.width,be.height)}for(let be=0,Je=we.length;be<Je;be++)re=we[be],ye?$e&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Se,O,re):t.texImage2D(i.TEXTURE_2D,be,oe,Se,O,re);S.generateMipmaps=!1}else if(ye){if(Ee){const be=k(ne);t.texStorage2D(i.TEXTURE_2D,at,oe,be.width,be.height)}$e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,O,ne)}else t.texImage2D(i.TEXTURE_2D,0,oe,Se,O,ne);y(S)&&S.mipmapsAutoUpdate===!0&&_(j),ce.__version=de.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function pe(b,S,B){if(S.image.length!==6)return;const j=Ae(b,S),Y=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+B);const de=n.get(Y);if(Y.version!==de.__version||j===!0){t.activeTexture(i.TEXTURE0+B);const ce=dt.getPrimaries(dt.workingColorSpace),te=S.colorSpace===Bn?null:dt.getPrimaries(S.colorSpace),ne=S.colorSpace===Bn||ce===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const Se=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let De=0;De<6;De++)!Se&&!O?oe[De]=M(S.image[De],!0,s.maxCubemapSize):oe[De]=O?S.image[De].image:S.image[De],oe[De]=Fe(S,oe[De]);const re=oe[0],we=r.convert(S.format,S.colorSpace),ye=r.convert(S.type);let Ee=w(S.internalFormat,we,ye,S.normalized,S.colorSpace);const $e=S.isVideoTexture!==!0,at=de.__version===void 0||j===!0,be=Y.dataReady;let Je=E(S,re);Pe(i.TEXTURE_CUBE_MAP,S);let it;if(S.isDepthTexture){if(Ee=v(S.format===_i,S.type),at)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ee,re.width,re.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ee,re.width,re.height,0,we,ye,null)}else if(Se){$e&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ee,re.width,re.height);for(let De=0;De<6;De++){it=oe[De].mipmaps;for(let yt=0;yt<it.length;yt++){const Ht=it[yt];S.format!==kn?we!==null?$e?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,Ht.width,Ht.height,we,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Ee,Ht.width,Ht.height,0,Ht.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,0,0,Ht.width,Ht.height,we,ye,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt,Ee,Ht.width,Ht.height,0,we,ye,Ht.data)}}}else{if(it=S.mipmaps,$e&&at){it.length>0&&Je++;const De=k(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,Ee,De.width,De.height)}for(let De=0;De<6;De++)if(O){$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,oe[De].width,oe[De].height,we,ye,oe[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ee,oe[De].width,oe[De].height,0,we,ye,oe[De].data);for(let yt=0;yt<it.length;yt++){const ci=it[yt].image[De].image;$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,ci.width,ci.height,we,ye,ci.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Ee,ci.width,ci.height,0,we,ye,ci.data)}}else{$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,we,ye,oe[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ee,we,ye,oe[De]);for(let yt=0;yt<it.length;yt++){const Ht=it[yt];$e?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,0,0,we,ye,Ht.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,yt+1,Ee,we,ye,Ht.image[De])}}}y(S)&&S.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),de.__version=Y.version,S.onUpdate&&S.onUpdate(S)}b.__version=S.version}function $(b,S,B,j,Y,de){const ce=r.convert(B.format,B.colorSpace),te=r.convert(B.type),ne=w(B.internalFormat,ce,te,B.normalized,B.colorSpace),Se=n.get(S),O=n.get(B);if(O.__renderTarget=S,!Se.__hasExternalTextures){const oe=Math.max(1,S.width>>de),re=Math.max(1,S.height>>de);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?t.texImage3D(Y,de,ne,oe,re,S.depth,0,ce,te,null):t.texImage2D(Y,de,ne,oe,re,0,ce,te,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Y,O.__webglTexture,0,je(S)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Y,O.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(b,S,B){if(i.bindRenderbuffer(i.RENDERBUFFER,b),S.depthBuffer){const j=S.depthTexture,Y=j&&j.isDepthTexture?j.type:null,de=v(S.stencilBuffer,Y),ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),de,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),de,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,de,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,b)}else{const j=S.textures;for(let Y=0;Y<j.length;Y++){const de=j[Y],ce=r.convert(de.format,de.colorSpace),te=r.convert(de.type),ne=w(de.internalFormat,ce,te,de.normalized,de.colorSpace);Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),ne,S.width,S.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(b,S,B){const j=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=n.get(S.depthTexture);Y.__renderTarget=S;const de=j?S.depthTexture.image[0]:S.depthTexture.image;(!Y.__webglTexture||de.width!==S.width||de.height!==S.height)&&(de.width=S.width,de.height=S.height,S.depthTexture.needsUpdate=!0),j?ge(S.depthTexture,0):he(S.depthTexture,0);const ce=Y.__webglTexture,te=je(S),ne=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Se=S.depthTexture.format===_i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Si)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,ce,0);else if(S.depthTexture.format===_i)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ne,ce,0,te):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ne,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(b){const S=n.get(b),B=b.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==b.depthTexture){const j=b.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const Y=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",Y)};j.addEventListener("dispose",Y),S.__depthDisposeCallback=Y}S.__boundDepthTexture=j}if(b.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let j=0;j<6;j++)Re(S.__webglFramebuffer[j],b,j);else b.texture.mipmaps.length>0?Re(S.__webglFramebuffer[0],b,0):Re(S.__webglFramebuffer,b,0);else if(B){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=i.createRenderbuffer(),me(S.__webglDepthbuffer[j],b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,de)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),me(S.__webglDepthbuffer,b,!1);else{const Y=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(b,S,B){const j=n.get(b);S!==void 0&&$(j.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&ze(b)}function Ge(b){const S=b.texture,B=n.get(b),j=n.get(S);b.addEventListener("dispose",z),F(b);const Y=b.textures,de=b.isWebGLCubeRenderTarget===!0,ce=Y.length>1;if(ce||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=S.version,a.memory.textures++),de){B.__webglFramebuffer=[];for(let te=0;te<6;te++)if(S.mipmaps.length>0){B.__webglFramebuffer[te]=[];for(let ne=0;ne<S.mipmaps.length;ne++)B.__webglFramebuffer[te][ne]=i.createFramebuffer()}else B.__webglFramebuffer[te]=i.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let te=0;te<S.mipmaps.length;te++)B.__webglFramebuffer[te]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ce)for(let te=0,ne=Y.length;te<ne;te++){const Se=n.get(Y[te]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Me(b)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let te=0;te<Y.length;te++){const ne=Y[te];B.__webglColorRenderbuffer[te]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[te]);const Se=r.convert(ne.format,ne.colorSpace),O=r.convert(ne.type),oe=w(ne.internalFormat,Se,O,ne.normalized,ne.colorSpace,b.isXRRenderTarget===!0),re=je(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,oe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,B.__webglColorRenderbuffer[te])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),me(B.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Pe(i.TEXTURE_CUBE_MAP,S);for(let te=0;te<6;te++)if(S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)$(B.__webglFramebuffer[te][ne],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,ne);else $(B.__webglFramebuffer[te],b,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(S)?_(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let te=0,ne=Y.length;te<ne;te++){const Se=Y[te],O=n.get(Se);let oe=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(oe=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,O.__webglTexture),Pe(oe,Se),$(B.__webglFramebuffer,b,Se,i.COLOR_ATTACHMENT0+te,oe,0),y(Se)&&_(oe)}t.unbindTexture()}else{let te=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(te=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,j.__webglTexture),Pe(te,S),S.mipmaps.length>0)for(let ne=0;ne<S.mipmaps.length;ne++)$(B.__webglFramebuffer[ne],b,S,i.COLOR_ATTACHMENT0,te,ne);else $(B.__webglFramebuffer,b,S,i.COLOR_ATTACHMENT0,te,0);y(S)?_(te):S.mipmaps.length>0&&i.texParameteri(te,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&ze(b)}function H(b){const S=b.textures;for(let B=0,j=S.length;B<j;B++){const Y=S[B];if(y(Y)&&Y.mipmapsAutoUpdate===!0){const de=R(b),ce=n.get(Y).__webglTexture;t.bindTexture(de,ce),_(de),t.unbindTexture()}}}const Xe=[];function qe(b){if(b.samples>0){if(Me(b)===!1){const S=b.textures,B=b.width,j=b.height;let Y=i.COLOR_BUFFER_BIT;const de=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(b),te=S.length>1;if(te)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),te){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Se]);const O=n.get(S[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,B,j,0,0,B,j,Y,i.NEAREST),c===!0&&(Xe.length=0,Xe.push(i.COLOR_ATTACHMENT0+Se),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Xe.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),te)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,ce.__webglColorRenderbuffer[Se]);const O=n.get(S[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&c){const S=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function je(b){return Math.min(s.maxSamples,b.samples)}function Me(b){const S=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ct(b){const S=a.render.frame;h.get(b)!==S&&(h.set(b,S),b.update())}function Fe(b,S){const B=b.colorSpace,j=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==na&&B!==Bn&&(dt.getTransfer(B)===St?(j!==kn||Y!==xn)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",B)),S}function k(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=ae,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=K,this.setTexture2D=he,this.setTexture2DArray=le,this.setTexture3D=ve,this.setTextureCube=ge,this.rebindTextures=Ie,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Me,this.dispose=U}function Gv(i,e){function t(n,s=Bn){let r;const a=dt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===hl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fh)return i.BYTE;if(n===Oh)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Wn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===kn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===_i)return i.DEPTH_STENCIL;if(n===ul)return i.RED;if(n===dl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===fl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===Yr||n===$r||n===Zr||n===Jr)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===vo||n===xo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===Mo||n===So||n===yo||n===bo||n===ea||n===wo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===Mo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yo)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ea)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Eo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Io)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Vo||n===ta||n===Wo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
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

}`;class Wv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new iu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wt({vertexShader:Hv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xv extends Fi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const x=typeof XRWebGLBinding<"u",p=new Wv,g={},M=t.getContextAttributes();let y=null,_=null;const R=[],w=[],v=new ue;let E=null,F=null;const L=new yn;L.viewport=new Lt;const I=new yn;I.viewport=new Lt;const z=[L,I],Z=new ep;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let he=R[q];return he===void 0&&(he=new La,R[q]=he),he.getTargetRaySpace()},this.getControllerGrip=function(q){let he=R[q];return he===void 0&&(he=new La,R[q]=he),he.getGripSpace()},this.getHand=function(q){let he=R[q];return he===void 0&&(he=new La,R[q]=he),he.getHandSpace()};function G(q){const he=w.indexOf(q.inputSource);if(he===-1)return;const le=R[he];le!==void 0&&(le.update(q.inputSource,q.frame,l||a),le.dispatchEvent({type:q.type,data:q.inputSource}))}function C(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",D);for(let q=0;q<R.length;q++){const he=w[q];he!==null&&(w[q]=null,R[q].disconnect(he))}N=null,U=null,p.reset();for(const q in g)delete g[q];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,_=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),F!==null){const q=F.camera;q.fov=F.fov,q.zoom=F.zoom,q.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",C),s.addEventListener("inputsourceschange",D),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ve=null,ge=null;M.depth&&(ge=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=M.stencil?_i:Si,ve=M.stencil?us:Wn);const _e={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new pn(d.textureWidth,d.textureHeight,{format:kn,type:xn,depthTexture:new ds(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const le={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new pn(f.framebufferWidth,f.framebufferHeight,{format:kn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function D(q){for(let he=0;he<q.removed.length;he++){const le=q.removed[he],ve=w.indexOf(le);ve>=0&&(w[ve]=null,R[ve].disconnect(le))}for(let he=0;he<q.added.length;he++){const le=q.added[he];let ve=w.indexOf(le);if(ve===-1){for(let _e=0;_e<R.length;_e++)if(_e>=w.length){w.push(le),ve=_e;break}else if(w[_e]===null){w[_e]=le,ve=_e;break}if(ve===-1)break}const ge=R[ve];ge&&ge.connect(le)}}function P(q,he){he===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(he.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let he=q.near,le=q.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(le=p.depthFar)),Z.near=I.near=L.near=he,Z.far=I.far=L.far=le,(N!==Z.near||U!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),N=Z.near,U=Z.far),Z.layers.mask=q.layers.mask|6,L.layers.mask=Z.layers.mask&-5,I.layers.mask=Z.layers.mask&-3;const ve=q.parent,ge=Z.cameras;P(Z,ve);for(let _e=0;_e<ge.length;_e++)P(ge[_e],ve);Z.projectionMatrix.copy(L.projectionMatrix),Z.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&q.isPerspectiveCamera&&(F={camera:q,fov:q.fov,zoom:q.zoom}),V(q,Z,ve)};function V(q,he,le){le===null?q.matrix.copy(he.matrixWorld):(q.matrix.copy(le.matrixWorld),q.matrix.invert(),q.matrix.multiply(he.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(he.projectionMatrix),q.projectionMatrixInverse.copy(he.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(Z)},this.getCameraTexture=function(q){return g[q]};let X=null;function K(q,he){if(h=he.getViewerPose(l||a),m=he,h!==null){const le=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ve=!1;le.length!==Z.cameras.length&&(Z.cameras.length=0,ve=!0);for(let Te=0;Te<le.length;Te++){const Pe=le[Te];let Ae=null;if(f!==null)Ae=f.getViewport(Pe);else{const fe=u.getViewSubImage(d,Pe);Ae=fe.viewport,Te===0&&(e.setRenderTargetTextures(_,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(_))}let ie=z[Te];ie===void 0&&(ie=new yn,ie.layers.enable(Te),ie.viewport=new Lt,z[Te]=ie),ie.matrix.fromArray(Pe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Pe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Te===0&&(Z.matrix.copy(ie.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),ve===!0&&Z.cameras.push(ie)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();const Te=u.getDepthInformation(le[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,s.renderState)}if(ge&&ge.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Te=0;Te<le.length;Te++){const Pe=le[Te].camera;if(Pe){let Ae=g[Pe];Ae||(Ae=new iu,g[Pe]=Ae);const ie=u.getCameraImage(Pe);Ae.sourceTexture=ie}}}}for(let le=0;le<R.length;le++){const ve=w[le],ge=R[le];ve!==null&&ge!==void 0&&ge.update(ve,he,l||a)}X&&X(q,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}const ae=new gu;ae.setAnimationLoop(K),this.setAnimationLoop=function(q){X=q},this.dispose=function(){}}}const qv=new rt,Tu=new Qe;Tu.set(-1,0,0,0,1,0,0,0,1);function Yv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,du(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,M,y,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,M,y):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Kt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Kt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const M=e.get(g),y=M.envMap,_=M.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(qv.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,M,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*M,p.scale.value=y*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,M){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Kt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){const M=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $v(i,e,t,n){let s={},r={};function a(M,y){const _=y.program;n.uniformBlockBinding(M,_,s[M.id])}function o(M,y){let _=s[M.id];_===void 0&&(m(M),_=c(M),s[M.id]=_,M.addEventListener("dispose",p));const R=y.program;n.updateUBOMapping(M,R);const w=e.render.frame;r[M.id]!==w&&(l(M),r[M.id]=w)}function c(M){const y=i.createBuffer(),_=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,_,R),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(M){const y=s[M.id],_=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,v=_.length;w<v;w++){const E=_[w];if(Array.isArray(E))for(let F=0,L=E.length;F<L;F++)h(E[F],w,F,R);else h(E,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,y,_,R){if(d(M,y,_,R)===!0){const w=M.__offset,v=M.value;if(Array.isArray(v)){let E=0;for(let F=0;F<v.length;F++){const L=v[F],I=x(L,!0);u(L,M.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function u(M,y,_){typeof M=="number"||typeof M=="boolean"?y[_]=M:M.isMatrix3?(y[_]=M.elements[0],y[_+1]=M.elements[1],y[_+2]=M.elements[2],y[_+3]=0,y[_+4]=M.elements[3],y[_+5]=M.elements[4],y[_+6]=M.elements[5],y[_+7]=0,y[_+8]=M.elements[6],y[_+9]=M.elements[7],y[_+10]=M.elements[8],y[_+11]=0):ArrayBuffer.isView(M)?y.set(M.subarray(0,y.length-_),_):M.toArray(y,_)}function d(M,y,_,R){const w=M.value,v=y+"_"+_;if(Array.isArray(w)){R[v]===void 0&&(R[v]=[]);const E=R[v];let F=!1;for(let L=0;L<w.length;L++)f(w[L],E,L)===!0&&(F=!0);return F}return f(w,R,v)}function f(M,y,_){if(y[_]===void 0)return typeof M=="number"||typeof M=="boolean"?y[_]=M:ArrayBuffer.isView(M)?y[_]=M.slice():y[_]=M.clone(),!0;{const R=y[_];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return y[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function m(M){const y=M.uniforms;let _=0;const R=16;for(let v=0,E=y.length;v<E;v++){const F=Array.isArray(y[v])?y[v]:[y[v]];for(let L=0,I=F.length;L<I;L++){const z=F[L],Z=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(y[v])||Array.isArray(z.value);let U=_;for(let C=0,D=Z.length;C<D;C++){const P=Z[C],V=x(P,N),X=_%R,K=X%V.boundary,ae=X+K;_+=K,ae!==0&&R-ae<V.storage&&(_+=R-ae),C===0&&(U=_),_+=V.storage}const G=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new G((_-U)/Float32Array.BYTES_PER_ELEMENT),z.__offset=U}}const w=_%R;return w>0&&(_+=R-w),M.__size=_,M.__cache={},this}function x(M,y){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",M),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(M){const y=M.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const Zv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Nn=null;function Jv(){return Nn===null&&(Nn=new eu(Zv,16,16,Ni,fn),Nn.name="DFG_LUT",Nn.minFilter=$t,Nn.magFilter=$t,Nn.wrapS=un,Nn.wrapT=un,Nn.generateMipmaps=!1,Nn.needsUpdate=!0),Nn}class Kv{constructor(e={}){const{canvas:t=Md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=xn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const x=f,p=new Set([pl,fl,dl]),g=new Set([xn,Wn,qs,us,cl,hl]),M=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let R=null,w=null;const v=[],E=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let I=!1,z=null,Z=null,N=null,U=null;this._outputColorSpace=xt;let G=0,C=0,D=null,P=-1,V=null;const X=new Lt,K=new Lt;let ae=null;const q=new xe(0);let he=0,le=t.width,ve=t.height,ge=1,_e=null,Oe=null;const Te=new Lt(0,0,le,ve),Pe=new Lt(0,0,le,ve);let Ae=!1;const ie=new Js,fe=new Sl;let J=!1,pe=!1;const $=new rt,me=new T,Re=new Lt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function Ge(){return D===null?ge:1}let H=n;function Xe(A,W){return t.getContext(A,W)}let qe,je,Me,ct,Fe,k,b,S,B,j,Y,de,ce,te,ne,Se,O,oe,re,we,ye,Ee,$e;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tl}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",De,!1),H===null){const W="webgl2";if(H=Xe(W,A),H===null)throw Xe(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),mt("WebGLRenderer: "+A.message),A}function at(){qe=new eg(H),qe.init(),ye=new Gv(H,qe),je=new V0(H,qe,e,ye),Me=new zv(H,qe),je.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Z=H.createFramebuffer(),N=H.createFramebuffer(),U=H.createFramebuffer(),ct=new ig(H),Fe=new Ev,k=new kv(H,qe,Me,Fe,je,ye,ct),b=new j0(L),S=new rp(H),Ee=new G0(H,S),B=new tg(H,S,ct,Ee),j=new rg(H,B,S,Ee,ct),oe=new sg(H,je,k),ne=new W0(Fe),Y=new wv(L,b,qe,je,Ee,ne),de=new Yv(L,Fe),ce=new Av,te=new Dv(qe),O=new k0(L,b,Me,j,m,c),Se=new Bv(L,j,je),$e=new $v(H,ct,je,Me),re=new H0(H,qe,ct),we=new ng(H,qe,ct),ct.programs=Y.programs,L.capabilities=je,L.extensions=qe,L.properties=Fe,L.renderLists=ce,L.shadowMap=Se,L.state=Me,L.info=ct}x!==xn&&(F=new og(x,t.width,t.height,o,s,r));const be=new Xv(L,H);this.xr=be,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=qe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=qe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(le,ve,!1))},this.getSize=function(A){return A.set(le,ve)},this.setSize=function(A,W,se=!0){if(be.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}le=A,ve=W,t.width=Math.floor(A*ge),t.height=Math.floor(W*ge),se===!0&&(t.style.width=A+"px",t.style.height=W+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(le*ge,ve*ge).floor()},this.setDrawingBufferSize=function(A,W,se){le=A,ve=W,ge=se,t.width=Math.floor(A*se),t.height=Math.floor(W*se),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(x===xn){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(X)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,W,se,Q){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,W,se,Q),Me.viewport(X.copy(Te).multiplyScalar(Ge()).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,W,se,Q){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,W,se,Q),Me.scissor(K.copy(Pe).multiplyScalar(Ge()).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(A){Me.setScissorTest(Ae=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){Oe=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,se=!0){let Q=0;if(A){let ee=!1;if(D!==null){const Le=D.texture.format;ee=p.has(Le)}if(ee){const Le=D.texture.type,ke=g.has(Le),Ce=O.getClearColor(),Ue=O.getClearAlpha(),Ye=Ce.r,et=Ce.g,ht=Ce.b;ke?(M[0]=Ye,M[1]=et,M[2]=ht,M[3]=Ue,H.clearBufferuiv(H.COLOR,0,M)):(y[0]=Ye,y[1]=et,y[2]=ht,y[3]=Ue,H.clearBufferiv(H.COLOR,0,y))}else Q|=H.COLOR_BUFFER_BIT}W&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",De,!1),O.dispose(),ce.dispose(),te.dispose(),k.dispose(),Fe.dispose(),b.dispose(),j.dispose(),B.dispose(),Ee.dispose(),$e.dispose(),Y.dispose(),be.dispose(),be.removeEventListener("sessionstart",zl),be.removeEventListener("sessionend",kl),wi.stop()};function Je(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),I=!0}function it(){sa("WebGLRenderer: Context Restored."),I=!1;const A=ct.autoReset,W=Se.enabled,se=Se.autoUpdate,Q=Se.needsUpdate,ee=Se.type;at(),ct.autoReset=A,Se.enabled=W,Se.autoUpdate=se,Se.needsUpdate=Q,Se.type=ee}function De(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function yt(A){const W=A.target;W.removeEventListener("dispose",yt),Ht(W)}function Ht(A){ci(A),Fe.remove(A)}function ci(A){const W=Fe.get(A).programs;W!==void 0&&(W.forEach(function(se){Y.releaseProgram(se)}),A.isShaderMaterial&&Y.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,se,Q,ee,Le){W===null&&(W=ze);const ke=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ce=Fu(A,W,se,Q,ee);Me.setMaterial(Q,ke);let Ue=se.index,Ye=1;if(Q.wireframe===!0){if(Ue=B.getWireframeAttribute(se),Ue===void 0)return;Ye=2}const et=se.drawRange,ht=se.attributes.position;let He=et.start*Ye,ut=(et.start+et.count)*Ye;Le!==null&&(He=Math.max(He,Le.start*Ye),ut=Math.min(ut,(Le.start+Le.count)*Ye)),Ue!==null?(He=Math.max(He,0),ut=Math.min(ut,Ue.count)):ht!=null&&(He=Math.max(He,0),ut=Math.min(ut,ht.count));const Ft=ut-He;if(Ft<0||Ft===1/0)return;Ee.setup(ee,Q,Ce,se,Ue);let Et,bt=re;if(Ue!==null&&(Et=S.get(Ue),bt=we,bt.setIndex(Et)),ee.isMesh)Q.wireframe===!0?(Me.setLineWidth(Q.wireframeLinewidth*Ge()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(ee.isLine){let jt=Q.linewidth;jt===void 0&&(jt=1),Me.setLineWidth(jt*Ge()),ee.isLineSegments?bt.setMode(H.LINES):ee.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else ee.isPoints?bt.setMode(H.POINTS):ee.isSprite&&bt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(qe.get("WEBGL_multi_draw"))bt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const jt=ee._multiDrawStarts,Ve=ee._multiDrawCounts,rn=ee._multiDrawCount,_t=Ue?S.get(Ue).bytesPerElement:1,Ei=Fe.get(Q).currentProgram.getUniforms();for(let en=0;en<rn;en++)Ei.setValue(H,"_gl_DrawID",en),bt.render(jt[en]/_t,Ve[en])}else if(ee.isInstancedMesh)bt.renderInstances(He,Ft,ee.count);else if(se.isInstancedBufferGeometry){const jt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ve=Math.min(se.instanceCount,jt);bt.renderInstances(He,Ft,Ve)}else bt.render(He,Ft)};function Bl(A,W,se,Q){z!==null&&A.isNodeMaterial&&z.setObject(Q,A),J===!0&&ne.setState(A,se,!1),A.transparent===!0&&A.side===gt&&A.forceSinglePass===!1?(A.side=Kt,A.needsUpdate=!0,Ss(A,W,Q),A.side=Di,A.needsUpdate=!0,Ss(A,W,Q),A.side=gt):Ss(A,W,Q)}this.compile=function(A,W,se=null){se===null&&(se=A),z!==null&&z.renderStart(A,W,se),w=te.get(se),w.init(W),E.push(w),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),A!==se&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(w.pushLight(ee),ee.castShadow&&w.pushShadow(ee))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),pe=this.localClippingEnabled,J=ne.init(this.clippingPlanes,pe),J===!0&&ne.setGlobalState(this.clippingPlanes,W),z!==null&&Se.render(w.state.shadowsArray,se,W);const Q=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Le=ee.material;if(Le)if(Array.isArray(Le))for(let ke=0;ke<Le.length;ke++){const Ce=Le[ke];Bl(Ce,se,W,ee),Q.add(Ce)}else Bl(Le,se,W,ee),Q.add(Le)}),w=E.pop(),z!==null&&z.renderEnd(),Q},this.compileAsync=function(A,W,se=null){const Q=this.compile(A,W,se);return new Promise(ee=>{function Le(){if(Q.forEach(function(ke){const Ue=Fe.get(ke).currentProgram;(Ue===void 0||Ue.isReady())&&Q.delete(ke)}),Q.size===0){ee(A);return}setTimeout(Le,10)}qe.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Ma=null;function Nu(A){Ma&&Ma(A)}function zl(){wi.stop()}function kl(){wi.start()}const wi=new gu;wi.setAnimationLoop(Nu),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(A){Ma=A,be.setAnimationLoop(A),A===null?wi.stop():wi.start()},be.addEventListener("sessionstart",zl),be.addEventListener("sessionend",kl),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(A,W);const se=be.enabled===!0&&be.isPresenting===!0,Q=F!==null&&(D===null||se)&&F.begin(L,D);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(W),W=be.getCamera()),A.isScene===!0&&A.onBeforeRender(L,A,W,D),w=te.get(A,E.length),w.init(W),w.state.textureUnits=k.getTextureUnits(),E.push(w),$.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?fe.setFromArrayCamera(W):ie.setFromProjectionMatrix($,Ln,W.reversedDepth),pe=this.localClippingEnabled,J=ne.init(this.clippingPlanes,pe),R=ce.get(A,v.length),R.init(),v.push(R),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){const ke=L.xr.getDepthSensingMesh();ke!==null&&Sa(ke,W,-1/0,L.sortObjects)}Sa(A,W,0,L.sortObjects),R.finish(),z!==null&&z.updateLights(w.state.lightsArray),L.sortObjects===!0&&R.sort(_e,Oe),Ie=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Ie&&O.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),J===!0&&ne.beginShadows();const ee=w.state.shadowsArray;if(Se.render(ee,A,W),J===!0&&ne.endShadows(),(Q&&F.hasRenderPass())===!1){const ke=R.opaque,Ce=R.transmissive;if(w.setupLights(),W.isArrayCamera){const Ue=W.cameras;if(Ce.length>0)for(let Ye=0,et=Ue.length;Ye<et;Ye++){const ht=Ue[Ye];Hl(ke,Ce,A,ht)}Ie&&O.render(A);for(let Ye=0,et=Ue.length;Ye<et;Ye++){const ht=Ue[Ye];Gl(R,A,ht,ht.viewport)}}else Ce.length>0&&Hl(ke,Ce,A,W),Ie&&O.render(A),Gl(R,A,W)}D!==null&&C===0&&(k.updateMultisampleRenderTarget(D),k.updateRenderTargetMipmap(D)),Q&&F.end(L),A.isScene===!0&&A.onAfterRender(L,A,W),Ee.resetDefaultState(),P=-1,V=null,E.pop(),E.length>0?(w=E[E.length-1],k.setTextureUnits(w.state.textureUnits),J===!0&&ne.setGlobalState(L.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,z!==null&&z.renderEnd()};function Sa(A,W,se,Q){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)se=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const ke=W.isArrayCamera?fe:ie;if(!A.frustumCulled||A.intersectsFrustum(ke)){Q&&Re.setFromMatrixPosition(A.matrixWorld).applyMatrix4($);const Ce=j.update(A),Ue=A.material;Ue.visible&&R.push(A,Ce,Ue,se,Re.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const ke=W.isArrayCamera?fe:ie;if(!A.frustumCulled||A.intersectsFrustum(ke)){const Ce=j.update(A),Ue=A.material;if(Q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Re.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Re.copy(Ce.boundingSphere.center)),Re.applyMatrix4(A.matrixWorld).applyMatrix4($)),Array.isArray(Ue)){const Ye=Ce.groups;for(let et=0,ht=Ye.length;et<ht;et++){const He=Ye[et],ut=Ue[He.materialIndex];ut&&ut.visible&&R.push(A,Ce,ut,se,Re.z,He,W)}}else Ue.visible&&R.push(A,Ce,Ue,se,Re.z,null,W)}}}const Le=A.children;for(let ke=0,Ce=Le.length;ke<Ce;ke++)Sa(Le[ke],W,se,Q)}function Gl(A,W,se,Q){const{opaque:ee,transmissive:Le,transparent:ke}=A;w.setupLightsView(se),J===!0&&ne.setGlobalState(L.clippingPlanes,se),Q&&Me.viewport(X.copy(Q)),ee.length>0&&ar(ee,W,se),Le.length>0&&ar(Le,W,se),ke.length>0&&ar(ke,W,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Hl(A,W,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Q.id]===void 0){const He=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Q.id]=new pn(1,1,{generateMipmaps:!0,type:He?fn:xn,minFilter:bn,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Le=w.state.transmissionRenderTarget[Q.id],ke=Q.viewport||X;Le.setSize(ke.z*L.transmissionResolutionScale,ke.w*L.transmissionResolutionScale);const Ce=L.getRenderTarget(),Ue=L.getActiveCubeFace(),Ye=L.getActiveMipmapLevel();L.setRenderTarget(Le),L.getClearColor(q),he=L.getClearAlpha(),he<1&&L.setClearColor(16777215,.5),L.clear(),Ie&&O.render(se);const et=L.toneMapping;L.toneMapping=ii;const ht=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),w.setupLightsView(Q),J===!0&&ne.setGlobalState(L.clippingPlanes,Q),ar(A,se,Q),k.updateMultisampleRenderTarget(Le),k.updateRenderTargetMipmap(Le),qe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let ut=0,Ft=W.length;ut<Ft;ut++){const Et=W[ut],{object:bt,geometry:jt,material:Ve,group:rn}=Et;if(Ve.side===gt&&bt.layers.test(Q.layers)){const _t=Ve.side;Ve.side=Kt,Ve.needsUpdate=!0,Vl(bt,se,Q,jt,Ve,rn),Ve.side=_t,Ve.needsUpdate=!0,He=!0}}He===!0&&(k.updateMultisampleRenderTarget(Le),k.updateRenderTargetMipmap(Le))}L.setRenderTarget(Ce,Ue,Ye),L.setClearColor(q,he),ht!==void 0&&(Q.viewport=ht),L.toneMapping=et}function ar(A,W,se){const Q=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,Le=A.length;ee<Le;ee++){const ke=A[ee],{object:Ce,geometry:Ue,group:Ye}=ke;let et=ke.material;et.allowOverride===!0&&Q!==null&&(et=Q),Ce.layers.test(se.layers)&&Vl(Ce,W,se,Ue,et,Ye)}}function Vl(A,W,se,Q,ee,Le){z!==null&&ee.isNodeMaterial&&z.setObject(A,ee),A.onBeforeRender(L,W,se,Q,ee,Le),A.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(L,W,se,Q,A,Le),ee.transparent===!0&&ee.side===gt&&ee.forceSinglePass===!1?(ee.side=Kt,ee.needsUpdate=!0,L.renderBufferDirect(se,W,Q,ee,A,Le),ee.side=Di,ee.needsUpdate=!0,L.renderBufferDirect(se,W,Q,ee,A,Le),ee.side=gt):L.renderBufferDirect(se,W,Q,ee,A,Le),A.onAfterRender(L,W,se,Q,ee,Le)}function Wl(A){let W=0;for(const se of A)se.texture!==null&&W++;return W}function Ss(A,W,se){W.isScene!==!0&&(W=ze);const Q=Fe.get(A),ee=w.state.lights,Le=w.state.shadowsArray,ke=ee.state.version,Ce=Y.getParameters(A,ee.state,Le,W,se,w.state.lightProbeGridArray),Ue=Y.getProgramCacheKey(Ce);let Ye=Q.programs;Q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,Q.fog=W.fog;const et=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Q.envMap=b.get(A.envMap||Q.environment,et),Q.envMapRotation=Q.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ye===void 0&&(A.addEventListener("dispose",yt),Ye=new Map,Q.programs=Ye,Q.programVariants=new Map);let ht=Ye.get(Ue);if(ht!==void 0){if(Q.currentProgram===ht&&Q.lightsStateVersion===ke)return ql(A,Ce),ht}else Ce.uniforms=Y.getUniforms(A),z!==null&&A.isNodeMaterial&&z.build(A,se,Ce),A.onBeforeCompile(Ce,L),ht=Y.acquireProgram(Ce,Ue),Ye.set(Ue,ht),Q.uniforms=Ce.uniforms;const He=Q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(He.clippingPlanes=ne.uniform),ql(A,Ce),Q.needsLights=Bu(A),Q.lightsStateVersion=ke,Q.needsLights&&(He.ambientLightColor.value=ee.state.ambient,He.lightProbe.value=ee.state.probe,He.sunLights.value=ee.state.sun,He.sunLightShadows.value=ee.state.sunShadow,He.directionalLights.value=ee.state.directional,He.directionalLightShadows.value=ee.state.directionalShadow,He.spotLights.value=ee.state.spot,He.spotLightShadows.value=ee.state.spotShadow,He.rectAreaLights.value=ee.state.rectArea,He.ltc_1.value=ee.state.rectAreaLTC1,He.ltc_2.value=ee.state.rectAreaLTC2,He.pointLights.value=ee.state.point,He.pointLightShadows.value=ee.state.pointShadow,He.hemisphereLights.value=ee.state.hemi,He.sunShadowMatrix.value=ee.state.sunShadowMatrix,He.sunShadowCascade.value=ee.state.sunShadowCascade,He.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,He.spotLightMatrix.value=ee.state.spotLightMatrix,He.spotLightMap.value=ee.state.spotLightMap,He.pointShadowMatrix.value=ee.state.pointShadowMatrix),Q.numLightProbeGrids=Wl(w.state.lightProbeGridArray),Q.currentProgram=ht,Q.uniformsList=null,ht}function Uu(A,W,se,Q,ee){const Le=Fe.get(A),ke=Le.currentProgram.id+","+Q+","+ee;let Ce=Le.programVariants.get(ke);return Ce===void 0?(Ce=Ss(A,W,se),Le.programVariants.set(ke,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=Q,Le.toneMapping=ee),Ce}function Xl(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Kr.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ql(A,W){const se=Fe.get(A);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function Fu(A,W,se,Q,ee){W.isScene!==!0&&(W=ze),k.resetTextureUnits();const Le=W.fog,ke=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?W.environment:null,Ce=D===null?L.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:dt.workingColorSpace,Ue=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ye=b.get(Q.envMap||ke,Ue),et=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),He=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,Ft=!!se.morphAttributes.color;let Et=ii;Q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Et=L.toneMapping);const bt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,jt=bt!==void 0?bt.length:0,Ve=Fe.get(Q),rn=w.state.lights;if(J===!0&&(pe===!0||A!==V)){const Ct=A===V&&Q.id===P;ne.setState(Q,A,Ct)}let _t=!1,Ei=!1;Q.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==rn.state.version||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==Ye||Q.fog===!0&&Ve.fog!==Le||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ne.numPlanes||Ve.numIntersection!==ne.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==ht||Ve.morphTargets!==He||Ve.morphNormals!==ut||Ve.morphColors!==Ft||Ve.morphTargetsCount!==jt||Ve.numLightProbeGrids!==Wl(w.state.lightProbeGridArray)?_t=!0:(Ve.outputColorSpace!==Ce||Ve.toneMapping!==Et)&&(Ei=!0):(_t=!0,Ve.__version=Q.version);let en=Ve.currentProgram;(_t===!0||Ei===!0)&&(en=Ei===!0?Uu(Q,W,ee,Ce,Et):Ss(Q,W,ee),z&&Q.isNodeMaterial&&z.onUpdateProgram(Q,en,Ve));let or=!1,hi=!1,Ti=!1;const vt=en.getUniforms(),Zt=Ve.uniforms;if(Me.useProgram(en.program)&&(or=!0,hi=!0,Ti=!0),Q.id!==P&&(P=Q.id,hi=!0),or||V!==A){Me.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),vt.setValue(H,"projectionMatrix",A.projectionMatrix),vt.setValue(H,"viewMatrix",A.matrixWorldInverse);const Vt=vt.map.cameraPosition;Vt!==void 0&&Vt.setValue(H,me.setFromMatrixPosition(A.matrixWorld)),je.logarithmicDepthBuffer&&vt.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&vt.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,hi=!0,Ti=!0)}if(Ve.needsLights&&(rn.state.sunShadowMap.length>0&&vt.setValue(H,"sunShadowMap",rn.state.sunShadowMap,k),rn.state.directionalShadowMap.length>0&&vt.setValue(H,"directionalShadowMap",rn.state.directionalShadowMap,k),rn.state.spotShadowMap.length>0&&vt.setValue(H,"spotShadowMap",rn.state.spotShadowMap,k),rn.state.pointShadowMap.length>0&&vt.setValue(H,"pointShadowMap",rn.state.pointShadowMap,k)),ee.isSkinnedMesh){vt.setOptional(H,ee,"bindMatrix"),vt.setOptional(H,ee,"bindMatrixInverse");const Ct=ee.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),vt.setValue(H,"boneTexture",Ct.boneTexture,k))}ee.isBatchedMesh&&(vt.setOptional(H,ee,"batchingTexture"),vt.setValue(H,"batchingTexture",ee._matricesTexture,k),vt.setOptional(H,ee,"batchingIdTexture"),vt.setValue(H,"batchingIdTexture",ee._indirectTexture,k),vt.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&vt.setValue(H,"batchingColorTexture",ee._colorsTexture,k));const En=se.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&oe.update(ee,se,en),(hi||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,vt.setValue(H,"receiveShadow",ee.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Jv()),hi){if(vt.setValue(H,"toneMappingExposure",L.toneMappingExposure),Ve.needsLights&&Ou(Zt,Ti),Le&&Q.fog===!0&&de.refreshFogUniforms(Zt,Le),de.refreshMaterialUniforms(Zt,Q,ge,ve,w.state.transmissionRenderTarget[A.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){const Ct=_;let Vt=0;for(const $n of w.state.lightProbeGridArray)$n.texture!==null&&(Ct.textures[Vt]=$n.texture,Ct.min[Vt]=$n.boundingBox.min,Ct.max[Vt]=$n.boundingBox.max,Ct.resolution[Vt]=$n.resolution,Vt++);for(const $n in Ct)Ct[$n].length=Vt;Zt.probesSH.value=Ct.textures,Zt.probesMin.value=Ct.min,Zt.probesMax.value=Ct.max,Zt.probesResolution.value=Ct.resolution}Kr.upload(H,Xl(Ve),Zt,k)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Kr.upload(H,Xl(Ve),Zt,k),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&vt.setValue(H,"center",ee.center),vt.setValue(H,"modelViewMatrix",ee.modelViewMatrix),vt.setValue(H,"normalMatrix",ee.normalMatrix),vt.setValue(H,"modelMatrix",ee.matrixWorld),Q.uniformsGroups!==void 0){const Ct=Q.uniformsGroups;for(let Vt=0,$n=Ct.length;Vt<$n;Vt++){const $l=Ct[Vt];$e.update($l,en),$e.bind($l,en)}}return en}function Ou(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Bu(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,W,se){const Q=Fe.get(A);Q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=W,Fe.get(A.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const se=Fe.get(A);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,se=0){D=A,G=W,C=se;let Q=null,ee=!1,Le=!1;if(A){const Ce=Fe.get(A);if(Ce.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),X.copy(A.viewport),K.copy(A.scissor),ae=A.scissorTest,Me.viewport(X),Me.scissor(K),Me.setScissorTest(ae),P=-1;return}else if(Ce.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(Ce.__hasExternalTextures)k.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const et=A.depthTexture;if(Ce.__boundDepthTexture!==et){if(et!==null&&Fe.has(et)&&(A.width!==et.image.width||A.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}const Ue=A.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Le=!0);const Ye=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?Q=Ye[W][se]:Q=Ye[W],ee=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?Q=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?Q=Ye[se]:Q=Ye,X.copy(A.viewport),K.copy(A.scissor),ae=A.scissorTest}else X.copy(Te).multiplyScalar(ge).floor(),K.copy(Pe).multiplyScalar(ge).floor(),ae=Ae;if(se!==0&&(Q=Z),Me.bindFramebuffer(H.FRAMEBUFFER,Q)&&Me.drawBuffers(A,Q),Me.viewport(X),Me.scissor(K),Me.setScissorTest(ae),ee){const Ce=Fe.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ce.__webglTexture,se)}else if(Le){const Ce=W;for(let Ue=0;Ue<A.textures.length;Ue++){const Ye=Fe.get(A.textures[Ue]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ue,Ye.__webglTexture,se,Ce)}}else if(A!==null&&se!==0){const Ce=Fe.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,se)}P=-1};function Yl(A){const W=Fe.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=je.textureFormatReadable(A.format),W.__typeReadable=je.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,se,Q,ee,Le,ke,Ce=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){Me.bindFramebuffer(H.FRAMEBUFFER,Ue);try{const Ye=A.textures[Ce],et=Ye.format,ht=Ye.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const He=Yl(Ye);if(He.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Q&&se>=0&&se<=A.height-ee&&H.readPixels(W,se,Q,ee,ye.convert(et),ye.convert(ht),Le)}finally{const Ye=D!==null?Fe.get(D).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(A,W,se,Q,ee,Le,ke,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ke!==void 0&&(Ue=Ue[ke],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(W>=0&&W<=A.width-Q&&se>=0&&se<=A.height-ee){Me.bindFramebuffer(H.FRAMEBUFFER,Ue);const Ye=A.textures[Ce],et=Ye.format,ht=Ye.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);const He=Yl(Ye);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(W,se,Q,ee,ye.convert(et),ye.convert(ht),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Ft=D!==null?Fe.get(D).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ft);const Et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Sd(H,Et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ut),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ut),H.deleteSync(Et),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,se=0){const Q=Math.pow(2,-se),ee=Math.floor(A.image.width*Q),Le=Math.floor(A.image.height*Q),ke=W!==null?W.x:0,Ce=W!==null?W.y:0;k.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,se,0,0,ke,Ce,ee,Le),Me.unbindTexture()},this.copyTextureToTexture=function(A,W,se=null,Q=null,ee=0,Le=0){let ke,Ce,Ue,Ye,et,ht,He,ut,Ft;const Et=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(se!==null)ke=se.max.x-se.min.x,Ce=se.max.y-se.min.y,Ue=se.isBox3?se.max.z-se.min.z:1,Ye=se.min.x,et=se.min.y,ht=se.isBox3?se.min.z:0;else{const vt=Math.pow(2,-ee);ke=Math.floor(Et.width*vt),Ce=Math.floor(Et.height*vt),A.isDataArrayTexture?Ue=Et.depth:A.isData3DTexture?Ue=Math.floor(Et.depth*vt):Ue=1,Ye=0,et=0,ht=0}Q!==null?(He=Q.x,ut=Q.y,Ft=Q.z):(He=0,ut=0,Ft=0);const bt=ye.convert(W.format),jt=ye.convert(W.type);let Ve;W.isData3DTexture?(k.setTexture3D(W,0),Ve=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(k.setTexture2DArray(W,0),Ve=H.TEXTURE_2D_ARRAY):(k.setTexture2D(W,0),Ve=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const rn=Me.getParameter(H.UNPACK_ROW_LENGTH),_t=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),Ei=Me.getParameter(H.UNPACK_SKIP_PIXELS),en=Me.getParameter(H.UNPACK_SKIP_ROWS),or=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Et.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),Me.pixelStorei(H.UNPACK_SKIP_ROWS,et),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ht);const hi=A.isDataArrayTexture||A.isData3DTexture,Ti=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const vt=Fe.get(A),Zt=Fe.get(W),En=Fe.get(vt.__renderTarget),Ct=Fe.get(Zt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,En.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Vt=0;Vt<Ue;Vt++)hi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,ee,ht+Vt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fe.get(W).__webglTexture,Le,Ft+Vt)),H.blitFramebuffer(Ye,et,Ye+ke,et+Ce,He,ut,He+ke,ut+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||Fe.has(A)){const vt=Fe.get(A),Zt=Fe.get(W);Me.bindFramebuffer(H.READ_FRAMEBUFFER,N),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let En=0;En<Ue;En++)hi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vt.__webglTexture,ee,ht+En):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vt.__webglTexture,ee),Ti?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Zt.__webglTexture,Le,Ft+En):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Zt.__webglTexture,Le),ee!==0?H.blitFramebuffer(Ye,et,Ye+ke,et+Ce,He,ut,He+ke,ut+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Ti?H.copyTexSubImage3D(Ve,Le,He,ut,Ft+En,Ye,et,ke,Ce):H.copyTexSubImage2D(Ve,Le,He,ut,Ye,et,ke,Ce);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ti?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ve,Le,He,ut,Ft,ke,Ce,Ue,bt,jt,Et.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(Ve,Le,He,ut,Ft,ke,Ce,Ue,bt,Et.data):H.texSubImage3D(Ve,Le,He,ut,Ft,ke,Ce,Ue,bt,jt,Et):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,He,ut,ke,Ce,bt,jt,Et.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,He,ut,Et.width,Et.height,bt,Et.data):H.texSubImage2D(H.TEXTURE_2D,Le,He,ut,ke,Ce,bt,jt,Et);Me.pixelStorei(H.UNPACK_ROW_LENGTH,rn),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ei),Me.pixelStorei(H.UNPACK_SKIP_ROWS,en),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,or),Le===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&H.generateMipmap(Ve),Me.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),Me.unbindTexture()},this.resetState=function(){G=0,C=0,D=null,Me.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const vn={time:{value:0},starColor:{value:new xe("#ffd6a0")},egg:{value:0},fogColor:{value:new xe("#071a22")},pixelRatio:{value:1}},Be=(i,e,t)=>Math.min(t,Math.max(e,i)),wn=(i,e,t)=>i+(e-i)*t,zn=(i,e,t)=>{if(t===void 0){const s=Be(i,0,1);return s*s*(3-2*s)}const n=Be((t-i)/Math.max(1e-6,e-i),0,1);return n*n*(3-2*n)},Qv=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function qt(i,e,t,n){return wn(i,e,1-Math.exp(-t*n))}function jv(i){let e=i>>>0;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Nt(i=1){const e=jv(i);return{next:e,range:(t,n)=>t+e()*(n-t),int:(t,n)=>Math.floor(t+e()*(n-t+1)),pick:t=>t[Math.floor(e()*t.length)]}}function ex(i,e){return`${String(i+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`}class tx{constructor(e){this.camera=e,this.target=new T(0,4.45,0),this.theta=.22,this.thetaGoal=.22,this.phi=1.35,this.phiGoal=1.35,this.radius=13,this.radiusGoal=13,this.basePhi=1.35,this.baseRadius=13,this.fov=38,this.fovGoal=38,this.aspect=1,this.isMobile=!1,this.pointer=new ue,this.pointerSmooth=new ue,this.overrideWeight=0,this.overrideGoal=0,this.overridePos=new T,this.overrideTarget=new T,this.transitionFromPos=new T,this.transitionFromLook=new T,this.transitionT=0,this.transitionDuration=1.45,this.transitioning=!1,this.orbitPos=new T,this.lookTarget=new T,this.blendTarget=new T,this.autoRotate=!0,this.autoSpeed=.035,this.userActive=0}setAspect(e){this.aspect=e,this.isMobile=e<.78,this.isLandscape=e>2,this.isMobile?(this.basePhi=1.32,this.baseRadius=24.6,this.fovGoal=50,this.target.set(-.7,4.55,0)):e<1.25?(this.basePhi=1.32,this.baseRadius=17.1,this.fovGoal=46,this.target.set(0,4.5,0)):e>1.9?(this.basePhi=1.335,this.baseRadius=16.4,this.fovGoal=44,this.target.set(0,4.7,0)):(this.basePhi=1.335,this.baseRadius=16.7,this.fovGoal=40,this.target.set(0,4.55,0)),this.radiusGoal=this.baseRadius,this.phiGoal=this.basePhi}drag(e,t){this.userActive=1,this.thetaGoal-=e*.0042,this.phiGoal=Be(this.phiGoal-t*.0026,1.13,1.62)}zoomBy(e){this.userActive=1,this.radiusGoal=Be(this.radiusGoal*(1+e*.0012),9.4,Math.max(19.5,this.baseRadius+2.5))}setPointer(e,t){this.pointer.set(Be(e,-1,1),Be(t,-1,1))}setOverride(e,t){this.overrideWeight>.35?(this.transitionFromPos.copy(this.camera.position),this.transitionFromLook.copy(this.lookTarget),this.transitionT=0,this.transitioning=!0):this.transitioning=!1,this.overridePos.copy(e),this.overrideTarget.copy(t),this.overrideGoal=1}clearOverride(){this.overrideGoal=0,this.transitioning=!1}update(e,t){this.userActive=Math.max(0,this.userActive-e*.8),this.autoRotate&&this.userActive<.25&&this.overrideGoal<.5&&(this.thetaGoal+=this.autoSpeed*e);const n=1-Be(this.overrideWeight,0,1);this.theta=qt(this.theta,this.thetaGoal,4.2,e),this.phi=qt(this.phi,this.phiGoal,4.2,e),this.radius=qt(this.radius,this.radiusGoal,4,e),this.fov=qt(this.fov,this.fovGoal,4,e),this.overrideWeight=qt(this.overrideWeight,this.overrideGoal,2.8,e),this.pointerSmooth.x=qt(this.pointerSmooth.x,this.pointer.x,3,e),this.pointerSmooth.y=qt(this.pointerSmooth.y,this.pointer.y,3,e);const s=this.theta+this.pointerSmooth.x*.075*n,r=Be(this.phi+this.pointerSmooth.y*.035*n,1.1,1.68),a=this.radius;if(this.orbitPos.set(this.target.x+a*Math.sin(r)*Math.sin(s),this.target.y+a*Math.cos(r),this.target.z+a*Math.sin(r)*Math.cos(s)),this.lookTarget.copy(this.target),this.overrideWeight>5e-4&&(this.orbitPos.lerp(this.overridePos,this.overrideWeight),this.lookTarget.lerp(this.overrideTarget,this.overrideWeight)),this.transitioning){this.transitionT=Math.min(this.transitionDuration,this.transitionT+e);const c=Qv(this.transitionT/this.transitionDuration);this.camera.position.copy(this.transitionFromPos).lerp(this.orbitPos,c),this.blendTarget.copy(this.transitionFromLook).lerp(this.lookTarget,c),this.lookTarget.copy(this.blendTarget),this.transitionT>=this.transitionDuration&&(this.transitioning=!1)}else this.camera.position.copy(this.orbitPos);this.camera.lookAt(this.lookTarget);const o=this.fov;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}class nx{constructor(e,t={}){this.canvas=e,this.handlers=t,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.pressX=0,this.pressY=0,this.lastX=0,this.lastY=0,this.pointerNorm=new ue,this.suppressTap=!1,this.abort=new AbortController,this.bind()}bind(){const e=this.abort.signal,t=this.canvas;t.addEventListener("pointerdown",s=>{if(!(s.pointerType==="mouse"&&s.button!==0))if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.suppressTap=!1,this.pointers.size===1){this.dragging=!0,this.pressX=s.clientX,this.pressY=s.clientY,this.lastX=s.clientX,this.lastY=s.clientY;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("is-dragging"),this.handlers.onPointerDown?.()}else this.pointers.size===2&&(this.dragging=!1,this.suppressTap=!0,this.pinchDistance=this.distanceBetweenPointers())},{signal:e}),t.addEventListener("pointermove",s=>{const r=t.getBoundingClientRect();if(this.pointerNorm.set((s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1),this.handlers.onPointerMove?.(this.pointerNorm.x,this.pointerNorm.y,s.clientX,s.clientY,s.pointerType),!this.pointers.has(s.pointerId))return;if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.pointers.size===2){const l=this.distanceBetweenPointers();this.pinchDistance>0&&this.handlers.onZoom?.(this.pinchDistance-l),this.pinchDistance=l;return}if(!this.dragging)return;const a=s.clientX-this.lastX,o=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY;const c=Math.hypot(s.clientX-this.pressX,s.clientY-this.pressY);c>7&&(this.suppressTap=!0),c>2&&this.handlers.onDrag?.(a,o)},{signal:e});const n=s=>{const r=this.pointers.has(s.pointerId);this.pointers.delete(s.pointerId);try{t.releasePointerCapture(s.pointerId)}catch{}if(this.pointers.size===0){t.classList.remove("is-dragging");const a=this.dragging;this.dragging=!1,r&&!this.suppressTap&&a&&this.handlers.onTap?.(s.clientX,s.clientY),this.handlers.onPointerUp?.()}else if(this.pointers.size===1){const a=this.pointers.values().next().value;this.lastX=a.x,this.lastY=a.y,this.pressX=a.x,this.pressY=a.y,this.dragging=!0}this.pinchDistance=0};t.addEventListener("pointerup",n,{signal:e}),t.addEventListener("pointercancel",n,{signal:e}),t.addEventListener("pointerleave",()=>{this.handlers.onPointerLeave?.()},{signal:e}),t.addEventListener("wheel",s=>{s.preventDefault(),this.handlers.onZoom?.(s.deltaY*.9)},{passive:!1,signal:e}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:e})}distanceBetweenPointers(){const e=Array.from(this.pointers.values());return e.length<2?0:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}destroy(){this.abort.abort(),this.canvas.classList.remove("is-dragging"),this.pointers.clear()}}const Qr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ms{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ix=new Cl(-1,1,1,-1,0,1);class sx extends ft{constructor(){super(),this.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ze([0,2,0,0,2,0],2))}}const rx=new sx;class Ll{constructor(e){this._mesh=new We(rx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ix)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Au extends Ms{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tr.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ll(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class fh extends Ms{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class ax extends Ms{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ox{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new pn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:fn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Au(Qr),this.copyPass.material.blending=Li,this.timer=new tp}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}fh!==void 0&&(a instanceof fh?n=!0:a instanceof ax&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lx extends Ms{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const cx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class vs extends Ms{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new pn(r,a,{type:fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new pn(r,a,{type:fn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new pn(r,a,{type:fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=cx;this.highPassUniforms=tr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone(Qr.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:Qr.vertexShader,fragmentShader:Qr.fragmentShader,premultipliedAlpha:!0,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new Ll(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=vs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=vs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new wt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new wt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}vs.BlurDirectionX=new ue(1,0);vs.BlurDirectionY=new ue(0,1);const Vr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class hx extends Ms{constructor(){super(),this.isOutputPass=!0,this.uniforms=tr.clone(Vr.uniforms),this.material=new fu({name:Vr.name,uniforms:this.uniforms,vertexShader:Vr.vertexShader,fragmentShader:Vr.fragmentShader}),this._fsQuad=new Ll(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===nl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===il?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===sl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===da?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===al?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ol?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===rl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ux={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new ue(1,1)},uVignette:{value:.5},uGrain:{value:.05},uCA:{value:.0016},uFocus:{value:0},uFocusCenter:{value:new ue(.5,.47)},uFocusHalf:{value:new ue(.16,.3)},uAspect:{value:1}},vertexShader:`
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
  `};class dx{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.camera=n,this.mobile=s.mobile??!1;const r=e.getSize(new ue),a=e.getDrawingBufferSize(new ue);this.composer=new ox(e),this.composer.renderTarget1.samples=this.mobile?0:4,this.composer.renderTarget2.samples=this.mobile?0:4,this.renderPass=new lx(t,n),this.composer.addPass(this.renderPass);const o=new ue(Math.max(1,Math.round(a.x*.5)),Math.max(1,Math.round(a.y*.5)));this.bloomPass=new vs(o,.3,.55,1.15),this.composer.addPass(this.bloomPass),this.gradePass=new Au(ux);const c=s.grain||"light";this.gradePass.uniforms.uGrain.value=c==="0"||c==="off"?0:c==="original"?this.mobile?.02:.016:this.mobile?.0025:.003,this.gradePass.uniforms.uVignette.value=.52,this.composer.addPass(this.gradePass),this.outputPass=new hx,this.composer.addPass(this.outputPass),this.focus=0,this.focusTarget=0,this.direct=!1,this.baseExposure=e.toneMappingExposure,this.composer.setSize(r.x,r.y),this.time=0}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);const n=this.renderer.getDrawingBufferSize(new ue);this.gradePass.uniforms.uResolution.value.copy(n),this.gradePass.uniforms.uAspect.value=n.x/Math.max(1,n.y)}setFocus(e,t,n,s,r){this.focusTarget=e?1:0,Number.isFinite(t)&&Number.isFinite(n)&&this.gradePass.uniforms.uFocusCenter.value.set(t,n),Number.isFinite(s)&&Number.isFinite(r)&&this.gradePass.uniforms.uFocusHalf.value.set(Math.max(.05,s),Math.max(.06,r))}updateFocus(e){this.focus=qt(this.focus,this.focusTarget,4.2,e),this.gradePass.uniforms.uFocus.value=this.focus}setQuality(e){this.direct=e>=3,this.renderer.toneMappingExposure=this.direct?this.baseExposure*1.42:this.baseExposure,this.bloomPass.enabled=e<3,e<=1?(this.bloomPass.strength=this.mobile?.5:.58,this.bloomPass.radius=.8,this.bloomPass.threshold=.7,this.gradePass.uniforms.uCA.value=.0016):e===2?(this.bloomPass.strength=.45,this.bloomPass.radius=.7,this.bloomPass.threshold=.78,this.gradePass.uniforms.uCA.value=.001):(this.bloomPass.strength=.36,this.bloomPass.radius=.62,this.bloomPass.threshold=.85,this.gradePass.uniforms.uCA.value=6e-4)}render(e){if(this.time+=e,this.direct){this.renderer.setRenderTarget(null),this.renderer.render(this.scene,this.camera);return}this.gradePass.uniforms.uTime.value=this.time,this.composer.render(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose?.()}}function Ru({mobile:i,forced:e}){if(e==="low"||e==="compat")return 3;if(e==="medium"||e==="balanced")return 2;if(e==="high"||e==="cinema")return 1;const t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return i?3:t<=4||n<=4?2:1}class fx{constructor(e=3.2,{maxSamples:t=4096,ignoreAbove:n=1.5,longFrameMs:s=50,severeFrameMs:r=200}={}){this.window=e,this.maxSamples=t,this.ignoreAbove=n,this.longFrameMs=s,this.severeFrameMs=r,this.elapsed=0,this.frames=0,this.duration=0,this.average=60,this.settled=!1,this.samples=[],this.frameTimes=[],this.longFrames=0,this.severeFrames=0,this.severeMs=0,this.ignored=0}feed(e){const t=Number(e);if(!(t>0))return this.average;if(t>this.ignoreAbove)return this.ignored+=1,this.average;this.elapsed+=t,this.frames+=1,this.duration+=t,this.elapsed>=this.window&&(this.average=this.frames/this.elapsed,this.samples.push(this.average),this.samples.length>12&&this.samples.shift(),this.elapsed=0,this.frames=0,this.duration=0,this.settled=!0);const n=t*1e3;return this.frameTimes.push(n),this.frameTimes.length>this.maxSamples&&this.frameTimes.shift(),n>=this.longFrameMs&&(this.longFrames+=1),n>=this.severeFrameMs&&(this.severeFrames+=1,this.severeMs+=n),this.average}percentileMs(e=.5){if(!this.frameTimes.length)return 1e3/Math.max(1,this.average);const t=[...this.frameTimes].sort((s,r)=>s-r),n=Math.min(t.length-1,Math.max(0,Math.ceil((t.length-1)*e)));return t[n]}lenientPercentile(e=.5){if(!this.samples.length)return this.average;const t=[...this.samples].sort((n,s)=>n-s);return t[Math.min(t.length-1,Math.max(0,Math.round((t.length-1)*e)))]}}class px{constructor({renderer:e,post:t,onLevelChange:n,onCompatibility:s,forced:r,mobile:a}={}){this.renderer=e,this.post=t,this.onLevelChange=n,this.onCompatibility=s,this.mobile=a??(matchMedia("(pointer: coarse)").matches||window.innerWidth<780),this.level=Ru({mobile:this.mobile,forced:r}),this.initialLevel=this.level,this.maxDpr=this.mobile?2:1.75,this.minDpr=this.mobile?1.5:1.25,this.dpr=Be(window.devicePixelRatio||1,this.minDpr,this.maxDpr),this.frames=new fx(3.2),this.cooldown=5,this.degraded=0,this.recovered=0,this.locked=!1,this.manual=!!r,this.manualLevel=this.level,this.manualUntil=0,this.lowSince=0,this.compatSuggested=!1,this.lastAdvice="",this.reason=r?`手动选择 ${r}`:this.mobile?"移动端轻几何 + 全分辨率画布":"桌面自适应"}apply(){this.renderer.setPixelRatio(this.dpr),this.post?.setQuality(this.level),this.onLevelChange?.(this.level,this.dpr)}setLocked(e){this.locked=!!e}setLevel(e,t="手动切换"){const n=Be(Number(e)||3,1,3);this.level=n,this.reason=t,this.frames.settled=!1,this.cooldown=8,this.lowSince=0,this.apply()}setUserLevel(e){this.manual=!0,this.manualLevel=Be(Number(e)||3,1,3),this.dpr=this.maxDpr,this.locked=!1,this.setLevel(this.manualLevel,`手动选择 ${e===1?"高清":e===2?"均衡":"流畅"}`),this.cooldown=10,this.manualUntil=performance.now()+12e3}tick(e){const t=Number(e);if(!(t>0))return;this.cooldown-=t;const n=this.frames.feed(t);if(this.manualUntil&&performance.now()<this.manualUntil||!this.frames.settled||this.cooldown>0||this.locked)return;if(n<38&&this.level<3){this.level+=1,this.reason=`帧率 ${n.toFixed(1)} FPS，先降几何档`,this.frames.settled=!1,this.cooldown=8,this.degraded+=1,console.info(`[evergreen] quality -> ${this.level} (fps ${n.toFixed(1)})`),this.apply();return}if(n<30&&this.dpr>this.minDpr+.01){this.dpr=Math.max(this.minDpr,this.dpr-.12),this.reason=`帧率 ${n.toFixed(1)} FPS，画布密度降至 ${this.dpr.toFixed(2)}x`,this.frames.settled=!1,this.cooldown=10,this.degraded+=1,this.apply();return}if(this.frames.samples.length>=4&&this.frames.samples.slice(-3).every(r=>r>52)&&this.dpr<this.maxDpr-.01){this.dpr=Math.min(this.maxDpr,this.dpr+.12),this.reason=`连续稳定，画布密度恢复至 ${this.dpr.toFixed(2)}x`,this.cooldown=12,this.recovered+=1,this.apply();return}this.level===3&&this.dpr<=this.minDpr+.011&&n<18?(this.lowSince+=t,this.lowSince>=12&&!this.compatSuggested&&(this.compatSuggested=!0,this.lastAdvice=`连续 ${this.lowSince.toFixed(1)} 秒低于 18 FPS`,this.onCompatibility?.(this.lastAdvice))):n>=22&&(this.lowSince=Math.max(0,this.lowSince-t*.5))}clampDpr(e){return Be(e,this.minDpr,this.maxDpr)}snapshot(){const e=this.renderer?.domElement;return{level:this.level,levelName:["cinema","balanced","light"][this.level-1]||"light",dpr:Number(this.dpr.toFixed(2)),maxDpr:this.maxDpr,minDpr:this.minDpr,css:e?{width:e.clientWidth,height:e.clientHeight}:null,buffer:e?{width:e.width,height:e.height}:null,avgFps:Number(this.frames.average.toFixed(1)),measuredFps:Number((this.frames.duration>=1?this.frames.frames/this.frames.duration:this.frames.average).toFixed(1)),fpsP50:Number(this.frames.lenientPercentile(.5).toFixed(1)),fpsP10:Number(this.frames.lenientPercentile(.1).toFixed(1)),frameMsP50:Number(this.frames.percentileMs(.5).toFixed(1)),frameMsP95:Number(this.frames.percentileMs(.95).toFixed(1)),frameMsP99:Number(this.frames.percentileMs(.99).toFixed(1)),longFrames:this.frames.longFrames,severeFrames:this.frames.severeFrames,severeMs:Math.round(this.frames.severeMs),ignoredResumeSamples:this.frames.ignored,lowSince:Number(this.lowSince.toFixed(1)),compatSuggested:this.compatSuggested,compatibilityReason:this.lastAdvice,degraded:this.degraded,recovered:this.recovered,reason:this.reason,locked:this.locked,manual:this.manual,manualLevel:this.manualLevel}}}const Ds=()=>typeof performance<"u"?performance.now():Date.now();function mx(i){return new Promise(e=>setTimeout(e,i))}class gx{constructor({renderer:e=null,health:t=null,retries:n=2,timeout:s=8500}={}){this.renderer=e,this.health=t,this.retries=n,this.timeout=s,this.records=new Map,this.startedAt=Ds()}record(e,t={}){const s={...this.records.get(e)||{name:e,status:"pending",attempts:0,startedAt:Ds(),finishedAt:null,error:null,width:0,height:0,fallback:!1},...t};return this.records.set(e,s),s}loadTexture(e,t,{fallback:n=null,anisotropy:s=8,colorSpace:r=xt,retries:a=this.retries,timeout:o=this.timeout,onStatus:c=null}={}){const l=this.record(e,{url:t,status:"loading",fallback:!!n,error:null,startedAt:Ds()}),h=(async()=>{for(let u=1;u<=a+1;u+=1){l.attempts=u,c?.({...l,status:"loading"});try{const d=await this.loadOnce(t,o);return d.colorSpace=r,d.anisotropy=s,d.minFilter=bn,d.magFilter=$t,d.needsUpdate=!0,this.renderer?.initTexture&&this.renderer.initTexture(d),l.status="ready",l.finishedAt=Ds(),l.width=d.image?.width||0,l.height=d.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-ready",{name:e,attempt:u,ms:l.ms}),d}catch(d){l.error=String(d?.message||d||"texture load failed"),this.health?.record("texture-error",{name:e,attempt:u,error:l.error}),u<=a&&await mx(260*u)}}return l.status="fallback",l.finishedAt=Ds(),l.fallbackUsed=!0,l.width=n?.image?.width||0,l.height=n?.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-fallback",{name:e,error:l.error,attempts:l.attempts}),n})();return l.promise=h,h}loadOnce(e,t){return new Promise((n,s)=>{let r=!1;const a=setTimeout(()=>{r||(r=!0,s(new Error(`texture timeout after ${t}ms`)))},t);new va().load(e,c=>{if(r){c.dispose?.();return}r=!0,clearTimeout(a);const l=c.image;if(!l||!l.width||!l.height){c.dispose?.(),s(new Error("texture decoded to an empty image"));return}n(c)},void 0,c=>{r||(r=!0,clearTimeout(a),s(new Error(c?.message||"texture network/decode error")))})})}get ready(){return Promise.all([...this.records.values()].map(e=>e.promise).filter(Boolean))}get progress(){const e=[...this.records.values()];return e.length===0?0:e.filter(n=>n.status!=="loading"&&n.status!=="pending").length/e.length}snapshot(){return{progress:Number(this.progress.toFixed(3)),records:[...this.records.values()].map(e=>({name:e.name,status:e.status,attempts:e.attempts,error:e.error,width:e.width,height:e.height,ms:e.ms||0,fallbackUsed:!!e.fallbackUsed}))}}}class vx{constructor({ui:e=null,health:t=null,marks:n=null}={}){this.ui=e,this.health=t,this.marks=n,this.progress=0,this.detail="",this.state="BOOT",this.history=[],this.lastWait=null}transition(e,t=""){this.state=e;const n={state:e,detail:t,at:Math.round(performance.now())};return this.history.push(n),this.history.length>40&&this.history.shift(),this.health?.record("boot-state",n),e}mark(e){this.marks?.(e)}set(e,t=""){const n=Math.max(this.progress,Math.min(1,Number(e)||0));return this.progress=n,this.detail=t,this.ui?.setLoading(n),this.ui?.setLoadingDetail?.(t),n}async wait(e,{timeout:t=9e3,fallback:n=null,label:s="",weight:r=.2}={}){const a=this.progress;this.set(a,s);let o=0,c=!1,l=!1;const h=await Promise.race([Promise.resolve(e).catch(u=>(l=!0,this.health?.record("boot-wait-error",{label:s,error:String(u?.message||u)}),n)),new Promise(u=>{o=setTimeout(()=>{c=!0,this.health?.record("boot-wait-timeout",{label:s,timeout:t}),u(n)},t)})]);return clearTimeout(o),this.lastWait={label:s,timedOut:c,rejected:l,value:h,ok:h!==n||n!==null&&h===n},this.set(this.progress+r,s),h}finish(e=""){this.set(1,e)}}class xx{constructor(){this.startedAt=performance.now(),this.events=[],this.firstFrameAt=null,this.contextLostCount=0,this.contextRestoredCount=0,this.textureFallbacks=0,this.shaderErrors=0,this.photoErrors=0}record(e,t={}){const n={type:e,at:Math.round(performance.now()-this.startedAt),...t};return this.events.push(n),n.type==="texture-fallback"&&(this.textureFallbacks+=1),n.type==="shader-error"&&(this.shaderErrors+=1),n.type==="context-lost"&&(this.contextLostCount+=1),n.type==="context-restored"&&(this.contextRestoredCount+=1),n.type==="photo-error"&&(this.photoErrors+=1),n.type==="first-frame"&&this.firstFrameAt==null&&(this.firstFrameAt=n.at),this.events.length>160&&this.events.splice(0,this.events.length-160),n}snapshot(){return{firstFrameAt:this.firstFrameAt,contextLostCount:this.contextLostCount,contextRestoredCount:this.contextRestoredCount,textureFallbacks:this.textureFallbacks,shaderErrors:this.shaderErrors,photoErrors:this.photoErrors,events:this.events.slice(-60)}}}function _x(i){const e=new Jh,t=[],n=[],s=new dn(18,32,16),r=new sn({color:new xe("#0a2028"),side:Kt});t.push(s),n.push(r),e.add(new We(s,r));const a=new Pt(8,4);t.push(a);const o=[{color:"#ffcf9a",position:[-6,7,-4],scale:1.4},{color:"#8fd9cf",position:[8,3,2],scale:1},{color:"#fff2da",position:[0,2,10],scale:1.2},{color:"#7a4b2a",position:[0,-2,-8],scale:1.6}];for(const u of o){const d=new sn({color:new xe(u.color),side:gt});n.push(d);const f=new We(a,d);f.position.set(...u.position),f.lookAt(0,2,0),f.scale.setScalar(u.scale),e.add(f)}const c=new nr(i);c.compileCubemapShader();const h=c.fromScene(e,.04).texture;for(const u of t)u.dispose();for(const u of n)u.dispose();return c.dispose(),{texture:h,dispose(){h.dispose()}}}function Mx(){const e=[];for(let n=0;n<6;n+=1){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0a2028"),a.addColorStop(.55,"#17302f"),a.addColorStop(1,"#2a2018"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=r.createRadialGradient(64*.62,64*.45,2,64*.62,64*.45,64*.42);o.addColorStop(0,"rgba(255, 214, 166, 0.95)"),o.addColorStop(.45,"rgba(255, 178, 108, 0.38)"),o.addColorStop(1,"rgba(255, 150, 80, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const c=r.createRadialGradient(64*.18,64*.72,1,64*.18,64*.72,64*.38);c.addColorStop(0,"rgba(150, 226, 210, 0.55)"),c.addColorStop(1,"rgba(120, 200, 190, 0)"),r.fillStyle=c,r.fillRect(0,0,64,64),e.push(s)}const t=new bl(e);return t.colorSpace=xt,t.needsUpdate=!0,{texture:t,dispose(){t.dispose()}}}function Cu(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=Nt(97),s=i*.5,r=i*.975,a=i*.035,o=(h,u,d,f,m,x,p)=>{const g=d-h,M=f-u,y=Math.hypot(g,M)||1,_=-M/y,R=g/y;t.fillStyle=`rgba(255,255,255,${p})`,t.beginPath(),t.moveTo(h+_*m*.5,u+R*m*.5),t.lineTo(d+_*x*.5,f+R*x*.5),t.lineTo(d-_*x*.5,f-R*x*.5),t.lineTo(h-_*m*.5,u-R*m*.5),t.closePath(),t.fill()};t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=i*.022,t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+i*.012,i*.52,s,a),t.stroke();const c=11;for(let h=0;h<c;h+=1){const u=h/(c-1),d=i*(.86-u*.72),f=i*(.17+(1-u)*.14)*n.range(.85,1.1);for(const m of[-1,1]){const x=Math.PI*(.24+n.range(-.03,.06)),p=s+m*Math.sin(x)*f,g=d-Math.cos(x)*f,M=s+m*i*.012,y=d;o(M,y,p,g,i*.014,i*.004,.88);const _=7;for(let R=0;R<_;R+=1){const w=.16+R/_*.82,v=M+(p-M)*w,E=y+(g-y)*w,F=f*(.42+(1-w)*.1);for(const L of[-1,1]){const I=x*L*.9+(L===1?.28:-.28),z=v+Math.sin(I)*F*L*.55+i*.006*L,Z=E-Math.cos(I)*F*.55;o(v,E,z,Z,i*.011,i*.002,n.range(.55,.92))}}}}for(let h=0;h<9;h+=1){const u=(h/8-.5)*1.5,d=i*(.12+n.next()*.06);o(s,i*.045,s+Math.sin(u)*d,i*.045-Math.cos(u)*d,i*.01,i*.002,.88)}const l=new zt(e);return l.colorSpace=xt,l.anisotropy=8,l.needsUpdate=!0,l}function ph(i=0){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512);const s=Cu(512).image,r=512*.5,a=512*.96,o=i%2===0?[-.52,-.18,.2,.54]:[-.42,-.06,.3,.6];for(let u=0;u<o.length;u+=1)n.save(),n.globalAlpha=.78+u%2*.14,n.translate(r,a),n.rotate(o[u]),n.drawImage(s,-r,-512,512,512),u<2&&(n.globalAlpha=.34,n.drawImage(s,-r+(u===0?-512*.06:512*.06),-512*.92,512,512)),n.restore();n.globalCompositeOperation="source-atop";const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(30, 76, 48, 0.66)"),c.addColorStop(.55,"rgba(42, 94, 58, 0.56)"),c.addColorStop(1,"rgba(16, 56, 34, 0.72)"),n.fillStyle=c,n.fillRect(0,0,512,512);const l=n.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(205,232,220,0.12)"),l.addColorStop(.55,"rgba(255,255,255,0.02)"),l.addColorStop(1,"rgba(120,190,160,0.1)"),n.fillStyle=l,n.fillRect(0,0,512,512),n.globalCompositeOperation="source-over";const h=new zt(t);return h.colorSpace=xt,h.anisotropy=4,h.needsUpdate=!0,h}function oi(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,244,224,0.72)"),s.addColorStop(.45,"rgba(255,214,160,0.22)"),s.addColorStop(.78,"rgba(255,190,120,0.05)"),s.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new zt(e);return r.colorSpace=xt,r}function Pu(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2;t.clearRect(0,0,i,i);const s=(o,c,l,h)=>{t.save(),t.translate(n,n),t.rotate(o);const u=t.createLinearGradient(-c,0,c,0);u.addColorStop(0,"rgba(255,225,170,0)"),u.addColorStop(.35,`rgba(255,230,185,${h*.5})`),u.addColorStop(.5,`rgba(255,248,225,${h})`),u.addColorStop(.65,`rgba(255,230,185,${h*.5})`),u.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=u,t.fillRect(-c,-l/2,c*2,l),t.restore()};s(0,n*.96,i*.012,.9),s(Math.PI/2,n*.7,i*.01,.75),s(Math.PI/4,n*.34,i*.006,.35),s(-Math.PI/4,n*.34,i*.006,.35);const r=t.createRadialGradient(n,n,0,n,n,n*.2);r.addColorStop(0,"rgba(255,252,240,0.95)"),r.addColorStop(.4,"rgba(255,226,170,0.35)"),r.addColorStop(1,"rgba(255,210,140,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);const a=new zt(e);return a.colorSpace=xt,a}function Il(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(0,0,0,0.72)"),s.addColorStop(.42,"rgba(0,0,0,0.36)"),s.addColorStop(.72,"rgba(0,0,0,0.1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,i,i),new zt(e)}function Sx(i,e=8,t=256){const n=t,s=Math.round(t*1.22),r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createRadialGradient(n*.5,s*.36,n*.05,n*.5,s*.55,n*.8);o.addColorStop(0,"#17453a"),o.addColorStop(.55,"#0c2a23"),o.addColorStop(1,"#061611"),a.fillStyle=o,a.fillRect(0,0,n,s);const c=Nt(31+i);for(let p=0;p<900;p+=1){const g=c.range(.02,.07);a.fillStyle=`rgba(220,240,225,${g})`,a.fillRect(c.range(0,n),c.range(0,s),1,1)}const l=n*.085;a.strokeStyle="rgba(201,164,92,0.72)",a.lineWidth=2,a.strokeRect(l,l,n-l*2,s-l*2),a.strokeStyle="rgba(201,164,92,0.24)",a.lineWidth=1,a.strokeRect(l+6,l+6,n-l*2-12,s-l*2-12);const h=n*.5,u=s*.38,d=n*.115,f=d*.16;a.beginPath();for(let p=0;p<8;p+=1){const g=p/8*Math.PI*2-Math.PI/2,M=p%2===0?d:f,y=h+Math.cos(g)*M,_=u+Math.sin(g)*M;p===0?a.moveTo(y,_):a.lineTo(y,_)}a.closePath(),a.fillStyle="rgba(224,190,120,0.92)",a.fill(),a.textAlign="center",a.fillStyle="rgba(232,219,190,0.9)",a.font=`600 ${Math.round(n*.072)}px Georgia, 'Times New Roman', serif`,a.fillText("EVERGREEN",h,s*.68),a.fillStyle="rgba(201,164,92,0.78)",a.font=`500 ${Math.round(n*.05)}px Georgia, 'Times New Roman', serif`,a.fillText("A QUIET ARCHIVE",h,s*.745);const m=String(i+1).padStart(2,"0");a.fillStyle="rgba(232,219,190,0.62)",a.font=`500 ${Math.round(n*.045)}px Georgia, 'Times New Roman', serif`,a.fillText(`NO. ${m} / ${String(e).padStart(2,"0")}`,h,s*.86);const x=new zt(r);return x.colorSpace=xt,x.anisotropy=4,x.needsUpdate=!0,x}const Mt={height:8.85,baseY:.12,baseRadius:3.22,topRadius:.08,tiers:27};function Rt(i){const e=Be(i,0,1),t=1-Math.pow(e,1.18),n=1+.028*Math.cos(e*Math.PI*7.2)+.012*Math.sin(e*Math.PI*17);return Mt.topRadius+(Mt.baseRadius-Mt.topRadius)*t*n}function Bt(i){return Mt.baseY+Be(i,0,1)*Mt.height}function yx(i){return Rt((i-Mt.baseY)/Mt.height)}const ca=Math.PI*2,mh=new T(0,1,0),bx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,wx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.0095 * smoothstep( 0.0, 3.2, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.72 + treePos.y * 0.52 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp + sin( swayPhase * 2.3 + 1.7 ) * swayAmp * 0.3;
  treePos.z += cos( swayPhase * 0.83 ) * swayAmp * 0.8;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,Ex=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,Tx=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.62;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.60, 0.26 ) * diffuseColor.rgb * wave * 3.4;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.30;
  }
`,Ax=st.normal_fragment_begin.replace("normal *= faceDirection;","");function Rx(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#0a1a12",t.fillRect(0,0,i,i);let n=20261225;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=4+s()*12,h=s()*.5,u=.1+s()*.32;t.strokeStyle=`rgba(${Math.round(18+u*40)},${Math.round(42+u*72)},${Math.round(30+u*46)},${.35+h*.4})`,t.lineWidth=1,t.beginPath(),t.moveTo(o,c),t.lineTo(o+(s()-.5)*3,c+l),t.stroke()}const r=new zt(e);return r.colorSpace=xt,r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(3,5),r.anisotropy=4,r}function Cx(){const i=[],e=[],t=[],n=[];for(let a=0;a<7;a+=1){const o=a/7*Math.PI*2+a%2*.22,c=Math.sin(o),l=Math.cos(o),h=Math.cos(o)*.085,u=-Math.sin(o)*.085,d=.22+a%3*.05,f=.86+a%2*.14,m=i.length/3;i.push(-h,0,-u,h,0,u,c*f*.55-h*.55,f*.48-d*.3,l*f*.55-u*.55,c*f*.55+h*.55,f*.48-d*.3,l*f*.55+u*.55,c*f,f-d,l*f);for(let x=0;x<5;x+=1)e.push(0,1,0);t.push(0,0,1,0,.25,.5,.75,.5,.5,1),n.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}const r=new ft;return r.setAttribute("position",new Ze(i,3)),r.setAttribute("normal",new Ze(e,3)),r.setAttribute("uv",new Ze(t,2)),r.setIndex(n),r}function gh(i){const e=[0];for(let t=1;t<i.length;t+=1)e.push(e[t-1]+i[t].distanceTo(i[t-1]));return{cumulative:e,length:e[e.length-1]}}function Px(i,e,t){const n=Be(t,0,1)*e[e.length-1];let s=0;for(;s<i.length-2&&e[s+1]<n;)s+=1;const r=e[s],a=e[s+1],o=a>r?(n-r)/(a-r):0;return i[s].clone().lerp(i[s+1],o)}function Lx(i,e,t,n){const s=Be(e,0,1)*i.length,{points:r,cumulative:a}=i;let o=0;for(;o<r.length-2&&a[o+1]<s;)o+=1;const c=r[o],l=r[o+1],h=a[o],u=a[o+1],d=u>h?(s-h)/(u-h):0;t.copy(c).lerp(l,d),n.copy(l).sub(c).normalize()}function vh(i,e,t){const n=new T(e.x*Math.cos(t),Math.sin(t),e.z*Math.cos(t));return new T().crossVectors(i,n).normalize().addScaledVector(e,.3).normalize()}function Lu(i=20261225){const e=Nt(i),t=[],n=[],s=15;for(let r=0;r<s;r+=1){const a=(r+.32)/(s+.1),o=Bt(a),c=Rt(a)*1.015,l=Math.max(4,Math.round(wn(14,5,Math.pow(a,.82)))),h=e.range(0,ca);for(let u=0;u<l;u+=1){const d=h+u/l*ca+e.range(-.1,.1),f=c*e.range(.9,1.05);if(f<.09)continue;const m=e.range(.13,.23),x=e.range(.38,.5),p=new T(Math.cos(d),0,Math.sin(d)),g=new T(-Math.sin(d),0,Math.cos(d)),M=[],y=14;for(let E=0;E<=y;E+=1){const F=E/y,L=f*(1.04*F-.04*F*F),I=o+f*(m*F-x*F*F);M.push(new T(p.x*L,I,p.z*L))}const _=Math.atan((m-x)/1),R={points:M,...gh(M),up:vh(g,p,_),s:a,isMain:!0,scale:1};t.push(R);const w=M[M.length-1];n.push({position:w.clone(),direction:p.clone(),s:a,t:a});const v=Math.min(8,Math.max(2,Math.round(f*1.55)));for(let E=0;E<=v;E+=1){const F=.14+E/v*.82,L=Px(R.points,R.cumulative,F),z=(E%2===0?1:-1)*(.98-.36*F)+e.range(-.08,.08),Z=f*.42*Math.pow(1-F,.72)+.06+e.range(0,.03);if(Z<.07)continue;const N=p.clone().applyAxisAngle(mh,z),U=g.clone().applyAxisAngle(mh,z),G=[],C=6;for(let D=0;D<=C;D+=1){const P=D/C,V=Z*P,X=L.y-Z*(.06*P+.24*P*P);G.push(new T(L.x+N.x*V,X,L.z+N.z*V))}t.push({points:G,...gh(G),up:vh(U,N,-.26),s:a,isMain:!1,scale:.74})}}}return{branches:t,tips:n}}function Ix(i={}){const e=Math.max(6e3,Math.round(i.count??64e3)),t=Nt(i.seed??20261225),{branches:n,tips:s}=Lu(i.seed??20261225),r=n.reduce(($,me)=>$+me.length,0),a=n.map($=>$.length/r*e),o=a.map($=>Math.floor($));let c=e-o.reduce(($,me)=>$+me,0);const l=a.map(($,me)=>({i:me,fraction:$-Math.floor($)})).sort(($,me)=>me.fraction-$.fraction);for(let $=0;$<l.length&&c>0;$+=1)o[l[$].i]+=1,c-=1;const h=new Float32Array(e*16),u=new Float32Array(e*3),d=new Float32Array(e*4),f=new xe(pt.theme.treeDeep),m=new xe(pt.theme.treeMid),x=new xe(pt.theme.treeLight),p=new xe(pt.theme.frost),g=new xe,M=new rt,y=new T,_=new T,R=new T,w=new T,v=new T,E=new T,F=new T,L=new T;let I=0;n.forEach(($,me)=>{const Re=o[me];for(let ze=0;ze<Re;ze+=1){const Ie=$.isMain?t.range(.24,1):t.range(.04,1);Lx($,Ie,y,_),R.crossVectors(_,$.up),R.lengthSq()<1e-6&&R.set(1,0,0),R.normalize();const Ge=t.range(0,ca);w.copy(R).multiplyScalar(Math.cos(Ge)).addScaledVector($.up,Math.sin(Ge)*.55).normalize();const H=t.range(.58,1.16);v.copy(_).multiplyScalar(Math.cos(H)).addScaledVector(w,Math.sin(H)).normalize();const Xe=$.scale*t.range(.115,.185),qe=Xe*t.range(.09,.125);E.crossVectors(v,$.up),E.lengthSq()<1e-6&&E.set(1,0,0),E.normalize(),F.crossVectors(v,E).normalize(),L.copy(y).addScaledVector(w,.004),M.makeBasis(E.multiplyScalar(qe),v.multiplyScalar(Xe),F),M.setPosition(L),M.toArray(h,I*16);const je=Math.hypot(y.x,y.z),Me=Math.max(Rt($.s),.05),ct=Be(je/Me,0,1.1),Fe=wn(.42,1,zn(.06,.72,ct));g.copy(f).lerp(m,zn(.1,.62,ct)),g.lerp(x,zn(.5,1.04,ct)*t.range(.2,.62)),g.multiplyScalar(Fe*t.range(.82,1.14));const k=Be(F.y*.82+.5,0,1),b=.3*zn(.55,1.05,ct)*Math.pow(t.next(),2.4)*k;g.lerp(p,Be(b,0,.62)),u[I*3]=g.r,u[I*3+1]=g.g,u[I*3+2]=g.b,d[I*4]=t.next(),d[I*4+1]=t.next(),d[I*4+2]=$.s,d[I*4+3]=t.next(),I+=1}});const z=Array.from({length:e},($,me)=>me);for(let $=e-1;$>0;$-=1){const me=Math.floor(t.next()*($+1));[z[$],z[me]]=[z[me],z[$]]}const Z=new Float32Array(e*16),N=new Float32Array(e*3),U=new Float32Array(e*4);for(let $=0;$<e;$+=1){const me=z[$];Z.set(h.subarray(me*16,me*16+16),$*16),N.set(u.subarray(me*3,me*3+3),$*3),U.set(d.subarray(me*4,me*4+4),$*4)}const G=new ft;G.setAttribute("position",new tt(new Float32Array([-.5,0,0,.5,0,0,.17,1,0,-.17,1,0]),3)),G.setAttribute("normal",new tt(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),G.setIndex([0,1,2,0,2,3]),G.setAttribute("aSeed",new Ii(U,4));const C={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}},D=new ot({color:"#ffffff",roughness:.76,metalness:.02,side:gt,envMapIntensity:.56,emissive:new xe("#0a2417"),emissiveIntensity:.8});D.onBeforeCompile=$=>{Object.assign($.uniforms,C),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
${bx}`).replace("#include <project_vertex>",wx),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
${Ex}`).replace("#include <normal_fragment_begin>",Ax).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Tx}`)},D.customProgramCacheKey=()=>"evergreen-v3-needles";const P=new Xt(G,D,e);P.instanceMatrix=new Ii(Z,16),P.instanceColor=new Ii(N,3),P.frustumCulled=!1,P.name="foliage";const V=[],X=30;for(let $=0;$<=X;$+=1){const me=$/X;V.push(new ue(Math.max(.015,Rt(me)*.34),Bt(me)-.02))}const K=new zi(V,24),ae=Rx(),q=new ot({color:"#0b2418",map:ae,bumpMap:ae,bumpScale:.12,roughness:1,metalness:0,side:gt,emissive:"#04150e",emissiveIntensity:.4}),he=new We(K,q);he.name="tree-core";const le=1.9,ve=new Yt(.1,.34,le,12,1),ge=new ot({color:"#160f0a",roughness:.97,metalness:0}),_e=new We(ve,ge);_e.position.y=le*.5-.18,_e.name="tree-trunk";const Oe=Math.max(900,Math.round(e*.03)),Te=Cx(),Pe=new ot({color:"#ffffff",roughness:.98,metalness:0,side:gt,emissive:"#061711",emissiveIntensity:.5}),Ae=new Xt(Te,Pe,Oe);Ae.name="inner-foliage",Ae.frustumCulled=!1;const ie=new Tt,fe=new xe,J=Nt((i.seed??20261225)+17);for(let $=0;$<Oe;$+=1){const me=J.range(.012,.955),Re=J.range(0,ca),ze=Rt(me)*J.range(.06,.5),Ie=Bt(me)+J.range(-.16,.16);ie.position.set(Math.sin(Re)*ze,Ie,Math.cos(Re)*ze),ie.rotation.set(0,Re,0),ie.rotateX(Math.PI*.5+J.range(-.32,.1));const Ge=J.range(.24,.44);ie.scale.set(Ge,Ge,Ge),ie.updateMatrix(),Ae.setMatrixAt($,ie.matrix),fe.setHSL(.33,J.range(.26,.42),J.range(.05,.09)),Ae.setColorAt($,fe)}Ae.instanceMatrix.needsUpdate=!0,Ae.instanceColor.needsUpdate=!0;const pe=new Dt;return pe.name="tree",pe.add(P,he,Ae,_e),{group:pe,foliage:P,core:he,trunk:_e,uniforms:C,branches:n,tips:s,needleCount:e,setNeedleRatio($){P.count=Math.max(2e3,Math.floor(e*Be($,.15,1)))},setWave($,me){C.uWave.value=$,C.uWaveStrength.value=me},setWarm($){C.uWarm.value=Be($,0,1)},update($){C.uTime.value=$},dispose(){G.dispose(),D.dispose(),K.dispose(),q.dispose(),ae.dispose(),Te.dispose(),Pe.dispose(),ve.dispose(),ge.dispose()}}}const Dx=""+new URL("fir-cluster-a-DCttN715.webp",import.meta.url).href,Nx=""+new URL("fir-cluster-b-Du7aFQDy.webp",import.meta.url).href,gi=Math.PI*2,Ux=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,Fx=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.011 * smoothstep( 0.45, 3.4, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.62 + treePos.y * 0.48 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.87 + 1.4 ) * swayAmp * 0.78;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,Ox=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,Bx=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.58;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.28 ) * diffuseColor.rgb * wave * 3.2;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.20;
  }
`;function zx(){return new Pt(1,1,1,1)}function Cn(i,{position:e,normal:t,tangent:n,width:s,height:r,tint:a,roll:o=0,seed:c=0,flip:l=!1}){const h=t.clone().normalize(),u=n.clone().sub(h.clone().multiplyScalar(n.dot(h)));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new T().crossVectors(h,u).normalize();o&&(u.applyAxisAngle(h,o),d.applyAxisAngle(h,o)),l&&u.multiplyScalar(-1);const f=new rt().makeBasis(u.multiplyScalar(s),d.multiplyScalar(r),h);f.setPosition(e),i.push({matrix:f,color:a,seed:c})}function Un(i,e,t=!1){const n=new xe;return t?n.setHSL(.335+e.range(-.012,.012),.16,e.range(.34,.48)):n.setHSL(.335+e.range(-.018,.02),.13,e.range(.7,.92)),i>.55&&n.offsetHSL(0,0,(i-.55)*.08),n}function kx(i={}){const e=Be(i.density??1,.6,1.2),t=Nt(i.seed??20261225),{tips:n}=Lu(i.seed??20261225),s=[],r=[],a=31;for(let D=0;D<a;D+=1){const P=(D+.55)/a,V=Bt(P),X=Rt(P),K=Math.max(11,Math.round(wn(38,15,Math.pow(P,.72))*e)),ae=D*2.399963+t.range(-.18,.18),q=.78+Math.min(.2,X*.06);for(let he=0;he<K;he+=1){const le=ae+he/K*gi+t.range(-.08,.08),ve=new T(Math.sin(le),0,Math.cos(le)),ge=new T(Math.cos(le),0,-Math.sin(le));for(let _e=0;_e<2;_e+=1){const Oe=X*(_e===0?t.range(.92,1.04):t.range(.72,.9)),Te=V+t.range(-.4,.4)-(1-Oe/Math.max(X,.05))*.05,Pe=q*t.range(.84,1.14),Ae=new T(ve.x*t.range(.12,.3),t.range(.78,1),ve.z*t.range(.12,.3)).normalize(),ie=ve.clone().applyAxisAngle(new T(0,1,0),t.range(-.22,.22)),fe=Un(P,t);if(Cn(s,{position:new T(ve.x*Oe,Te,ve.z*Oe),normal:Ae,tangent:ie,width:Pe,height:Pe*t.range(.5,.64),tint:fe,roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5}),t.next()<.46){const J=t.range(-.5,.5);Cn(s,{position:new T(ve.x*Oe*1.01,Te+t.range(-.1,.06),ve.z*Oe*1.01),normal:new T(ve.x,t.range(-.22,.22),ve.z).normalize(),tangent:ge.clone().applyAxisAngle(new T(0,1,0),J),width:Pe*t.range(.48,.68),height:Pe*t.range(.46,.58),tint:fe.clone().multiplyScalar(t.range(.8,.96)),roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5})}}for(let _e=0;_e<2;_e+=1){if(t.next()>.64)continue;const Oe=X*t.range(.36,.86),Te=new T(ve.x*t.range(.18,.42),t.range(.55,.9),ve.z*t.range(.18,.42)).normalize(),Pe=q*t.range(.86,1.06);Cn(s,{position:new T(ve.x*Oe,V+t.range(-.3,.06),ve.z*Oe),normal:Te,tangent:ve.clone().applyAxisAngle(new T(0,1,0),t.range(-.3,.3)),width:Pe,height:Pe*t.range(.5,.64),tint:Un(P,t,!0).multiplyScalar(1.55),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}if(t.next()<.9){const _e=X*t.range(.9,1.07),Oe=t.range(.28,.46);Cn(r,{position:new T(ve.x*_e,V-t.range(.02,.14),ve.z*_e),normal:new T(ve.x,t.range(-.4,.4),ve.z).normalize(),tangent:ge.clone().applyAxisAngle(new T(0,1,0),t.range(-.6,.6)),width:Oe,height:Oe*t.range(.58,.8),tint:Un(P,t).multiplyScalar(t.range(.86,1.05)),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}}}for(let D=0;D<24;D+=1){const P=D/24*gi+t.range(-.09,.09),V=t.range(1.7,2.35),X=t.range(.95,1.35);Cn(s,{position:new T(Math.sin(P)*V,t.range(.3,.68),Math.cos(P)*V),normal:new T(Math.sin(P)*.2,1,Math.cos(P)*.2).normalize(),tangent:new T(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.46,.6),tint:Un(.05,t).multiplyScalar(.9),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}for(let D=0;D<20;D+=1){const P=D/20*gi+t.range(-.12,.12),V=t.range(1.35,2.35),X=t.range(1,1.4);Cn(s,{position:new T(Math.sin(P)*V,t.range(.1,.3),Math.cos(P)*V),normal:new T(Math.sin(P)*.16,1,Math.cos(P)*.16).normalize(),tangent:new T(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.44,.56),tint:Un(.02,t,!0).multiplyScalar(1.05),roll:t.range(-.35,.35),seed:t.next(),flip:t.next()<.5})}for(let D=0;D<190;D+=1){const P=t.range(.03,.93),V=Rt(P),X=t.range(0,gi),K=V*t.range(1,1.16),ae=t.range(.3,.52);Cn(r,{position:new T(Math.sin(X)*K,Bt(P)+t.range(-.2,.16),Math.cos(X)*K),normal:new T(Math.sin(X),t.range(-.45,.35),Math.cos(X)).normalize(),tangent:new T(Math.cos(X),0,-Math.sin(X)),width:ae,height:ae*t.range(.52,.76),tint:Un(P,t).multiplyScalar(t.range(.9,1.08)),roll:t.range(-.7,.7),seed:t.next(),flip:t.next()<.5})}for(let D=0;D<380;D+=1){const P=t.range(.02,.94),V=Rt(P),X=t.range(0,gi),K=V*t.range(.82,1),ae=t.range(.5,.82)*(.75+Math.min(.25,V*.06));Cn(s,{position:new T(Math.sin(X)*K,Bt(P)+t.range(-.52,.52),Math.cos(X)*K),normal:new T(Math.sin(X),t.range(-.4,.45),Math.cos(X)).normalize(),tangent:new T(Math.cos(X),0,-Math.sin(X)),width:ae,height:ae*t.range(.46,.64),tint:Un(P,t),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}for(let D=0;D<52;D+=1){const P=t.range(.07,.88),V=Rt(P),X=t.range(0,gi),K=new T(Math.sin(X),0,Math.cos(X)),ae=new T(Math.cos(X),0,-Math.sin(X)),q=t.range(.9,1.5)*(.7+Math.min(.45,V*.13));Cn(r,{position:new T(K.x*(V*.98+q*.3),Bt(P)-t.range(.08,.28),K.z*(V*.98+q*.3)),normal:new T(ae.x,t.range(-.1,.2),ae.z).normalize(),tangent:K,width:q,height:q*t.range(.3,.45),tint:Un(P,t).multiplyScalar(t.range(.88,1.02)),roll:t.range(-.16,.16),seed:t.next(),flip:t.next()<.5})}const o=Math.round(420*e);for(let D=0;D<o;D+=1){const P=t.range(.02,.93),V=Rt(P),X=t.range(0,gi),K=V*t.range(.08,.6),ae=t.range(.45,.78);Cn(s,{position:new T(Math.sin(X)*K,Bt(P)+t.range(-.18,.18),Math.cos(X)*K),normal:new T(Math.sin(X)*t.range(.4,1),t.range(-.6,.6),Math.cos(X)*t.range(.4,1)).normalize(),tangent:new T(Math.cos(X),0,-Math.sin(X)),width:ae,height:ae*t.range(.55,.75),tint:Un(P,t,!0),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}for(let D=0;D<34;D+=1){const P=t.range(0,gi),V=t.range(.01,.1),X=t.range(.16,.3);Cn(r,{position:new T(Math.sin(P)*V,Mt.baseY+Mt.height-t.range(.05,.6),Math.cos(P)*V),normal:new T(Math.sin(P),t.range(.2,.8),Math.cos(P)).normalize(),tangent:new T(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.7,1),tint:Un(.9,t).multiplyScalar(1.06),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}const c=new Dt;c.name="tree";const l=D=>{const P=new va().load(new URL(Object.assign({"../assets/v4/fir-cluster-a.webp":Dx,"../assets/v4/fir-cluster-b.webp":Nx})[`../assets/v4/${D}`],import.meta.url).href);return P.colorSpace=xt,P.anisotropy=8,P},h=l("fir-cluster-a.webp"),u=l("fir-cluster-b.webp"),d={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}};function f(D,P){const V=new ot({map:D,color:"#ffffff",alphaTest:.34,alphaToCoverage:!1,transparent:!1,side:gt,roughness:.82,metalness:.01,envMapIntensity:.55,emissive:new xe("#123522"),emissiveIntensity:.7});return V.onBeforeCompile=X=>{Object.assign(X.uniforms,d),X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
${Ux}`).replace("#include <project_vertex>",Fx),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
${Ox}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Bx}`)},V.customProgramCacheKey=()=>`evergreen-v4-${P}`,V}const m=f(h,"a"),x=f(u,"b");function p(D,P,V){const X=zx(),K=new Xt(X,V,D.length),ae=new Float32Array(D.length*4);return D.forEach((q,he)=>{K.setMatrixAt(he,q.matrix),K.setColorAt(he,q.color),ae[he*4]=q.seed,ae[he*4+1]=t.next(),ae[he*4+2]=.5,ae[he*4+3]=t.next()}),X.setAttribute("aSeed",new Ii(ae,4)),K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0,K.frustumCulled=!1,K.name=P,K.castShadow=!1,K.receiveShadow=!1,K}const g=s.filter((D,P)=>P%2===0),M=s.filter((D,P)=>P%2===1),y=r.filter((D,P)=>P%2===0),_=r.filter((D,P)=>P%2===1),R=p(g,"foliage-a",m),w=p(M,"foliage-b",x),v=p(y,"fine-foliage-a",m),E=p(_,"fine-foliage-b",x);c.add(R,w,v,E);const F=[],L=28;for(let D=0;D<=L;D+=1){const P=D/L;F.push(new ue(Math.max(.015,Rt(P)*.5),Math.max(.62,Bt(P)-.04)))}const I=new zi(F,20),z=new ot({color:"#123123",roughness:.98,metalness:0,side:gt,emissive:"#071a10",emissiveIntensity:.55}),Z=new We(I,z);Z.name="tree-core",c.add(Z);const N=.95,U=new Yt(.16,.26,N,10,3),G=new ot({color:"#1a120c",roughness:.96,metalness:0}),C=new We(U,G);return C.position.y=Mt.baseY+N*.5-.08,C.name="tree-trunk",c.add(C),{group:c,foliage:R,fineFoliage:v,core:Z,trunk:C,uniforms:d,tips:n,scheme:"v4",cardCount:s.length+r.length,setNeedleRatio(D){const P=Be(D,.65,1);v.count=Math.max(20,Math.floor(y.length*P)),E.count=Math.max(20,Math.floor(_.length*P))},setWave(D,P){d.uWave.value=D,d.uWaveStrength.value=P},setWarm(D){d.uWarm.value=Be(D,0,1)},update(D){d.uTime.value=D},dispose(){[R,w,v,E].forEach(D=>D.geometry.dispose()),m.dispose(),x.dispose(),h.dispose(),u.dispose(),I.dispose(),z.dispose(),U.dispose(),G.dispose()}}}const ln=Math.PI*2,ha=new T(0,1,0),Gx=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,Hx=`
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
`,Vx=`
  uniform float uWarm;
  uniform float uWaveY;
  uniform float uWaveStrength;
  uniform float uBulbWarm;
  uniform float uTime;
  varying vec3 vTreePos;
`,Wx=`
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
`;function Qo(i,e=new T){const t=Math.abs(i.y)<.86?ha:new T(1,0,0);return e.crossVectors(i,t).normalize()}function Xx(i,{position:e,tangent:t,normal:n,width:s,height:r,tint:a,seed:o}){const c=n.clone().normalize(),l=t.clone().normalize(),h=new T().crossVectors(l,c);if(h.lengthSq()<1e-6)return;h.normalize(),l.crossVectors(c,h).normalize();const u=new rt().makeBasis(h.multiplyScalar(s*.46),l.multiplyScalar(r*1.85),c);u.setPosition(e),i.push({matrix:u,color:a,seed:o})}function Fn(i,e,t=!1){const n=new xe;return t?n.setHSL(.335+e.range(-.014,.016),.3,e.range(.16,.3)):(n.setHSL(.335+e.range(-.02,.02),.34,e.range(.46,.76)),i<.12&&n.offsetHSL(0,.02,-.05),i>.72&&n.offsetHSL(0,0,(i-.72)*.1)),n}function ss(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=Qo(n);for(let c=0;c<4;c+=1){const l=n.clone().addScaledVector(o,e.range(-.16,.16)).add(new T(0,e.range(-.12,.12),0)).normalize(),h=Qo(l).applyAxisAngle(l,e.range(0,ln)+c*1.57),u=s*e.range(.78,1.12);Xx(i,{position:t.clone().add(new T(e.range(-.04,.04),e.range(-.04,.04),e.range(-.04,.04))),tangent:l,normal:h,width:u,height:u*e.range(.66,.76),tint:r.clone().multiplyScalar(e.range(.88,1.08)),seed:e.next()})}}function qx(i=10){const e=[],t=[],n=[];let s=0;for(let a=0;a<i;a+=1){const o=(a+.5)/i,c=.035+o*.93,l=4;for(let h=0;h<l;h+=1){const u=h/l*ln+a*.62,d=new T(Math.cos(u),0,Math.sin(u)),f=.2-o*.44,m=d.clone().add(new T(0,f,0)).normalize(),x=.125*(.76+.24*Math.sin(a*1.7+h*2.3))*(1-o*.12),p=d.clone().multiplyScalar(.007).add(new T(0,c,0)),g=p.clone().addScaledVector(m,x);g.y-=x*.16;const M=new T().crossVectors(m,ha);M.lengthSq()<1e-5&&M.set(1,0,0),M.normalize().multiplyScalar(.0062),e.push(p.x-M.x,p.y-M.y,p.z-M.z,p.x+M.x,p.y+M.y,p.z+M.z,g.x,g.y,g.z);const y=.82+.24*((a*7+h*3)%5)/4;t.push(y,y,y,y,y,y,y,y,y),n.push(s,s+1,s+2),s+=3}}const r=new ft;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(t,3)),r.setIndex(n),r.computeVertexNormals(),r}function Wr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=n.clone().normalize(),c=Qo(o),l=new T().crossVectors(c,o).normalize(),h=e.range(0,ln);c.applyAxisAngle(o,h),l.applyAxisAngle(o,h);const u=new rt().makeBasis(c.multiplyScalar(s*.72),o.multiplyScalar(s),l.multiplyScalar(s*.72));u.setPosition(t),i.push({matrix:u,color:r,seed:a})}function Yx(i={}){const e=Be(i.density??1,.64,1.2),t=Nt(i.seed??20261225),n=[],s=[],r=[],a=[],o=[],c=[],l=27;function h({start:k,end:b,radiusStart:S,radiusEnd:B,segments:j=6}){const Y=k.clone().lerp(b,.58);Y.y+=(b.y-k.y)*.18+.06;const de=new ga(k,Y,b);let ce=de.getPoint(0);for(let te=1;te<=j;te+=1){const ne=de.getPoint(te/j),Se=ce.clone().add(ne).multiplyScalar(.5),O=ne.clone().sub(ce),oe=O.length();if(oe>1e-4){O.normalize();const re=new Xn().setFromUnitVectors(ha,O),we=wn(S,B,te/j)*.62,ye=new rt().compose(Se,re,new T(we,oe*1.03,we));c.push({matrix:ye,color:new xe("#2a3623")})}ce=ne}return de}function u(k,b,S,B=!0){const j=Math.max(10,Math.round(wn(19,13,S)*(B?1:.8)*e));for(let ce=0;ce<j;ce+=1){const te=Be(.12+(ce+t.range(.04,.92))/j*.88,.1,.995),ne=k.getPoint(te),Se=k.getTangent(te).normalize(),O=new T(ne.x,0,ne.z);O.lengthSq()<1e-5&&O.copy(Se),O.normalize();const oe=te>.58;B&&oe&&ce%3===1&&o.push({position:ne.clone().addScaledVector(O,.07).add(new T(0,.04,0))});const re=(B?.48:.35)*(.86+Math.min(.28,b*.07))*t.range(.82,1.14);if(ss(n,t,{position:ne.clone().addScaledVector(O,t.range(-.02,.06)),tangent:Se,scale:re,tint:Fn(S,t,!oe).multiplyScalar(t.range(.9,1.06)),seed:t.next()}),B&&(ce%3===0||oe)&&Wr(r,t,{position:ne.clone().addScaledVector(O,t.range(.05,.16)),tangent:Se,scale:re*t.range(.62,.86),tint:Fn(S,t,!1).multiplyScalar(t.range(.88,1.06)),seed:t.next()}),B&&ce%3===1){const we=Se.clone().applyAxisAngle(ha,t.range(.32,.72)*(t.next()<.5?-1:1));we.y-=t.range(.04,.18),we.normalize();const ye=b*t.range(.24,.42),Ee=ne.clone().addScaledVector(we,ye);Ee.y-=t.range(.03,.15);const $e=h({start:ne.clone(),end:Ee,radiusStart:.009,radiusEnd:.003,segments:3});u($e,ye,S,!1)}}const Y=k.getPoint(t.range(.9,1)),de=k.getTangent(1).normalize();ss(n,t,{position:Y,tangent:de,scale:.26*t.range(.8,1.2),tint:Fn(S,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),Wr(r,t,{position:Y.clone().addScaledVector(de,.03),tangent:de,scale:.4*t.range(.8,1.2),tint:Fn(S,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),a.push({position:Y.clone(),t:S,angle:Math.atan2(Y.z,Y.x)})}for(let k=0;k<l;k+=1){const b=.06+k/(l-1)*.94,S=Bt(b),B=Rt(b),j=Math.max(7,Math.round(wn(15,7,Math.pow(b,.58))*e)),Y=k*2.399963+t.range(-.16,.16);for(let de=0;de<j;de+=1){const ce=Y+de/j*ln+t.range(-.09,.09),te=new T(Math.sin(ce),0,Math.cos(ce)),ne=B*t.range(.84,1.12);if(ne<.08)continue;const Se=new T(te.x*.08,S+t.range(-.24,.24),te.z*.08),O=Math.min(ne*t.range(.24,.42),Math.max(.06,S-.2)),oe=new T(te.x*ne,S-O-(b<.12?.02:0),te.z*ne),re=h({start:Se,end:oe,radiusStart:.018+B*.004,radiusEnd:.004,segments:6});u(re,ne,b,!0)}for(let de=0;de<3;de+=1){const ce=t.range(0,ln);ss(n,t,{position:new T(Math.cos(ce)*t.range(.02,.1),S+t.range(-.12,.12),Math.sin(ce)*t.range(.02,.1)),tangent:new T(Math.cos(ce),t.range(.15,.5),Math.sin(ce)).normalize(),scale:t.range(.3,.42),tint:Fn(b,t,!1).multiplyScalar(.84),seed:t.next()})}}const d=Nt(31415926);for(let k=0;k<1800;k+=1){const b=d.range(.06,.66),S=Rt(b),B=d.range(0,ln),j=new T(Math.sin(B),0,Math.cos(B)),Y=j.clone();Y.y=d.range(-.28,-.06),Y.normalize(),ss(s,d,{position:new T(j.x*S*d.range(.7,.98),Bt(b)+d.range(-.2,.16),j.z*S*d.range(.7,.98)),tangent:Y,scale:d.range(.17,.28),tint:Fn(b,d,!1).multiplyScalar(d.range(.82,.98)),seed:d.next()})}const f=[],m=Nt(8675309);for(let k=0;k<1200;k+=1){const b=m.range(.025,.24),S=Rt(b),B=m.range(0,ln),j=new T(Math.sin(B),0,Math.cos(B)),Y=j.clone();Y.y=m.range(-.34,-.08),Y.normalize(),ss(f,m,{position:new T(j.x*S*m.range(.82,1.06),Bt(b)+m.range(-.18,.14),j.z*S*m.range(.82,1.06)),tangent:Y,scale:m.range(.25,.4),tint:Fn(b,m,!1).multiplyScalar(m.range(.86,1.04)),seed:m.next()})}for(let k=0;k<Math.round(900*e);k+=1){const b=t.range(.02,.94),S=Rt(b),B=t.range(0,ln),j=S*t.range(.12,.86),Y=new T(Math.cos(B),t.range(-.5,.5),-Math.sin(B)).normalize();ss(s,t,{position:new T(Math.sin(B)*j,Bt(b)+t.range(-.24,.24),Math.cos(B)*j),tangent:Y,scale:t.range(.28,.48),tint:Fn(b,t,!0).multiplyScalar(t.range(.7,.9)),seed:t.next()})}for(let k=0;k<Math.round(1500*e);k+=1){const b=t.range(.02,.94),S=Rt(b),B=t.range(0,ln),j=S*t.range(.22,.96),Y=new T(Math.cos(B),t.range(-.6,.3),-Math.sin(B)).normalize();Wr(r,t,{position:new T(Math.sin(B)*j,Bt(b)+t.range(-.24,.24),Math.cos(B)*j),tangent:Y,scale:t.range(.34,.52),tint:Fn(b,t,!1).multiplyScalar(t.range(.74,.96)),seed:t.next()})}for(let k=0;k<32;k+=1){const b=t.range(0,ln),S=new T(Math.sin(b)*t.range(.01,.12),Mt.baseY+Mt.height-t.range(.02,.62),Math.cos(b)*t.range(.01,.12));Wr(r,t,{position:S,tangent:new T(Math.sin(b),.55,Math.cos(b)).normalize(),scale:t.range(.26,.4),tint:Fn(.92,t).multiplyScalar(1.08),seed:t.next()})}const x=[],p=4;for(let k=0;k<p;k+=1){const b=k/p*ln+t.range(-.18,.18),S=68;for(let B=0;B<S;B+=1){const Y=.07+(B+.5)/S*.9,de=Bt(Y),ce=b+Y*ln*3.15+Math.sin(Y*7.2+k*1.7)*.08,te=Math.max(.16,Rt(Y)*1.055+.05+t.range(-.03,.04));x.push({position:new T(Math.cos(ce)*te,de+t.range(-.07,.07),Math.sin(ce)*te),phase:t.range(0,ln),speed:t.range(.22,2.15),warm:t.next(),strand:k,index:B})}}for(let k=0;k<100;k+=1){const b=a[t.int(0,a.length-1)];if(!b)break;const S=new T(b.position.x,0,b.position.z).normalize();x.push({position:b.position.clone().addScaledVector(S,.03).add(new T(0,t.range(-.12,-.03),0)),phase:t.range(0,ln),speed:t.range(.22,2.3),warm:t.next()})}const g=new Dt;g.name="tree";const M=i.assets||null,y=ph(0),_=ph(1);let R=y,w=_;const v=new URL(""+new URL("fir-tuft-a-B2KsQus-.png",import.meta.url).href,import.meta.url).href,E=new URL(""+new URL("fir-tuft-b-DMk9cF_e.png",import.meta.url).href,import.meta.url).href,F=(k,b,S)=>{if(!M){const B=new va;return new Promise(j=>{B.load(k,Y=>{Y.colorSpace=xt,Y.anisotropy=8,Y.minFilter=bn,Y.magFilter=$t,S(Y),j(Y)},void 0,()=>j(b))})}return M.loadTexture(k===v?"fir-tuft-a":"fir-tuft-b",k,{fallback:b,anisotropy:8,timeout:8500,retries:2}).then(B=>(S(B),B))},L={uTime:{value:0},uSway:{value:1},uWarm:{value:0},uWaveY:{value:-20},uWaveStrength:{value:0},uBulbWarm:{value:1}};function I(k,b){const S=new ot({map:k,color:"#ffffff",alphaTest:.16,transparent:!1,side:gt,roughness:.72,metalness:.01,envMapIntensity:.38,emissive:new xe("#14351f"),emissiveIntensity:.48});return S.onBeforeCompile=B=>{Object.assign(B.uniforms,L),B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
${Gx}`).replace("#include <project_vertex>",Hx),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
${Vx}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${Wx}`)},S.customProgramCacheKey=()=>`evergreen-v5-${b}`,S}const z=I(R,"a"),Z=I(w,"b");let N;const U=new Promise(k=>{N=k});let G=0;const C=()=>{G+=1,!(G<2)&&(R===y&&w!==_?(R=w,z.map=w,z.needsUpdate=!0):w===_&&R!==y&&(w=R,Z.map=R,Z.needsUpdate=!0),N({a:R,b:w,fallbackA:R===y,fallbackB:w===_}))},D=F(v,y,k=>{R=k||y,R!==y&&(z.map=R,z.needsUpdate=!0)}).finally(C),P=F(E,_,k=>{w=k||_,w!==_&&(Z.map=w,Z.needsUpdate=!0)}).finally(C);for(let k=r.length-1;k>0;k-=1){const b=t.int(0,k);[r[k],r[b]]=[r[b],r[k]]}const V=Be(Math.round(i.needleTiers??10),6,10),X=qx(V),K=new ot({color:"#ffffff",vertexColors:!0,roughness:.76,metalness:0,side:gt,emissive:new xe("#0a2416"),emissiveIntensity:.42,envMapIntensity:.32}),ae=new Xt(X,K,Math.max(1,r.length));r.forEach((k,b)=>{ae.setMatrixAt(b,k.matrix),ae.setColorAt(b,k.color)}),r.length===0&&(ae.count=0),ae.instanceMatrix.needsUpdate=!0,ae.instanceColor&&(ae.instanceColor.needsUpdate=!0),ae.frustumCulled=!1,ae.name="v5-needles",g.add(ae);function q(k,b,S){const B=new Pt(1,1,1,1),j=new Xt(B,S,Math.max(1,k.length)),Y=new Float32Array(Math.max(1,k.length)*4);return k.forEach((de,ce)=>{j.setMatrixAt(ce,de.matrix),j.setColorAt(ce,de.color),Y[ce*4]=de.seed,Y[ce*4+1]=t.next(),Y[ce*4+2]=.5,Y[ce*4+3]=t.next()}),k.length===0&&(j.count=0),B.setAttribute("aSeed",new Ii(Y,4)),j.instanceMatrix.needsUpdate=!0,j.instanceColor&&(j.instanceColor.needsUpdate=!0),j.frustumCulled=!1,j.name=b,j}for(const k of[n,s])for(let b=k.length-1;b>0;b-=1){const S=t.int(0,b);[k[b],k[S]]=[k[S],k[b]]}const he=n.filter((k,b)=>b%2===0),le=n.filter((k,b)=>b%2===1),ve=s.filter((k,b)=>b%2===0),ge=s.filter((k,b)=>b%2===1),_e=f.filter((k,b)=>b%2===0),Oe=f.filter((k,b)=>b%2===1),Te=q(he,"v5-foliage-a",z),Pe=q(le,"v5-foliage-b",Z),Ae=q(ve,"v5-fine-a",z),ie=q(ge,"v5-fine-b",Z),fe=q(_e,"v5-skirt-a",z),J=q(Oe,"v5-skirt-b",Z);g.add(Te,Pe,Ae,ie,fe,J);const pe=new Yt(1,1,1,5,1,!0),$=new ot({color:"#1c2118",roughness:.96,metalness:0}),me=new Xt(pe,$,c.length);c.forEach((k,b)=>{me.setMatrixAt(b,k.matrix),me.setColorAt(b,k.color)}),me.instanceMatrix.needsUpdate=!0,me.instanceColor&&(me.instanceColor.needsUpdate=!0),me.frustumCulled=!1,me.name="v5-branches",g.add(me);const Re=[];for(let k=0;k<=22;k+=1){const b=k/22;Re.push(new ue(Math.max(.012,Rt(b)*.42),Math.max(.58,Bt(b)-.03)))}const ze=new zi(Re,18),Ie=new ot({color:"#1d3824",roughness:.96,metalness:0,side:gt,emissive:"#102b1a",emissiveIntensity:.55}),Ge=new We(ze,Ie);Ge.name="v5-core",g.add(Ge);const H=new Yt(.14,.3,.78,10,2),Xe=new ot({color:"#21160e",roughness:.97,metalness:0}),qe=new We(H,Xe);qe.position.y=Mt.baseY+.34,qe.name="v5-trunk",g.add(qe);const je=new dn(1,6,4),Me=new ot({color:"#e6f2f1",roughness:.9,metalness:0,emissive:"#375355",emissiveIntensity:.26,flatShading:!0}),ct=Math.round(140*e),Fe=new Xt(je,Me,Math.max(1,ct));for(let k=0;k<ct;k+=1){const b=o.length?o[t.int(0,o.length-1)]:{position:a[t.int(0,a.length-1)].position},S=t.range(.055,.105),B=new rt().compose(b.position.clone().add(new T(t.range(-.06,.06),t.range(.015,.045),t.range(-.06,.06))),new Xn().setFromEuler(new qn(0,t.range(0,ln),0)),new T(S,S*t.range(.2,.34),S*t.range(1,1.65)));Fe.setMatrixAt(k,B)}return ct===0&&(Fe.count=0),Fe.instanceMatrix.needsUpdate=!0,Fe.name="v5-snow-caps",g.add(Fe),{group:g,foliage:Te,fineFoliage:Ae,branches:me,core:Ge,trunk:qe,uniforms:L,tips:a,lightPoints:x,branchCount:c.length,cardCount:n.length+s.length,sprayCount:r.length,getInstanceStats(){return{foliageCards:{visible:Te.count+Pe.count,total:he.length+le.length},fineCards:{visible:Ae.count+ie.count,total:ve.length+ge.length},skirtCards:{visible:fe.count+J.count,total:_e.length+Oe.length},needles:{visible:ae.count,total:r.length},branches:{visible:me.count,total:c.length}}},scheme:"v5",ready:U,texturePromise:Promise.all([D,P]),get textureState(){return{a:{ready:R!==y,fallback:R===y,width:R?.image?.width||0},b:{ready:w!==_,fallback:w===_,width:w?.image?.width||0}}},getTextureSnapshot(){return[{name:"fir-tuft-a",map:z.map,fallback:R===y},{name:"fir-tuft-b",map:Z.map,fallback:w===_}].map(k=>({name:k.name,fallback:k.fallback,width:k.map?.image?.width||0,height:k.map?.image?.height||0,complete:k.map?.image?.complete??null}))},setNeedleRatio(k,b=null){const S=Be(k,.55,1),B=b==null?S<.95?S:1:Be(b,.45,1);Te.count=Math.max(4e3,Math.floor(he.length*B)),Pe.count=Math.max(4e3,Math.floor(le.length*B)),ae.count=Math.max(200,Math.floor(r.length*S)),me.count=Math.max(1200,Math.floor(c.length*(.62+.38*S)));const j=.6+.4*S;Ae.count=Math.max(1800,Math.floor(ve.length*j)),ie.count=Math.max(1800,Math.floor(ge.length*j)),fe.count=Math.max(10,Math.floor(_e.length*Math.max(.92,S))),J.count=Math.max(10,Math.floor(Oe.length*Math.max(.92,S))),Fe.count=Math.min(ct,Math.max(12,Math.floor(ct*(.55+.45*S))))},setWave(k=-20,b=0){L.uWaveY.value=Number.isFinite(k)?k:-20,L.uWaveStrength.value=Be(Number(b)||0,0,2.2)},setWarm(k){L.uWarm.value=Be(k,0,1)},setBulbWarm(k){L.uBulbWarm.value=Be(Number(k)||0,0,1.6)},update(k){L.uTime.value=k},dispose(){[Te,Pe,Ae,ie,fe,J,me,Fe].forEach(b=>b.geometry.dispose()),X.dispose(),K.dispose(),z.dispose(),Z.dispose();const k=new Set([R,w,y,_]);for(const b of k)b?.dispose?.();$.dispose(),ze.dispose(),Ie.dispose(),H.dispose(),Xe.dispose(),Me.dispose()}}}function Ns(i,e,t,n,s,r,a,o,c=0){const l=new T().crossVectors(t,n).normalize(),h=t.clone().multiplyScalar(s*.5),u=n.clone().multiplyScalar(r*.5),d=[e.clone().sub(h).sub(u),e.clone().add(h).sub(u),e.clone().add(h).add(u),e.clone().sub(h).add(u)],f=[[0,0],[1,0],[1,1],[0,1]],m=Be(.3+.7*o,0,1),x=[0,1,2,0,2,3];for(const p of x)i.position.push(d[p].x,d[p].y,d[p].z),i.normal.push(l.x,l.y,l.z),i.uv.push(f[p][0],f[p][1]),i.color.push(a.r*m,a.g*m,a.b*m),i.phase.push(c)}function Dl(i,e=1.03){const t=[];for(let r=0;r<3;r+=1){const a=r/3*Math.PI*2;for(let o=0;o<268;o+=1){const c=o/267,l=.52+c*(Mt.height-.62),u=a+c*Math.PI*2*2.9+Math.sin(c*7.4+r*1.7)*.09+i.range(-.05,.05),d=yx(l)*e+.04+i.range(-.05,.06);t.push({position:new T(Math.cos(u)*d,l+i.range(-.07,.07),Math.sin(u)*d),phase:i.range(0,Math.PI*2),speed:i.range(.35,1.5),warm:i.next()})}}return t}function $x(i={}){const e=Be(i.density??1,.5,1.2),t=Nt(11),n=new Dt;n.name="tree";const s={position:[],normal:[],uv:[],color:[],phase:[]},r=new xe(pt.theme.treeDeep),a=new xe(pt.theme.treeMid),o=new xe(pt.theme.treeLight),c=new xe(pt.theme.frost),l=new xe("#7b4a26"),h=[],u=[],d=Math.max(20,Math.round(Mt.tiers*(.82+e*.18)));for(let L=0;L<d;L+=1){const I=L/(d-1),z=Bt(I),Z=Rt(I),N=Math.max(5,Math.round(wn(22,6,Math.pow(I,.68))*e)),U=L*2.399963+t.range(-.3,.3);for(let G=0;G<N;G+=1){const C=U+G/N*Math.PI*2+t.range(-.09,.09),D=new T(Math.cos(C),0,Math.sin(C)),P=Z*t.range(.9,1.05)*(L<3?1.08:1);if(P<.1)continue;const V=P*t.range(.1,.24)+(L<4?.08:0),X=new T(D.x*.1,z+t.range(-.04,.04),D.z*.1),K=new T(D.x*P*.62,z+P*.12-V*.08,D.z*P*.62),ae=new T(D.x*P,z-V,D.z*P),q=new ga(X,K,ae),he=Math.max(12,Math.round(wn(22,32,Be(P/Mt.baseRadius,0,1))*t.range(.9,1.1)));for(let ve=0;ve<he;ve+=1){const ge=Be(.2+(ve+t.range(-.3,.3))/he*.82,.16,1),_e=q.getPoint(ge),Oe=q.getTangent(ge).normalize(),Te=new T(_e.x,0,_e.z);Te.lengthSq()<1e-5&&Te.copy(D),Te.normalize();const Pe=t.range(-.9,.9),Ae=Te.clone().applyAxisAngle(Oe,Pe),ie=new T().crossVectors(Oe,Ae).normalize(),fe=new T().crossVectors(Ae,ie).normalize(),pe=(.56+P/Mt.baseRadius*.3)*t.range(.88,1.18)*(.86+Math.sin(ge*Math.PI)*.2);let $=r.clone().lerp(a,t.range(.35,.95));ge>.7&&$.lerp(o,t.range(.08,.42)),ge<.32&&$.lerp(l,t.range(.02,.1)),$.multiplyScalar(t.range(.86,1.12));const me=Be(.32+Math.pow(ge,.7)*.7,0,1)*t.range(.9,1),Re=t.range(0,Math.PI*2);Ns(s,_e,ie,fe,pe*1.02,pe*1.08,$,me,Re);const ze=Pe+t.range(1.15,1.75),Ie=Te.clone().applyAxisAngle(Oe,ze),Ge=new T().crossVectors(Oe,Ie).normalize(),H=new T().crossVectors(Ie,Ge).normalize(),Xe=$.clone().multiplyScalar(t.range(.78,.96));if(Ns(s,_e,Ge,H,pe*.94,pe,Xe,me*.92,Re+1.7),ge>.8&&t.next()<.12){const qe=$.clone().lerp(c,t.range(.34,.62));Ns(s,_e.clone().add(new T(0,.03,0)),ie,fe,pe*.62,pe*.44,qe,me,Re)}}for(let ve=0;ve<3;ve+=1){const ge=.88+ve*.045,_e=q.getPoint(ge),Oe=q.getTangent(ge).normalize(),Pe=new T(_e.x,0,_e.z).normalize().clone().applyAxisAngle(Oe,t.range(-.5,.5)),Ae=new T().crossVectors(Oe,Pe).normalize(),ie=new T().crossVectors(Pe,Ae).normalize(),fe=(.76+P/Mt.baseRadius*.34)*t.range(.95,1.2),J=a.clone().lerp(o,t.range(.25,.55));Ns(s,_e,Ae,ie,fe*1.05,fe*1.12,J,.92,t.range(0,6.2))}h.push({curve:q,t:I,angle:C,length:P});const le=q.getPoint(t.range(.84,.98));u.push({position:le,t:I,angle:C})}}for(let L=0;L<12;L+=1){const I=L/12*Math.PI*2,z=new T(Math.cos(I),0,Math.sin(I)),Z=new T(z.x*.06,Mt.baseY+Mt.height+t.range(-.06,.16),z.z*.06),N=z.clone(),U=new T().crossVectors(new T(0,1,0),N).normalize(),G=new T().crossVectors(N,U).normalize();Ns(s,Z,U,G,.34,.78,a.clone().lerp(o,.4),.86,t.range(0,6.28))}const f=Dl(t);for(let L=0;L<150;L+=1){const I=u[t.int(0,u.length-1)];if(!I)break;f.push({position:I.position.clone().add(new T(t.range(-.05,.05),t.range(-.16,-.04),t.range(-.05,.05))),phase:t.range(0,Math.PI*2),speed:t.range(.5,1.5),warm:t.next()})}const m=new ft;m.setAttribute("position",new Ze(s.position,3)),m.setAttribute("normal",new Ze(s.normal,3)),m.setAttribute("uv",new Ze(s.uv,2)),m.setAttribute("color",new Ze(s.color,3)),m.computeBoundingSphere();const x=Cu(512);x.wrapS=un,x.wrapT=un;const p=new ot({map:x,color:"#ffffff",vertexColors:!0,alphaTest:.28,transparent:!1,side:gt,roughness:.74,metalness:.02,emissive:new xe("#0a2419"),emissiveIntensity:.38,envMapIntensity:.32}),g=new We(m,p);g.name="foliage",n.add(g);const M=[],y=16;for(let L=0;L<=y;L+=1){const I=L/y;M.push(new ue(Math.max(.02,Rt(I)*.5),Bt(I)))}const _=new zi(M,24),R=new ot({color:"#06140f",roughness:1,metalness:0,side:gt}),w=new We(_,R);w.name="tree-core",n.add(w);const v=new Yt(.09,.34,2.2,12,1),E=new ot({color:"#1a110b",roughness:.98,metalness:0}),F=new We(v,E);return F.position.y=1.05,n.add(F),{group:n,foliage:g,core:w,trunk:F,branches:h,tips:u,lightPoints:f,scheme:"card",setNeedleRatio(){},setWave(){},setWarm(){},update(){},dispose(){m.dispose(),_.dispose(),v.dispose(),p.dispose(),R.dispose(),E.dispose(),x.dispose()}}}function Zx(i={}){const e=Nt(11),t=Be(i.density??1,.4,1.2),n=i.needleCount??62e3,s=Ix({count:Math.round(n*t),seed:i.seed??20261225}),r=Dl(e,1.08);for(let a=0;a<150;a+=1){const o=s.tips[e.int(0,s.tips.length-1)];if(!o)break;r.push({position:o.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...s,lightPoints:r,branches:s.branches,scheme:"needle"}}function Jx(i={}){const e=Nt(11),t=Be(i.density??1,.55,1.2),n=kx({density:t,style:i.style==="cluster"?"cluster":"photo",seed:i.seed??20261225}),s=Dl(e,1.08);for(let r=0;r<150;r+=1){const a=n.tips[e.int(0,n.tips.length-1)];if(!a)break;s.push({position:a.position.clone().add(new T(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...n,lightPoints:s,scheme:"v4"}}function Kx(i={}){return{...Yx({density:Be(i.density??1,.6,1.2),seed:i.seed??20261225,assets:i.assets,needleTiers:i.needleTiers}),scheme:"v5"}}function Qx(i={}){return i.scheme==="card"?$x(i):i.scheme==="needle"?Zx(i):i.scheme==="v4"?Jx(i):Kx(i)}function Vn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ft;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=xh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);const m=xh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function xh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new tt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const x=h.getComponent(d,m);o.setComponent(d+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function jx(i,e,t=8.85){const s=(.12+t*i-e)/.7;return Math.exp(-s*s)}const e_=`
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
    gl_PointSize = clamp(aSize * uSizeMul * uViewScale / max(1.0, -mv.z), 2.0, 32.0) * (1.0 + waveBand * 0.12);
    vAlpha = clamp(uOpacity * (0.25 + 0.75 * twinkle) + waveBand * 0.04, 0.0, uOpacity * 1.12 + 0.02);
    vColor = mix(aColor, vec3(1.0, 0.88, 0.62), min(1.0, waveBand * 0.32));
    gl_Position = projectionMatrix * mv;
  }
`,t_=`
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
`,n_={gold:{color:"#d8a63e",metalness:1,roughness:.17,clearcoat:.4,envMapIntensity:1.6},glass:{color:"#14614c",metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.3},pearl:{color:"#d8c6a4",metalness:.22,roughness:.42,clearcoat:.5,envMapIntensity:1.2},wine:{color:"#6e2430",metalness:.38,roughness:.15,clearcoat:.9,envMapIntensity:1.7}};function i_(i=.11,e=.045){const t=new Hn;for(let n=0;n<10;n+=1){const s=n%2===0?i:e,r=n/10*Math.PI*2-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}function s_(){const i=[new ue(.01,0),new ue(.065,.012),new ue(.085,.07),new ue(.055,.12),new ue(.022,.14)],e=new zi(i,14),t=new sr(.022,.0065,4,10);t.translate(0,.155,0);const n=new dn(.024,8,6);n.translate(0,.035,0);const s=Vn([e,t,n].map(r=>r.toNonIndexed()),!1);return e.dispose(),t.dispose(),n.dispose(),s.computeVertexNormals(),s}function r_(){const i=[],e=new dn(.15,9,8);e.scale(1,1.55,1),i.push(e);const t=new T,n=new Xn,s=new rt,r=new T(0,1,0);for(let c=0;c<4;c+=1){const l=-.17+c*.115,h=.145-Math.abs(l+.02)*.16,u=7+c%2;for(let d=0;d<u;d+=1){const f=d/u*Math.PI*2+c*.55;t.set(Math.cos(f)*.92,-.28,Math.sin(f)*.92).normalize();const m=new ir(.034,.085,3,1);m.translate(0,.038,0),n.setFromUnitVectors(r,t),s.compose(new T(Math.cos(f)*h,l,Math.sin(f)*h),n,new T(1,1,1)),m.applyMatrix4(s),i.push(m)}}const a=new Yt(.022,.028,.08,5);a.translate(0,.26,0),i.push(a);const o=Vn(i.map(c=>c.toNonIndexed()),!1);return i.forEach(c=>c.dispose()),o.scale(3.4,3.4,3.4),o.computeVertexNormals(),o}function a_({low:i=!1}={}){const e=[],t=i?7:24,n=i?1:2;for(const c of[-1,1])for(let l=0;l<2;l+=1){const h=l===0?1:.82,u=new Hn;if(u.absellipse(0,0,.19*h,.115*h,0,Math.PI*2,!1,0),!i){const f=new fs;f.absellipse(0,0,.125*h,.06*h,0,Math.PI*2,!0,0),u.holes.push(f)}const d=new ai(u,{depth:.024,bevelEnabled:!i,bevelSize:.006,bevelThickness:.005,bevelSegments:n,curveSegments:t,steps:1});d.translate(0,0,-.012),d.rotateZ(c*(.18+l*.28)),d.rotateY(c*(l===0?-.38:.28)),d.rotateX(-.16-l*.08),d.translate(c*(.115+l*.025),.04+l*.028,l===0?.015:-.012),e.push(d)}const s=new dn(1,i?10:18,i?7:12);s.scale(.082,.058,.055),s.translate(0,.045,.02),e.push(s);const r=new Hn;r.moveTo(-.045,0),r.lineTo(.045,0),r.lineTo(.062,-.26),r.lineTo(.018,-.225),r.lineTo(0,-.285),r.lineTo(-.018,-.225),r.lineTo(-.062,-.26),r.closePath();for(const c of[-1,1]){const l=new ai(r,{depth:.02,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:4,steps:1});l.translate(0,0,-.01),l.rotateZ(c*.26),l.rotateY(c*.16),l.translate(c*.065,-.015,0),e.push(l)}const a=e.map(c=>{if(!c.index)return c;const l=c.toNonIndexed();return c.dispose(),l}),o=Vn(a,!1);return a.forEach(c=>c.dispose()),o}function o_(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,"rgba(255,196,128,0.62)"),t.addColorStop(.3,"rgba(255,168,92,0.3)"),t.addColorStop(.62,"rgba(255,142,70,0.08)"),t.addColorStop(1,"rgba(255,142,70,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new zt(i);return n.colorSpace=xt,n}function l_(i,{mobile:e=!1}={}){const t=new Dt;t.name="decor-v5";const n=Nt(2301),s=i.lightPoints??[],r=[];let a=-20,o=0;const c=[],l=[],h=[],u=[],d=[],f=[],m=[],x=["#ffd7a1","#ffc46b","#ff9f58","#ffe6bb","#bcefe6"];s.forEach((k,b)=>{const S=n.next(),B=new xe(x[S<.4?0:S<.7?1:S<.88?2:S<.96?3:4]);c.push(k.position.x,k.position.y,k.position.z),l.push(B.r,B.g,B.b),h.push(k.phase),u.push(k.speed),d.push(n.range(.07,.13));const j=n.range(.016,.032),Y=new rt().compose(k.position.clone(),new Xn().setFromEuler(new qn(n.range(-.35,.35),n.range(0,Math.PI*2),n.range(-.35,.35))),new T(j,j*n.range(1,1.5),j));f.push(Y),m.push(B)});const p=new ft;p.setAttribute("position",new Ze(c,3)),p.setAttribute("aColor",new Ze(l,3)),p.setAttribute("aPhase",new Ze(h,1)),p.setAttribute("aSpeed",new Ze(u,1)),p.setAttribute("aSize",new Ze(d,1));const g=(k,b)=>new wt({uniforms:{uTime:vn.time,uViewScale:{value:1e3},uSizeMul:{value:k},uOpacity:{value:b},uWaveY:{value:-20},uWaveStrength:{value:0}},vertexShader:e_,fragmentShader:t_,transparent:!0,depthWrite:!1,depthTest:!0,blending:At}),M=g(1.35,.13),y=g(.46,.55),_=new In(p,M);_.name="v5-lights-halo",_.frustumCulled=!1;const R=new In(p,y);R.name="v5-lights-core",R.frustumCulled=!1,t.add(_,R);const w=new ot({color:"#6d4a24",emissive:"#c07a35",emissiveIntensity:.45,roughness:.52,metalness:.35,toneMapped:!0}),v=[];for(let k=0;k<4;k+=1){const b=s.filter(Y=>Y.strand===k).sort((Y,de)=>(Y.index??0)-(de.index??0)).map((Y,de,ce)=>{const te=Y.position.clone(),ne=ce.length>1?de/(ce.length-1):0;return te.y-=Math.sin(ne*Math.PI)*.032,te});if(b.length<3)continue;const S=new Ks(b,!1,"catmullrom",.08),B=new ms(S,b.length*2,.006,5,!1),j=new We(B,w);j.name=`v5-light-wire-${k}`,j.frustumCulled=!1,v.push(j),t.add(j)}const E=new dn(1,e?6:8,e?4:6),F=new ot({color:"#ffe0ad",emissive:"#ffb15c",emissiveIntensity:1.3,roughness:.28,metalness:.08,toneMapped:!1}),L=new Xt(E,F,f.length);f.forEach((k,b)=>{L.setMatrixAt(b,k),L.setColorAt(b,m[b])}),L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.name="v5-bulbs",L.frustumCulled=!1,t.add(L);const I=new hn("#ffbd72",0,5.2,2);I.name="v5-wave-light",I.position.set(0,5.5,5.8),e||t.add(I);const z=[];(e?[.18,.5,.84]:[.14,.3,.47,.64,.81,.93]).forEach((k,b)=>{const S=b%4,B=.12+8.85*k,j=b*2.3999632+.35;let Y=null,de=1/0;for(const te of s){if(te.strand!==void 0&&te.strand!==S)continue;const ne=Math.atan2(te.position.z,te.position.x),Se=Math.abs(Math.atan2(Math.sin(ne-j),Math.cos(ne-j))),O=Math.abs(te.position.y-B)+Se*1.35;O<de&&(de=O,Y=te)}if(!Y)return;const ce=new hn("#ffc178",0,5.2,1.8);ce.name=`v8-bulb-light-${b}`,ce.position.copy(Y.position),ce.position.multiplyScalar(1.035),ce.userData.baseIntensity=3.3+k*1.3,ce.userData.phase=k*5.1,ce.userData.band=k,t.add(ce),z.push(ce)});const N=new hn("#ff9d54",2.1,5.4,1.75);N.name="v8-inner-ember",N.position.set(.1,4.35,.2),e||t.add(N);const U=new hn("#ffb066",.78,7.2,2);U.name="v8-ground-warm",U.position.set(.3,1.78,2.82),t.add(U);const G=o_(),C=new We(new Pt(9.6,9.6),new sn({map:G,color:"#ffb36e",transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:At}));C.name="v8-warm-pool",C.rotation.x=-Math.PI/2,C.position.set(0,.16,.4),C.renderOrder=2,t.add(C);let D=!0;const P=[...i.tips??[]].filter(k=>k.t<.93&&k.position.y>.72).map(k=>({...k,score:n.next()})).sort((k,b)=>k.score-b.score),V=[];for(const k of P){if(V.length>=68)break;const b=k.position;let S=!1;for(const ce of V)if(ce.position.distanceToSquared(b)<.52*.52){S=!0;break}if(S)continue;const B=new T(b.x,0,b.z);B.lengthSq()<1e-4&&B.set(0,0,1),B.normalize();const j=Be(.12+n.next()*.095,.12,.215),Y=n.next(),de=Y<.4?"gold":Y<.68?"wine":Y<.88?"glass":"pearl";V.push({position:b.clone().addScaledVector(B,.13).add(new T(0,-j*1.15,0)),anchor:b.clone(),radius:j,family:de})}const X=new dn(1,e?12:20,e?8:14),K=new Yt(.2,.26,.2,8),ae=new cn({color:"#c9a45c",metalness:1,roughness:.26,envMapIntensity:1.4}),q=new Xt(K,ae,V.length);q.name="v5-ornament-caps";const he=[],le=new Tt;let ve=0;for(const[k,b]of Object.entries(n_)){const S=V.filter(Y=>Y.family===k);if(S.length===0)continue;const B=new cn({color:b.color,metalness:b.metalness,roughness:b.roughness,clearcoat:b.clearcoat,clearcoatRoughness:.08,envMapIntensity:b.envMapIntensity,emissive:new xe(b.color).multiplyScalar(.08),emissiveIntensity:.16}),j=new Xt(X,B,S.length);j.name=`v5-ornaments-${k}`,S.forEach((Y,de)=>{le.position.copy(Y.position),le.scale.setScalar(Y.radius),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),j.setMatrixAt(de,le.matrix),le.position.copy(Y.position).add(new T(0,Y.radius*.92,0)),le.scale.setScalar(Y.radius),le.rotation.set(0,0,0),le.updateMatrix(),q.setMatrixAt(ve,le.matrix),ve+=1,he.push(Y.anchor.x,Y.anchor.y-.03,Y.anchor.z),he.push(Y.position.x,Y.position.y+Y.radius*1.1,Y.position.z)}),j.instanceMatrix.needsUpdate=!0,r.push(j),t.add(j)}q.instanceMatrix.needsUpdate=!0,t.add(q);const ge=new ft;ge.setAttribute("position",new Ze(he,3));const _e=new yl({color:"#b99758",transparent:!0,opacity:.42,depthWrite:!1}),Oe=new tu(ge,_e);Oe.name="v5-ornament-hangers",t.add(Oe);const Te=r_(),Pe=new ot({color:"#5a3a24",roughness:.9,metalness:0,flatShading:!0}),Ae=(i.tips??[]).filter(k=>k.position.z>.12&&k.position.y>1.1),ie=36,fe=new Xt(Te,Pe,ie);for(let k=0;k<ie;k+=1){const b=Ae[n.int(0,Math.max(0,Ae.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},S=new T(b.position.x,0,b.position.z);S.lengthSq()<1e-4&&S.set(0,0,1),S.normalize();const B=n.range(.09,.14);le.position.copy(b.position).addScaledVector(S,.22).add(new T(n.range(-.04,.04),-B*1.6,n.range(-.04,.04))),le.scale.set(B*.7,B*1.05,B*.7),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),fe.setMatrixAt(k,le.matrix)}fe.instanceMatrix.needsUpdate=!0,fe.name="v5-pinecones",t.add(fe);const J=s_(),pe=new cn({color:"#c9a45c",metalness:1,roughness:.24,clearcoat:.35,envMapIntensity:1.4}),$=18,me=new Xt(J,pe,$);for(let k=0;k<$;k+=1){const b=Ae[n.int(0,Math.max(0,Ae.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)},S=new T(b.position.x,0,b.position.z);S.lengthSq()<1e-4&&S.set(0,0,1),S.normalize();const B=n.range(1.4,1.9);le.position.copy(b.position).addScaledVector(S,.2).add(new T(n.range(-.06,.06),-.24,n.range(-.06,.06))),le.scale.setScalar(B),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),me.setMatrixAt(k,le.matrix)}me.instanceMatrix.needsUpdate=!0,me.name="v5-bells",t.add(me);const Re=new Ks([new T(0,-.14,0),new T(.015,.02,0),new T(.04,.14,0),new T(.11,.18,0),new T(.16,.12,0)]),ze=new ms(Re,12,.018,5,!1),Ie=new cn({color:"#7c2638",roughness:.3,metalness:.05,clearcoat:.5,clearcoatRoughness:.15,sheen:.7,sheenColor:new xe("#d98c9a")}),Ge=new Xt(ze,Ie,10);for(let k=0;k<10;k+=1){const b=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(b.position).add(new T(n.range(-.1,.1),-.16,n.range(-.1,.1))),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(0,n.range(0,Math.PI*2),n.range(-.2,.2)),le.updateMatrix(),Ge.setMatrixAt(k,le.matrix)}Ge.instanceMatrix.needsUpdate=!0,Ge.name="v5-candy-canes",t.add(Ge);const H=new Tl(i_(.1,.042)),Xe=new cn({color:"#d8b06a",metalness:.9,roughness:.24,clearcoat:.3,side:gt,envMapIntensity:1.4}),qe=new Xt(H,Xe,10);for(let k=0;k<10;k+=1){const b=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new T(0,2,0)};le.position.copy(b.position).add(new T(n.range(-.06,.06),-.18,n.range(-.06,.06))),le.scale.setScalar(n.range(.75,1.1)),le.rotation.set(0,n.range(0,Math.PI*2),0),le.updateMatrix(),qe.setMatrixAt(k,le.matrix)}qe.instanceMatrix.needsUpdate=!0,qe.name="v5-little-stars",t.add(qe);const je=a_({low:e}),Me=new cn({color:"#6e1f2f",roughness:.52,metalness:0,clearcoat:.18,clearcoatRoughness:.5,sheen:1,sheenRoughness:.58,sheenColor:new xe("#d78a98"),side:gt}),ct=(i.tips??[]).filter(k=>k.t>.28&&k.t<.78),Fe=new Xt(je,Me,12);for(let k=0;k<12;k+=1){const b=ct.length?ct[n.int(0,ct.length-1)]:{position:new T(0,3,0)},S=new T(b.position.x,0,b.position.z).normalize();le.position.copy(b.position).addScaledVector(S,.2),le.scale.setScalar(n.range(.8,1.2)),le.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),le.updateMatrix(),Fe.setMatrixAt(k,le.matrix)}return Fe.instanceMatrix.needsUpdate=!0,Fe.name="v5-velvet-bows",t.add(Fe),{group:t,ornamentMeshes:r,bulbs:L,corePoints:R,haloPoints:_,setEnvironment(k){F.envMap=k,F.needsUpdate=!0;for(const b of r)b.material.envMap=k,b.material.needsUpdate=!0;ae.envMap=k,ae.needsUpdate=!0,pe.envMap=k,pe.needsUpdate=!0,Xe.envMap=k,Xe.needsUpdate=!0,Me.envMap=k,Me.needsUpdate=!0},setWave(k=-20,b=0){a=Number.isFinite(k)?k:-20,o=Be(Number(b)||0,0,2.2),M.uniforms.uWaveY.value=a,M.uniforms.uWaveStrength.value=o,y.uniforms.uWaveY.value=a,y.uniforms.uWaveStrength.value=o,I.position.y=a,I.intensity=o*.16},setBulbLighting(k){D=!!k;for(const b of z)b.visible=D;N.visible=D,U.visible=D,C.visible=D,F.emissiveIntensity=D?1.3:.18,M.uniforms.uOpacity.value=D?.11:0,y.uniforms.uOpacity.value=D?.55:0,i.setBulbWarm?.(D?1:0)},update(k,b,S=0){const B=ti.degToRad(k.fov),j=b/(2*Math.tan(B/2));if(M.uniforms.uViewScale.value=j,y.uniforms.uViewScale.value=j,M.uniforms.uOpacity.value=D?.11+S*.035+o*.012:0,y.uniforms.uOpacity.value=D?.55+S*.12+o*.09:0,F.emissiveIntensity=D?1.15+Math.sin(vn.time.value*1.8)*.08+o*.22:.16,I.position.z=5.8+Math.sin(vn.time.value*2.2)*.2,D){for(let Y=0;Y<z.length;Y+=1){const de=z[Y],ce=.92+Math.sin(vn.time.value*.62+de.userData.phase)*.07,te=jx(de.userData.band,a,8.85)*o;de.intensity=de.userData.baseIntensity*ce*(1+te*.55)+te*1.8}N.intensity=1.75+Math.sin(vn.time.value*.43)*.12+S*.35,U.intensity=.78+S*.32,U.position.z=2.82+Math.sin(vn.time.value*.8)*.08}},dispose(){p.dispose(),M.dispose(),y.dispose(),E.dispose(),F.dispose(),w.dispose();for(const k of v)k.geometry.dispose();X.dispose(),K.dispose(),ae.dispose();for(const k of r)k.material.dispose();ge.dispose(),_e.dispose(),Te.dispose(),Pe.dispose(),J.dispose(),pe.dispose(),ze.dispose(),Ie.dispose(),H.dispose(),Xe.dispose(),je.dispose(),Me.dispose()}}}const c_=new xe("#f4c66d"),h_=new xe("#a8761f");function u_(i=.49,e=.194,t=.15){const n=new Hn;for(let r=0;r<10;r+=1){const a=r%2===0?i:e,o=Math.PI/2+r/10*Math.PI*2,c=Math.cos(o)*a,l=Math.sin(o)*a;r===0?n.moveTo(c,l):n.lineTo(c,l)}n.closePath();const s=new ai(n,{depth:t,bevelEnabled:!0,bevelThickness:.026,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:2});return s.center(),s}const d_=`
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
`,f_=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (0.8 + 1.4 * core), core * vAlpha);
  }
`;function p_(i={}){const e=new Dt;e.name="top-star";const t=i.touch??!1,n=Mt.baseY+Mt.height+.52;e.position.set(0,n,0);const s=u_(),r=new cn({color:"#d9a44f",metalness:.72,roughness:.34,clearcoat:.18,clearcoatRoughness:.3,envMapIntensity:1,emissive:"#c98534",emissiveIntensity:.16,flatShading:!0}),a=new We(s,r);a.name="star-solid",e.add(a);const o=new hf(s,34),c=new yl({color:"#ffe1a1",transparent:!0,opacity:.26,depthWrite:!1,blending:At,toneMapped:!1}),l=new tu(o,c);l.name="star-edge",l.scale.setScalar(1.002),l.renderOrder=2,a.add(l);const h=new Gn({map:oi(128),color:"#ffe9bf",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:At}),u=new ri(h);u.scale.set(.62,.62,1),u.position.z=.12,e.add(u);const d=new Gn({map:oi(128),color:"#ffcf8d",transparent:!0,opacity:.035,depthWrite:!1,depthTest:!0,blending:At}),f=new ri(d);f.scale.set(1.05,1.05,1),e.add(f);const m=Pu(256),x=new Gn({map:m,color:"#ffe2b0",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:At}),p=new ri(x);p.scale.set(1.3,1.3,1),e.add(p);const g=new dn(t?1.08:.82,12,8),M=new sn({visible:!1}),y=new We(g,M);y.name="star-hit",e.add(y);const _=new sr(.74,.009,6,72),R=new sn({color:"#ffd79a",transparent:!0,opacity:0,depthWrite:!1,blending:At}),w=new We(_,R);w.name="star-ring",e.add(w);const v=26,E=new ft,F=new Float32Array(v),L=new Float32Array(v),I=new Float32Array(v),z=new Float32Array(v),Z=new Float32Array(v*3);for(let P=0;P<v;P+=1)F[P]=Math.random()*Math.PI*2,L[P]=.72+Math.random()*.5,I[P]=.35+Math.random()*.5,z[P]=.035+Math.random()*.03;E.setAttribute("position",new tt(Z,3)),E.setAttribute("aPhase",new tt(F,1)),E.setAttribute("aRadius",new tt(L,1)),E.setAttribute("aSpeed",new tt(I,1)),E.setAttribute("aSize",new tt(z,1));const N=new wt({uniforms:{uTime:{value:0},uScale:{value:1e3}},vertexShader:d_,fragmentShader:f_,transparent:!0,depthWrite:!1,blending:At}),U=new In(E,N);U.name="star-sparkles",e.add(U);const G=new hn("#ffc27a",0,11,2);G.position.set(0,.05,.55),e.add(G);const C={flash:0,hover:0,egg:0,pulse:0,charge:0,chargeTarget:0},D=1;return{group:e,mesh:a,glow:f,flare:p,light:G,hit:y,material:r,ring:w,get position(){return e.position},get pulse(){return C.pulse},update(P,V,X=1/60){P&&(e.rotation.y=Math.atan2(P.position.x-e.position.x,P.position.z-e.position.z)),a.rotation.y=Math.sin(V*.42)*.24,a.rotation.z=Math.sin(V*.27)*.03,C.flash=qt(C.flash,0,1.9,X),C.hover=qt(C.hover,i.hovered?1:0,6,X),C.charge=qt(C.charge,C.chargeTarget||0,8,X);const K=.5+.5*Math.sin(V*1.1);C.pulse=K;const ae=C.flash,q=C.charge;r.emissiveIntensity=.16+K*.04+ae*.7+q*.55,r.emissive.lerpColors(h_,c_,Be(.55+ae+q*.2,0,1)),c.opacity=.2+K*.05+ae*.18+q*.24;const he=1+K*.012+ae*.1-q*.055;a.scale.setScalar(D*he),a.rotation.z=Math.sin(V*.27)*.03+Math.sin(V*15)*q*.018,d.opacity=.028+K*.012+ae*.1+q*.12,f.scale.setScalar(1.04+K*.04+ae*.3-q*.12),h.opacity=K*.008+ae*.05+q*.08,u.scale.setScalar(.5+K*.02+ae*.1-q*.06),x.opacity=ae*.08+q*.04,p.scale.setScalar(1.15+K*.06+ae*.35-q*.2),R.opacity=C.hover*.18+ae*.1+q*.12,w.scale.setScalar(1+C.hover*.04+K*.008-q*.08),w.quaternion.copy(P.quaternion),G.intensity=.28+K*.1+ae*1.8+q*1.4,G.distance=10+ae*6+q*2,N.uniforms.uTime.value=V,N.uniforms.uScale.value=(P.userData.viewScale??900)*1,e.updateMatrixWorld()},setHovered(P){i.hovered=!!P},setEgg(P){C.egg=Be(P,0,1)},setCharge(P){C.chargeTarget=Be(Number(P)||0,0,1)},flash(P=1){C.flash=Math.min(2.2,C.flash+P)},dispose(){s.dispose(),r.dispose(),o.dispose(),c.dispose(),h.map?.dispose(),h.dispose(),d.map?.dispose(),d.dispose(),m.dispose(),x.dispose(),g.dispose(),M.dispose(),_.dispose(),R.dispose(),E.dispose(),N.dispose()}}}const _h={desktop:{tStart:.15,tEnd:.9,turns:1.18,startAngle:.26,radiusScale:1,radiusPad:1.12,cardWidth:.9,maxHeight:1.24,minHeight:.62,roll:.16},compact:{tStart:.17,tEnd:.88,turns:1.4,startAngle:.26,radiusScale:.9,radiusPad:1,cardWidth:.74,maxHeight:1,minHeight:.56,roll:.14},landscape:{tStart:.16,tEnd:.88,turns:1.42,startAngle:.26,radiusScale:1,radiusPad:1.24,cardWidth:.8,maxHeight:1.14,minHeight:.6,roll:.15}};function jo(i,e=1){const t=i/Math.max(1,e);return i<780&&t<.85?"compact":t>1.95?"landscape":"desktop"}function m_(i){return Math.round(Math.min(1.8,Math.max(.55,i))*100)/100}function Mh({count:i,aspects:e=[],preset:t="desktop"}){const n=_h[t]||_h.desktop,s=Math.max(1,i),r=n.tEnd-n.tStart,a=Math.pow(12/s,.34),o=s<=2?Math.max(n.turns,1.25):Math.max(2.15,Math.min(3,.95+s*.082)),c=n.cardWidth*Math.max(.66,Math.min(1.12,a)),l=Math.max(.12,Math.min(.24,2.6/s)),h=.42,u=.78,d=[];for(let p=0;p<s;p+=1){const g=s===1?.5:p/(s-1),M=n.tStart+r*g,y=Bt(M),_=Rt(M)*n.radiusScale+n.radiusPad,R=n.startAngle+o*Math.PI*2*M,w=Math.sin(R)*_,v=Math.cos(R)*_,E={x:Math.sin(R),y:0,z:Math.cos(R)},F={x:Math.cos(R),y:0,z:-Math.sin(R)},L=e[p]??.8,I=Math.min(1.8,Math.max(.55,L)),z=c,Z=Math.min(n.maxHeight,Math.max(n.minHeight,z/I));d.push({index:p,t:M,y,angle:R,radius:_,position:{x:w,y,z:v},outward:E,tangent:F,width:z,height:Z,aspect:I,roll:Math.sin(R*1.7)*n.roll,revealOrder:p,revealDelay:p*l})}const f=h+(s-1)*l+u,m=Math.max(2.35,f+.12),x=Math.max(2.95,m+.55);return{preset:t,items:d,startT:n.tStart,endT:n.tEnd,turns:o,startAngle:n.startAngle,cardWidth:c,radiusPad:n.radiusPad,radiusScale:n.radiusScale,revealStep:l,revealDuration:u,leadIn:h,revealTiming:{count:s,leadIn:h,step:l,duration:u,lastRevealEnd:f,panelAt:m,done:x}}}function Sh(i,e){const t=i.startAngle+i.turns*Math.PI*2*e,n=Rt(e)*(i.radiusScale??1)+(i.radiusPad??.52);return{x:Math.sin(t)*n,y:Bt(e)+.02,z:Math.cos(t)*n,angle:t,radius:n}}const g_=`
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
`,v_=`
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
`,x_=`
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
`,__=`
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
`;function yh(i){const t=[],n=[],s=[],r=[],a=[];for(let c=0;c<620;c+=1){const l=.1+c/619*.8,h=Sh(i,l),u=Sh(i,Math.min(.905,l+.004));new T(u.x-h.x,u.y-h.y,u.z-h.z).normalize();const d=new T(Math.sin(h.angle),0,Math.cos(h.angle)),f=l>.86?Math.max(.08,1-(l-.86)/.045):1,m=(.24+.05*Math.sin(l*Math.PI)+(l<.14?(.14-l)*3.2:0))*f;for(const x of[-1,1]){const p=new T(h.x-d.x*.012,h.y+x*m*.5,h.z-d.z*.012);t.push(p.x,p.y,p.z),s.push(d.x,.25,d.z),n.push(c/619,x<0?0:1),r.push(l)}if(c>0){const x=(c-1)*2;a.push(x,x+1,x+2,x+1,x+3,x+2)}}const o=new ft;return o.setAttribute("position",new Ze(t,3)),o.setAttribute("normal",new Ze(s,3)),o.setAttribute("uv",new Ze(n,2)),o.setAttribute("aT",new Ze(r,1)),o.setIndex(a),o.computeBoundingSphere(),o}function M_(i,e){const t=new Hn,n=.045,s=-i/2,r=-e/2;t.moveTo(s+n,r),t.lineTo(s+i-n,r),t.quadraticCurveTo(s+i,r,s+i,r+n),t.lineTo(s+i,r+e-n),t.quadraticCurveTo(s+i,r+e,s+i-n,r+e),t.lineTo(s+n,r+e),t.quadraticCurveTo(s,r+e,s,r+e-n),t.lineTo(s,r+n),t.quadraticCurveTo(s,r,s+n,r);const a=new fs,o=.075;a.moveTo(s+o+n,r+o),a.lineTo(s+i-o-n,r+o),a.quadraticCurveTo(s+i-o,r+o,s+i-o,r+o+n),a.lineTo(s+i-o,r+e-o-n),a.quadraticCurveTo(s+i-o,r+e-o,s+i-o-n,r+e-o),a.lineTo(s+o+n,r+e-o),a.quadraticCurveTo(s+o,r+e-o,s+o,r+e-o-n),a.lineTo(s+o,r+o+n),a.quadraticCurveTo(s+o,r+o,s+o+n,r+o),t.holes.push(a);const c=new ai(t,{depth:.038,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012,curveSegments:3});return c.translate(0,0,-.019),c}function S_(i,e={}){const t=i.map(C=>C.aspect??.8);let n=Mh({count:i.length,aspects:t,preset:e.preset??"desktop"});const s=new Dt;s.name="ribbon";const r=[],a=new Map,o=[],c=[],l=yh(n),h={uProgress:{value:-1},uReveal:{value:0},uOpacity:{value:0},uWine:{value:new xe("#511722")},uWineDeep:{value:new xe("#1d060b")},uGold:{value:new xe("#c9a45c")},uMagic:{value:0},uTime:{value:0}},u=new wt({uniforms:h,vertexShader:x_,fragmentShader:__,transparent:!0,depthWrite:!1,side:gt}),d=new We(l,u);d.name="ribbon-band",s.add(d);const f=oi(128),m=new va,x=(C,D)=>{const P=`${m_(C/D)}:${C.toFixed(2)}:${D.toFixed(2)}`;return a.has(P)||a.set(P,M_(C,D)),a.get(P)};i.forEach((C,D)=>{const P=n.items[D],V=new Dt;V.name=`photo-${D}`,V.position.set(P.position.x,P.position.y,P.position.z);const X=x(P.width,P.height),K=new cn({color:"#e2d2b3",metalness:.08,roughness:.62,clearcoat:.18,clearcoatRoughness:.5,envMapIntensity:.9,emissive:"#3a2c18",emissiveIntensity:.16,transparent:!0,opacity:0}),ae=new We(X,K);ae.name="frame";const q=.13,he=P.width-q*2,le=P.height-q*2,ve=new ot({color:"#e7dbc3",roughness:.86,metalness:.02,emissive:"#2b2318",emissiveIntensity:.12,transparent:!0,opacity:0,side:gt}),ge=new We(new Pt(P.width-.15,P.height-.15),ve);ge.position.z=.022,ge.name="photo-mat";const _e=new wt({uniforms:{uPhoto:{value:null},uOpacity:{value:0},uFocus:{value:0},uTime:{value:0},uImageAspect:{value:P.aspect},uSlotAspect:{value:P.width/P.height}},vertexShader:g_,fragmentShader:v_,transparent:!0,side:gt,depthWrite:!1}),Oe=new We(new Pt(he,le),_e);Oe.position.z=.03,Oe.name="photo-surface";const Te=new ot({map:Sx(D,i.length,256),roughness:.86,metalness:.05,transparent:!0,opacity:0,side:gt});c.push(Te.map);const Pe=new We(new Pt(he,le),Te);Pe.position.z=-.026,Pe.rotation.y=Math.PI,Pe.name="photo-back";const Ae=new Gn({map:f,color:"#ffbf76",transparent:!0,opacity:0,depthWrite:!1,blending:At}),ie=new ri(Ae);ie.scale.set(P.width*2.5,P.height*2.1,1),ie.position.z=-.06;const fe=new We(new Pt(P.width*1.12,P.height*1.1),new sn({visible:!1}));fe.position.z=.04,fe.name="hit",fe.userData.index=D,V.add(ie,ae,ge,Oe,Pe,fe),s.add(V);const J={index:D,group:V,frame:ae,mat:ge,photo:Oe,back:Pe,glow:ie,hit:fe,layout:P,width:P.width,height:P.height,reveal:0,revealTarget:0,opacity:0,frontFactor:1,basePosition:new T(P.position.x,P.position.y,P.position.z),baseScale:1,focusAmount:0,hoverAmount:0,haloMix:0,haloPosition:new T,haloOutward:new T(P.outward.x,0,P.outward.z),outward:new T(P.outward.x,0,P.outward.z),loaded:!1,failed:!1,hasFull:!!C.thumb,fullRequested:!1,fullLoaded:!1,photoSrc:C.src},pe=e.preset==="compact"?3:4.05,$=D/i.length*Math.PI*2+.25;J.haloPosition.set(Math.sin($)*pe,Mt.baseY+Mt.height*.56+Math.sin(D*1.7)*.12,Math.cos($)*pe*.62),J.haloOutward.set(Math.sin($),0,Math.cos($));const me=Ie=>{Ie.colorSpace=xt,Ie.anisotropy=e.anisotropy??8,Ie.minFilter=bn,Ie.magFilter=$t,o.push(Ie),_e.uniforms.uPhoto.value=Ie,_e.uniforms.uImageAspect.value=Ie.image?.width&&Ie.image?.height?Ie.image.width/Ie.image.height:P.aspect,_e.needsUpdate=!0,J.loaded=!0,e.onPhotoReady?.(D)},Re=Ie=>{J.failed=!0,e.onPhotoError?.(D,Ie)},ze=C.thumb||C.src;m.load(ze,me,void 0,Ie=>{C.src&&C.src!==ze?m.load(C.src,me,void 0,Re):Re(Ie)}),r.push(J)});const p={preset:n.preset,revealed:!1,revealing:!1,revealClock:0,revealDelay:0,collapsing:!1,collapseClock:0,visibleCount:0,focusIndex:-1,orbit:0,haloMode:!1,haloAmount:0,haloMixTarget:0,hoverIndex:-1},g=new T,M=new T,y=new T,_=[];let R=0,w=1,v=1;const E=new T,F=new T,L=new T;function I(C){!C||!C.hasFull||C.fullRequested||C.failed||(C.fullRequested=!0,m.load(C.photoSrc,D=>{D.colorSpace=xt,D.anisotropy=e.anisotropy??8,D.minFilter=bn,D.magFilter=$t,o.push(D),C.photo.material.uniforms.uPhoto.value=D,C.photo.material.uniforms.uImageAspect.value=D.image?.width&&D.image?.height?D.image.width/D.image.height:C.layout.aspect,C.photo.material.needsUpdate=!0,C.fullLoaded=!0,e.onFullPhotoReady?.(C.index)},void 0,()=>{C.fullRequested=!1}))}function z(C,D,P){const V=g;p.haloAmount>.001?V.copy(C.basePosition).lerp(C.haloPosition,p.haloAmount):V.copy(C.basePosition);const X=C.reveal,K=C.focusAmount,ae=C.outward;C.group.position.copy(V);const q=(.58+.42*X)*(1+K*.24)*C.baseScale;C.group.scale.setScalar(Math.max(.001,q));const he=M.copy(V).addScaledVector(ae,.32).lerp(P.position,.86);C.group.lookAt(he),C.group.rotateZ(C.layout.roll*(1-K*.85)*(1-p.haloAmount*.6));const le=C.outward.dot(y.copy(P.position).sub(V).normalize()),ve=zn(-.42,.12,le),ge=p.haloAmount>.01?zn(-.3,.2,C.haloOutward.dot(y)):1;C.frontFactor=wn(ve,ge,p.haloAmount);const _e=X*(.72+.28*C.frontFactor),Oe=p.focusIndex===-1||p.focusIndex===C.index?1:1-K*.92,Te=p.focusIndex===C.index;C.opacity=Te?1:_e*Oe*(1-p.haloAmount*.1),C.frame.material.opacity=Math.min(1,C.opacity*1.55),C.mat.material.opacity=Math.min(1,C.opacity*1.16);const Pe=zn(.06,.72,X);C.photo.material.uniforms.uOpacity.value=C.opacity*Pe,C.photo.material.uniforms.uFocus.value=K,C.back.material.opacity=C.opacity*Pe,C.frame.material.emissiveIntensity=.16+(1-Pe)*1.15+K*.25,C.glow.material.opacity=C.opacity*(.1+K*.24)+X*(1-X)*.55,C.group.visible=Te||C.reveal>.006&&C.opacity>.004&&C.frontFactor>.38}function Z(C){if(p.preset!=="compact"||p.focusIndex!==-1||p.haloMode)return;const D=Math.max(1,w),P=Math.max(1,v);L.setFromMatrixColumn(C.matrixWorld,0);const V=[],X=r.filter(K=>K.group.visible&&K.frontFactor>.32).sort((K,ae)=>ae.frontFactor-K.frontFactor);for(const K of X){K.group.getWorldPosition(E),E.project(C),K.group.getWorldPosition(F),F.addScaledVector(L,K.width*.5).project(C);const ae=Math.hypot((F.x-E.x)*D*.5,(F.y-E.y)*P*.5),q=(E.x*.5+.5)*D,he=(-E.y*.5+.5)*P;V.some(ve=>Math.hypot(q-ve.x,he-ve.y)<(ae+ve.radius)*1.02)?K.group.visible=!1:V.push({x:q,y:he,radius:ae})}}function N(C){if(p.revealed){p.revealClock+=C;const D=n.leadIn+(i.length-1)*n.revealStep+n.revealDuration;p.revealClock>=D&&(p.revealClock=D,p.revealing=!1)}else p.collapsing&&(p.collapseClock+=C);r.forEach((D,P)=>{if(p.revealed){const K=Be((p.revealClock-n.leadIn-P*n.revealStep)/n.revealDuration,0,1);D.revealTarget=K}else if(p.collapsing){const K=(i.length-1-P)*.055;D.revealTarget=1-Be((p.collapseClock-K)/.46,0,1)}else D.revealTarget=0;const V=p.revealed?6.5:7.5;D.reveal=qt(D.reveal,D.revealTarget,V,C);const X=p.focusIndex===P?1:0;D.focusAmount=qt(D.focusAmount,X,5.2,C),D.haloMix=qt(D.haloMix,p.haloMixTarget,3.4,C)}),p.visibleCount=r.filter(D=>D.group.visible&&D.reveal>.06).length,p.haloAmount=r.length>0?r[0].haloMix:0}function U(C,D){h.uTime.value=D;const P=p.revealed?p.revealClock:-1;h.uProgress.value=wn(h.uProgress.value,P,1-Math.exp(-6*C));const V=p.revealed?1:0;h.uReveal.value=qt(h.uReveal.value,V,2.2,C);const X=p.revealed&&p.revealClock>=0,K=p.revealed?zn(n.leadIn+.55,n.leadIn+1.05,p.revealClock):0,ae=X?(p.focusIndex>=0?.42:.66)*K:0;h.uOpacity.value=qt(h.uOpacity.value,ae,3,C);const q=1-zn(n.leadIn+.55,n.leadIn+1.5,p.revealClock);h.uMagic.value=qt(h.uMagic.value,q,2.6,C)}const G={group:s,items:r,layout:n,state:p,preset:n.preset,pendingPreset:null,get baseScale(){return 1},get visibleCount(){return p.visibleCount},get revealed(){return p.revealed},get hoverIndex(){return p.hoverIndex},get revealTiming(){return n.revealTiming},setViewport(C,D){w=C,v=D;const P=jo(C,D);P!==p.preset&&(G.pendingPreset=P)},setEnvironment(C){for(const D of r)D.frame.material.envMap=C,D.frame.material.needsUpdate=!0},setHaloMode(C){p.haloMode=!!C,p.haloMixTarget=p.haloMode?1:0,p.haloMode&&G.setRevealed(!0)},setRevealed(C,{delay:D=0}={}){const P=!!C;P!==p.revealed&&(P?(p.revealed=!0,p.revealing=!0,p.revealDelay=Math.max(0,Number(D)||0),p.revealClock=-p.revealDelay,p.collapsing=!1,p.focusIndex=-1,_.length=0,r.forEach(V=>{V.hasFull&&_.push(V)}),_.length&&I(_.shift())):(p.revealed=!1,p.revealing=!1,p.collapsing=!0,p.revealDelay=0,p.collapseClock=0,p.revealClock=0,p.focusIndex=-1))},setFocus(C){p.focusIndex=C,d.visible=C<0},setHover(C){p.hoverIndex=C;for(const D of r)D.hoverAmount=D.index===C?1:0},photoWorldPosition(C){return r[C]?.group.position??null},update(C,D,P){const V=p.focusIndex>=0?p.orbit:Math.sin(D*.057)*(p.hoverIndex>=0?.035:.18);p.orbit=qt(p.orbit,V,p.focusIndex>=0?3:.55,C),s.rotation.y=p.orbit,N(C),U(C,D),p.revealed&&(R+=C,R>.09&&_.length&&(R=0,I(_.shift())));for(const X of r)(X.group.visible||X.revealTarget>.001)&&z(X,C,P),X.photo.material.uniforms.uTime.value=D;Z(P)},relayout(C){if(C===p.preset)return!1;const D=Mh({count:i.length,aspects:t,preset:C});n=D,G.layout=D,G.preset=C,p.preset=C;const P=d.geometry;return d.geometry=yh(D),P.dispose(),r.forEach((V,X)=>{const K=D.items[X];V.layout=K,V.width=K.width,V.height=K.height,V.basePosition.set(K.position.x,K.position.y,K.position.z),V.frame.geometry=x(K.width,K.height);const ae=.062;V.photo.geometry.dispose(),V.photo.geometry=new Pt(K.width-ae*2,K.height-ae*2),V.back.geometry.dispose(),V.back.geometry=new Pt(K.width-ae*2,K.height-ae*2),V.hit.geometry.dispose(),V.hit.geometry=new Pt(K.width*1.12,K.height*1.1),V.glow.scale.set(K.width*2.5,K.height*2.1,1),V.photo.material.uniforms.uSlotAspect.value=K.width/K.height;const q=D.preset==="compact"?3:4.05,he=X/i.length*Math.PI*2+.25;V.haloPosition.set(Math.sin(he)*q,Mt.baseY+Mt.height*.56+Math.sin(X*1.7)*.12,Math.cos(he)*q*.62),V.outward.set(K.outward.x,0,K.outward.z),V.haloOutward.set(Math.sin(he),0,Math.cos(he))}),!0},dispose(){l.dispose(),u.dispose(),f.dispose();for(const C of a.values())C.dispose();for(const C of o)C.dispose();for(const C of c)C.dispose();for(const C of r)C.frame.material.dispose(),C.mat.geometry.dispose(),C.mat.material.dispose(),C.photo.geometry.dispose(),C.photo.material.dispose(),C.back.geometry.dispose(),C.back.material.dispose(),C.glow.material.dispose(),C.hit.geometry.dispose(),C.hit.material.dispose()}};for(const C of r)C.group.visible=!1;return G}const y_=`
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
`,b_=`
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
`;function io(i,e,{near:t=!1,far:n=!1}={}){const s=Nt(e),r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i*3);for(let f=0;f<i;f+=1){const m=n?s.range(18,58):t?s.range(1.2,4.2):s.range(3.6,18),x=s.range(0,Math.PI*2);r[f*3]=Math.cos(x)*m,r[f*3+1]=s.range(0,16),r[f*3+2]=Math.sin(x)*m-2,a[f]=n?s.range(.35,.72):t?s.range(.12,.28):s.range(.42,.95),o[f]=s.range(0,Math.PI*2),c[f]=n?s.range(.03,.055):t?s.range(.03,.058):s.range(.03,.062),l[f]=n?s.range(.24,.48):t?s.range(.1,.2):s.range(.22,.42);const g=new xe(n?"#b8d4da":"#edf7f6").clone().lerp(new xe("#fff0da"),t?.2:s.range(0,.08));u[f*3]=g.r,u[f*3+1]=g.g,u[f*3+2]=g.b;const M=Math.hypot(r[f*3],r[f*3+2]);h[f]=n?0:Math.max(0,1-M/15)*s.range(.2,.9)}const d=new ft;return d.setAttribute("position",new tt(r,3)),d.setAttribute("aSpeed",new tt(a,1)),d.setAttribute("aPhase",new tt(o,1)),d.setAttribute("aSize",new tt(c,1)),d.setAttribute("aOpacity",new tt(l,1)),d.setAttribute("aWarm",new tt(h,1)),d.setAttribute("aTint",new tt(u,3)),d}function w_(i=1){const e=new Dt;e.name="snow-v5";const t=Math.min(1.15,Math.max(.45,i)),n={far:Math.round(1900*t),mid:Math.round(1150*t),near:Math.round(48*t)},s=io(n.far,61,{far:!0}),r=io(n.mid,89,{}),a=io(n.near,137,{near:!0}),o={value:0},c=(x,p,g,M)=>new wt({uniforms:{uTime:o,uViewScale:{value:1e3},uSizeMul:{value:p},uOpacity:{value:x},uWarm:{value:g},uMaxSize:{value:M}},vertexShader:y_,fragmentShader:b_,transparent:!0,depthWrite:!1,blending:Mi}),l=c(.72,.86,0,3.2),h=c(.58,.78,.3,4.8),u=c(.4,1,.3,10),d=new In(s,l);d.name="snow-far",d.frustumCulled=!1;const f=new In(r,h);f.name="snow-mid",f.frustumCulled=!1;const m=new In(a,u);return m.name="snow-near",m.frustumCulled=!1,e.add(d,f,m),{group:e,far:d,mid:f,near:m,count:n.far+n.mid+n.near,nearCount:n.near,rate:1,targetRate:1,setDensity(x){const p=Math.min(1,Math.max(.2,x));s.setDrawRange(0,Math.max(1,Math.floor(n.far*p))),r.setDrawRange(0,Math.max(1,Math.floor(n.mid*p))),a.setDrawRange(0,Math.max(1,Math.floor(n.near*Math.max(.55,p))))},update(x,p,g,M=1){this.rate+=(this.targetRate-this.rate)*Math.min(1,x*2.2),o.value+=x*M*this.rate;const y=ti.degToRad(p.fov),_=g/(2*Math.tan(y/2));for(const R of[l,h,u])R.uniforms.uViewScale.value=_;m.position.set(p.position.x,0,p.position.z),h.uniforms.uOpacity.value=.92+Math.sin(o.value*.7)*.05},setRate(x){this.targetRate=Math.min(1.6,Math.max(.05,x))},dispose(){s.dispose(),r.dispose(),a.dispose(),l.dispose(),h.dispose(),u.dispose()}}}const E_=`
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,T_=`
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
`;function A_(){const i=new dn(70,48,32),e=new wt({uniforms:{uTop:{value:new xe(pt.theme.skyTop)},uHorizon:{value:new xe(pt.theme.skyHorizon)},uHaze:{value:new xe(pt.theme.haze)},uWarm:{value:new xe(pt.theme.warm)},uCool:{value:new xe(pt.theme.cool)},uTime:vn.time,uEgg:vn.egg},vertexShader:E_,fragmentShader:T_,side:Kt,depthWrite:!1,depthTest:!1}),t=new We(i,e);t.name="sky",t.renderOrder=-10,t.frustumCulled=!1;const n=150,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let l=0;l<n;l+=1){const h=Math.random()*Math.PI*2,u=22+Math.random()*18;s[l*3]=Math.cos(h)*u,s[l*3+1]=-.4+Math.random()*3.4,s[l*3+2]=Math.sin(h)*u;const d=new xe(pt.theme.warm).multiplyScalar(.8+Math.random()*.5);r[l*3]=d.r,r[l*3+1]=d.g,r[l*3+2]=d.b}const a=new ft;a.setAttribute("position",new tt(s,3)),a.setAttribute("aColor",new tt(r,3));const o=new wt({uniforms:{uPixelRatio:vn.pixelRatio,uTime:vn.time},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:At}),c=new In(a,o);return c.name="horizon-lights",c.frustumCulled=!1,{mesh:t,dots:c,dispose(){i.dispose(),e.dispose(),a.dispose(),o.dispose()}}}function as(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function so(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=as(t,n),l=as(t+1,n),h=as(t,n+1),u=as(t+1,n+1);return c*(1-a)*(1-o)+l*a*(1-o)+h*(1-a)*o+u*a*o}function xs(i,e){return so(i,e)*.55+so(i*2.02+4.2,e*2.02-1.7)*.28+so(i*4.13-9.1,e*4.13+6.4)*.17}function R_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Nt(8841),s=t.createImageData(512,512);for(let a=0;a<512;a+=1)for(let o=0;o<512;o+=1){const c=o/512,l=a/512,h=xs(c*5,l*5),u=as(o*1.7,a*1.9),d=126+h*42+(u-.5)*20,f=(a*512+o)*4;s.data[f]=d,s.data[f+1]=d,s.data[f+2]=d,s.data[f+3]=255}t.putImageData(s,0,0);for(let a=0;a<760;a+=1){const o=n.range(0,512),c=n.range(0,512);t.fillStyle=`rgba(255,255,255,${n.range(.14,.34)})`,t.beginPath(),t.arc(o,c,n.range(.45,1),0,Math.PI*2),t.fill()}const r=new zt(e);return r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(8,8),r.colorSpace=Bn,r}function C_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512);for(let r=0;r<512;r+=1)for(let a=0;a<512;a+=1){const o=a/512,c=r/512,l=xs(o*4.2+3.1,c*4.2-5.8),h=xs(o*13-2,c*13+7.4),u=214+(l-.5)*34+(h-.5)*18,d=(r*512+a)*4;n.data[d]=u+4,n.data[d+1]=u+5,n.data[d+2]=u+3,n.data[d+3]=255}t.putImageData(n,0,0);const s=new zt(e);return s.colorSpace=xt,s.wrapS=Ut,s.wrapT=Ut,s.repeat.set(7,7),s}function P_(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512),s=(o,c,l)=>{const h=o*l,u=c*l,d=Math.floor(h),f=Math.floor(u),m=h-d,x=u-f,p=m*m*(3-2*m),g=x*x*(3-2*x),M=E=>(E%l+l)%l,y=(E,F)=>as(M(E),M(F)),_=y(d,f),R=y(d+1,f),w=y(d,f+1),v=y(d+1,f+1);return _*(1-p)*(1-g)+R*p*(1-g)+w*(1-p)*g+v*p*g},r=(o,c)=>{const l=o/512,h=c/512;return s(l,h,5)*.55+s(l,h,11)*.3+s(l,h,23)*.15};for(let o=0;o<512;o+=1)for(let c=0;c<512;c+=1){const l=(r(c+1,o)-r(c-1,o))*3.2,h=(r(c,o+1)-r(c,o-1))*3.2,u=Math.hypot(l,h,1),d=(o*512+c)*4;n.data[d]=Math.round((-l/u*.5+.5)*255),n.data[d+1]=Math.round((-h/u*.5+.5)*255),n.data[d+2]=Math.round((1/u*.5+.5)*255),n.data[d+3]=255}t.putImageData(n,0,0);const a=new zt(e);return a.wrapS=Ut,a.wrapT=Ut,a.repeat.set(12,12),a.colorSpace=Bn,a}function L_(){const t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"rgba(126,150,156,0)"),s.addColorStop(.24,"rgba(126,150,156,0.15)"),s.addColorStop(.5,"rgba(110,137,144,0.24)"),s.addColorStop(.76,"rgba(126,150,156,0.15)"),s.addColorStop(1,"rgba(126,150,156,0)"),n.fillStyle=s,n.fillRect(0,0,256,512);const r=(c,l,h,u)=>{n.save(),n.translate(c,l),n.rotate(h),n.scale(u,1),n.fillStyle="rgba(62,83,92,0.32)",n.beginPath(),n.ellipse(0,7,12,19,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(0,-12,10,12,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(238,247,247,0.28)",n.lineWidth=2,n.beginPath(),n.ellipse(0,5,14,21,0,-1.15,1.15),n.stroke(),n.restore()},a=[[84,72,-.18,1],[166,148,.12,-1],[78,248,-.14,1],[170,330,.16,-1],[88,426,-.1,1]];for(const[c,l,h,u]of a)r(c,l,h,u);const o=new zt(t);return o.colorSpace=xt,o.wrapS=un,o.wrapT=Ut,o.anisotropy=4,o}function I_(i){const e=[new T(-11.6,0,-17.4),new T(-10.2,0,-12.8),new T(-8.2,0,-7.4),new T(-7,0,-2.4),new T(-6.4,0,2.6),new T(-6,0,7.6)],t=new Ks(e,!1,"catmullrom",.35),n=150,s=.95,r=[],a=[],o=[];let c=0,l=null;for(let m=0;m<=n;m+=1){const x=m/n,p=t.getPoint(x);l&&(c+=p.distanceTo(l)),l=p.clone();const g=t.getTangent(x).setY(0).normalize(),M=new T(-g.z,0,g.x);for(const y of[-1,1]){const _=p.x+M.x*s*y,R=p.z+M.z*s*y;r.push(_,i(_,R)+.014,R),a.push(y<0?0:1,c/3.4)}if(m<n){const y=m*2;o.push(y,y+1,y+2,y+1,y+3,y+2)}}const h=new ft;h.setAttribute("position",new Ze(r,3)),h.setAttribute("uv",new Ze(a,2)),h.setIndex(o),h.computeVertexNormals();const u=L_(),d=new ot({map:u,color:"#c9d7d7",transparent:!0,opacity:.7,roughness:.94,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:gt}),f=new We(h,d);return f.name="v5-snow-path",f.renderOrder=2,{mesh:f,dispose(){h.dispose(),d.dispose(),u.dispose()}}}function D_(i){const e=[[-14.8,2.4,2.6,.22,1.5],[-16.6,-3.2,2.1,.18,1.3],[-13.6,8.2,3,.2,1.7],[12.6,3.4,2.7,.18,1.5],[15.8,-3.8,2.3,.24,1.4],[11.6,9,2.1,.16,1.6],[-9.8,12,2,.14,1.2],[9.6,13.4,2.3,.15,1.3],[-3.2,12.6,1.6,.12,1],[5.4,11,1.5,.12,1.1]],t=new dn(1,14,8),n=t.attributes.position;for(let o=0;o<n.count;o+=1){const c=n.getX(o),l=n.getY(o),h=n.getZ(o),u=1+.14*Math.sin(c*7.3+h*5.1)+.08*Math.sin(h*11.7-c*3.4);n.setXYZ(o,c*u,l*(1+.05*Math.sin(c*9.1+h*6.7)),h*u)}t.computeVertexNormals();const s=new ot({color:"#dfeae8",roughness:.93,metalness:0,envMapIntensity:.18}),r=new Xt(t,s,e.length);r.name="v5-snow-banks";const a=new Tt;return e.forEach(([o,c,l,h,u],d)=>{a.position.set(o,i(o,c)-h*.42,c),a.rotation.set(0,d*1.37,0),a.scale.set(l,h,u),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r.receiveShadow=!0,{mesh:r,dispose(){t.dispose(),s.dispose()}}}function Us(i,e){const t=Math.hypot(i,e),n=ti.smoothstep(t,2.2,10.5),s=xs(i*.09+2.1,e*.09-4.3),r=xs(i*.34-7.2,e*.34+3.8);let a=(s-.42)*.62+(r-.5)*.14;a*=n;const o=Math.sin(i*.72+Math.sin(e*.22)*2.1+e*.34)*.5+Math.sin(i*1.63-e*.87+1.7)*.24;a+=o*.11*ti.smoothstep(t,3.2,10);const c=Math.sin(i*2.7+e*1.9)*Math.sin(e*2.3-i*.8);a+=c*.028*ti.smoothstep(t,3,10);const l=[[7,-6,2.8,.18],[-9,-2,3.2,.14],[10,4,2.4,.12],[-4,-10,3.6,.11],[2,-18,4.2,.09]];for(const[d,f,m,x]of l){const p=((i-d)*(i-d)+(e-f)*(e-f))/(m*m);a+=x*Math.exp(-p)}a+=Math.exp(-Math.pow(t/2.6,2))*.008;const h=-9.5+Math.sin(e*.07)*1.2,u=Math.exp(-Math.pow((i-h)/2.8,2))*ti.smoothstep(e,-27,-22)*(1-ti.smoothstep(e,2,6));return a-=u*.07,a}function N_({mobile:i=!1}={}){const e=new Dt;e.name="ground-v5";const t=i?96:220,n=new Pt(150,150,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=new xe("#dfe9e4"),o=new xe("#efe7d6"),c=new xe("#9bb2b8");for(let y=0;y<s.count;y+=1){const _=s.getX(y),R=s.getZ(y),w=Us(_,R);s.setY(y,w);const v=.585+(xs(_*.3,R*.3)-.5)*.09,E=c.clone().lerp(a,ti.clamp(v,0,1));E.lerp(o,.018),w<-.02&&E.lerp(c,Math.min(.24,Math.abs(w)*.7)),r[y*3]=E.r,r[y*3+1]=E.g,r[y*3+2]=E.b}n.setAttribute("color",new tt(r,3)),n.computeVertexNormals();const l=R_(),h=P_(),u=C_(),d=new ot({color:"#ffffff",map:u,vertexColors:!0,roughness:.84,metalness:0,bumpMap:l,bumpScale:.12,normalMap:h,normalScale:new ue(1.15,1.15),envMapIntensity:.28}),f=new We(n,d);f.name="snow-terrain",f.receiveShadow=!0,e.add(f);const m=I_(Us),x=D_(Us);e.add(x.mesh);const p=Il(256),g=new sn({map:p,transparent:!0,opacity:.18,depthWrite:!1}),M=new We(new Pt(10.8,10.8),g);return M.rotation.x=-Math.PI/2,M.position.y=Us(0,0)+.009,M.renderOrder=1,e.add(M),{group:e,mesh:f,sampleHeight:Us,dispose(){n.dispose(),d.dispose(),l.dispose(),h.dispose(),u.dispose(),p.dispose(),g.dispose(),m.dispose(),x.dispose()}}}const Fs=new T;function Sn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Fs.copy(e),Fs[n]=0,Fs.normalize();const l=.5*a/(a+o),h=1-Fs.angleTo(i)/c;return Math.sign(Fs[t])===1?h*l:o/(a+o)+l+l*(1-h)}class xi extends bi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new T,l=new T,h=new T(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new T,p=.5/a;for(let g=0,M=0;g<u.length;g+=3,M+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[M+0]=Sn(x,l,"z","y",r,n),f[M+1]=1-Sn(x,l,"y","z",r,t);break;case 1:x.set(-1,0,0),f[M+0]=1-Sn(x,l,"z","y",r,n),f[M+1]=1-Sn(x,l,"y","z",r,t);break;case 2:x.set(0,1,0),f[M+0]=1-Sn(x,l,"x","z",r,e),f[M+1]=Sn(x,l,"z","x",r,n);break;case 3:x.set(0,-1,0),f[M+0]=1-Sn(x,l,"x","z",r,e),f[M+1]=1-Sn(x,l,"z","x",r,n);break;case 4:x.set(0,0,1),f[M+0]=1-Sn(x,l,"x","y",r,e),f[M+1]=1-Sn(x,l,"y","x",r,t);break;case 5:x.set(0,0,-1),f[M+0]=Sn(x,l,"x","y",r,e),f[M+1]=1-Sn(x,l,"y","x",r,t);break}}static fromJSON(e){return new xi(e.width,e.height,e.depth,e.segments,e.radius)}}function Iu(i,{name:e="merged-static"}={}){if(!i)return 0;i.updateWorldMatrix(!0,!0);const t=new rt().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!a.material||a.morphTargetInfluences?.length||a.userData?.noStaticMerge)return;const o=a.geometry;if(!o?.attributes?.position)return;const c=a.material,l=[c.uuid,a.renderOrder,o.index?"indexed":"plain"].join("|");let h=n.get(l);h||(h={material:c,renderOrder:a.renderOrder,geometries:[],objects:[],castShadow:!1,receiveShadow:!1},n.set(l,h));const u=o.clone(),d=new rt().multiplyMatrices(t,a.matrixWorld);u.applyMatrix4(d),u.attributes.normal||u.computeVertexNormals(),h.geometries.push(u),h.objects.push(a),h.castShadow||(h.castShadow=a.castShadow),h.receiveShadow||(h.receiveShadow=a.receiveShadow)});let r=0;for(const a of n.values()){if(a.geometries.length<2){a.geometries.forEach(l=>l.dispose());continue}const o=Vn(a.geometries,!1);if(a.geometries.forEach(l=>l.dispose()),!o)continue;o.computeBoundingSphere();const c=new We(o,a.material);c.name=`${e}-${r}`,c.renderOrder=a.renderOrder,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.frustumCulled=!1,i.add(c),s.push(...a.objects),r+=1}if(r>0)for(const a of s)a.parent&&a.parent.remove(a);return r}function Xr(i,e,t=1,n="dots"){const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=Nt(t);a.fillStyle=i,a.fillRect(0,0,256,256);for(let l=0;l<2600;l+=1){const h=o.range(0,256),u=o.range(0,256),d=o.range(1,7);a.strokeStyle=o.next()<.5?`rgba(255,255,255,${o.range(.018,.055)})`:`rgba(0,0,0,${o.range(.015,.045)})`,a.lineWidth=o.range(.4,1.1),a.beginPath(),a.moveTo(h,u),a.lineTo(h+d,u+o.range(-.8,.8)),a.stroke()}if(n==="stripes"){a.strokeStyle="rgba(232,196,132,0.42)",a.lineWidth=5;for(let l=-256;l<256*2;l+=34)a.beginPath(),a.moveTo(l,0),a.lineTo(l+256*.55,256),a.stroke()}else if(n==="snowflakes"){a.strokeStyle="rgba(226,190,122,0.5)",a.lineWidth=2.6;const l=22;for(let h=0;h<l;h+=1){const u=o.range(16,240),d=o.range(16,240),f=o.range(9,16);for(let m=0;m<6;m+=1){const x=m/6*Math.PI*2;a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(x)*f,d+Math.sin(x)*f),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(x)*f*.58,d+Math.sin(x)*f*.58),a.lineTo(u+Math.cos(x+.55)*f*.82,d+Math.sin(x+.55)*f*.82),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(x)*f*.58,d+Math.sin(x)*f*.58),a.lineTo(u+Math.cos(x-.55)*f*.82,d+Math.sin(x-.55)*f*.82),a.stroke()}}}else if(n==="dots"){a.fillStyle=e,a.globalAlpha=.55;for(let l=0;l<288;l+=32)for(let h=0;h<288;h+=32){const u=Math.floor(l/32)%2*16;a.beginPath(),a.arc(h+u,l+16,4.2,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(e){a.fillStyle=e;for(let l=0;l<34;l+=1){const h=o.range(8,248),u=o.range(8,248),d=o.range(.35,.9);a.globalAlpha=o.range(.18,.42),a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}a.globalAlpha=1}const c=new zt(r);return c.colorSpace=xt,c.wrapS=Ut,c.wrapT=Ut,c.repeat.set(2,2),c.anisotropy=4,c}function U_(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#b8b8b8",e.fillRect(0,0,128,128);const t=Nt(913);e.lineWidth=1;for(let s=0;s<260;s+=1){const r=t.range(0,128),a=Math.round(t.range(120,225));e.strokeStyle=`rgba(${a},${a},${a},0.18)`,e.beginPath(),e.moveTo(0,r),e.lineTo(128,r+t.range(-1.2,1.2)),e.stroke()}const n=new zt(i);return n.wrapS=Ut,n.wrapT=Ut,n.repeat.set(6,2),n}function el(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=Vn(e,!1);return i.forEach(n=>n.dispose()),e.forEach(n=>{i.includes(n)||n.dispose()}),t}function F_(i,e,t,n=1,s=!1){const r=Math.max(.55,Math.min(1.05,Math.min(i,e)*.85*n)),a=[];for(const c of[-1,1]){const l=new Hn;l.absellipse(0,0,.27*r,.12*r,0,Math.PI*2,!1,0);const h=new fs;h.absellipse(0,0,.145*r,.052*r,0,Math.PI*2,!0,0),l.holes.push(h);const u=new ai(l,{depth:.036*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.011*r,bevelThickness:.011*r,curveSegments:s?10:24});u.rotateZ(c*.44),u.rotateY(c*-.34),u.rotateX(-.18),u.translate(c*.15*r,t+.12*r,.02*r),a.push(u);const d=new Hn;d.absellipse(0,0,.17*r,.072*r,0,Math.PI*2,!1,0);const f=new fs;f.absellipse(0,0,.072*r,.024*r,0,Math.PI*2,!0,0),d.holes.push(f);const m=new ai(d,{depth:.03*r,bevelEnabled:!0,bevelSegments:s?1:2,steps:1,bevelSize:.009*r,bevelThickness:.009*r,curveSegments:s?8:20});m.rotateZ(c*.78),m.rotateY(c*.14),m.rotateX(-.26),m.translate(c*.08*r,t+.145*r,.072*r),a.push(m)}for(const c of[-1,1]){const l=new Hn;l.moveTo(-.055*r,0),l.lineTo(.055*r,0),l.lineTo(.085*r,-.2*r),l.lineTo(.05*r,-.4*r),l.lineTo(.015*r,-.32*r),l.lineTo(0,-.45*r),l.lineTo(-.015*r,-.32*r),l.lineTo(-.05*r,-.4*r),l.lineTo(-.085*r,-.2*r),l.closePath();const h=new ai(l,{depth:.026*r,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.007*r,bevelThickness:.007*r,curveSegments:8});h.rotateZ(c*.3),h.rotateX(.12),h.translate(c*.06*r,t-.02,.03),a.push(h)}const o=new xi(.13*r,.1*r,.085*r,s?2:3,.028*r);return o.rotateY(.2),o.translate(0,t+.04*r,.055*r),a.push(o),el(a)}function O_({x:i,z:e,w:t,h:n,d:s,baseY:r=0,rotation:a=0,paper:o,ribbon:c,bowScale:l=1,shadowTexture:h,low:u=!1}){const d=new Dt;d.position.set(i,r,e),d.rotation.y=a;const f=[],m=new xi(t,n,s,u?2:4,Math.min(.055,n*.12));m.translate(0,n*.5,0),f.push(m);const x=Math.max(.07,n*.17),p=new xi(t*1.045,x,s*1.045,u?2:3,Math.min(.035,x*.28));p.translate(0,n-x*.5+.004,0),f.push(p);const g=new We(el(f),o);d.add(g);const M=[],y=new xi(t*1.015,n*.135,s*1.015,u?1:2,.018);y.translate(0,n*.49,0),M.push(y);const _=new xi(t*.14,n*1.012,s*1.015,u?1:2,.016);_.translate(0,n*.5,0),M.push(_);const R=new xi(t*1.02,.014,s*.14,u?1:2,.006);R.translate(0,n+.01,0),M.push(R),M.push(F_(t,s,n,l,u));const w=new We(el(M),c);d.add(w);const v=new We(new Pt(t*2.05,s*2.05),new sn({map:h,transparent:!0,opacity:.46,depthWrite:!1}));return v.rotation.x=-Math.PI/2,v.position.y=.008,d.add(v),d.userData.size={w:t,h:n,d:s},d}function B_(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256*.5);n.addColorStop(0,"#ffffff"),n.addColorStop(.52,"#e8e8e8"),n.addColorStop(.82,"#5a5a5a"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new zt(e);return s.wrapS=un,s.wrapT=un,s}function z_(i,e,t){const n=new Pt(1,1,32,24),s=n.attributes.position;for(let r=0;r<s.count;r+=1){const a=s.getX(r),o=s.getY(r),c=Math.min(1,Math.hypot(a*2,o*2)),l=t*Math.pow(1-c*c,2);s.setZ(r,l)}return n.rotateX(-Math.PI/2),n.scale(i,1,e),n.computeVertexNormals(),n}function k_({sampleHeight:i=()=>0,low:e=!1}={}){const t=new Dt;t.name="winter-scenery";const n=Il(256),s=oi(128),r=[],a=B_(),o=new ot({color:"#d8e3df",roughness:.93,metalness:0,alphaMap:a,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),c=[{x:0,z:0,sx:2.25,sz:1.75,sy:.16},{x:-.55,z:.5,sx:1.45,sz:1.1,sy:.12},{x:.7,z:-.35,sx:1.5,sz:1.15,sy:.11}];for(const _ of c){const R=new We(z_(_.sx,_.sz,_.sy),o);R.position.set(_.x,i(_.x,_.z)+.005,_.z),R.name="tree-snow-mound",t.add(R)}const l={cranberry:new cn({map:Xr("#6e2230","#d6ad69",3,"dots"),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,sheen:.35,sheenColor:new xe("#b86a70"),bumpMap:null,bumpScale:.012}),cream:new cn({map:Xr("#cdbb9f","#b48b4f",7,"stripes"),roughness:.7,metalness:0,clearcoat:.03,sheen:.22,sheenColor:new xe("#efe3cd"),bumpScale:.014}),pine:new cn({map:Xr("#1d3c31","#c5a264",13,"snowflakes"),roughness:.6,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new xe("#6c9a7d"),bumpScale:.012}),plum:new cn({map:Xr("#432d3e","#c7a66a",19,"dots"),roughness:.58,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new xe("#9b7894"),bumpScale:.012})};for(const _ of Object.values(l))_.bumpMap=_.map;const h=new cn({color:"#c9a25c",roughness:.42,metalness:.26,clearcoat:.16,clearcoatRoughness:.3,sheen:.6,sheenColor:new xe("#ffe2a4")}),u=new cn({color:"#7c2638",roughness:.38,metalness:.08,clearcoat:.2,sheen:.9,sheenColor:new xe("#d98c9a")});for(const _ of[h,u])_.side=gt;const d=new cn({color:"#d9c7a9",roughness:.42,metalness:.06,clearcoat:.16,sheen:.75,sheenColor:new xe("#fff4de"),side:gt}),f=U_();for(const _ of[h,u,d])_.roughnessMap=f,_.bumpMap=f,_.bumpScale=.004;const m=new Dt;m.name="presents";const x=[{x:-3.72,z:1.35,w:1.06,h:.7,d:.88,rotation:.2,paper:l.cranberry,ribbon:h},{x:-3.58,z:1.36,w:.58,h:.42,d:.52,rotation:-.12,baseY:.7,paper:l.cream,ribbon:u},{x:-2.86,z:2.05,w:.62,h:.5,d:.58,rotation:-.38,paper:l.pine,ribbon:d},{x:-4.22,z:.78,w:.56,h:.46,d:.58,rotation:.48,paper:l.cream,ribbon:h},{x:3.08,z:1.6,w:1.18,h:.82,d:.96,rotation:-.14,paper:l.pine,ribbon:h},{x:4,z:.82,w:.66,h:.54,d:.62,rotation:.36,paper:l.cranberry,ribbon:d},{x:2.18,z:2.35,w:.76,h:.58,d:.68,rotation:.1,paper:l.cream,ribbon:u},{x:4.26,z:1.75,w:.48,h:.42,d:.48,rotation:-.24,paper:l.plum,ribbon:h}];for(const _ of x)m.add(O_({..._,baseY:i(_.x,_.z)+(_.baseY||0)-.012,shadowTexture:n,low:e}));Iu(m,{name:"v8-gift-merged"}),t.add(m);const p=new We(new Pt(9.4,9.4),new sn({map:n,transparent:!0,opacity:.42,depthWrite:!1}));p.name="tree-contact-shadow",p.rotation.x=-Math.PI/2,p.position.y=i(0,0)+.012,p.renderOrder=-1,t.add(p);const g=new Set,M=new Set,y=new Set([n,s,a]);return t.traverse(_=>{_.geometry&&g.add(_.geometry);const R=Array.isArray(_.material)?_.material:[_.material];for(const w of R)w&&(M.add(w),w.map&&y.add(w.map))}),{group:t,gifts:m,setViewport(_,R=1){const w=_<780&&R>_*1.2;m.scale.setScalar(w?.86:1.06),m.position.set(w?.1:0,0,w?.2:0),p.scale.setScalar(w?.86:1)},update(_,R){for(const w of r)w.sprite.position.x=w.baseX+Math.sin(R*.015+w.phase)*.9,w.sprite.position.z=w.baseZ+Math.cos(R*.012+w.phase)*.5,w.sprite.material.opacity=w.baseOpacity*(.8+.2*Math.sin(R*.05+w.phase))},dispose(){for(const _ of g)_.dispose();for(const _ of M)_.dispose();for(const _ of y)_.dispose()}}}function Du(){const i=new Pt(1,1,1,1);i.translate(0,.5,0);const e=i.clone();e.rotateY(Math.PI/2);const t=Vn([i,e],!1);return i.dispose(),e.dispose(),t}function Os({sampleHeight:i,texture:e,radius:t,count:n,minHeight:s,maxHeight:r,color:a,seed:o,jitter:c=3}){const l=Nt(o),h=new Xt(Du(),new sn({map:e,alphaTest:.26,transparent:!1,side:gt,depthWrite:!0,fog:!0,color:"#ffffff"}),n);h.name=`v5-photo-forest-${t}`;const u=new Tt,d=new xe;for(let f=0;f<n;f+=1){const m=Math.PI*2/n,x=f/n*Math.PI*2+l.range(-.52,.52)*m,p=Math.sin(x*3+o*.73)*2.6+Math.sin(x*7+o*1.9)*1,g=t+p+l.range(-c,c),M=Math.cos(x)*g,y=Math.sin(x)*g,_=l.next()<.035?.001:l.range(s,r),R=_*l.range(.56,.7);u.position.set(M,i(M,y)-.16,y),u.rotation.set(0,x+l.range(-.12,.12),0),u.scale.set(R*(l.next()<.34?-1:1),_,R),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.set(a).offsetHSL(l.range(-.012,.012),l.range(-.04,.04),l.range(-.035,.035)),h.setColorAt(f,d)}return h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}function bh({sampleHeight:i,texture:e,specs:t}){const n=new Xt(Du(),new sn({map:e,alphaTest:.28,transparent:!1,side:gt,depthWrite:!0,fog:!0,color:"#748b93"}),t.length);n.name="v5-photo-midground";const s=new Tt,r=new xe;return t.forEach((a,o)=>{const c=a.h*.66;s.position.set(a.x,i(a.x,a.z)-.08,a.z),s.rotation.set(0,a.seed*1.71%(Math.PI*2),0),s.scale.set(c,a.h,c),s.updateMatrix(),n.setMatrixAt(o,s.matrix),r.setHSL(.36,.04,.72+o%3*.032),n.setColorAt(o,r)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n}function jr({width:i=2048,height:e=512,treeCount:t=90,seed:n=1,color:s="#1b383b",snow:r="#9fb6b8",minHeight:a=.32,maxHeight:o=.8,blur:c=1.1}={}){const l=document.createElement("canvas");l.width=i,l.height=e;const h=l.getContext("2d"),u=Nt(n),d=(p,g,M,y)=>{h.fillStyle=s,h.fillRect(p-Math.max(1,y*.014),g-M*.86,Math.max(1,y*.028),M*.86);const _=24,R=u.range(0,6.28);for(let w=0;w<_;w+=1){const v=w/_,E=g-M*(.09+v*.88),F=Math.pow(1-v,.8),L=Math.max(1,y*.5*F*(.84+.2*Math.sin(v*19+R))),I=M*(.014+.012*Math.pow(1-v,2));for(const z of[-1,1])h.beginPath(),h.moveTo(p,E+M*.006),h.lineTo(p+z*L*.62,E-M*.005),h.lineTo(p+z*L,E+I),h.lineTo(p+z*L*.7,E+I*1.55),h.lineTo(p,E+M*.002),h.closePath(),h.fill(),h.strokeStyle=r,h.globalAlpha=.09+.1*Math.pow(1-v,1.4),h.lineWidth=Math.max(.7,M*.0018),h.beginPath(),h.moveTo(p+z*L*.34,E+I*.5),h.lineTo(p+z*L*.94,E+I*1.15),h.stroke(),h.globalAlpha=1}h.globalAlpha*=.75,h.beginPath(),h.moveTo(p-y*.13,g-M*.06),h.lineTo(p,g-M*.97),h.lineTo(p+y*.13,g-M*.06),h.closePath(),h.fill(),h.globalAlpha/=.75},f=(i-40)/t;for(let p=0;p<t;p+=1){const g=20+p*f+u.range(-f*.45,f*.45),M=e*u.range(a,o),y=e*u.range(.95,1.02),_=M*u.range(.1,.17);d(g,y,M,_),g<i*.14&&d(g+i,y,M,_),g>i*.86&&d(g-i,y,M,_)}let m=l;if(c>0){const p=document.createElement("canvas");p.width=i,p.height=e;const g=p.getContext("2d");g.filter=`blur(${c}px)`,g.drawImage(l,0,0),m=p}const x=new zt(m);return x.colorSpace=xt,x.wrapS=Ut,x.wrapT=un,x.anisotropy=4,x}function wh(){return new ot({color:"#dbe6e5",roughness:.9,metalness:0,envMapIntensity:.2})}function nt(i,e,t,n,s,r,a,o=0,c=0,l=0){const h=new We(new bi(i,e,t),n);return h.position.set(s,r,a),h.rotation.set(o,c,l),h}function G_(i,e){const t=new bi(7.2,.28,3.38,26,1,12),n=t.attributes.position;for(let l=0;l<n.count;l+=1){const h=n.getX(l),u=n.getY(l),d=n.getZ(l);if(u>0){const f=.015+Math.sin(h*1.7+d*2.3)*.035+Math.sin(h*4.6-d*3.1+1.7)*.022+Math.sin(d*9.4+h*.7)*.012;n.setY(l,.14+f)}Math.abs(h)>3.55&&n.setX(l,h+Math.sign(h)*Math.sin(d*3.1)*.025)}t.computeVertexNormals(),t.rotateX(i*.61),t.translate(0,4.3,i*1.25);const s=new We(t,e);s.name=`v5-roof-snow-${i}`;const r=new Dt;r.name=`v5-roof-snow-group-${i}`,r.add(s);const a=[];for(let l=0;l<15;l+=1){const u=-3.35+l/14*6.7+(l*17%5-2)*.035,d=.32+l*13%7*.03,f=new dn(1,7,5);f.scale(d*1.55,.085+l%3*.01,.21+l%4*.016),f.translate(u,3.42+l%3*.008,i*2.9),a.push(f)}for(let l=0;l<11;l+=1){const h=-3.2+l/10*6.4,u=new dn(1,7,5),d=.28+l*7%5*.025;u.scale(d*1.35,.11,.24),u.translate(h,4.8+l%2*.008,(l%3-1)*.045),a.push(u)}const o=Vn(a,!1);a.forEach(l=>l.dispose());const c=new We(o,e);return c.name=`v5-roof-snow-lumps-${i}`,r.add(c),r}function H_(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);for(let s=0;s<7;s+=1){const r=i*(.36+Math.random()*.28),a=i*(.36+Math.random()*.28),o=i*(.16+Math.random()*.22),c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(214,224,220,0.20)"),c.addColorStop(.55,"rgba(190,204,203,0.10)"),c.addColorStop(1,"rgba(180,195,195,0)"),t.fillStyle=c,t.fillRect(0,0,i,i)}const n=new zt(e);return n.colorSpace=xt,n.needsUpdate=!0,n}function V_(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=Nt(811),s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#8a6245"),s.addColorStop(.42,"#6b4a34"),s.addColorStop(1,"#4b3225"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<90;a+=1){const o=n.range(0,i),c=n.range(1,5),l=n.range(.02,.12);t.strokeStyle=n.next()>.5?`rgba(18,9,6,${l})`:`rgba(190,140,96,${l*.55})`,t.lineWidth=n.range(.5,2.2),t.beginPath();for(let h=-20;h<=i+20;h+=14){const u=o+Math.sin(h*.022+a)*c+Math.sin(h*.071+a*2.7)*c*.35;h<0?t.moveTo(h,u):t.lineTo(h,u)}t.stroke()}for(let a=0;a<7;a+=1){const o=n.range(40,i-40),c=n.range(40,i-40),l=n.range(4,11);t.strokeStyle="rgba(16,8,5,0.28)",t.lineWidth=1.4,t.beginPath(),t.ellipse(o,c,l,l*.48,n.range(-.3,.3),0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(16,8,5,0.16)",t.beginPath(),t.ellipse(o,c,l*1.7,l*.8,0,0,Math.PI*2),t.stroke()}const r=new zt(e);return r.colorSpace=xt,r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(3,1),r.anisotropy=4,r}function W_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8b8b8b",t.fillRect(0,0,i,i);const n=Nt(4921);for(let r=0;r<2600;r+=1){const a=n.range(0,i),o=n.range(0,i),c=n.range(.4,2.2),l=n.range(.3,1);t.fillStyle=`rgba(255,255,255,${.08+l*.18})`,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill(),t.fillStyle="rgba(0,0,0,0.07)",t.beginPath(),t.arc(a+c*.8,o+c*.6,c*.65,0,Math.PI*2),t.fill()}const s=new zt(e);return s.wrapS=Ut,s.wrapT=Ut,s.repeat.set(5,3),s}function X_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8b4a24"),n.addColorStop(.28,"#d98a42"),n.addColorStop(.62,"#ffd18a"),n.addColorStop(.84,"#ffb466"),n.addColorStop(1,"#7d3a22"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=t.createRadialGradient(i*.62,i*.61,2,i*.62,i*.61,i*.36);s.addColorStop(0,"rgba(255,252,226,0.98)"),s.addColorStop(.18,"rgba(255,230,168,0.7)"),s.addColorStop(.55,"rgba(255,180,94,0.18)"),s.addColorStop(1,"rgba(255,150,70,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);for(const c of[0,1]){const l=c===0?0:i,h=c===0?1:-1,u=t.createLinearGradient(l,0,l+h*i*.3,0);u.addColorStop(0,"rgba(55,20,22,0.94)"),u.addColorStop(.55,"rgba(91,33,31,0.82)"),u.addColorStop(.82,"rgba(126,53,40,0.55)"),u.addColorStop(1,"rgba(126,53,40,0)"),t.fillStyle=u,t.beginPath(),t.moveTo(l,0),t.lineTo(l+h*i*(.22+Math.sin(2.7)*.015),0);for(let d=0;d<=i;d+=16){const f=Math.sin(d*.06+c*1.4)*i*.012;t.lineTo(l+h*(i*.2+f),d)}t.lineTo(l,i),t.closePath(),t.fill();for(let d=0;d<4;d+=1){t.strokeStyle=`rgba(28,10,11,${.16+d*.03})`,t.lineWidth=i*.012,t.beginPath();const f=l+h*i*(.035+d*.045);t.moveTo(f,0);for(let m=0;m<=i;m+=18)t.lineTo(f+Math.sin(m*.05+d)*i*.008,m);t.stroke()}}t.fillStyle="rgba(68,29,18,0.55)",t.fillRect(i*.32,i*.74,i*.34,i*.035),t.fillStyle="rgba(64,27,18,0.72)",t.beginPath(),t.moveTo(i*.58,i*.52),t.lineTo(i*.7,i*.52),t.lineTo(i*.74,i*.7),t.lineTo(i*.54,i*.7),t.closePath(),t.fill(),t.fillRect(i*.63,i*.7,i*.025,i*.06);const r=t.createLinearGradient(0,i*.8,0,i);r.addColorStop(0,"rgba(38,14,10,0)"),r.addColorStop(1,"rgba(38,14,10,0.7)"),t.fillStyle=r,t.fillRect(0,i*.8,i,i*.2);const a=t.createLinearGradient(0,0,0,i*.2);a.addColorStop(0,"rgba(255,245,208,0.5)"),a.addColorStop(1,"rgba(255,245,208,0)"),t.fillStyle=a,t.fillRect(0,0,i,i*.2);const o=new zt(e);return o.colorSpace=xt,o.anisotropy=4,o}function q_({x:i,z:e,sampleHeight:t,mobile:n=!1}){const s=new Dt;s.name="v5-cabin";const r=t(i,e)-.01;s.position.set(i,r,e),s.rotation.y=.18;const a=new We(new ma(1,36),new sn({map:Il(256),color:"#020708",transparent:!0,opacity:.28,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.025,.15),a.scale.set(4.7,3.5,1),s.add(a);const o=V_(),c=new ot({color:"#bd906c",map:o,bumpMap:o,bumpScale:.018,roughness:.8,metalness:0,emissive:"#1d1109",emissiveIntensity:.26,envMapIntensity:.22}),l=new ot({color:"#6d4e3a",map:o,bumpMap:o,bumpScale:.016,roughness:.86}),h=new ot({color:"#6d6962",roughness:.94}),u=wh(),d=wh();d.color.set("#c8dada"),d.roughness=.74,d.envMapIntensity=.3,d.bumpMap=W_(),d.bumpScale=.035;const f=new ot({color:"#3c312c",roughness:.86,metalness:.04}),m=X_(),x=new ot({color:"#d9b08a",map:m,emissive:"#ffb15e",emissiveMap:m,emissiveIntensity:.62,roughness:.3,metalness:.02,toneMapped:!0});s.add(nt(6.4,.42,5.2,h,0,.21,0));const p=[];for(let U=0;U<14;U+=1){const G=.43+U*.202;for(const C of[-1,1]){const D=new Yt(.155,.155,6,9,1);D.rotateZ(Math.PI/2),D.translate(0,G,C*2.58),p.push(D)}for(const C of[-1,1]){const D=new Yt(.155,.155,5.1,9,1);D.rotateX(Math.PI/2),D.translate(C*2.98,G,0),p.push(D)}}const g=Vn(p,!1);p.forEach(U=>U.dispose()),s.add(new We(g,c));for(const U of[-1,1])for(const G of[-1,1])s.add(nt(.22,3.12,.22,l,U*3,1.92,G*2.6));for(const U of[-1,1])s.add(nt(.16,3.06,.18,l,U*3.04,1.9,2.63)),s.add(nt(.18,3.06,.16,l,U*3.04,1.9,-2.63));for(const U of[-1,1]){const G=[];for(let P=0;P<13;P+=1){const V=2.92+P*.165,X=5.92*(1-P/14.2),K=new Yt(.086,.086,X,8,1);K.rotateZ(Math.PI/2),K.translate(0,V,U*2.55),G.push(K)}const C=Vn(G,!1);G.forEach(P=>P.dispose());const D=new We(C,c);D.name=`v8-gable-logs-${U}`,s.add(D)}for(const U of[-1,1]){const G=U*1,C=3.96;s.add(nt(.44,.36,.1,l,G,C,U*2.72));const D=nt(.32,.26,.06,x,G,C,U*2.78);s.add(D),s.add(nt(.04,.26,.08,l,G,C,U*2.81)),s.add(nt(.32,.04,.08,l,G,C,U*2.81)),s.add(nt(.38,.04,.07,l,G,C+.2,U*2.82)),s.add(nt(.38,.04,.07,l,G,C-.2,U*2.82)),s.add(nt(.04,.4,.07,l,G-.19,C,U*2.82)),s.add(nt(.04,.4,.07,l,G+.19,C,U*2.82))}for(const U of[-1,1]){const G=nt(7.1,.22,3.4,f,0,4.12,U*1.24,U*.61,0,0);s.add(G),s.add(G_(U,d))}const M=new We(new Yt(.15,.19,7.55,9),d);M.rotation.z=Math.PI/2,M.position.set(0,4.8,0),s.add(M);for(const U of[-1,1]){const G=new We(new Yt(.14,.19,7.15,8),d);G.rotation.z=Math.PI/2,G.position.set(0,3.38,U*2.87),s.add(G)}const y=[];for(const U of[-1,1])for(let G=0;G<14;G+=1){const C=.12+G*7%5*.055,D=new ir(.026+G%3*.008,C,5,1);D.rotateX(Math.PI),D.translate(-3.3+G*.5,3.24-C*.5,U*2.88),y.push(D)}const _=Vn(y,!1);y.forEach(U=>U.dispose()),s.add(new We(_,new ot({color:"#bed8df",roughness:.22,metalness:.04,transparent:!0,opacity:.82,emissive:"#1d3941",emissiveIntensity:.35})));const R=new ot({color:"#7d5338",map:o,bumpMap:o,bumpScale:.02,roughness:.84});s.add(nt(1.02,1.9,.16,R,0,1.4,2.7)),s.add(nt(.07,2.02,.2,l,-.56,1.4,2.72)),s.add(nt(.07,2.02,.2,l,.56,1.4,2.72)),s.add(nt(1.22,.09,.2,l,0,2.43,2.72)),s.add(nt(.1,.1,.1,new ot({color:"#c9a45c",metalness:1,roughness:.3}),.38,1.35,2.8));for(const U of[-.31,0,.31])s.add(nt(.018,1.72,.035,l,U,1.4,2.79));s.add(nt(2,.14,1.25,f,0,2.86,3.15,.08,0,0)),s.add(nt(2.12,.11,1.35,u,0,2.96,3.16,.08,0,0));const w=new We(new Yt(.09,.13,2.14,9),u);w.rotation.z=Math.PI/2,w.position.set(0,2.93,3.79),s.add(w);for(const U of[-.82,.82])s.add(nt(.11,1.45,.11,l,U,2.18,3.58)),s.add(nt(.2,.12,.2,h,U,1.47,3.58));s.add(nt(1.5,.12,.65,l,0,.48,3.05)),s.add(nt(1.75,.12,.72,u,0,.56,3.12));const v=new We(new Pt(3.6,7.2,12,24),new ot({color:"#c9d7d8",roughness:.92,metalness:0,transparent:!0,opacity:.48,depthWrite:!1}));v.rotation.x=-Math.PI/2,v.position.set(.4,.035,5.4),v.name="v8-cabin-snow-path",s.add(v);const E=new ot({color:"#1f4a2f",roughness:.86,metalness:0}),F=new We(new sr(.24,.05,7,22),E);F.position.set(0,1.78,2.83),s.add(F);const L=new ot({color:"#9d2f34",roughness:.55,metalness:.05});for(let U=0;U<5;U+=1){const G=U*1.26+.3,C=new We(new dn(.032,6,5),L);C.position.set(Math.cos(G)*.24,1.78+Math.sin(G)*.24,2.87),s.add(C)}s.add(nt(.16,.05,.05,L,0,2.05,2.87,0,0,.35));for(const U of[-1.75,1.75]){const G=new ri(new Gn({map:oi(128),color:"#ffad61",transparent:!0,opacity:.24,depthWrite:!1,blending:At}));G.position.set(U,1.76,2.9),G.scale.set(2.1,1.5,1),s.add(G)}for(const U of[-1.75,1.75]){s.add(nt(1.15,1.05,.12,l,U,1.75,2.68));const G=nt(.92,.82,.06,x,U,1.75,2.75);s.add(G),s.add(nt(.06,.82,.08,l,U,1.75,2.79)),s.add(nt(.92,.06,.08,l,U,1.75,2.79)),s.add(nt(1.3,.13,.3,u,U,1.19,2.76)),s.add(nt(1.06,.06,.18,l,U,2.29,2.78)),s.add(nt(1.06,.05,.16,l,U,1.25,2.78)),s.add(nt(.09,.92,.18,l,U-.49,1.75,2.78)),s.add(nt(.09,.92,.18,l,U+.49,1.75,2.78))}s.add(nt(.62,2.2,.62,h,-1.72,4.85,-1.55)),s.add(nt(.78,.16,.78,u,-1.72,5.98,-1.55));const I=H_(128),z=new Gn({map:I,color:"#c4d1ce",transparent:!0,opacity:.055,depthWrite:!1,blending:Mi}),Z=[];for(let U=0;U<4;U+=1){const G=new ri(z.clone());G.position.set(-1.72,6.05,-1.55),G.scale.set(.8,.9,1),G.userData.phase=U*.23,G.userData.drift=(U-1.5)*.06,s.add(G),Z.push(G)}const N=new ri(new Gn({map:oi(128),color:"#ff9c4c",transparent:!0,opacity:.06,depthWrite:!1,blending:At}));if(N.position.set(0,2,3.15),N.scale.set(1.7,1.4,1),s.add(N),s.userData.glow=N,s.userData.warmMat=x,s.userData.smoke=Z,!n){const U=new hn("#ffd0a2",3.4,11,1.95);U.name="v8-cabin-fill",U.position.set(1.2,3.25,6.1),s.add(U)}return Iu(s,{name:"v8-cabin-merged"}),{group:s,dispose(){s.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&(U.material.map&&U.material.map.dispose(),U.material.dispose())})}}}function ro({x:i,z:e,scale:t=1,sampleHeight:n}){const s=new Dt;s.name="v5-lantern";const r=n(i,e);s.position.set(i,r,e);const a=new ot({color:"#2b241f",roughness:.52,metalness:.55}),o=new ot({color:"#ffd09a",emissive:"#ff9c45",emissiveIntensity:.34,roughness:.34,metalness:0,toneMapped:!0}),c=new We(new Yt(.045*t,.075*t,2.4*t,8),a);c.position.y=1.2*t,s.add(c),s.add(nt(.5*t,.1*t,.5*t,a,0,2.36*t,0));const l=nt(.36*t,.5*t,.36*t,o,0,2.58*t,0);s.add(l);for(const d of[-1,1])for(const f of[-1,1])s.add(nt(.035*t,.54*t,.035*t,a,d*.165*t,2.58*t,f*.165*t));s.add(nt(.37*t,.035*t,.37*t,a,0,2.58*t,0)),s.add(nt(.5*t,.08*t,.5*t,a,0,2.86*t,0));const h=new We(new ir(.34*t,.22*t,4),a);h.position.y=2.98*t,h.rotation.y=Math.PI/4,s.add(h);const u=new ri(new Gn({map:oi(128),color:"#ffb768",transparent:!0,opacity:.08,depthWrite:!1,blending:At}));return u.position.y=2.58*t,u.scale.set(1.55*t,1.55*t,1),s.add(u),s.userData.glow=u,s}function Y_({mobile:i=!1}={}){const e=new Dt;e.name="v8-forest-backdrop";const t=[{radius:80,height:31,y:4.2,repeat:3,color:"#263943",opacity:.95,seed:101,blur:1.6,trees:120},{radius:59,height:24,y:.6,repeat:5,color:"#314750",opacity:.9,seed:211,blur:1.1,trees:150}],n=[],s=[];for(const r of t){const a=jr({width:i?2048:4096,height:i?512:1024,treeCount:i?Math.round(r.trees*.62):r.trees,seed:r.seed,color:r.color,snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:i?Math.max(.7,r.blur-.4):r.blur});a.repeat.set(r.repeat,1);const o=new Yt(r.radius,r.radius,r.height,96,1,!0),c=new sn({map:a,color:"#ffffff",alphaTest:.16,transparent:!1,side:Kt,depthWrite:!0,fog:!0,toneMapped:!0}),l=new We(o,c);l.position.y=r.y,l.rotation.y=r.seed*.1,l.name=`v8-forest-backdrop-${r.radius}`,l.frustumCulled=!1,e.add(l),n.push(c),s.push(o)}return{group:e,dispose(){for(const r of n)r.map?.dispose(),r.dispose();for(const r of s)r.dispose()}}}function $_({sampleHeight:i=()=>0,mobile:e=!1,assets:t=null}={}){const n=new Dt;n.name="v5-environment";const s=Y_({mobile:e});n.add(s.group);const r=jr({width:512,height:256,treeCount:40,seed:87,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),a=jr({width:512,height:256,treeCount:44,seed:88,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),o=jr({width:512,height:256,treeCount:36,seed:89,color:"#314750",snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:1}),c={full:r,a,b:o},l={full:{name:"fir-full-photo",status:"fallback",fallback:!0},a:{name:"fir-alt-a",status:"fallback",fallback:!0},b:{name:"fir-alt-b",status:"fallback",fallback:!0}},h={full:[],a:[],b:[]},u=[{slot:"full",name:"fir-full-photo",url:new URL(""+new URL("fir-full-photo-BhxaaM87.png",import.meta.url).href,import.meta.url).href,fallback:r},{slot:"a",name:"fir-alt-a",url:new URL(""+new URL("fir-alt-a-8jfooXSf.png",import.meta.url).href,import.meta.url).href,fallback:a},{slot:"b",name:"fir-alt-b",url:new URL(""+new URL("fir-alt-b-CvEr_s4x.png",import.meta.url).href,import.meta.url).href,fallback:o}],d=(w,v)=>{c[w]=v;for(const E of h[w])E.material&&(E.material.map=v,E.material.needsUpdate=!0)},f=u.map(w=>t?.loadTexture?t.loadTexture(w.name,w.url,{fallback:w.fallback,anisotropy:8,timeout:e?9e3:7500,retries:1}).then(v=>(d(w.slot,v||w.fallback),l[w.slot]={name:w.name,status:v&&v!==w.fallback?"ready":"fallback",fallback:v===w.fallback,width:v?.image?.width||0,height:v?.image?.height||0},v||w.fallback)):Promise.resolve(w.fallback)),m=(w,v)=>(h[w].push(v),n.add(v),c[w]&&v.material.map!==c[w]&&(v.material.map=c[w],v.material.needsUpdate=!0),v),x=Promise.all(f).then(()=>!0);m("a",Os({sampleHeight:i,texture:a,radius:31,count:24,minHeight:7.6,maxHeight:12.6,color:"#667f89",seed:27,jitter:4.5})),m("a",Os({sampleHeight:i,texture:a,radius:46,count:68,minHeight:9.2,maxHeight:15.5,color:"#69828c",seed:41})),m("b",Os({sampleHeight:i,texture:o,radius:47,count:68,minHeight:9.6,maxHeight:15.8,color:"#69828c",seed:47,jitter:3.4})),m("full",Os({sampleHeight:i,texture:r,radius:58,count:100,minHeight:13,maxHeight:21,color:"#4f6670",seed:63,jitter:4})),m("a",Os({sampleHeight:i,texture:a,radius:58.5,count:64,minHeight:13.4,maxHeight:20.2,color:"#526a73",seed:71,jitter:4.2}));const p=[{x:-19,z:-22,h:12.8,seed:11},{x:-24.5,z:-30,h:15.2,seed:12},{x:-33,z:-23,h:16.8,seed:13},{x:17,z:-27,h:14.2,seed:14},{x:27,z:-19,h:15.6,seed:15},{x:10.5,z:-36,h:13,seed:16},{x:33,z:-35,h:18,seed:17},{x:-25,z:-8,h:9.6,seed:18},{x:20,z:-6,h:8.8,seed:19}];m("a",bh({sampleHeight:i,texture:a,specs:p.slice(0,5)})),m("b",bh({sampleHeight:i,texture:o,specs:p.slice(5)}));const g=q_({x:-12.4,z:-18.2,sampleHeight:i,mobile:e});g.group.scale.setScalar(.94),n.add(g.group);const M=[ro({x:-6.4,z:-5.8,scale:.78,sampleHeight:i}),ro({x:-9.2,z:-10.2,scale:.86,sampleHeight:i}),ro({x:-11.4,z:-14.2,scale:.92,sampleHeight:i})];for(const w of M)n.add(w);const y=new hn("#ffae67",12,18,1.8);if(y.position.set(-10.9,3.1,-13.9),n.add(y),!e){const w=new hn("#ffc07b",6,10,1.8);w.position.set(-8.2,1.8,-9),n.add(w)}const _=new We(new ma(4.4,40),new sn({map:oi(256),color:"#ff9d55",transparent:!0,opacity:.09,depthWrite:!1,blending:At}));_.rotation.x=-Math.PI/2,_.position.set(-9.6,i(-9.6,-11.5)+.025,-11.5),_.scale.set(1.5,1,1),n.add(_);const R=[];return{group:n,cabin:g,forestReady:x,getForestStatus(){return{...l}},getForestState(){const w=[];return n.traverse(v=>{if(!v.isMesh||!/forest|midground/.test(v.name))return;const E=v.material,F=v.name.includes("midground")?"a":h.full.includes(v)?"full":h.b.includes(v)?"b":"a";w.push({name:v.name,slot:F,visible:v.visible,instances:v.count??1,textureStatus:l[F]?.status||"unknown",textureFallback:!!l[F]?.fallback,texture:E?.map?.image?{complete:E.map.image.complete??(E.map.isCanvasTexture?!0:null),width:E.map.image.width||0,height:E.map.image.height||0}:null,materialVisible:E?.visible!==!1})}),w},update(w,v){const E=g.group.userData.glow;E&&(E.material.opacity=.06+Math.sin(w*1.3)*.006);const F=g.group.userData.smoke||[];for(let L=0;L<F.length;L+=1){const I=F[L],z=(w*.045+I.userData.phase)%1;I.position.set(-1.72+I.userData.drift*z+Math.sin(w*.22+L)*.08*z,6.05+z*2.1,-1.55+z*.18);const Z=.55+z*1.15;I.scale.set(Z,Z*1.1,1),I.material.opacity=.055*(1-z)*Math.min(1,z*4)}for(let L=0;L<M.length;L+=1){const I=M[L].userData.glow;I&&(I.material.opacity=.14+Math.sin(w*(.8+L*.15)+L*2.1)*.02)}y.intensity=11.2+Math.sin(w*.7)*.35,v&&(_.material.opacity=.13+Math.sin(w*.5)*.01)},dispose(){g.dispose(),s.dispose();for(const w of M)w.traverse(v=>{v.geometry&&v.geometry.dispose(),v.material&&(v.material.map&&v.material.map.dispose(),v.material.dispose())});for(const w of new Set(Object.values(c)))w?.dispose?.();for(const w of n.children)w.isMesh&&(w.geometry?.dispose(),w.material?.dispose());for(const w of R)w.dispose?.()}}}const ei={chargeEnd:.62,burstAt:.55,cascadeStart:1.32,cascadeLength:1.82,revealDelay:2.15,eggPanelAt:4.05,done:5.8,closeLength:1.15};function Z_({ribbon:i,star:e,tree:t,decor:n,magic:s,cameraRig:r,ui:a,chime:o,audio:c=null,reducedMotion:l=!1}){const h=Mt.baseY+Mt.height+.52,u=.55,d=i.revealTiming??{},f={...ei,revealDelay:ei.revealDelay,eggPanelAt:Math.max(ei.eggPanelAt,ei.revealDelay+(d.panelAt??0)),done:Math.max(ei.done,ei.revealDelay+(d.done??0)+.35)},m={act:"sealed",clock:0,cascade:0,waveStrength:0},x={burst:!1,flow:!1,reveal:!1,finale:!1};let p=r.baseRadius,g=r.basePhi;function M(){p=r.baseRadius,g=r.basePhi}function y(){x.burst=!1,x.flow=!1,x.reveal=!1,x.finale=!1}function _(){return m.act!=="sealed"?!1:(M(),m.act="igniting",m.clock=0,m.cascade=0,m.waveStrength=0,y(),e.setCharge(.001),e.flash(1.35),o?.star?.(),c?.setScene("igniting",{fade:2.6}),s?.trigger(),i.setRevealed(!0,{delay:f.revealDelay}),r.radiusGoal=Math.min(19.5,p*1.07),r.phiGoal=Be(g+.015,1.13,1.62),a.setHint("星光正在醒来 · 让金色光流经过树冠"),!0)}function R(){return m.act==="sealed"||m.act==="closing"?!1:(m.act="closing",m.clock=0,c?.setScene("closing",{fade:2.2}),i.setRevealed(!1),s?.stop(),e.setCharge(0),a.closeEgg(),a.setHint("拖动旋转 · 轻触照片 · 再次点亮树顶的星"),M(),r.radiusGoal=p,r.phiGoal=g,!0)}function w(){m.act="sealed",m.clock=0,m.cascade=0,m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0),e.setCharge(0),e.setEgg(0),c?.setScene("sealed",{fade:1.8})}function v(E,F,L){if(s?.update(E,F,L),m.act==="sealed"){t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0);return}m.clock+=E;const I=m.clock;if(m.act==="igniting"||m.act==="revealing"){const z=Be(I/ei.chargeEnd,0,1);e.setCharge(I<ei.chargeEnd?z:0),!x.burst&&I>=ei.burstAt&&(x.burst=!0,o?.magicBurst?.());const Z=Be((I-f.cascadeStart)/f.cascadeLength,0,1);if(m.cascade=Z,I>=f.cascadeStart&&Z<1){x.flow||(x.flow=!0,o?.magicFlow?.());const N=wn(h,u,Z),U=Math.sin(Math.PI*Z)*1.35;m.waveStrength=U,t.setWave(N,U),n.setWave(N,U*.92)}else Z>=1&&(m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0));t.setWarm(zn(Be((I-.8)/3.2,0,1))),!x.reveal&&I>=f.revealDelay&&(x.reveal=!0,o?.photoReveal?.()),I>=f.eggPanelAt&&m.act==="igniting"&&(m.act="revealing",c?.setScene("open",{fade:.9}),l||a.openEgg(pt.star),a.setHint("光流经过的地方 · 回忆正在一张一张亮起")),I>=f.done&&(m.act="open",m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(1),e.setCharge(0),e.setEgg(1),x.finale||(x.finale=!0,o?.finale?.()),c?.setScene("open",{fade:.9}),a.setHint("轻触照片 · 再次点亮树顶的星收起回忆"));return}if(m.act==="open"){t.setWarm(1),e.setEgg(1);return}if(m.act==="closing"){const z=Be(I/f.closeLength,0,1);t.setWarm(1-z),n.setWave(-20,0),t.setWave(-20,0),e.setEgg(1-z),e.setCharge(0),z>=1&&w()}}return{get act(){return m.act},get clock(){return m.clock},get cascade(){return m.cascade},get waveStrength(){return m.waveStrength},get open(){return m.act==="open"||m.act==="revealing"},get busy(){return m.act==="igniting"||m.act==="closing"},trigger:_,close:R,update:v,forceClosed:w,timeline:f,magic:s}}const J_=`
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
`,K_=`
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
`,Q_=`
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
`,j_=`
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
`,Eh=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Th=`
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
`,eM=`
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
`,tM=`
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
`,nM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,iM=`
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
`;function sM(i,e){const t=Number(i)||2,n=t>=3,s=t===2,r=n?.48:s?.72:1;return{level:t,low:n,chargeCount:Math.round((e?90:150)*r),burstCount:Math.round((e?170:300)*r),trailCount:Math.round((e?100:180)*r),flowCount:Math.round((e?130:260)*r),ribbonCount:n?2:3,ribbonSegments:n?64:s?96:132,ribbonRadial:n?4:6,rings:n?2:4,rays:n?4:7,afterglow:Math.round((e?60:110)*r)}}function rM(i,{topY:e,height:t}){const n=[];for(let r=0;r<=46;r+=1){const a=r/46,o=1-a,c=e-a*(t+.08),l=Rt(o)*1.08+.72+.08*Math.sin(a*Math.PI*5+i),h=i+a*Math.PI*4.55;n.push(new T(Math.cos(h)*l,c,Math.sin(h)*l))}return new Ks(n,!1,"centripetal",.5)}function aM({topY:i,baseY:e,height:t,quality:n=2,touch:s=!1}={}){const r=sM(n,s),a=new Dt;a.name="magic-flow-v7",a.visible=!1;const o=Nt(71211),c=oi(128),l=Pu(256),h=new ft,u=new Float32Array(r.chargeCount*3),d=new Float32Array(r.chargeCount),f=new Float32Array(r.chargeCount);for(let J=0;J<r.chargeCount;J+=1){const pe=o.range(0,Math.PI*2),$=o.range(.55,2.8),me=o.range(.2,2.8);u[J*3]=Math.cos(pe)*$,u[J*3+1]=i-.4+me,u[J*3+2]=Math.sin(pe)*$,d[J]=o.range(.045,.13),f[J]=o.next()}h.setAttribute("position",new tt(u,3)),h.setAttribute("aStart",new tt(u,3)),h.setAttribute("aSize",new tt(d,1)),h.setAttribute("aSeed",new tt(f,1));const m=new wt({uniforms:{uCharge:{value:0},uOpacity:{value:0},uScale:{value:900},uTopY:{value:i}},vertexShader:J_,fragmentShader:K_,transparent:!0,depthWrite:!1,blending:At}),x=new In(h,m);x.frustumCulled=!1,a.add(x);const p=new ft,g=new Float32Array(r.burstCount*3),M=new Float32Array(r.burstCount*3),y=new Float32Array(r.burstCount),_=new Float32Array(r.burstCount),R=new Float32Array(r.burstCount),w=new Float32Array(r.burstCount);for(let J=0;J<r.burstCount;J+=1){const pe=o.range(0,Math.PI*2),$=o.range(-.55,1),me=Math.hypot(1,$);M[J*3]=Math.cos(pe)*(1-Math.abs($)*.36)/me,M[J*3+1]=($*.8+.18)/me,M[J*3+2]=Math.sin(pe)*(1-Math.abs($)*.36)/me,y[J]=o.range(.38,1.5),_[J]=o.next()*.2,R[J]=o.range(.045,.12),w[J]=o.next()}p.setAttribute("position",new tt(g,3)),p.setAttribute("aDir",new tt(M,3)),p.setAttribute("aSpeed",new tt(y,1)),p.setAttribute("aDelay",new tt(_,1)),p.setAttribute("aSize",new tt(R,1)),p.setAttribute("aSeed",new tt(w,1));const v=new wt({uniforms:{uProgress:{value:0},uScale:{value:900},uOrigin:{value:new T(0,i,0)}},vertexShader:Q_,fragmentShader:j_,transparent:!0,depthWrite:!1,blending:At}),E=new In(p,v);E.frustumCulled=!1,a.add(E);const F=[];for(let J=0;J<r.rays;J+=1){const pe=new Gn({map:l,color:J%3===0?"#ffe4af":"#ffc979",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:At}),$=new ri(pe);$.position.set(0,i,0),$.scale.setScalar(4.2),a.add($),F.push({sprite:$,material:pe,angle:J/r.rays*Math.PI*2+o.range(-.2,.2),speed:o.range(.7,1.25),size:o.range(2.8,5.4)})}const L=new Pt(1,1),I=[];for(let J=0;J<r.rings;J+=1){const pe=new wt({uniforms:{uOpacity:{value:0},uColor:{value:new xe(J%2===0?"#ffd38c":"#fff0cd")}},vertexShader:nM,fragmentShader:iM,transparent:!0,depthWrite:!1,depthTest:!1,side:gt,blending:At}),$=new We(L,pe);J%2===0?$.rotation.x=-Math.PI/2:$.rotation.set(0,0,J/r.rings*Math.PI+.2),$.position.y=i-.15-J*.36,$.visible=!1,$.renderOrder=5,a.add($),I.push({mesh:$,material:pe,delay:J*.11,span:J<2?1:1.35})}const z=[],Z=[],N=[],U=[],G=[],C=Math.max(1,Math.round(r.flowCount/r.ribbonCount));for(let J=0;J<r.ribbonCount;J+=1){const pe=rM(J*(Math.PI*2/r.ribbonCount)+.36,{topY:i,height:t}),$=new ms(pe,r.ribbonSegments,(r.low?.058:.075)+J%2*.011,r.ribbonRadial,!1),me=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Eh,fragmentShader:Th,transparent:!0,depthWrite:!1,blending:Mi,side:gt}),Re=new We($,me);if(Re.renderOrder=3,a.add(Re),z.push({mesh:Re,material:me,curve:pe,offset:J*.16}),!r.low&&r.level===0){const ze=new ms(pe,Math.max(28,Math.round(r.ribbonSegments*.6)),.12,4,!1),Ie=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Eh,fragmentShader:Th,transparent:!0,depthWrite:!1,blending:At,side:gt}),Ge=new We(ze,Ie);Ge.renderOrder=2,a.add(Ge),Z.push({mesh:Ge,material:Ie,offset:J*.16})}for(let ze=0;ze<C;ze+=1){const Ie=(ze+o.range(.15,.85))/C,Ge=pe.getPointAt(Be(Ie,0,1));N.push(Ge.x+o.range(-.12,.12),Ge.y,Ge.z+o.range(-.12,.12)),U.push(Ie),G.push(o.next())}}const D=new ft,P=new Float32Array(N),V=new Float32Array(U),X=new Float32Array(G),K=new Float32Array(U.length);for(let J=0;J<K.length;J+=1)K[J]=o.range(.035,.095);D.setAttribute("position",new tt(P,3)),D.setAttribute("aT",new tt(V,1)),D.setAttribute("aSeed",new tt(X,1)),D.setAttribute("aSize",new tt(K,1));const ae=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uScale:{value:900},uOpacity:{value:0}},vertexShader:eM,fragmentShader:tM,transparent:!0,depthWrite:!1,blending:At}),q=new In(D,ae);q.frustumCulled=!1,a.add(q);const he=new ft,le=new Float32Array(r.afterglow*3),ve=new Float32Array(r.afterglow),ge=new Float32Array(r.afterglow);for(let J=0;J<r.afterglow;J+=1){const pe=o.next(),$=o.range(0,Math.PI*2),me=Rt(pe)+o.range(.2,1.3);le[J*3]=Math.cos($)*me,le[J*3+1]=e+pe*t+o.range(-.2,.3),le[J*3+2]=Math.sin($)*me,ve[J]=o.next(),ge[J]=o.range(.03,.075)}he.setAttribute("position",new tt(le,3)),he.setAttribute("aSeed",new tt(ve,1)),he.setAttribute("aSize",new tt(ge,1));const _e=new wt({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:900}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:At}),Oe=new In(he,_e);Oe.frustumCulled=!1,a.add(Oe);const Te=new hn("#ffc77a",0,9.5,2);Te.position.set(0,i-.25,1.1),a.add(Te);let Pe=!1,Ae=0;const ie=6.9,fe={charge:0,burst:0,flow:0,afterglow:0};return{group:a,duration:ie,preset:r,get active(){return Pe},get clock(){return Ae},trigger(){Pe=!0,Ae=0,a.visible=!0,m.uniforms.uCharge.value=0,m.uniforms.uOpacity.value=0,v.uniforms.uProgress.value=0,ae.uniforms.uProgress.value=0,ae.uniforms.uOpacity.value=0,I.forEach(J=>{J.mesh.visible=!0,J.mesh.scale.setScalar(.2)}),F.forEach(J=>{J.sprite.visible=!0,J.material.opacity=0}),Te.intensity=0},stop(){Pe=!1,Ae=0,a.visible=!1,I.forEach(J=>{J.mesh.visible=!1}),F.forEach(J=>{J.sprite.visible=!1})},update(J,pe,$){if(!Pe)return;Ae+=J;const me=Be(Ae/.62,0,1),Re=1-Be((Ae-.54)/.22,0,1),ze=Be((Ae-.55)/1.12,0,1),Ie=Be((Ae-1.28)/2.08,0,1),Ge=Be((Ae-4.7)/1.4,0,1);fe.charge=me,fe.burst=ze,fe.flow=Ie,fe.afterglow=Ge,m.uniforms.uCharge.value=me,m.uniforms.uOpacity.value=Re*.8*(r.low?.8:1),m.uniforms.uScale.value=$,v.uniforms.uProgress.value=ze,v.uniforms.uScale.value=$,Te.intensity=ze>0?(1-Math.min(1,Math.max(0,(Ae-.55-.9)/.8)))*(r.low?3.4:7.2):0,F.forEach((Xe,qe)=>{const je=Be((Ae-.56-qe*.025)/.75,0,1),Me=1-Be((Ae-1)/.7,0,1);Xe.material.opacity=je*Me*(r.low?.22:.35),Xe.material.rotation=Xe.angle+je*.6,Xe.sprite.scale.setScalar(Xe.size*(.48+je*1.25))}),I.forEach((Xe,qe)=>{const je=Be((Ae-.58-Xe.delay)/Xe.span,0,1);Xe.material.uniforms.uOpacity.value=je>0&&je<1?Math.sin(Math.PI*je)*(r.low?.12:.16):0;const Me=.2+je*(r.low?.9:1);Xe.mesh.scale.setScalar(Me),je>=1&&(Xe.mesh.visible=!1)});const H=oM((Ae-1.22)/.4)*(1-Be((Ae-4.55)/1.55,0,1));z.forEach(Xe=>{const qe=Be(Ie-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=qe,Xe.material.uniforms.uTime.value=pe,Xe.material.uniforms.uOpacity.value=H*(r.low?.55:.58),Xe.mesh.visible=qe>.001&&H>.01}),Z.forEach(Xe=>{const qe=Be(Ie-Xe.offset,0,1);Xe.material.uniforms.uProgress.value=qe,Xe.material.uniforms.uTime.value=pe,Xe.material.uniforms.uOpacity.value=H*.05,Xe.mesh.visible=qe>.001&&H>.01}),ae.uniforms.uProgress.value=Ie,ae.uniforms.uTime.value=pe,ae.uniforms.uScale.value=$,ae.uniforms.uOpacity.value=H*(r.low?.7:1),_e.uniforms.uTime.value=pe,_e.uniforms.uScale.value=$,_e.uniforms.uOpacity.value=Ge*(.28+.28*Math.sin(pe*.5)),Oe.visible=Ge>.01,Ae>ie&&(Pe=!1,a.visible=!1,I.forEach(Xe=>{Xe.mesh.visible=!1}),F.forEach(Xe=>{Xe.sprite.visible=!1}))},debug(){return{active:Pe,clock:Number(Ae.toFixed(2)),...fe,ribbons:z.length,burst:r.burstCount,charge:r.chargeCount,quality:r.level}},dispose(){h.dispose(),m.dispose(),p.dispose(),v.dispose(),L.dispose(),I.forEach(J=>J.material.dispose()),F.forEach(J=>J.material.dispose()),z.forEach(J=>{J.mesh.geometry.dispose(),J.material.dispose()}),Z.forEach(J=>{J.mesh.geometry.dispose(),J.material.dispose()}),D.dispose(),ae.dispose(),he.dispose(),_e.dispose(),c.dispose(),l.dispose()}}}function oM(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}class Ah{constructor(){this.el={loading:document.getElementById("loading"),loadingBar:document.getElementById("loading-bar"),loadingTrack:document.querySelector(".loading-track"),loadingDetail:document.getElementById("loading-detail"),masthead:document.getElementById("masthead"),eyebrow:document.getElementById("masthead-eyebrow"),title:document.getElementById("masthead-title"),lede:document.getElementById("masthead-lede"),hint:document.getElementById("hint"),caption:document.getElementById("caption"),capIndex:document.getElementById("cap-index"),capTitle:document.getElementById("cap-title"),capDate:document.getElementById("cap-date"),capNote:document.getElementById("cap-note"),capClose:document.getElementById("cap-close"),egg:document.getElementById("egg"),eggClose:document.getElementById("egg-close"),eggLines:Array.from(document.querySelectorAll(".egg-line")),eggSign:document.querySelector(".egg-sign"),letterOpen:document.getElementById("letter-open"),sound:document.getElementById("sound"),soundLabel:document.querySelector(".sound-label"),soundCue:document.getElementById("sound-cue"),volume:document.getElementById("volume"),toast:document.getElementById("toast"),fallback:document.getElementById("fallback"),starKey:document.getElementById("star-key"),a11y:document.getElementById("a11y-photos"),foot:document.getElementById("foot"),footMark:document.getElementById("foot-mark")},this.toastTimer=0,this.abort=new AbortController,this.lastFocus=null,this.el.caption.inert=!0,this.el.egg.inert=!0,this.applyContent(pt)}applyContent(e){document.title=`${e.title} · Evergreen Nocturne`,this.el.eyebrow.textContent=e.eyebrow,this.el.title.textContent=e.title,this.el.lede.textContent=e.subtitle,this.el.footMark.textContent=e.footer,this.el.letterOpen.textContent=e.letter?.hint||"还有一封信",this.el.letterOpen.hidden=!e.letter?.enabled,this.el.hint.textContent=e.star?.hint||"点亮树顶的星"}bind({onClosePhoto:e,onCloseEgg:t,onToggleSound:n,onVolume:s,onStarKey:r,onOpenLetter:a}){const o=this.abort.signal;this.el.capClose.addEventListener("click",()=>e?.(),{signal:o}),this.el.eggClose.addEventListener("click",()=>t?.(),{signal:o}),this.el.sound.addEventListener("click",()=>n?.(),{signal:o}),this.el.soundCue.addEventListener("click",()=>n?.(),{signal:o}),this.el.volume.addEventListener("input",c=>s?.(Number(c.target.value)),{signal:o}),this.el.starKey.addEventListener("click",()=>r?.(),{signal:o}),this.el.letterOpen.addEventListener("click",()=>a?.(),{signal:o})}setLoading(e){const t=Math.round(e*100);this.el.loadingBar.style.width=`${t}%`,this.el.loadingTrack?.classList.toggle("is-busy",e>.58&&e<1)}setLoadingDetail(e){this.el.loadingDetail&&(this.el.loadingDetail.textContent=e||"")}finishLoading(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showRecovering(){document.body.classList.add("is-booting"),this.el.loading.classList.remove("is-done"),this.setLoading(.34),this.setLoadingDetail("画面暂时中断，正在恢复这一夜的光")}hideRecovering(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showFallback(){this.el.fallback.hidden=!1}showCompatibilityPrompt(e="",t=null){if(document.getElementById("compat-prompt"))return;const n=document.createElement("aside");n.id="compat-prompt",n.className="compat-prompt",n.setAttribute("role","status"),n.innerHTML=`
      <p class="compat-kicker">为了让这封信完整抵达</p>
      <p class="compat-copy">${e?`${String(e)}。`:""}当前 3D 场景对这台手机负担较重，可以换成同样完整的轻量礼物。</p>
      <div class="compat-actions">
        <button type="button" data-compat-accept>打开轻量版</button>
        <button type="button" data-compat-dismiss>继续看 3D</button>
      </div>
    `,(document.getElementById("stage")||document.body).appendChild(n),n.querySelector("[data-compat-accept]")?.addEventListener("click",()=>{n.remove(),t?.()}),n.querySelector("[data-compat-dismiss]")?.addEventListener("click",()=>n.remove())}showStaticCard({onStar:e,onPhoto:t,onOpenLetter:n,onToggleSound:s}={}){const r=pt.letter||{},a=pt.blessing||"愿这一夜的光，留到很远的以后。",c=window.__EVERGREEN_STATIC_SCENE__||"./fallback-scene.webp";this.el.fallback.hidden=!1,this.el.fallback.classList.add("is-card"),this.el.fallback.innerHTML=`
      <img class="static-scene" src="${c}" alt="雪夜里的常青圣诞树" />
      <div class="static-snow" aria-hidden="true"></div>
      <div class="static-veil" aria-hidden="true"></div>
      <div class="static-content">
        <p class="eyebrow">${pt.eyebrow||"EVERGREEN · NOCTURNE"}</p>
        <h1>${pt.title||"长夜常青"}</h1>
        <p class="static-lede">${pt.subtitle||"一棵属于你的圣诞树"}</p>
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
        <p class="static-foot">MERRY CHRISTMAS &middot; ${pt.year||"2026"}</p>
        <p class="static-links">
          <a href="./lite.html">轻量版礼物</a>
          <span aria-hidden="true">·</span>
          <a href="?diag=1">查看诊断</a>
        </p>
      </div>
    `,document.getElementById("static-star")?.addEventListener("click",()=>e?.()),document.getElementById("static-album")?.addEventListener("click",()=>t?.(0)),document.getElementById("static-letter")?.addEventListener("click",()=>n?.()),document.getElementById("static-sound")?.addEventListener("click",()=>s?.())}playStaticMagic(){const e=this.el.fallback;if(!e)return;e.classList.remove("is-magic"),e.offsetWidth,e.classList.add("is-magic");const t=document.getElementById("static-hint");t&&(t.textContent="金色星尘正沿着树冠落下来"),clearTimeout(this.staticRevealTimer),this.staticRevealTimer=setTimeout(()=>{const n=document.getElementById("static-album"),s=document.getElementById("static-letter");n&&(n.hidden=!1),s&&(s.hidden=!1),t&&(t.textContent="轻触照片，慢慢看这一晚的回忆")},1150),clearTimeout(this.staticMagicTimer),this.staticMagicTimer=setTimeout(()=>{e.classList.remove("is-magic")},5200)}setSoundState(e){const t=!!e?.playing,n=!!e?.loading;this.el.sound.setAttribute("aria-pressed",String(t)),this.el.sound.classList.toggle("is-on",t),this.el.sound.classList.toggle("is-loading",n),this.el.soundLabel.textContent=t?"音乐开启":n?"正在开启":"开启声音";const s=!!(e?.enabled&&!t&&!n&&(e?.blocked||!e?.unlocked));this.el.soundCue.hidden=!s,s&&(this.el.soundCue.lastElementChild.textContent="开启声音，聆听这个圣诞夜");const r=document.getElementById("static-sound");if(r&&(r.textContent=t?"音乐开启":n?"正在开启声音":"开启声音",r.setAttribute("aria-pressed",String(t))),e&&Number.isFinite(e.volume)){const a=String(Math.round(e.volume*100)/100);this.el.volume.value!==a&&(this.el.volume.value=a)}}setHint(e){this.el.hint.textContent=e}hideMasthead(){this.el.masthead.style.opacity="0",this.el.masthead.style.transform="translateY(-8px)"}openCaption(e,t){const n=this.el;this.lastFocus=document.activeElement,n.caption.inert=!1,n.capIndex.textContent=ex(e.index,t),n.capTitle.textContent=e.title,n.capDate.textContent=e.date||"",n.capNote.textContent=e.note||"",n.capDate.style.display=e.date?"":"none",n.capNote.style.display=e.note?"":"none",n.caption.classList.add("is-open"),n.caption.setAttribute("aria-hidden","false"),n.capClose.focus({preventScroll:!0})}closeCaption(){this.el.caption.classList.remove("is-open"),this.el.caption.setAttribute("aria-hidden","true"),this.el.caption.inert=!0,this.restoreFocus()}openEgg(e){const t=this.el;this.lastFocus=document.activeElement,t.egg.inert=!1;const n=t.eggLines;n[0]&&(n[0].textContent=e.lines?.[0]||""),n[1]&&(n[1].textContent=e.lines?.[1]||""),t.eggSign&&(t.eggSign.textContent=e.signature||""),t.letterOpen.hidden=!pt.letter?.enabled,t.egg.classList.add("is-open"),t.egg.setAttribute("aria-hidden","false"),t.eggClose.focus({preventScroll:!0})}closeEgg(){this.el.egg.classList.remove("is-open"),this.el.egg.setAttribute("aria-hidden","true"),this.el.egg.inert=!0,this.el.letterOpen.hidden=!0,this.restoreFocus()}restoreFocus(){const e=this.lastFocus;this.lastFocus=null,e&&e.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}toast(e,t=2600){const n=this.el.toast;n.textContent=e,n.classList.add("is-open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("is-open"),t)}buildA11y(e,t){const n=this.el.a11y;n.innerHTML="",e.forEach((s,r)=>{const a=document.createElement("button");a.type="button",a.textContent=`打开照片 ${r+1}：${s.title}`,a.addEventListener("click",()=>t(r)),n.appendChild(a)})}setStarKeyVisible(e){this.el.starKey.style.display=e?"":"none"}setFocusModeUI(e){this.el.masthead.style.opacity=e?"0":"",this.el.masthead.style.transform=e?"translateY(-8px)":"",this.el.foot.style.opacity=e?"0":"",this.el.hint.style.opacity=e?"0":"",this.el.starKey.style.display=e?"none":"";const t=this.el.egg.classList.contains("is-open");this.el.egg.style.opacity=e?"0":"",this.el.egg.style.pointerEvents=e?"none":"",this.el.egg.inert=e?!0:!t}destroy(){this.abort.abort(),clearTimeout(this.toastTimer),clearTimeout(this.staticMagicTimer),clearTimeout(this.staticRevealTimer),this.el.a11y.innerHTML=""}}class Rh{constructor({music:e=null}={}){this.music=e,this.context=null,this.master=null,this.enabled=!1}attach(e){this.music=e}ensure(){if(this.music){const e=this.music.ensureContext();return e?(this.context=e,this.master=this.music.sfxBus,e):null}if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.35,this.master.connect(this.context.destination)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}setEnabled(e){this.enabled=e}bell(e,t=0,n=.5,s=1.4){const r=this.context;if(!r||!this.master)return;const a=r.currentTime+t,o=r.createOscillator(),c=r.createOscillator(),l=r.createGain(),h=r.createBiquadFilter();o.type="sine",o.frequency.value=e,c.type="sine",c.frequency.value=e*.5,h.type="lowpass",h.frequency.value=e*3.2,h.Q.value=.7,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.04),l.gain.exponentialRampToValueAtTime(1e-4,a+s),o.connect(h),c.connect(h),h.connect(l),l.connect(this.master),o.start(a),c.start(a),o.stop(a+s+.05),c.stop(a+s+.05)}star(){if(!this.enabled||!this.ensure())return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.bell(n,s*.16,.35-s*.05,1.6)),this.bell(1318.5,.72,.18,2.2)}charge(){!this.enabled||!this.ensure()||[1567.98,1975.53,2349.32].forEach((t,n)=>{this.bell(t,n*.09,.07-n*.015,.8)})}magicBurst(){!this.enabled||!this.ensure()||[523.25,659.25,987.77,1318.5].forEach((t,n)=>{this.bell(t,n*.055,.2-n*.025,1.5)})}magicFlow(){!this.enabled||!this.ensure()||[1046.5,880,783.99,659.25,523.25].forEach((t,n)=>{this.bell(t,n*.19,.12,1.2)})}photoReveal(){!this.enabled||!this.ensure()||(this.bell(783.99,0,.11,1),this.bell(1174.66,.08,.08,1.1))}finale(){!this.enabled||!this.ensure()||[392,523.25,659.25,783.99].forEach((t,n)=>{this.bell(t,n*.12,.11-n*.018,2)})}photo(){!this.enabled||!this.ensure()||this.bell(880,0,.16,.9)}click(){!this.enabled||!this.ensure()||this.bell(660,0,.08,.5)}dispose(){this.enabled=!1,!this.music&&this.context&&this.context.close?.().catch(()=>{}),this.context=null,this.master=null}}const lM="拖动旋转 · 点亮树顶的星";function cM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))}catch{return!1}}function hM(i){try{const e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)}catch{return!1}}class uM{constructor(){this.stage=document.getElementById("stage"),this.canvas=document.getElementById("scene"),this.params=new URLSearchParams(window.location.search);const e=(()=>{try{return localStorage.getItem("evergreen-quality")}catch{return null}})();if(this.forcedQuality=this.params.get("quality")||(e==="high"||e==="low"?e:null),this.forceFallback=this.params.get("fallback")==="1",this.treeScheme=this.params.get("tree")==="card"?"card":this.params.get("tree")==="needle"?"needle":this.params.get("tree")==="v4"?"v4":"v5",this.haloMode=this.params.get("ring")==="1",this.errors=[],this.health=new xx,this.fallbackMode=!1,this.photoLoaded=0,this.ready=!1,this.focusIndex=-1,this.timeScale=1,this.elapsed=0,this.realElapsed=0,this.fps=60,this.lastRawDelta=0,this.lastSimDelta=0,this.frameCount=0,this.visibleSince=performance.now(),this.idleTime=0,this.resizePending=!0,this.hoverDirty=!1,this.pointerInside=!1,this.lastPointer={x:0,y:0},this.destroyed=!1,this.contextLost=!1,this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raycaster=new ip,this.ndc=new ue,this.tmpVec=new T,this.tmpVecB=new T,this.abort=new AbortController,this.onWindowError=t=>{const n=String(t.message||t.error||"unknown error");this.errors.push(n),this.health.record("window-error",{message:n.slice(0,400)})},!cM()||this.forceFallback){this.startFallback().catch(t=>{console.error("[evergreen] static fallback failed",t),this.errors.push(String(t?.message||t)),this.ui?.showFallback?.(),this.ui?.finishLoading?.()});return}try{this.init().catch(t=>{console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)})}catch(t){console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)}}get mode(){return this.fallbackMode?"fallback":this.ready?this.focusIndex>=0?"focus":this.egg&&this.egg.act!=="sealed"?"egg":"idle":this.bootMode||"boot"}get act(){return this.egg?.act??"boot"}async startFallback(e){if(this.fallbackMode){e&&console.error("[evergreen]",e);return}this.fallbackMode=!0,this.bootMode="fallback",this.bootToken=(this.bootToken||0)+1,this.ready=!1,this.stopLoop(),this.health.record("static-fallback",{error:String(e?.message||e||"WebGL unavailable")}),e&&console.warn("[evergreen]",e),this.ui=this.ui||new Ah,this.ui.setLoading(.12),this.ui.setLoadingDetail("正在准备一张可以打开的圣诞贺卡"),this.viewer=this.viewer||new Zl({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=this.letter||new Jl({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music||(this.music=new Kl({enabled:!!pt.options.sound,volume:pt.options.musicVolume??1,onState:t=>this.ui.setSoundState(t)})),this.chimes=this.chimes||new Rh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state);try{this.photos=await Ql({deferAspect:!0,onProgress:t=>this.ui.setLoading(.18+t*.68)})}catch(t){this.errors.push(`fallback photos: ${t}`),this.photos=zu()}this.egg={act:"open",open:!0,busy:!1,update(){},trigger(){return!1},close(){return!1}},this.ui.showStaticCard({onStar:()=>this.staticMagic(),onPhoto:t=>this.showStaticPhoto(t),onOpenLetter:()=>this.openLetter(),onToggleSound:()=>this.toggleSound()}),this.ui.setSoundState(this.music.state),this.ui.setLoading(1),this.ui.setLoadingDetail(""),this.ui.finishLoading(),this.ready=!0,this.music.tryAutoplay().catch(()=>{}),this.exposeApi()}staticMagic(){this.ui?.playStaticMagic?.(),this.chimes?.star?.(),this.music?.setScene("open",{fade:2.2})}showStaticPhoto(e){this.photos?.length&&(this.focusIndex=Math.max(0,Math.min(this.photos.length-1,Number(e)||0)),this.viewer?.show(this.focusIndex,this.photos),this.chimes?.photo?.(),this.stage?.classList.add("is-focus"))}showFallback(e){if(this.fallbackMode){this.ui?.toast?.("贺卡模式已经打开",1800);return}this.startFallback(e)}offerLite(e=""){this.liteOffered||(this.liteOffered=!0,this.health.record("compatibility-suggested",{reason:e}),this.ui?.showCompatibilityPrompt?.(e,()=>this.switchToLite(e)))}switchToLite(e=""){try{sessionStorage.setItem("evergreen-lite-handoff",JSON.stringify({reason:e,at:Date.now(),track:this.music?.state?.currentTrack||this.music?.state?.desiredTrack||"christmas",unlocked:!!this.music?.state?.unlocked,eggOpen:this.egg?.act==="open"||this.egg?.act==="revealing",photoIndex:Number.isInteger(this.focusIndex)?this.focusIndex:-1,photoOpen:!!this.viewer?.open,letterStage:this.letter?.stage||"closed",letterScroll:this.letter?.el?.paper?.scrollTop||0,quality:this.quality?.level||3}))}catch{}const t=new URL("./lite.html",window.location.href);t.searchParams.set("from","auto"),window.location.href=t.href}async init(){this.bootPhases={};const e=r=>{this.bootPhases[r]=Math.round(performance.now())};this._mark=e,e("start"),this.ui=new Ah,this.boot=new vx({ui:this.ui,health:this.health,marks:e}),this.boot.set(.04,"正在准备第一束灯光"),this.mobile=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.adaptive=this.params.get("adaptive")!=="0",this.dprCap=this.mobile?pt.performance.maxPixelRatioMobile:pt.performance.maxPixelRatioDesktop,this.initialLevel=Ru({mobile:this.mobile,forced:this.forcedQuality}),this.viewer=new Zl({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new Jl({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music=new Kl({enabled:!!pt.options.sound,volume:pt.options.musicVolume??1,onState:r=>this.ui.setSoundState(r)}),this.chimes=new Rh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state),this.photos=await Ql({deferAspect:!0,onProgress:r=>this.boot.set(.05+r*.09,"正在整理回忆的照片")}),this.boot.set(.14,"正在搭建冬夜"),this.renderer=new Kv({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=xt,this.renderer.toneMapping=da,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(new xe(pt.theme.ink),1);const t=Math.max(1,this.stage.clientWidth),n=Math.max(1,this.stage.clientHeight);this.renderer.setSize(t,n,!1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(r,a,o,c)=>{const l=r.getProgramInfoLog(a)||"",h=r.getShaderInfoLog(o)||"",u=r.getShaderInfoLog(c)||"";this.health.record("shader-error",{program:String(l).slice(0,500),vertex:String(h).slice(0,500),fragment:String(u).slice(0,500)}),this.errors.push(`shader: ${String(l||h||u).slice(0,240)}`)},this.assets=new gx({renderer:this.renderer,health:this.health,retries:1,timeout:this.mobile?9e3:7e3}),e("renderer"),this.scene=new Jh,this.scene.fog=new Ml("#0a2024",.021),this.scene.background=new xe(pt.theme.ink),this.camera=new yn(38,t/n,.1,140),this.cameraRig=new tx(this.camera),this.cameraRig.setAspect(t/n),this.cameraRig.autoRotate=!!pt.options.autoRotate,this.cameraRig.autoSpeed=pt.options.idleSpeed??.035,e("preWorld"),this.post=new dx(this.renderer,this.scene,this.camera,{mobile:this.mobile,grain:this.params.get("grain")}),this.setupLights(),this.setupWorld(),e("world"),this.quality=new px({renderer:this.renderer,post:this.post,forced:this.forcedQuality,onLevelChange:r=>{this.post.setQuality(r),this.stage.classList.toggle("is-direct",r>=3),this.applySnowDensity(r),this.applyNeedleDensity(r),this.resizePending=!0},onCompatibility:r=>this.offerLite(r)}),this.mobile=this.quality.mobile,this.quality.apply(),this.ui.bind({onClosePhoto:()=>this.closeFocus(),onCloseEgg:()=>this.exitEgg(),onToggleSound:()=>this.toggleSound(),onVolume:r=>this.music.setVolume(r),onStarKey:()=>this.illuminate(),onOpenLetter:()=>this.openLetter()}),this.bindSettings(),this.ui.setSoundState(this.music.state),this.ui.setStarKeyVisible(!1),e("quality"),this.egg=Z_({star:this.star,ribbon:this.ribbon,tree:this.tree,decor:this.decor,magic:this.magic,cameraRig:this.cameraRig,ui:this.ui,chime:this.chimes,audio:this.music,reducedMotion:this.reduceMotion}),this.input=new nx(this.canvas,{onDrag:(r,a)=>{this.focusIndex<0&&this.cameraRig.drag(r,a)},onZoom:r=>{this.focusIndex<0&&this.cameraRig.zoomBy(r)},onTap:(r,a)=>this.handleTap(r,a),onPointerMove:(r,a,o,c,l)=>this.handlePointerMove(r,a,o,c,l),onPointerLeave:()=>this.handlePointerLeave(),onPointerUp:()=>{this.hoverDirty=!0}}),this.bindWindowEvents(),this.resize(),this.applySnowDensity(this.quality.level),this.applyNeedleDensity(this.quality.level),this.ui.buildA11y(this.photos,r=>this.focusPhoto(r)),this.cameraRig.update(.016,0);const s=this.compileBootShaders().finally(()=>{this.destroyed||(this.startLoop(),e("loop"))});this.clock=null,this.lastFrame=performance.now(),this.boot.set(.3,"正在准备灯光与树影"),this.finishBoot(s),e("finishBoot"),this.exposeApi()}setupLights(){this.hemi=new Kf("#7fa8ad","#040d11",.78),this.scene.add(this.hemi),this.keyLight=new eo("#c4d9de",1.35),this.keyLight.position.set(-5.5,10,7),this.scene.add(this.keyLight),this.treeGlow=new hn("#ffb26e",7.2,13,2),this.treeGlow.position.set(0,3.9,4.8),this.scene.add(this.treeGlow),this.mobile||(this.treeTopGlow=new hn("#ffc07a",4.6,8,2),this.treeTopGlow.position.set(-.4,6.5,4.2),this.scene.add(this.treeTopGlow),this.fillLight=new hn("#ffd0a3",2.8,13,2),this.fillLight.position.set(3.6,2.2,6.2),this.scene.add(this.fillLight)),this.rimLight=new hn("#70c9c3",5.6,16,2),this.rimLight.position.set(-5.5,4.2,-6),this.scene.add(this.rimLight),this.mobile||(this.baseGlow=new hn("#ffc185",2.2,6.2,2),this.baseGlow.position.set(.9,2.35,4.2),this.scene.add(this.baseGlow),this.leftFill=new hn("#b9dcd6",2.5,14,2),this.leftFill.position.set(-5.6,5.2,5.4),this.scene.add(this.leftFill)),this.moonLight=new eo("#8fc6d2",.8),this.moonLight.position.set(-12,16,-18),this.scene.add(this.moonLight),this.snowRake=new eo("#a9cdd5",.68),this.snowRake.position.set(-14,4,7),this.scene.add(this.snowRake)}setupWorld(){const e=this.initialLevel,t=e===3?.82:e===2?.92:1,n=this.mobile?54e3:9e4,s=Number(this.params.get("photos"));if(this.params.get("stress")==="1"&&s>this.photos.length&&s<=48){const c=this.photos.slice();this.photos=Array.from({length:s},(l,h)=>{const u=c[h%c.length];return{...u,id:`${u.id}-stress-${h+1}`,index:h,title:`${u.title} · ${String(h+1).padStart(2,"0")}`}})}this.tree=Qx({scheme:this.treeScheme,density:t,needleCount:n,needleTiers:this.mobile?7:10,seed:20261225,assets:this.assets}),this.scene.add(this.tree.group),this.decor=l_(this.tree,{mobile:this.mobile}),this.scene.add(this.decor.group),this.params.get("bulblights")==="0"&&this.decor.setBulbLighting(!1),this.star=p_({touch:this.mobile}),this.scene.add(this.star.group);const r=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight);this.ribbon=S_(this.photos,{preset:jo(r,a),anisotropy:this.renderer.capabilities.getMaxAnisotropy(),onPhotoReady:()=>{this.photoLoaded+=1},onPhotoError:c=>{this.errors.push(`photo ${c+1} failed to decode`),this.health.record("photo-error",{index:c,source:"ribbon-thumb"})}}),this.scene.add(this.ribbon.group);const o=e===3?.55:e===2?.8:1;this.snow=w_(o),this.scene.add(this.snow.group),this.reduceMotion&&(this.cameraRig.autoRotate=!1,this.snow.setRate(.3)),this.sky=A_(),this.scene.add(this.sky.mesh),this.scene.add(this.sky.dots),this.ground=N_({mobile:this.mobile}),this.scene.add(this.ground.group),this.winter=k_({sampleHeight:this.ground.sampleHeight,low:this.initialLevel===3}),this.winter.setViewport(r,a),this.scene.add(this.winter.group),this.environmentV5=$_({sampleHeight:this.ground.sampleHeight,mobile:this.mobile,assets:this.assets}),this.scene.add(this.environmentV5.group),this.magic=aM({topY:Mt.baseY+Mt.height+.52,baseY:.55,height:Mt.height,quality:this.initialLevel,touch:this.mobile}),this.magic.group.visible=!1,this.scene.add(this.magic.group),this.softwareRenderer=hM(this.renderer),this.environment=this.softwareRenderer?Mx():_x(this.renderer),this.decor.setEnvironment(this.environment.texture),this.ribbon.setEnvironment(this.environment.texture),this.star.material.envMap=this.environment.texture,this.star.material.needsUpdate=!0,this.haloMode&&this.ribbon.setHaloMode(!0)}applySnowDensity(e){this.snow&&this.snow.setDensity(e===3?.55:e===2?.8:1)}applyNeedleDensity(e){if(this.tree){if(this.tree.scheme==="v5"){this.tree.setNeedleRatio(e===3?.78:e===2?.9:1,e===3?.62:e===2?.84:1);return}if(this.tree.scheme==="v4"){this.tree.setNeedleRatio(e===3?.82:e===2?.92:1);return}this.tree.scheme==="needle"&&this.tree.setNeedleRatio(e===3?.48:e===2?.74:1)}}bindWindowEvents(){const e=this.abort.signal;this.onResize=()=>{this.resizePending=!0},window.addEventListener("resize",this.onResize,{signal:e}),window.visualViewport?.addEventListener("resize",this.onResize,{signal:e}),window.addEventListener("keydown",n=>{if(this.letter?.open){n.key==="Escape"&&this.closeLetter();return}if(this.viewer?.open){n.key==="Escape"?this.closeFocus():n.key==="ArrowLeft"?this.stepFocus(-1):n.key==="ArrowRight"&&this.stepFocus(1);return}n.key==="Escape"&&(this.focusIndex>=0?this.closeFocus():this.egg&&this.egg.act!=="sealed"&&this.exitEgg())},{signal:e});const t=()=>{this.music?.state.enabled&&!this.music.state.playing&&this.music.unlock().catch(()=>{})};window.addEventListener("pointerdown",t,{signal:e,once:!0}),window.addEventListener("keydown",t,{signal:e,once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.stopLoop(),this.music?.setHidden(!0)):this.contextLost||(this.lastFrame=performance.now(),this.startLoop(),this.music?.setHidden(!1))},{signal:e}),this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.health.record("context-lost",{}),this.stopLoop(),this.ui?.showRecovering?.(),this.ui.toast("画面暂时中断，正在等待图形上下文恢复…",4e3),this.errors.push("webgl context lost"),clearTimeout(this.recoveryTimer),this.recoveryTimer=setTimeout(()=>{this.contextLost&&!this.fallbackMode&&this.startFallback(new Error("WebGL context did not recover")).catch(()=>{})},3200)},{signal:e}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,clearTimeout(this.recoveryTimer),this.lastFrame=performance.now(),this.health.record("context-restored",{}),this.ui?.hideRecovering?.();const n=this.tree?.getTextureSnapshot?.()??[];for(const r of n)if(r.map&&this.renderer?.initTexture)try{this.renderer.initTexture(r.map)}catch{}(this.renderer.compileAsync?this.renderer.compileAsync(this.scene,this.camera).catch(()=>null):Promise.resolve(null)).finally(()=>{this.health.record("context-restore-render",{textures:n.length,treeReady:this.tree?.ready?"promise":"unknown"}),this.startLoop(),this.ui.toast("画面已恢复")})},{signal:e}),window.addEventListener("error",this.onWindowError,{signal:e}),window.addEventListener("unhandledrejection",n=>{this.errors.push(`promise: ${n.reason}`),this.health.record("unhandled-rejection",{reason:String(n.reason).slice(0,400)})},{signal:e})}resize(){if(!this.renderer)return;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);if(this.lastWidth=e,this.lastHeight=t,this.renderer.setPixelRatio(this.quality?this.quality.dpr:Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cameraRig.setAspect(e/t),this.post.setSize(e,t),this.ribbon){this.ribbon.setViewport(e,t);const n=jo(e,t);this.ribbon.state.preset!==n&&this.ribbon.relayout(n)}this.winter?.setViewport(e,t),vn.pixelRatio.value=this.renderer.getPixelRatio(),this.resizePending=!1}needsResize(){if(!this.renderer)return!1;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);return this.resizePending||e!==this.lastWidth||t!==this.lastHeight}startLoop(){if(this.rafId||this.destroyed)return;this.lastFrame=performance.now();const e=()=>{if(this.destroyed)return;this.rafId=requestAnimationFrame(e);const t=performance.now(),n=Math.max(0,(t-this.lastFrame)/1e3),s=Math.min(n,.05);this.lastFrame=t,this.lastRawDelta=n,this.lastSimDelta=s,this.frameCount+=1,n>.5&&this.health.record("long-frame",{ms:Math.round(n*1e3)});const r=document.visibilityState==="visible"&&n<1.5;r&&(this.realElapsed+=n,this.fps=this.fps*.9+1/Math.max(n,.001)*.1);const a=s*this.timeScale;r&&(this.elapsed+=a),vn.time.value=this.elapsed,this.renderTick(a,r?n:0)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0}viewScale(){const e=ti.degToRad(this.camera.fov);return this.renderer.domElement.height/(2*Math.tan(e/2))}renderTick(e,t){this.needsResize()&&this.resize(),this.stepWorld(e),this.hoverDirty&&this.focusIndex<0&&this.updateHover(),this.renderer.info.reset(),this.post.render(t),this.captureInfo(),this.ready&&this.adaptive&&this.timeScale>0&&this.quality.tick(t)}stepWorld(e){this.cameraRig.update(e,this.elapsed);const t=this.viewScale();if(this.egg.update(e,this.elapsed,t),this.camera.userData.viewScale=t,this.star.update(this.camera,this.elapsed,e),this.decor.update(this.camera,this.renderer.domElement.height,this.egg.open?.7:0),this.ribbon.update(e,this.elapsed,this.camera),this.snow.update(e,this.camera,this.renderer.domElement.height,1),this.winter.update(e,this.elapsed),this.environmentV5.update(this.elapsed,this.camera),this.focusIndex>=0&&this.ribbon?.group.visible){const n=this.photoScreenRect(this.focusIndex);n?this.post.setFocus(!0,n.cx,n.cy,n.hx,n.hy):this.post.setFocus(!1)}else this.post.setFocus(!1);this.post.updateFocus(e),document.body.dataset.act!==this.egg.act&&(document.body.dataset.act=this.egg.act)}advance(e){this.needsResize()&&this.resize();const t=Be(Number(e)||0,0,16),n=1/60;let s=0;for(;s<t;){const r=Math.min(n,t-s);this.elapsed+=r,vn.time.value=this.elapsed,this.realElapsed+=r,this.stepWorld(r),s+=r}this.renderer.info.reset(),this.post.render(n),this.captureInfo()}captureInfo(){const e=this.renderer.info;this.lastInfo={drawCalls:e.render.calls,triangles:e.render.triangles,points:e.render.points,lines:e.render.lines,programs:e.programs?.length??0,geometries:e.memory.geometries,textures:e.memory.textures}}handlePointerMove(e,t,n,s,r){this.pointerInside=!0,this.hoverDirty=!0,this.lastPointer.x=n,this.lastPointer.y=s,r==="mouse"&&this.cameraRig.setPointer(e,t)}handlePointerLeave(){this.pointerInside=!1,this.hoverDirty=!1,this.cameraRig.setPointer(0,0),this.ribbon.setHover(-1),this.star.setHovered(!1),this.canvas.classList.remove("is-pointing")}updateHover(){if(this.hoverDirty=!1,!this.pointerInside)return;const e=this.pick(this.lastPointer.x,this.lastPointer.y);this.star.setHovered(e?.type==="star"),e?.type==="photo"?(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(e.index)):(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(-1)),e||this.canvas.classList.remove("is-pointing")}pick(e,t){if(!this.ribbon||!this.star)return null;const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.scene.updateMatrixWorld(!0);const s=[...this.ribbon.items.filter(a=>a.reveal>.72).map(a=>a.hit),this.star.hit],r=this.raycaster.intersectObjects(s,!1);for(const a of r){const o=a.object;let c=o,l=!0;for(;c;){if(c.visible===!1){l=!1;break}c=c.parent}if(l){if(o===this.star.hit)return{type:"star"};if(typeof o.userData.index=="number")return{type:"photo",index:o.userData.index}}}return null}handleTap(e,t){if(!this.ready)return;const n=this.pick(e,t);if(n?.type==="star"){this.toggleStar();return}if(n?.type==="photo"){this.focusPhoto(n.index);return}this.focusIndex>=0&&this.closeFocus()}toggleStar(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}(this.egg.act==="open"||this.egg.act==="revealing")&&this.exitEgg()}}illuminate(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}this.egg.act==="sealed"&&(this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0)}}focusPhoto(e){if(!this.ready)return;if(this.fallbackMode){this.showStaticPhoto(e);return}const t=this.ribbon?.items[e];if(!t||!t.loaded||this.egg.act==="sealed")return;if(this.focusIndex>=0){this.focusIndex=e,this.viewer.show(e,this.photos),this.chimes.photo();return}const n=this.cameraRig.target.clone().sub(this.camera.position).normalize(),s=this.camera.position.clone().addScaledVector(n,.82);this.cameraRig.setOverride(s,this.cameraRig.target.clone()),this.focusIndex=e,this.ribbon.setFocus(e),this.ribbon.group.visible=!1,this.tree&&(this.tree.group.visible=!1),this.decor&&(this.decor.group.visible=!1),this.star&&(this.star.group.visible=!1),this.magic&&(this.magic.group.visible=!1),this.ui.setFocusModeUI(!0),this.stage.classList.add("is-focus"),this.viewer.show(e,this.photos),this.chimes.photo(),this.canvas.classList.remove("is-pointing"),this.ribbon.setHover(-1),this.post.setFocus(!1)}stepFocus(e){this.focusIndex<0||!this.viewer?.open||(e>0?this.viewer.next():this.viewer.prev(),this.focusIndex=this.viewer.currentIndex,this.chimes.photo())}closeFocus(){this.focusIndex<0&&!this.viewer?.open||(this.viewer?.close(),this.ribbon?.setFocus(-1),this.ribbon&&(this.ribbon.group.visible=!0),this.tree&&(this.tree.group.visible=!0),this.decor&&(this.decor.group.visible=!0),this.star&&(this.star.group.visible=!0),this.magic&&(this.magic.group.visible=!!(this.egg&&this.egg.act!=="sealed")),this.ui?.setFocusModeUI(!1),this.stage?.classList.remove("is-focus"),this.cameraRig?.clearOverride(),this.focusIndex=-1,this.idleTime=0,this.chimes?.click(),this.post?.setFocus(!1),!this.fallbackMode&&this.egg&&this.egg.act!=="sealed"&&(this.cameraRig.radiusGoal=Math.min(19.5,this.cameraRig.baseRadius*1.07),this.cameraRig.phiGoal=this.cameraRig.basePhi+.015))}bindSettings(){const e=document.getElementById("settings-toggle"),t=document.getElementById("settings-menu");if(!e||!t)return;const n=()=>{t.hidden=!0,e.setAttribute("aria-expanded","false")},s=()=>{for(const r of t.querySelectorAll("[data-quality]")){const a=Number(r.dataset.quality)==="high"?1:3;r.classList.toggle("is-active",this.quality?.level===a)}};e.addEventListener("click",r=>{r.stopPropagation();const a=t.hidden;t.hidden=!a,e.setAttribute("aria-expanded",String(a)),a&&s()},{signal:this.abort.signal}),t.addEventListener("click",r=>{const a=r.target.closest("[data-quality]");if(a){const o=a.dataset.quality==="high"?1:3;this.quality?.setUserLevel(o);try{localStorage.setItem("evergreen-quality",a.dataset.quality)}catch{}s(),this.chimes?.click(),this.ui?.toast?.(o===1?"已切换到高清模式":"已切换到流畅模式",1600),n();return}if(r.target.closest("[data-compat]")){const o=new URL(window.location.href);o.searchParams.set("fallback","1"),o.searchParams.delete("quality"),window.location.href=o.toString()}},{signal:this.abort.signal}),document.addEventListener("click",r=>{r.target.closest(".settings")||n()},{signal:this.abort.signal}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n()},{signal:this.abort.signal})}openLetter(){this.letter?.enabled&&(!this.fallbackMode&&this.egg?.act==="sealed"||((this.viewer?.open||this.focusIndex>=0)&&this.closeFocus(),this.quality?.setLocked(!0),this.stage?.classList.add("is-letter"),this.letter.show(),this.chimes?.click()))}closeLetter(){this.letter?.close(),this.quality?.setLocked(!1),this.stage?.classList.remove("is-letter"),this.chimes?.click()}getPhotoPose(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.photos[e],s=new T;t.group.getWorldDirection(s),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize();const r=t.group.getWorldPosition(new T),a=this.camera.position.clone().sub(r);return s.dot(a)<0&&s.negate(),{index:e,position:r,normal:s,title:n?.title||pt.defaultPhotoTitle,date:n?.date||"",note:n?.note||"",width:t.width,height:t.height}}exitEgg(){!this.egg||this.egg.act==="sealed"||(this.focusIndex>=0&&this.closeFocus(),this.egg.close(),this.idleTime=0,this.ribbon?.setHaloMode(!1))}async toggleSound(){if(this.music.state.playing){this.music.disable(),this.chimes.setEnabled(!1),this.ui.toast("声音已关闭",1600);return}this.chimes.setEnabled(!0),await this.music.enable()?(this.chimes.click(),this.ui.toast("声音已开启",1600)):this.ui.toast("浏览器还在等待一次点击，再试一次即可",2400)}photoScreenPosition(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return this.tmpVec.setFromMatrixPosition(t.group.matrixWorld),this.tmpVec.project(this.camera),{x:n.left+(this.tmpVec.x*.5+.5)*n.width,y:n.top+(-this.tmpVec.y*.5+.5)*n.height,visible:this.tmpVec.z<1&&t.group.visible&&t.group.scale.x>.1&&t.reveal>.72&&t.opacity>.2,reveal:t.reveal,opacity:t.opacity,width:t.width,height:t.height}}photoScreenRect(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();if(n.width<1||n.height<1)return null;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const s=t.width*.56,r=t.height*.6,a=[[-s,-r],[s,-r],[s,r],[-s,r]];let o=1/0,c=1/0,l=-1/0,h=-1/0;for(const[d,f]of a){this.tmpVec.set(d,f,.05).applyMatrix4(t.group.matrixWorld).project(this.camera);const m=this.tmpVec.x*.5+.5,x=-this.tmpVec.y*.5+.5;o=Math.min(o,m),l=Math.max(l,m),c=Math.min(c,x),h=Math.max(h,x)}const u=.025;return{cx:(o+l)*.5,cy:(c+h)*.5,hx:(l-o)*.5+u,hy:(h-c)*.5+u}}async finishBoot(e=Promise.resolve(null)){const t=(this.bootToken||0)+1;this.bootToken=t,this.boot.transition("CORE_ASSET_LOADING","正在展开树冠");const n=this.tree?.ready||this.tree?.texturePromise||Promise.resolve(!0),s=await this.boot.wait(n,{timeout:this.mobile?6500:6e3,fallback:!1,label:"正在展开树冠",weight:.34}),r=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("CORE_ASSET_LOADING","正在唤醒远处森林");const a=await this.boot.wait(this.environmentV5?.forestReady||Promise.resolve(!1),{timeout:this.mobile?4500:3500,fallback:!1,label:"正在唤醒远处森林",weight:.08}),o=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("SHADER_PREPARING","正在编译第一束灯光");const c=await this.boot.wait(e,{timeout:this.mobile?4200:6500,fallback:!1,label:"正在点亮灯饰",weight:.22}),l=this.boot.lastWait;if(t!==this.bootToken)return;this.boot.transition("RENDER_VALIDATING","正在检查树冠与森林");const h=await this.boot.wait(this.waitForFirstFrame(3500),{timeout:4200,fallback:!1,label:"正在调整最后一束光",weight:.12}),u=this.boot.lastWait;if(t!==this.bootToken)return;const d=this.validateBootRender({treeResult:s,treeWait:r,forestResult:a,forestWait:o,compileResult:c,compileWait:l,frameResult:h,frameWait:u});if(!d.ok){this.boot.transition("FAILED_RECOVERABLE",d.reason),this.health.record("boot-validation-failed",d),await this.startFallback(new Error(`首屏未通过渲染校验: ${d.reason}`));return}this.boot.transition(d.degraded?"READY_DEGRADED_3D":"READY_3D",d.reason),this.boot.finish("圣诞夜准备好了"),this.ready=!0,this.ui.finishLoading(),this.ui.setStarKeyVisible(!0),this.ui.setHint(pt.star?.hint||lM),this.ui.setFocusModeUI(!1),this.scheduleMagicPrecompile(),this.music.tryAutoplay().catch(()=>{}),this.ui.setSoundState(this.music.state),this.reduceMotion?(this.cameraRig.radius=this.cameraRig.baseRadius,this.cameraRig.phi=this.cameraRig.basePhi,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi):(this.cameraRig.radius=this.cameraRig.baseRadius*1.16,this.cameraRig.phi=1.41,this.cameraRig.theta=this.cameraRig.theta+.28,this.cameraRig.thetaGoal=this.cameraRig.theta-.28,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi)}validateBootRender({treeResult:e,treeWait:t,forestResult:n,forestWait:s,compileResult:r,compileWait:a,frameResult:o,frameWait:c}){const l=this.lastInfo||{},h=this.renderer?.getContext?.(),u=this.renderer?.domElement,d=[];this.tree?.group?.traverse?.(v=>{v.isMesh&&v.geometry&&d.push(v)});const f=!!(this.tree?.textureState?.a?.ready||this.tree?.textureState?.b?.ready||d.some(v=>v.material?.map?.image)),m=this.environmentV5?.getForestState?.()||[],x=m.some(v=>v.visible&&v.materialVisible&&v.texture),p=m.some(v=>/backdrop/.test(v.name)&&v.visible&&v.texture),g=!!o&&(l.drawCalls||0)>0&&(l.triangles||0)>2e3,M=!!(h?.isContextLost?.()||this.contextLost),y=!!(this.tree?.group?.visible&&d.length>0&&d.some(v=>v.visible)),_=[];(t?.timedOut||t?.rejected)&&!f&&_.push("树冠纹理超时且没有兜底"),a?.timedOut&&!g&&_.push("Shader 编译超时且没有可验证首帧"),(a?.rejected||r===!1)&&(g||_.push("Shader 编译失败且没有可验证首帧")),(c?.timedOut||!g)&&_.push("首帧没有可验证的绘制"),y||_.push("主树冠对象不可见"),f||_.push("树冠没有可用纹理"),M&&_.push("WebGL 上下文丢失"),(!u||u.width<2||u.height<2)&&_.push("画布尺寸无效"),x||p||_.push("森林与森林兜底都不可见");const w=!!(!e||t?.timedOut||s?.timedOut||!n||a?.timedOut||r===!1||!x);return{ok:_.length===0,degraded:w,reason:_.length?_.join("；"):w?"主场景已渲染，部分资源使用了兜底":"主树冠、森林与首帧均已验证",checks:{treeWait:t,compileWait:a,frameWait:c,hasFrame:g,drawCalls:l.drawCalls||0,triangles:l.triangles||0,treeVisible:y,treeHasTexture:f,forestVisible:x,backdrop:p,contextLost:M,canvas:u?[u.width,u.height]:null,bootHistory:this.boot.history.slice(-8)}}}waitForFirstFrame(e=3500){return new Promise(t=>{const n=performance.now(),s=()=>{if((this.lastInfo?.drawCalls||0)>0&&(this.lastInfo?.triangles||0)>0){this.health.record("first-frame",{drawCalls:this.lastInfo.drawCalls,triangles:this.lastInfo.triangles,textures:this.lastInfo.textures,programs:this.lastInfo.programs}),t(!0);return}if(performance.now()-n>e){this.health.record("first-frame-timeout",{timeout:e}),t(!1);return}requestAnimationFrame(s)};s()})}async compileBootShaders(){let e=!0;if(!this.renderer?.compileAsync)return!0;await Promise.race([Promise.resolve(this.tree?.ready).catch(()=>null),new Promise(a=>setTimeout(a,this.mobile?6e3:7e3))]);const t=[];for(const a of[this.ribbon?.group,this.magic?.group])a?.parent===this.scene&&(this.scene.remove(a),t.push(a));const n=this.renderer.getRenderTarget(),s=this.post?.composer?.renderTarget1??null;s&&this.renderer.setRenderTarget(s);const r=performance.now();try{if(this.params.get("shaderfail")==="1")throw new Error("injected shader compile failure");await this.renderer.compileAsync(this.scene,this.camera),this.health.record("shader-compiled",{group:"core-scene",ms:Math.round(performance.now()-r),programs:this.renderer.info.programs?.length??0}),await this.warmGroupTextures(this.scene,"core-scene")}catch(a){e=!1,this.health.record("shader-compile-error",{group:"core-scene",error:String(a?.message||a)})}finally{this.renderer.setRenderTarget(n);for(const a of t)this.scene.add(a)}return this.params.get("prof")==="1"&&(this.health.record("program-keys-boot",{keys:(this.renderer.info.programs??[]).map(a=>String(a.cacheKey))}),this._bootMaterialKeys=new Map,this.scene.traverse(a=>{const o=Array.isArray(a.material)?a.material:[a.material];for(const c of o){if(!c)continue;const l=this.renderer.properties.get(c).currentProgram;l&&this._bootMaterialKeys.set(c.uuid,{object:a.name||a.type,key:String(l.cacheKey),version:c.version,hasMap:!!c.map,type:c.type})}})),e}async warmGroupTextures(e,t=""){if(!this.renderer?.initTexture)return;const n=new Set,s=o=>{o?.isTexture&&o.image&&n.add(o)};if(e.traverse(o=>{const c=Array.isArray(o.material)?o.material:[o.material];for(const l of c)if(l){for(const h of["map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","bumpMap","aoMap","envMap","lightMap"])s(l[h]);if(l.uniforms)for(const h of Object.values(l.uniforms))h?.value?.isTexture&&s(h.value)}}),!n.size)return;const r=performance.now();let a=0;for(const o of n){try{this.renderer.initTexture(o)}catch{}a+=1,a%4===0&&await new Promise(c=>requestAnimationFrame(c))}this.health.record("textures-warmed",{group:t,count:n.size,ms:Math.round(performance.now()-r)})}scheduleMagicPrecompile(){if(!this.renderer?.compileAsync||!this.magic)return;const e=setTimeout(async()=>{if(this.disposed)return;if(this.ribbon?.group){const n=performance.now();try{await this.renderer.compileAsync(this.ribbon.group,this.camera,this.scene),await this.warmGroupTextures(this.ribbon.group,"ribbon-deferred"),this.health.record("ribbon-precompiled",{ms:Math.round(performance.now()-n),programs:this.renderer.info.programs?.length??0})}catch{this.health.record("ribbon-precompile-skipped",{ms:Math.round(performance.now()-n)})}}if(this.disposed||this.magic.active)return;this.magic.group.visible=!0;const t=performance.now();this.renderer.compileAsync(this.magic.group,this.camera,this.scene).then(()=>this.warmGroupTextures(this.magic.group,"magic-deferred")).catch(()=>null).finally(()=>{this.magic?.active||(this.magic.group.visible=!1),this.health.record("magic-precompiled",{ms:Math.round(performance.now()-t),programs:this.renderer.info.programs?.length??0})})},1600);this.timers?.add?.(e),this.magicPrecompileTimer=e}waitForPhotos(e=15e3){return new Promise(t=>{const n=performance.now(),s=()=>{const r=this.photos.length?this.photoLoaded/this.photos.length:1;if(this.ui.setLoading(.3+r*.62),this.photoLoaded>=this.photos.length||performance.now()-n>e){t();return}setTimeout(s,80)};s()})}stats(){const e=this.lastInfo||{};return{ready:this.ready,mode:this.mode,act:this.act,bootState:this.boot?.state||(this.fallbackMode?"READY_LITE":"BOOT"),bootHistory:this.boot?.history?.slice(-12)||[],fps:Number(this.fps.toFixed(1)),lastRawDelta:Number(this.lastRawDelta.toFixed(4)),lastSimDelta:Number(this.lastSimDelta.toFixed(4)),frameCount:this.frameCount,camera:this.camera?this.camera.position.toArray().map(t=>Number(t.toFixed(2))):null,drawCalls:e.drawCalls??0,triangles:e.triangles??0,points:e.points??0,lines:e.lines??0,geometries:e.geometries??0,textures:e.textures??0,programs:e.programs??0,lights:(()=>{let t=0,n=0;return this.scene?.traverse(s=>{s.isLight&&s.visible&&(t+=1,s.isPointLight&&(n+=1))}),{total:t,point:n}})(),dpr:this.renderer?.getPixelRatio()??0,size:[this.renderer?.domElement.width??0,this.renderer?.domElement.height??0],canvasCss:this.renderer?[this.renderer.domElement.clientWidth,this.renderer.domElement.clientHeight]:null,qualityInfo:this.quality?.snapshot?.()??null,forest:this.environmentV5?.getForestState?.()??null,forestStatus:this.environmentV5?.getForestStatus?.()??null,compatibility:{offered:!!this.liteOffered,suggested:!!this.quality?.compatSuggested,reason:this.quality?.lastAdvice||"",lowSince:Number(this.quality?.lowSince?.toFixed?.(1)||0)},photos:this.photos?.length??0,loaded:this.photoLoaded,photoAspects:this.photos?.map(t=>Number(Number(t.aspect).toFixed(3)))??[],visiblePhotos:this.ribbon?.visibleCount??0,revealed:this.ribbon?.revealed??!1,needles:this.tree?.getInstanceStats?.().needles.visible??0,treeInstances:this.tree?.getInstanceStats?.()??null,treeScheme:this.tree?.scheme??"",halo:!!this.haloMode,quality:this.quality?.level??0,software:!!this.softwareRenderer,music:this.music?.state??null,musicContext:this.music?.contextState??"none",bootPhases:this.bootPhases||null,assets:this.assets?.snapshot?.()??null,health:this.health?.snapshot?.()??null,treeTextures:this.tree?.getTextureSnapshot?.()??null,loading:{progress:this.boot?.progress??null,detail:this.boot?.detail??"",visible:!this.ui?.el?.loading?.classList.contains("is-done")},errors:this.errors.slice(),heapMB:performance.memory&&performance.memory.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576):null}}exposeApi(){const e=this;window.__evergreen={app:e,get ready(){return e.ready},get mode(){return e.mode},get act(){return e.act},get focusIndex(){return e.focusIndex},stats:()=>e.stats(),focusPhoto:t=>e.focusPhoto(t),closeFocus:()=>e.closeFocus(),nextPhoto:()=>e.stepFocus(1),prevPhoto:()=>e.stepFocus(-1),toggleSound:()=>e.toggleSound(),setSound:async t=>t?e.music.enable():(e.music.disable(),!1),setVolume:t=>e.music.setVolume(t),musicState:()=>e.music?.debugState(),captureStream:()=>e.music?.captureStream??null,openLetter:()=>e.openLetter(),closeLetter:()=>e.closeLetter(),triggerStar:()=>e.toggleStar(),enterEgg:()=>e.illuminate(),exitEgg:()=>e.exitEgg(),photoScreenPosition:t=>e.photoScreenPosition(t),setQuality:t=>{e.quality&&(e.quality.level=Be(Number(t)||1,1,3),e.quality.apply())},freeze:()=>{e.timeScale=0},unfreeze:()=>{e.timeScale=1},setTimeScale:t=>{e.timeScale=Number(t)||0},advance:t=>e.advance(t),hoverPhoto:t=>e.ribbon?.setHover(t),setHalo:t=>{e.haloMode=!!t,e.ribbon?.setHaloMode(e.haloMode)},resetCamera:()=>{e.cameraRig&&(e.cameraRig.clearOverride(),e.cameraRig.thetaGoal=.22,e.cameraRig.radiusGoal=e.cameraRig.baseRadius,e.cameraRig.phiGoal=e.cameraRig.basePhi)},setView:(t={})=>{const n=e.cameraRig;n&&(n.autoRotate=!1,n.clearOverride(),Number.isFinite(t.theta)&&(n.theta=n.thetaGoal=t.theta),Number.isFinite(t.radius)&&(n.radius=n.radiusGoal=t.radius),Number.isFinite(t.phi)&&(n.phi=n.phiGoal=t.phi),Number.isFinite(t.targetY)&&(n.target.y=t.targetY),Number.isFinite(t.targetX)&&(n.target.x=t.targetX),Number.isFinite(t.targetZ)&&(n.target.z=t.targetZ),Number.isFinite(t.fov)&&(n.fov=n.fovGoal=t.fov))},errors:e.errors}}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.abort.abort(),this.magicPrecompileTimer&&clearTimeout(this.magicPrecompileTimer),this.input?.destroy(),this.ribbon?.dispose(),this.tree?.dispose(),this.decor?.dispose(),this.star?.dispose(),this.magic?.dispose(),this.snow?.dispose(),this.sky?.dispose(),this.ground?.dispose(),this.winter?.dispose(),this.environmentV5?.dispose(),this.environment?.dispose(),this.post?.dispose(),this.viewer?.destroy(),this.letter?.destroy(),this.chimes?.dispose(),this.music?.dispose(),this.ui?.destroy(),this.renderer?.dispose(),this.renderer?.forceContextLoss?.())}}const Ch="8.0.0";function dM(i){return/MicroMessenger/i.test(i)?"WeChat":/Edg\//i.test(i)?"Edge":/Chrome\//i.test(i)?"Chrome":/Safari\//i.test(i)&&!/Chrome/i.test(i)?"Safari":/Firefox\//i.test(i)?"Firefox":"Unknown"}function Ph(){try{const i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl");if(!e)return{supported:!1,version:0};const t=e.getExtension("WEBGL_debug_renderer_info");return{supported:!0,version:e instanceof WebGL2RenderingContext?2:1,vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxRenderbufferSize:e.getParameter(e.MAX_RENDERBUFFER_SIZE)}}catch(i){return{supported:!1,version:0,error:String(i)}}}function fM(){try{return performance.getEntriesByType("resource").map(e=>({name:e.name.split("/").pop()?.split("?")[0]||"",type:e.initiatorType,ms:Math.round(e.duration),bytes:e.transferSize||0,status:e.responseStatus||null})).filter(e=>/\.(js|css|png|jpg|webp|m4a|woff2?|html)$/i.test(e.name)||e.bytes>0)}catch{return[]}}function pM(){try{const i=performance.getEntriesByType("navigation")[0];return i?{ttfbMs:Math.round(i.responseStart),htmlMs:Math.round(i.responseEnd),domReadyMs:Math.round(i.domContentLoadedEventEnd),loadMs:Math.round(i.loadEventEnd),transferBytes:i.transferSize||0}:null}catch{return null}}function mM(){if(new URLSearchParams(window.location.search).get("diag")!=="1")return null;const e=[];window.addEventListener("error",m=>{e.push({type:"error",message:String(m.message||m.error||"").slice(0,500),source:m.filename?String(m.filename).split("/").pop():"",line:m.lineno||null})}),window.addEventListener("unhandledrejection",m=>{e.push({type:"rejection",message:String(m.reason||"").slice(0,500)})});const t=document.createElement("section");t.className="diag",t.id="diag",t.setAttribute("role","dialog"),t.setAttribute("aria-label","长夜常青 V8 诊断报告"),t.innerHTML=`
    <div class="diag-shell">
      <header class="diag-head">
        <div>
          <p class="diag-kicker">EVERGREEN · NOCTURNE V8</p>
          <h2>真机诊断</h2>
        </div>
        <button class="diag-close" type="button" aria-label="关闭诊断">关闭</button>
      </header>
      <p class="diag-note">报告只包含设备能力、资源状态和错误，不包含照片内容、信件正文或定位信息。</p>
      <div class="diag-actions">
        <button class="diag-refresh" type="button">刷新数据</button>
        <button class="diag-copy" type="button">复制报告</button>
        <button class="diag-download" type="button">下载 JSON</button>
        <a class="diag-link" href="./diag.html" target="_blank" rel="noopener">独立检测页</a>
      </div>
      <pre class="diag-output" id="diag-output">正在读取设备信息…</pre>
    </div>
  `,document.body.appendChild(t);const n=t.querySelector("#diag-output"),s=t.querySelector(".diag-close"),r=t.querySelector(".diag-refresh"),a=t.querySelector(".diag-copy"),o=t.querySelector(".diag-download");let c=null;function l(){const m=window.__evergreen?.app,x=m?.stats?.()||{},p=m?.renderer?.domElement||document.getElementById("scene"),g=m?.quality?.snapshot?.()||null;let M=null;try{const y=m?.renderer?.getContext?.();if(y){const _=y.getExtension("WEBGL_debug_renderer_info");M={vendor:_?y.getParameter(_.UNMASKED_VENDOR_WEBGL):y.getParameter(y.VENDOR),renderer:_?y.getParameter(_.UNMASKED_RENDERER_WEBGL):y.getParameter(y.RENDERER),version:y.getParameter(y.VERSION),shading:y.getParameter(y.SHADING_LANGUAGE_VERSION),maxTextureSize:y.getParameter(y.MAX_TEXTURE_SIZE),contextLost:y.isContextLost()}}}catch(y){M={error:String(y)}}return{version:Ch,generatedAt:new Date().toISOString(),url:location.href.split("?")[0],mode:window.__evergreen?.mode||(m?m.mode:"app-not-started"),ready:!!window.__evergreen?.ready,failureLayer:m?x.health?.contextLostCount?"graphics-context":x.software?"software-renderer":"none-detected":"page-startup",userAgent:navigator.userAgent,browser:dM(navigator.userAgent),isWeChat:/MicroMessenger/i.test(navigator.userAgent),language:navigator.language,online:navigator.onLine,screen:{dpr:window.devicePixelRatio||1,viewport:[window.innerWidth,window.innerHeight],canvasCss:p?[p.clientWidth,p.clientHeight]:null,canvasBuffer:p?[p.width,p.height]:null,rendererPixelRatio:m?.renderer?.getPixelRatio?.()??null},webgl:M||Ph(),quality:g,scene:m?{fps:x.fps,drawCalls:x.drawCalls,triangles:x.triangles,points:x.points,textures:x.textures,programs:x.programs,geometries:x.geometries,treeScheme:x.treeScheme,dpr:x.dpr,size:x.size}:null,forest:m?.environmentV5?.getForestState?.()||null,treeTextures:m?.tree?.getTextureSnapshot?.()||null,assets:m?.assets?.snapshot?.()||null,audio:x.music||m?.music?.state||null,boot:{phases:m?.bootPhases||null,firstFrameAt:x.health?.firstFrameAt??null,loading:x.loading||null},health:x.health||null,navigation:pM(),resources:fM(),errors:[...e||[],...x.errors||[]].slice(-30),privacy:"No photo bytes, letter text, location or account identifiers included."}}function h(){try{c=l(),n.textContent=JSON.stringify(c,null,2)}catch(m){n.textContent=JSON.stringify({version:Ch,generatedAt:new Date().toISOString(),fatal:String(m),userAgent:navigator.userAgent,webgl:Ph()},null,2)}}async function u(){const m=n.textContent||"";try{await navigator.clipboard.writeText(m),a.textContent="已复制"}catch{const x=document.createElement("textarea");x.value=m,x.style.position="fixed",x.style.opacity="0",document.body.appendChild(x),x.select(),document.execCommand("copy"),x.remove(),a.textContent="已复制"}setTimeout(()=>{a.textContent="复制报告"},1800)}function d(){const m=new Blob([n.textContent||""],{type:"application/json"}),x=URL.createObjectURL(m),p=document.createElement("a");p.href=x,p.download=`evergreen-v8-diag-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.json`,p.click(),setTimeout(()=>URL.revokeObjectURL(x),1e3)}s.addEventListener("click",()=>{t.classList.add("is-hidden")}),r.addEventListener("click",h),a.addEventListener("click",u),o.addEventListener("click",d),h();const f=window.setInterval(h,1500);return window.addEventListener("pagehide",()=>window.clearInterval(f),{once:!0}),{refresh:h,get report(){return c}}}mM();function Lh(){window.__EVERGREEN_MAIN_LOADED__=!0;try{const i=new uM;ku()}catch(i){console.error("[evergreen] failed to start",i);const e=document.getElementById("fallback"),t=document.getElementById("loading");e&&(e.hidden=!1),t&&t.classList.add("is-done")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Lh,{once:!0}):Lh();
