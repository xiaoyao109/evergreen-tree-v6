(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const ol="187",Vu=0,tc=1,Wu=2,Zr=1,Xu=2,zs=3,Di=0,en=1,mt=2,Pi=0,xi=1,Ct=2,nc=3,ic=4,qu=5,as=100,Yu=101,$u=102,Zu=103,Ku=104,Ju=200,Qu=201,ju=202,ed=203,Fh=204,Oh=205,td=206,nd=207,id=208,sd=209,rd=210,ad=211,od=212,ld=213,cd=214,fo=0,po=1,mo=2,Xs=3,go=4,vo=5,xo=6,_o=7,Bh=0,hd=1,ud=2,ti=0,ll=1,cl=2,hl=3,pa=4,ul=5,dl=6,fl=7,zh=300,us=301,qs=302,wa=303,Ea=304,tn=1e3,ln=1001,Mo=1002,Yt=1003,dd=1004,hr=1005,Wt=1006,Ta=1007,cn=1008,vn=1009,kh=1010,Gh=1011,Ys=1012,pl=1013,Hn=1014,Pn=1015,hn=1016,ml=1017,gl=1018,ds=1020,Hh=35902,Vh=35899,Wh=1021,Xh=1022,kn=1023,Mi=1026,vi=1027,vl=1028,xl=1029,Ni=1030,_l=1031,Ml=1033,Kr=33776,Jr=33777,Qr=33778,jr=33779,So=35840,yo=35841,bo=35842,wo=35843,Eo=36196,To=37492,Ao=37496,Ro=37488,Co=37489,na=37490,Po=37491,Lo=37808,Io=37809,Do=37810,No=37811,Uo=37812,Fo=37813,Oo=37814,Bo=37815,zo=37816,ko=37817,Go=37818,Ho=37819,Vo=37820,Wo=37821,Xo=36492,qo=36494,Yo=36495,$o=36283,Zo=36284,ia=36285,Ko=36286,fd=3200,Jo=0,pd=1,Bn="",xt="srgb",sa="srgb-linear",ra="linear",Mt="srgb",Aa=7680,md=519,gd=512,vd=513,xd=514,qh=515,_d=516,Md=517,Yh=518,$h=519,Zh=35044,sc="300 es",Ln=2e3,$s=2001;function Sd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=Zs("canvas");return i.style.display="block",i}const rc={};function aa(...i){const e="THREE."+i.shift();console.log(e,...i)}function Kh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Kh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ls(...i){const e=i.join(" ");e in rc||(rc[e]=!0,je(...i))}function bd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const wd={[fo]:fo,[mo]:xo,[go]:go,[Xs]:vo,[po]:po,[xo]:mo,[_o]:_o,[vo]:Xs};class Oi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ac=1234567;const cs=Math.PI/180,Ks=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Sl(i,e){return(i%e+e)%e}function Ed(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Td(i,e,t){return i!==e?(t-i)/(e-i):0}function Hs(i,e,t){return(1-t)*i+t*e}function Ad(i,e,t,n){return Hs(i,e,1-Math.exp(-t*n))}function Rd(i,e=1){return e-Math.abs(Sl(i,e*2)-e)}function Cd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ld(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Id(i,e){return i+Math.random()*(e-i)}function Dd(i){return i*(.5-Math.random())}function Nd(i){i!==void 0&&(ac=i);let e=ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ud(i){return i*cs}function Fd(i){return i*Ks}function Od(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Bd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*f,o*h,o*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function bl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const jn={DEG2RAD:cs,RAD2DEG:Ks,generateUUID:ri,clamp:ot,euclideanModulo:Sl,mapLinear:Ed,inverseLerp:Td,lerp:Hs,damp:Ad,pingpong:Rd,smoothstep:Cd,smootherstep:Pd,randInt:Ld,randFloat:Id,randFloatSpread:Dd,seededRandom:Nd,degToRad:Ud,radToDeg:Fd,isPowerOfTwo:Od,ceilPowerOfTwo:Bd,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:zd,normalize:bl,denormalize:yl},kl=class kl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kl.prototype.isVector2=!0;let le=kl;class Vn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==m){let p=l*d+c*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+m*o,u=u*g+v*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gl=class Gl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gl.prototype.isVector3=!0;let w=Gl;const Ra=new w,oc=new Vn,Hl=class Hl{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],M=s[4],S=s[7],T=s[2],R=s[5],x=s[8];return r[0]=a*v+o*_+l*T,r[3]=a*p+o*M+l*R,r[6]=a*g+o*S+l*x,r[1]=c*v+h*_+u*T,r[4]=c*p+h*M+u*R,r[7]=c*g+h*S+u*x,r[2]=d*v+f*_+m*T,r[5]=d*p+f*M+m*R,r[8]=d*g+f*S+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ls("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return ls("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return ls("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hl.prototype.isMatrix3=!0;let et=Hl;const Ca=new et,lc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kd(){const i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),i}const dt=kd();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Gd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Zs("canvas")),Hi.width=e.width,Hi.height=e.height;const s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Hd=0;class wl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Gd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let Vd=0;const La=new w;class $t extends Oi{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=ln,s=ln,r=Wt,a=cn,o=kn,l=vn,c=$t.DEFAULT_ANISOTROPY,h=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ri(),this.name="",this.source=new wl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(La).x}get height(){return this.source.getSize(La).y}get depth(){return this.source.getSize(La).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tn:e.x=e.x-Math.floor(e.x);break;case ln:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tn:e.y=e.y-Math.floor(e.y);break;case ln:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=zh;$t.DEFAULT_ANISOTROPY=1;const Vl=class Vl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,S=(f+1)/2,T=(g+1)/2,R=(h+d)/4,x=(u+v)/4,y=(m+p)/4;return M>S&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=x/n):S>T?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=R/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=y/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vl.prototype.isVector4=!0;let At=Vl;class Wd extends Oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new wl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Qh extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xd extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fa=class fa{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,p)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qd,e,Yd)}lookAt(e,t,n){const s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),li.crossVectors(n,pn),li.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),li.crossVectors(n,pn)),li.normalize(),ur.crossVectors(pn,li),s[0]=li.x,s[4]=ur.x,s[8]=pn.x,s[1]=li.y,s[5]=ur.y,s[9]=pn.y,s[2]=li.z,s[6]=ur.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],S=n[11],T=n[15],R=s[0],x=s[4],y=s[8],U=s[12],C=s[1],D=s[5],B=s[9],W=s[13],F=s[2],Y=s[6],$=s[10],P=s[14],N=s[3],L=s[7],k=s[11],H=s[15];return r[0]=a*R+o*C+l*F+c*N,r[4]=a*x+o*D+l*Y+c*L,r[8]=a*y+o*B+l*$+c*k,r[12]=a*U+o*W+l*P+c*H,r[1]=h*R+u*C+d*F+f*N,r[5]=h*x+u*D+d*Y+f*L,r[9]=h*y+u*B+d*$+f*k,r[13]=h*U+u*W+d*P+f*H,r[2]=m*R+v*C+p*F+g*N,r[6]=m*x+v*D+p*Y+g*L,r[10]=m*y+v*B+p*$+g*k,r[14]=m*U+v*W+p*P+g*H,r[3]=_*R+M*C+S*F+T*N,r[7]=_*x+M*D+S*Y+T*L,r[11]=_*y+M*B+S*$+T*k,r[15]=_*U+M*W+S*P+T*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],_=l*f-c*d,M=o*f-c*u,S=o*d-l*u,T=a*f-c*h,R=a*d-l*h,x=a*u-o*h;return t*(v*_-p*M+g*S)-n*(m*_-p*T+g*R)+s*(m*M-v*T+g*x)-r*(m*S-v*R+p*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=t*o-n*a,M=t*l-s*a,S=t*c-r*a,T=n*l-s*o,R=n*c-r*o,x=s*c-r*l,y=h*v-u*m,U=h*p-d*m,C=h*g-f*m,D=u*p-d*v,B=u*g-f*v,W=d*g-f*p,F=_*W-M*B+S*D+T*C-R*U+x*y;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const Y=1/F;return e[0]=(o*W-l*B+c*D)*Y,e[1]=(s*B-n*W-r*D)*Y,e[2]=(v*x-p*R+g*T)*Y,e[3]=(d*R-u*x-f*T)*Y,e[4]=(l*C-a*W-c*U)*Y,e[5]=(t*W-s*C+r*U)*Y,e[6]=(p*S-m*x-g*M)*Y,e[7]=(h*x-d*S+f*M)*Y,e[8]=(a*B-o*C+c*y)*Y,e[9]=(n*C-t*B-r*y)*Y,e[10]=(m*R-v*S+g*_)*Y,e[11]=(u*S-h*R-f*_)*Y,e[12]=(o*U-a*D-l*y)*Y,e[13]=(t*D-n*U+s*y)*Y,e[14]=(v*M-m*T-p*_)*Y,e[15]=(h*T-u*M+d*_)*Y,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,_=l*c,M=l*h,S=l*u,T=n.x,R=n.y,x=n.z;return s[0]=(1-(v+g))*T,s[1]=(f+S)*T,s[2]=(m-M)*T,s[3]=0,s[4]=(f-S)*R,s[5]=(1-(d+g))*R,s[6]=(p+_)*R,s[7]=0,s[8]=(m+M)*x,s[9]=(p-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),l=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);const c=1/a,h=1/o,u=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Ln,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Ln)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===$s)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ln,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Ln)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===$s)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fa.prototype.isMatrix4=!0;let ct=fa;const Vi=new w,En=new ct,qd=new w(0,0,0),Yd=new w(1,1,1),li=new w,ur=new w,pn=new w,hc=new ct,uc=new Vn;class Wn{constructor(e=0,t=0,n=0,s=Wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wn.DEFAULT_ORDER="XYZ";class El{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let $d=0;const dc=new w,Wi=new Vn,Yn=new ct,dr=new w,bs=new w,Zd=new w,Kd=new Vn,fc=new w(1,0,0),pc=new w(0,1,0),mc=new w(0,0,1),gc={type:"added"},Jd={type:"removed"},Xi={type:"childadded",child:null},Ia={type:"childremoved",child:null};class Et extends Oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();const e=new w,t=new Wn,n=new Vn,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new et}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=Et.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new El,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dr.copy(e):dr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(bs,dr,this.up):Yn.lookAt(dr,bs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Yn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jd),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,e,Zd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Kd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Et.DEFAULT_UP=new w(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Qd={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Na(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class xe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=Sl(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Na(a,r,e+1/3),this.g=Na(a,r,e),this.b=Na(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){const n=jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.workingToColorSpace(jt.copy(this),e),Math.round(ot(jt.r*255,0,255))*65536+Math.round(ot(jt.g*255,0,255))*256+Math.round(ot(jt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=xt){dt.workingToColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ci),this.setHSL(ci.h+e,ci.s+t,ci.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ci),e.getHSL(fr);const n=Hs(ci.h,fr.h,t),s=Hs(ci.s,fr.s,t),r=Hs(ci.l,fr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new xe;xe.NAMES=jh;class Tl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new Tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class eu extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Tn=new w,$n=new w,Ua=new w,Zn=new w,qi=new w,Yi=new w,vc=new w,Fa=new w,Oa=new w,Ba=new w,za=new At,ka=new At,Ga=new At;class xn{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),$n.subVectors(n,t),Ua.subVectors(e,t);const a=Tn.dot(Tn),o=Tn.dot($n),l=Tn.dot(Ua),c=$n.dot($n),h=$n.dot(Ua),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return za.setScalar(0),ka.setScalar(0),Ga.setScalar(0),za.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),Ga.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(za,r.x),a.addScaledVector(ka,r.y),a.addScaledVector(Ga,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),$n.subVectors(e,t),Tn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Tn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Fa.subVectors(e,n);const l=qi.dot(Fa),c=Yi.dot(Fa);if(l<=0&&c<=0)return t.copy(n);Oa.subVectors(e,s);const h=qi.dot(Oa),u=Yi.dot(Oa);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(qi,a);Ba.subVectors(e,r);const f=qi.dot(Ba),m=Yi.dot(Ba);if(m>=0&&f<=m)return t.copy(r);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Yi,o);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return vc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(vc,o);const g=1/(p+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bi{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(e.matrixWorld),this.union(pr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),mr.subVectors(this.max,ws),$i.subVectors(e.a,ws),Zi.subVectors(e.b,ws),Ki.subVectors(e.c,ws),hi.subVectors(Zi,$i),ui.subVectors(Ki,Zi),Ti.subVectors($i,Ki);let t=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Ti.z,Ti.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Ti.z,0,-Ti.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Ti.y,Ti.x,0];return!Ha(t,$i,Zi,Ki,mr)||(t=[1,0,0,0,1,0,0,0,1],!Ha(t,$i,Zi,Ki,mr))?!1:(gr.crossVectors(hi,ui),t=[gr.x,gr.y,gr.z],Ha(t,$i,Zi,Ki,mr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Kn=[new w,new w,new w,new w,new w,new w,new w,new w],An=new w,pr=new Bi,$i=new w,Zi=new w,Ki=new w,hi=new w,ui=new w,Ti=new w,ws=new w,mr=new w,gr=new w,Ai=new w;function Ha(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ai.fromArray(i,r);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),h=n.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ut=new w,vr=new le;let jd=0;class nt extends Oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=e!==void 0?ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bl(e,this.array)}}class tu extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nu extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const ef=new Bi,Es=new w,Va=new w;class zi{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):ef.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Es,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Va.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Va)),this.expandByPoint(Es.copy(e.center).sub(Va))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let tf=0;const Mn=new ct,Wa=new Et,Ji=new w,mn=new Bi,Ts=new Bi,kt=new w;class ft extends Oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sd(e)?nu:tu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(mn.min,Ts.min),mn.expandByPoint(kt),kt.addVectors(mn.max,Ts.max),mn.expandByPoint(kt)):(mn.expandByPoint(Ts.min),mn.expandByPoint(Ts.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(Ji.fromBufferAttribute(e,c),kt.add(Ji)),s=Math.max(s,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new w,l[U]=new w;const h=new w,u=new w,d=new w,f=new le,m=new le,v=new le,p=new w,g=new w;function _(U,C,D){c[U]=c[C]=c[D]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(B),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),o[U].add(p),o[C].add(p),o[D].add(p),l[U].add(g),l[C].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,C=M.length;U<C;++U){const D=M[U],B=D.start,W=D.count;for(let F=B,Y=B+W;F<Y;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const S=new w,T=new w,R=new w,x=new w;function y(U){R.fromBufferAttribute(s,U),x.copy(R);const C=o[U];S.copy(C),S.sub(R.multiplyScalar(R.dot(C))).normalize(),T.crossVectors(x,C);const B=T.dot(l[U])<0?-1:1;a.setXYZW(U,S.x,S.y,S.z,B)}for(let U=0,C=n.count;U<C;++U)c[U]&&y(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)d[m++]=c[f++]}return new nt(d,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const sn=new w;class oa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):bl(e,this.data.array)}}const Xa=new w,sf=new w,rf=new et;class mi{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Xa.subVectors(n,t).cross(sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Xa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||rf.getNormalMatrix(e),s=this.coplanarPoint(Xa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let af=0;class yi extends Oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=xi,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fh,this.blendDst=Oh,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new mi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ii extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qi;const As=new w,ji=new w,es=new w,ts=new le,Rs=new le,iu=new ct,xr=new w,Cs=new w,_r=new w,_c=new le,qa=new le,Mc=new le;class _i extends Et{constructor(e=new ii){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nf(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new oa(n,3,0,!1)),Qi.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&pt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),iu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Mr(xr.set(-.5,-.5,0),es,a,ji,s,r),Mr(Cs.set(.5,-.5,0),es,a,ji,s,r),Mr(_r.set(.5,.5,0),es,a,ji,s,r),_c.set(0,0),qa.set(1,0),Mc.set(1,1);let o=e.ray.intersectTriangle(xr,Cs,_r,!1,As);if(o===null&&(Mr(Cs.set(-.5,.5,0),es,a,ji,s,r),qa.set(0,1),o=e.ray.intersectTriangle(xr,_r,Cs,!1,As),o===null))return;const l=e.ray.origin.distanceTo(As);l<e.near||l>e.far||t.push({distance:l,point:As.clone(),uv:xn.getInterpolation(As,xr,Cs,_r,_c,qa,Mc,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Mr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Rs.x=r*ts.x-s*ts.y,Rs.y=s*ts.x+r*ts.y):Rs.copy(ts),i.copy(e),i.x+=Rs.x,i.y+=Rs.y,i.applyMatrix4(iu)}const Jn=new w,Ya=new w,Sr=new w,yr=new w;class ga{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Jn.copy(this.origin).addScaledVector(this.direction,t),Jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ya.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),yr.copy(this.origin).sub(Ya);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=yr.dot(this.direction),l=-yr.dot(Sr),c=yr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ya).addScaledVector(Sr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Jn.subVectors(e.center,this.origin);const n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Jn)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,S=Math.abs(l),T=Math.abs(c),R=Math.abs(h);let x,y,U,C,D,B,W,F,Y,$,P,N;if(S>=T&&S>=R?(U=l,B=u,Y=m,N=g,l>=0?(x=c,y=h,C=d,D=f,W=v,F=p,$=_,P=M):(x=h,y=c,C=f,D=d,W=p,F=v,$=M,P=_)):T>=R?(U=c,B=d,Y=v,N=_,c>=0?(x=h,y=l,C=f,D=u,W=p,F=m,$=M,P=g):(x=l,y=h,C=u,D=f,W=m,F=p,$=g,P=M)):(U=h,B=f,Y=p,N=M,h>=0?(x=l,y=c,C=u,D=d,W=m,F=v,$=g,P=_):(x=c,y=l,C=d,D=u,W=v,F=m,$=_,P=g)),U===0)return null;const L=x/U,k=y/U,H=1/U,K=C-L*B,re=D-k*B,X=W-L*Y,ae=F-k*Y,Se=$-L*N,me=P-k*N,pe=Se*ae-me*X,_e=K*me-re*Se,He=X*re-ae*K;if(s){if(pe<0||_e<0||He<0)return null}else if((pe<0||_e<0||He<0)&&(pe>0||_e>0||He>0))return null;const Me=pe+_e+He;if(Me===0)return null;const Fe=H*(pe*B+_e*Y+He*N);return(Me>0?Fe<0:Fe>0)?null:this.at(Fe/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new ct,Ri=new ga,br=new zi,yc=new w,wr=new w,Er=new w,Tr=new w,$a=new w,Ar=new w,bc=new w,Rr=new w;class Je extends Et{constructor(e=new ft,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&($a.fromBufferAttribute(u,e),a?Ar.addScaledVector($a,h):Ar.addScaledVector($a.sub(t),h))}t.add(Ar)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(br.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(br,yc)===null||Ri.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,T=M;S<T;S+=3){const R=o.getX(S),x=o.getX(S+1),y=o.getX(S+2);s=Cr(this,g,e,n,c,h,u,R,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=o.getX(p),M=o.getX(p+1),S=o.getX(p+2);s=Cr(this,a,e,n,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let S=_,T=M;S<T;S+=3){const R=S,x=S+1,y=S+2;s=Cr(this,g,e,n,c,h,u,R,x,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=p,M=p+1,S=p+2;s=Cr(this,a,e,n,c,h,u,_,M,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function of(i,e,t,n,s,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Di,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Rr);return c<t.near||c>t.far?null:{distance:c,point:Rr.clone(),object:i}}function Cr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,wr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Tr);const h=of(i,e,t,n,wr,Er,Tr,bc);if(h){const u=new w;xn.getBarycoord(bc,wr,Er,Tr,u),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,u,new le)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new w,materialIndex:0};xn.getNormal(wr,Er,Tr,d.normal),h.face=d,h.barycoord=u}return h}class su extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Yt,h=Yt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Li extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new ct,wc=new ct,Pr=[],Ec=new Bi,lf=new ct,Ps=new Je,Ls=new zi;class Gt extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Li(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ec.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ls.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ps.geometry=this.geometry,Ps.material=this.material,Ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(n),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),wc.multiplyMatrices(n,ns),Ps.matrixWorld=wc,Ps.raycast(e,Pr);for(let a=0,o=Pr.length;a<o;a++){const l=Pr[a];l.instanceId=r,l.object=this,t.push(l)}Pr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Li(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new su(new Float32Array(s*this.count),s,this.count,vl,Pn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ci=new zi,cf=new le(.5,.5),Lr=new w;class Js{constructor(e=new mi,t=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],S=r[14],T=r[15];if(s[0].setComponents(c-a,f-h,g-m,T-_).normalize(),s[1].setComponents(c+a,f+h,g+m,T+_).normalize(),s[2].setComponents(c+o,f+u,g+v,T+M).normalize(),s[3].setComponents(c-o,f-u,g-v,T-M).normalize(),n)s[4].setComponents(l,d,p,S).normalize(),s[5].setComponents(c-l,f-d,g-p,T-S).normalize();else if(s[4].setComponents(c-l,f-d,g-p,T-S).normalize(),t===Ln)s[5].setComponents(c+l,f+d,g+p,T+S).normalize();else if(t===$s)s[5].setComponents(l,d,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);const t=cf.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Lr.x=s.normal.x>0?e.max.x:e.min.x,Lr.y=s.normal.y>0?e.max.y:e.min.y,Lr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tc=new ct;class Al{constructor(){this.coordinateSystem=Ln,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Js),n[s].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Js),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Al().copy(this)}}class Rl extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new w,ca=new w,Ac=new ct,Is=new ga,Ir=new zi,Za=new w,Rc=new w;class hf extends Et{constructor(e=new ft,t=new Rl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new $e(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(s),Ir.radius+=r,e.ray.intersectsSphere(Ir)===!1)return;Ac.copy(s).invert(),Is.copy(e.ray).applyMatrix4(Ac);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){const g=h.getX(v),_=h.getX(v+1),M=Dr(this,e,Is,l,g,_,v);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=Dr(this,e,Is,l,v,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=c){const g=Dr(this,e,Is,l,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Dr(this,e,Is,l,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Dr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),t.distanceSqToSegment(la,ca,Za,Rc)>n)return;Za.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Za);if(!(c<e.near||c>e.far))return{distance:c,point:Rc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Cc=new w,Pc=new w;class ru extends hf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cc.fromBufferAttribute(t,s),Pc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cc.distanceTo(Pc);e.setAttribute("lineDistance",new $e(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uf extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lc=new ct,Qo=new ga,Nr=new zi,Ur=new w;class In extends Et{constructor(e=new ft,t=new uf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(s),Nr.radius+=r,e.ray.intersectsSphere(Nr)===!1)return;Lc.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(Lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const p=c.getX(m);Ur.fromBufferAttribute(u,p),Ic(Ur,p,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Ur.fromBufferAttribute(u,m),Ic(Ur,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ic(i,e,t,n,s,r,a){const o=Qo.distanceSqToPoint(i);if(o<t){const l=new w;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Cl extends $t{constructor(e=[],t=us,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class on extends $t{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs extends $t{constructor(e,t,n=Hn,s,r,a,o=Yt,l=Yt,c,h=Mi,u=1){if(h!==Mi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class au extends fs{constructor(e,t=Hn,n=us,s,r,a=Yt,o=Yt,l,c=Mi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ou extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ki extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function m(v,p,g,_,M,S,T,R,x,y,U){const C=S/x,D=T/y,B=S/2,W=T/2,F=R/2,Y=x+1,$=y+1;let P=0,N=0;const L=new w;for(let k=0;k<$;k++){const H=k*D-W;for(let K=0;K<Y;K++){const re=K*C-B;L[v]=re*_,L[p]=H*M,L[g]=F,c.push(L.x,L.y,L.z),L[v]=0,L[p]=0,L[g]=R>0?1:-1,h.push(L.x,L.y,L.z),u.push(K/x),u.push(1-k/y),P+=1}}for(let k=0;k<y;k++)for(let H=0;H<x;H++){const K=d+H+Y*k,re=d+H+Y*(k+1),X=d+(H+1)+Y*(k+1),ae=d+(H+1)+Y*k;l.push(K,re,ae),l.push(re,X,ae),N+=6}o.addGroup(f,N,U),f+=N,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ki(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class va extends ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new w,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class dn extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],p=n/2;let g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function _(){const S=new w,T=new w;let R=0;const x=(t-e)/n;for(let y=0;y<=r;y++){const U=[],C=y/r,D=C*(t-e)+e;for(let B=0;B<=s;B++){const W=B/s,F=W*l+o,Y=Math.sin(F),$=Math.cos(F);T.x=D*Y,T.y=-C*n+p,T.z=D*$,u.push(T.x,T.y,T.z),S.set(Y,x,$).normalize(),d.push(S.x,S.y,S.z),f.push(W,1-C),U.push(m++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<r;U++){const C=v[U][y],D=v[U+1][y],B=v[U+1][y+1],W=v[U][y+1];(e>0||U!==0)&&(h.push(C,D,W),R+=3),(t>0||U!==r-1)&&(h.push(D,B,W),R+=3)}c.addGroup(g,R,0),g+=R}function M(S){const T=m,R=new le,x=new w;let y=0;const U=S===!0?e:t,C=S===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*C,0),d.push(0,C,0),f.push(.5,.5),m++;const D=m;for(let B=0;B<=s;B++){const F=B/s*l+o,Y=Math.cos(F),$=Math.sin(F);x.x=U*$,x.y=p*C,x.z=U*Y,u.push(x.x,x.y,x.z),d.push(0,C,0),R.x=Y*.5+.5,R.y=$*.5*C+.5,f.push(R.x,R.y),m++}for(let B=0;B<s;B++){const W=T+B,F=D+B;S===!0?h.push(F,F+1,W):h.push(F+1,F,W),y+=3}c.addGroup(g,y,S===!0?1:2),g+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rr extends dn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Fr=new w,Or=new w,Ka=new w,Br=new xn;class df extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(cs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:p,c:g}=Br;if(v.fromBufferAttribute(o,c[0]),p.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Br.getNormal(Ka),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const M=(_+1)%3,S=u[_],T=u[M],R=Br[h[_]],x=Br[h[M]],y=`${S}_${T}`,U=`${T}_${S}`,C=d.get(U);C?(Ka.dot(C.normal)<=r&&(f.push(R.x,R.y,R.z),f.push(x.x,x.y,x.z)),d.set(U,null)):d.has(y)||d.set(y,{index0:c[_],index1:c[M],normal:Ka.clone()})}}for(const m of d.values())if(m){const{index0:v,index1:p}=m;Fr.fromBufferAttribute(o,v),Or.fromBufferAttribute(o,p),f.push(Fr.x,Fr.y,Fr.z),f.push(Or.x,Or.y,Or.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Xn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new w,s=[],r=[],a=[],o=new w,l=new ct;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ot(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ot(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Pl extends Xn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ff extends Pl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ll(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Dc=new w,Nc=new w,Ja=new Ll,Qa=new Ll,ja=new Ll;class Qs extends Xn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Ja.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,v,p),Qa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,v,p),ja.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Qa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ja.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ja.calc(l),Qa.calc(l),ja.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function pf(i,e){const t=1-i;return t*t*e}function mf(i,e){return 2*(1-i)*i*e}function gf(i,e){return i*i*e}function Vs(i,e,t,n){return pf(i,e)+mf(i,t)+gf(i,n)}function vf(i,e){const t=1-i;return t*t*t*e}function xf(i,e){const t=1-i;return 3*t*t*i*e}function _f(i,e){return 3*(1-i)*i*i*e}function Mf(i,e){return i*i*i*e}function Ws(i,e,t,n,s){return vf(i,e)+xf(i,t)+_f(i,n)+Mf(i,s)}class lu extends Xn{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Sf extends Xn{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ws(e,s.x,r.x,a.x,o.x),Ws(e,s.y,r.y,a.y,o.y),Ws(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cu extends Xn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yf extends Xn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends Xn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xa extends Xn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Vs(e,s.x,r.x,a.x),Vs(e,s.y,r.y,a.y),Vs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uu extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,l.x,c.x,h.x,u.x),Uc(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new le().fromArray(s))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:ff,CatmullRomCurve3:Qs,CubicBezierCurve:lu,CubicBezierCurve3:Sf,EllipseCurve:Pl,LineCurve:cu,LineCurve3:yf,QuadraticBezierCurve:hu,QuadraticBezierCurve3:xa,SplineCurve:uu});class bf extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class ps extends bf{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cu(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new hu(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new lu(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new uu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){const c=new Pl(e,t,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Dn extends ps{constructor(e){super(e),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ps().fromJSON(s))}return this}}function wf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=du(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Cf(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){const f=i[d],m=i[d+1];f<o&&(o=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return js(r,a,t,o,l,c,0),a}function du(i,e,t,n,s){let r;if(s===kf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fc(a/n|0,i[a],i[a+1],r);return r&&ms(r,r.next)&&(tr(r),r=r.next),r}function Ui(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ms(t,t.next)||Rt(t.prev,t,t.next)===0)){if(tr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function js(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Nf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Tf(i,n,s,r):Ef(i)){e.push(l.i,i.i,c.i),tr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Af(Ui(i),e),js(i,e,t,n,s,r,2)):a===2&&Rf(i,e,t,n,s,r):js(Ui(i),e,t,n,s,r,1);break}}}function Ef(i){const e=i.prev,t=i,n=i.next;if(Rt(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&ks(s,o,r,l,a,c,m.x,m.y)&&Rt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Tf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(Rt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),m=Math.min(h,u,d),v=Math.max(o,l,c),p=Math.max(h,u,d),g=jo(f,m,e,t,n),_=jo(v,p,e,t,n);let M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ks(o,h,l,u,c,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=f&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&ks(o,h,l,u,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&ks(o,h,l,u,c,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=_;){if(S.x>=f&&S.x<=v&&S.y>=m&&S.y<=p&&S!==s&&S!==a&&ks(o,h,l,u,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Af(i,e){let t=i;do{const n=t.prev,s=t.next.next;!ms(n,s)&&pu(n,t,t.next,s)&&er(n,s)&&er(s,n)&&(e.push(n.i,t.i,s.i),tr(t),tr(t.next),t=i=s),t=t.next}while(t!==i);return Ui(t)}function Rf(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Of(a,o)){let l=mu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),js(a,e,t,n,s,r,0),js(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cf(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=du(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ff(c))}s.sort(Pf);for(let r=0;r<s.length;r++)t=Lf(s[r],t);return t}function Pf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Lf(i,e){const t=If(i,e);if(!t)return e;const n=mu(t,i);return Ui(n,n.next),Ui(t,t.next)}function If(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(ms(i,t))return t;do{if(ms(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fu(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);er(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Df(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Df(i,e){return Rt(i.prev,i,e.prev)<0&&Rt(e.next,i,i.next)<0}function Nf(i,e,t,n){let s=i;do s.z===0&&(s.z=jo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Uf(s)}function Uf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function jo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Ff(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function ks(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&fu(i,e,t,n,s,r,a,o)}function Of(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Bf(i,e)&&(er(i,e)&&er(e,i)&&zf(i,e)&&(Rt(i.prev,i,e.prev)||Rt(i,e.prev,e))||ms(i,e)&&Rt(i.prev,i,i.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ms(i,e){return i.x===e.x&&i.y===e.y}function pu(i,e,t,n){const s=kr(Rt(i,e,t)),r=kr(Rt(i,e,n)),a=kr(Rt(t,n,i)),o=kr(Rt(t,n,e));return!!(s!==r&&a!==o||s===0&&zr(i,t,e)||r===0&&zr(i,n,e)||a===0&&zr(t,i,n)||o===0&&zr(t,e,n))}function zr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function kr(i){return i>0?1:i<0?-1:0}function Bf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function er(i,e){return Rt(i.prev,i,i.next)<0?Rt(i,e,i.next)>=0&&Rt(i,i.prev,e)>=0:Rt(i,e,i.prev)<0||Rt(i,i.next,e)<0}function zf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mu(i,e){const t=el(i.i,i.x,i.y),n=el(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fc(i,e,t,n){const s=el(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function el(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function kf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Gf{static triangulate(e,t,n=2){return wf(e,t,n)}}class ei{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ei.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Oc(e),Bc(n,e);let a=e.length;t.forEach(Oc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Bc(n,t[l]);const o=Gf.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Oc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class si extends ft{constructor(e=new Dn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Hf;let M,S=!1,T,R,x,y;if(g){M=g.getSpacedPoints(h),S=!0,d=!1;const te=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,te),R=new w,x=new w,y=new w}d||(p=0,f=0,m=0,v=0);const U=o.extractPoints(c);let C=U.shape;const D=U.holes;if(!ei.isClockWise(C)){C=C.reverse();for(let te=0,ue=D.length;te<ue;te++){const q=D[te];ei.isClockWise(q)&&(D[te]=q.reverse())}}function W(te){const q=10000000000000001e-36;let de=te[0];for(let V=1;V<=te.length;V++){const ve=V%te.length,Re=te[ve],Ge=Re.x-de.x,Ie=Re.y-de.y,z=Ge*Ge+Ie*Ie,A=Math.max(Math.abs(Re.x),Math.abs(Re.y),Math.abs(de.x),Math.abs(de.y)),he=q*A*A;if(z<=he){te.splice(ve,1),V--;continue}de=Re}}W(C),D.forEach(W);const F=D.length,Y=C;for(let te=0;te<F;te++){const ue=D[te];C=C.concat(ue)}function $(te,ue,q){return ue||pt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(ue,q)}const P=C.length;function N(te,ue,q){let de,V,ve;const Re=te.x-ue.x,Ge=te.y-ue.y,Ie=q.x-te.x,z=q.y-te.y,A=Re*Re+Ge*Ge,he=Re*z-Ge*Ie;if(Math.abs(he)>Number.EPSILON){const fe=Math.sqrt(A),we=Math.sqrt(Ie*Ie+z*z),j=ue.x-Ge/fe,Ke=ue.y+Re/fe,Ee=q.x-z/we,ke=q.y+Ie/we,I=((Ee-j)*z-(ke-Ke)*Ie)/(Re*z-Ge*Ie);de=j+Re*I-te.x,V=Ke+Ge*I-te.y;const b=de*de+V*V;if(b<=2)return new le(de,V);ve=Math.sqrt(b/2)}else{let fe=!1;Re>Number.EPSILON?Ie>Number.EPSILON&&(fe=!0):Re<-Number.EPSILON?Ie<-Number.EPSILON&&(fe=!0):Math.sign(Ge)===Math.sign(z)&&(fe=!0),fe?(de=-Ge,V=Re,ve=Math.sqrt(A)):(de=Re,V=Ge,ve=Math.sqrt(A/2))}return new le(de/ve,V/ve)}const L=[];for(let te=0,ue=Y.length,q=ue-1,de=te+1;te<ue;te++,q++,de++)q===ue&&(q=0),de===ue&&(de=0),L[te]=N(Y[te],Y[q],Y[de]);const k=[];let H,K=L.concat();for(let te=0,ue=F;te<ue;te++){const q=D[te];H=[];for(let de=0,V=q.length,ve=V-1,Re=de+1;de<V;de++,ve++,Re++)ve===V&&(ve=0),Re===V&&(Re=0),H[de]=N(q[de],q[ve],q[Re]);k.push(H),K=K.concat(H)}let re;if(p===0)re=ei.triangulateShape(Y,D);else{const te=[],ue=[];for(let q=0;q<p;q++){const de=q/p,V=f*Math.cos(de*Math.PI/2),ve=m*Math.sin(de*Math.PI/2)+v;for(let Re=0,Ge=Y.length;Re<Ge;Re++){const Ie=$(Y[Re],L[Re],ve);_e(Ie.x,Ie.y,-V),de===0&&te.push(Ie)}for(let Re=0,Ge=F;Re<Ge;Re++){const Ie=D[Re];H=k[Re];const z=[];for(let A=0,he=Ie.length;A<he;A++){const fe=$(Ie[A],H[A],ve);_e(fe.x,fe.y,-V),de===0&&z.push(fe)}de===0&&ue.push(z)}}re=ei.triangulateShape(te,ue)}const X=re.length,ae=m+v;for(let te=0;te<P;te++){const ue=d?$(C[te],K[te],ae):C[te];S?(x.copy(T.normals[0]).multiplyScalar(ue.x),R.copy(T.binormals[0]).multiplyScalar(ue.y),y.copy(M[0]).add(x).add(R),_e(y.x,y.y,y.z)):_e(ue.x,ue.y,0)}for(let te=1;te<=h;te++)for(let ue=0;ue<P;ue++){const q=d?$(C[ue],K[ue],ae):C[ue];S?(x.copy(T.normals[te]).multiplyScalar(q.x),R.copy(T.binormals[te]).multiplyScalar(q.y),y.copy(M[te]).add(x).add(R),_e(y.x,y.y,y.z)):_e(q.x,q.y,u/h*te)}for(let te=p-1;te>=0;te--){const ue=te/p,q=f*Math.cos(ue*Math.PI/2),de=m*Math.sin(ue*Math.PI/2)+v;for(let V=0,ve=Y.length;V<ve;V++){const Re=$(Y[V],L[V],de);_e(Re.x,Re.y,u+q)}for(let V=0,ve=D.length;V<ve;V++){const Re=D[V];H=k[V];for(let Ge=0,Ie=Re.length;Ge<Ie;Ge++){const z=$(Re[Ge],H[Ge],de);S?_e(z.x,z.y+M[h-1].y,M[h-1].x+q):_e(z.x,z.y,u+q)}}}Se(),me();function Se(){const te=s.length/3;if(d){let ue=0,q=P*ue;for(let de=0;de<X;de++){const V=re[de];He(V[2]+q,V[1]+q,V[0]+q)}ue=h+p*2,q=P*ue;for(let de=0;de<X;de++){const V=re[de];He(V[0]+q,V[1]+q,V[2]+q)}}else{for(let ue=0;ue<X;ue++){const q=re[ue];He(q[2],q[1],q[0])}for(let ue=0;ue<X;ue++){const q=re[ue];He(q[0]+P*h,q[1]+P*h,q[2]+P*h)}}n.addGroup(te,s.length/3-te,0)}function me(){const te=s.length/3;let ue=0;pe(Y,ue),ue+=Y.length;for(let q=0,de=D.length;q<de;q++){const V=D[q];pe(V,ue),ue+=V.length}n.addGroup(te,s.length/3-te,1)}function pe(te,ue){let q=te.length;for(;--q>=0;){const de=q;let V=q-1;V<0&&(V=te.length-1);for(let ve=0,Re=h+p*2;ve<Re;ve++){const Ge=P*ve,Ie=P*(ve+1),z=ue+de+Ge,A=ue+V+Ge,he=ue+V+Ie,fe=ue+de+Ie;Me(z,A,he,fe)}}}function _e(te,ue,q){l.push(te),l.push(ue),l.push(q)}function He(te,ue,q){Fe(te),Fe(ue),Fe(q);const de=s.length/3,V=_.generateTopUV(n,s,de-3,de-2,de-1);Ue(V[0]),Ue(V[1]),Ue(V[2])}function Me(te,ue,q,de){Fe(te),Fe(ue),Fe(de),Fe(ue),Fe(q),Fe(de);const V=s.length/3,ve=_.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Ue(ve[0]),Ue(ve[1]),Ue(ve[3]),Ue(ve[1]),Ue(ve[2]),Ue(ve[3])}function Fe(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function Ue(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new si(n,e.options)}}const Hf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-m),new le(v,1-g)]:[new le(o,1-l),new le(h,1-u),new le(f,1-m),new le(p,1-g)]}};function Vf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gi extends ft{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new w,d=new le,f=new w,m=new w,v=new w;let p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){const M=n+_*h*s,S=Math.sin(M),T=Math.cos(M);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*S,u.y=e[R].y,u.z=e[R].x*T,a.push(u.x,u.y,u.z),d.x=_/t,d.y=R/(e.length-1),o.push(d.x,d.y);const x=l[3*R+0]*S,y=l[3*R+1],U=l[3*R+0]*T;c.push(x,y,U)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){const S=M+_*e.length,T=S,R=S+e.length,x=S+e.length+1,y=S+1;r.push(T,R,y),r.push(x,y,R)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.points,e.segments,e.phiStart,e.phiLength)}}class Pt extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const _=g*d-a;for(let M=0;M<c;M++){const S=M*u-r;m.push(S,-_,0),v.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){const M=_+c*g,S=_+c*(g+1),T=_+1+c*(g+1),R=_+1+c*g;f.push(M,S,R),f.push(S,T,R)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class _a extends ft{constructor(e=new Dn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function c(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const m=d.holes;ei.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const _=m[p];ei.isClockWise(_)===!0&&(m[p]=_.reverse())}const v=ei.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){const _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){const _=v[p],M=_[0]+u,S=_[1]+u,T=_[2]+u;n.push(M,S,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Wf(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new _a(n,e.curveSegments)}}function Wf(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class _n extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new w,d=new w,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const _=[],M=g/n,S=a+M*o,T=e*Math.cos(S),R=Math.sqrt(e*e-T*T);let x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){const U=y/t,C=s+U*r;u.x=-R*Math.cos(C),u.y=T,u.z=R*Math.sin(C),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(U+x,1-M),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const M=h[g][_+1],S=h[g][_],T=h[g+1][_],R=h[g+1][_+1];(g!==0||a>0)&&f.push(M,S,R),(g!==n-1||l<Math.PI)&&f.push(S,T,R)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ar extends ft{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new w,f=new w,m=new w;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let g=0;g<=s;g++){const _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const g=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,S=(s+1)*v+p;l.push(g,_,S),l.push(_,M,S)}this.setIndex(l),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class gs extends ft{constructor(e=new xa(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new w,l=new w,c=new le;let h=new w;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),_(),g()}function p(M){h=e.getPointAt(M/t,h);const S=a.normals[M],T=a.binormals[M];for(let R=0;R<=s;R++){const x=R/s*Math.PI*2,y=Math.sin(x),U=-Math.cos(x);l.x=U*S.x+y*T.x,l.y=U*S.y+y*T.y,l.z=U*S.z+y*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let S=1;S<=s;S++){const T=(s+1)*(M-1)+(S-1),R=(s+1)*M+(S-1),x=(s+1)*M+S,y=(s+1)*(M-1)+S;m.push(T,R,y),m.push(R,x,y)}}function _(){for(let M=0;M<=t;M++)for(let S=0;S<=s;S++)c.x=M/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new gs(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function vs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(zc(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=vs(i[t]);for(const s in n)e[s]=n[s]}return e}function zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const nr={clone:vs,merge:rn};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bt extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new w().fromArray(s.value);break;case"v4":this.uniforms[n].value=new At().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class vu extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class an extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ls('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class $f extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zf extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const eo={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class Kf{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jf=new Kf;class Il{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Il.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class Qf extends Il{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=eo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=is.get(a);u===void 0&&(u=[],is.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Zs("img");function l(){h(),t&&t(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),eo.remove(`image:${e}`);const d=is.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),eo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ii extends Il{constructor(e){super(e)}load(e,t,n,s){const r=new $t,a=new Qf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Dl extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class jf extends Dl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const to=new ct,Gc=new w,Hc=new w;class xu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Js,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){to.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(to,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(to)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gr=new w,Hr=new Vn,Nn=new w;class _u extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gr,Hr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Gr,Hr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gr,Hr,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const di=new w,Vc=new le,Wc=new le;class yn extends _u{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(di.x,di.y).multiplyScalar(-e/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-e/di.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Wc),t.subVectors(Wc,Vc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class ep extends xu{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}}class Cn extends Dl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ep}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nl extends _u{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class tp extends xu{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class no extends Dl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new tp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ss=-90,rs=1;class tl extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(ss,rs,e,t);s.layers=this.layers,this.add(s);const r=new yn(ss,rs,e,t);r.layers=this.layers,this.add(r);const a=new yn(ss,rs,e,t);a.layers=this.layers,this.add(a);const o=new yn(ss,rs,e,t);o.layers=this.layers,this.add(o);const l=new yn(ss,rs,e,t);l.layers=this.layers,this.add(l);const c=new yn(ss,rs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class np extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ip{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=sp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function sp(){this._document.hidden===!1&&this.reset()}const Xc=new ct;class rp{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new El,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):pt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return nl(e,this,n,t),n.sort(qc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nl(e[s],this,n,t);return n.sort(qc),n}}function qc(i,e){return i.distance-e.distance}function nl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)nl(r[a],e,t,!0)}}function Yc(i,e,t,n){const s=ap(n);switch(t){case Wh:return i*e;case vl:return i*e/s.components*s.byteLength;case xl:return i*e/s.components*s.byteLength;case Ni:return i*e*2/s.components*s.byteLength;case _l:return i*e*2/s.components*s.byteLength;case Xh:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case Ml:return i*e*4/s.components*s.byteLength;case Kr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yo:case wo:return Math.max(i,16)*Math.max(e,8)/4;case So:case bo:return Math.max(i,8)*Math.max(e,8)/2;case Eo:case To:case Ro:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ao:case na:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case qo:case Yo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $o:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(i){switch(i){case vn:case kh:return{byteLength:1,components:1};case Ys:case Gh:case hn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Hn:case pl:case Pn:return{byteLength:4,components:1};case Hh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ol}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ol);function Mu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function op(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cp=`#ifdef USE_ALPHAHASH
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
#endif`,hp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pp=`#ifdef USE_AOMAP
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
#endif`,mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gp=`#ifdef USE_BATCHING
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
#endif`,vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sp=`#ifdef USE_IRIDESCENCE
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
#endif`,yp=`#ifdef USE_BUMPMAP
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lp=`#define PI 3.141592653589793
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
} // validated`,Ip=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Op="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jp=`#ifdef USE_ENVMAP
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
#endif`,em=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`uniform sampler2D dfgLUT;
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
}`,am=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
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
#endif`,ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,wm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Tm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Pm=`#ifdef USE_NORMALMAP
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
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform float backgroundBlurriness;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,M0=`uniform vec3 diffuse;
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
}`,S0=`#include <common>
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
}`,y0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,T0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,R0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,P0=`#define PHONG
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
}`,L0=`#define STANDARD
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
}`,I0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,N0=`#define TOON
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
}`,U0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,B0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,k0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:lp,alphahash_pars_fragment:cp,alphamap_fragment:hp,alphamap_pars_fragment:up,alphatest_fragment:dp,alphatest_pars_fragment:fp,aomap_fragment:pp,aomap_pars_fragment:mp,batching_pars_vertex:gp,batching_vertex:vp,begin_vertex:xp,beginnormal_vertex:_p,bsdfs:Mp,iridescence_fragment:Sp,bumpmap_pars_fragment:yp,clipping_planes_fragment:bp,clipping_planes_pars_fragment:wp,clipping_planes_pars_vertex:Ep,clipping_planes_vertex:Tp,color_fragment:Ap,color_pars_fragment:Rp,color_pars_vertex:Cp,color_vertex:Pp,common:Lp,defaultnormal_vertex:Ip,displacementmap_pars_vertex:Dp,displacementmap_vertex:Np,emissivemap_fragment:Up,emissivemap_pars_fragment:Fp,colorspace_fragment:Op,colorspace_pars_fragment:Bp,envmap_fragment:zp,envmap_common_pars_fragment:kp,envmap_pars_fragment:Gp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:jp,envmap_vertex:Vp,fog_vertex:Wp,fog_pars_vertex:Xp,fog_fragment:qp,fog_pars_fragment:Yp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Zp,lights_lambert_fragment:Kp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Qp,lights_toon_fragment:em,lights_toon_pars_fragment:tm,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:am,lights_fragment_maps:om,lights_fragment_end:lm,lightprobes_pars_fragment:cm,logdepthbuf_fragment:hm,logdepthbuf_pars_fragment:um,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:fm,map_fragment:pm,map_pars_fragment:mm,map_particle_fragment:gm,map_particle_pars_fragment:vm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:Mm,morphcolor_vertex:Sm,morphnormal_vertex:ym,morphtarget_pars_vertex:bm,morphtarget_vertex:wm,normal_fragment_begin:Em,normal_fragment_maps:Tm,normal_pars_fragment:Am,normal_pars_vertex:Rm,normal_vertex:Cm,normalmap_pars_fragment:Pm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Nm,opaque_fragment:Um,packing:Fm,premultiplied_alpha_fragment:Om,project_vertex:Bm,dithering_fragment:zm,dithering_pars_fragment:km,roughnessmap_fragment:Gm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Wm,shadowmap_vertex:Xm,shadowmask_pars_fragment:qm,skinbase_vertex:Ym,skinning_pars_vertex:$m,skinning_vertex:Zm,skinnormal_vertex:Km,specularmap_fragment:Jm,specularmap_pars_fragment:Qm,tonemapping_fragment:jm,tonemapping_pars_fragment:e0,transmission_fragment:t0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:v0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:M0,meshbasic_vert:S0,meshbasic_frag:y0,meshlambert_vert:b0,meshlambert_frag:w0,meshmatcap_vert:E0,meshmatcap_frag:T0,meshnormal_vert:A0,meshnormal_frag:R0,meshphong_vert:C0,meshphong_frag:P0,meshphysical_vert:L0,meshphysical_frag:I0,meshtoon_vert:D0,meshtoon_frag:N0,points_vert:U0,points_frag:F0,shadow_vert:O0,shadow_frag:B0,sprite_vert:z0,sprite_frag:k0},Be={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},On={basic:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:rn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:rn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:rn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new xe(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:rn([Be.points,Be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:rn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:rn([Be.common,Be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:rn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:rn([Be.sprite,Be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:rn([Be.common,Be.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:rn([Be.lights,Be.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};On.physical={uniforms:rn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Vr={r:0,b:0,g:0},G0=new ct,Su=new et;Su.set(-1,0,0,0,1,0,0,0,1);function H0(i,e,t,n,s,r){const a=new xe(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const S=_.backgroundBlurriness>0;M=e.get(M,S)}return M}function m(_){let M=!1;const S=f(_);S===null?p(a,o):S&&S.isColor&&(p(S,1),M=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){const S=f(M);S&&S.isCubeTexture?(c===void 0&&(c=new Je(new ki(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:vs(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(G0.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Su),c.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,(h!==S||u!==S.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Je(new Pt(2,2),new bt({name:"BackgroundMaterial",uniforms:vs(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(S.colorSpace)!==Mt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,M){_.getRGB(Vr,gu(i)),t.buffers.color.setClear(Vr.r,Vr.g,Vr.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:v,dispose:g}}function V0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,B,W,F,Y){let $=!1;const P=u(D,F,W,B);r!==P&&(r=P,c(r.object)),$=f(D,F,W,Y),$&&m(D,F,W,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,S(D,B,W,F),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,B,W,F){const Y=F.wireframe===!0;let $=n[B.id];$===void 0&&($={},n[B.id]=$);const P=D.isInstancedMesh===!0?D.id:0;let N=$[P];N===void 0&&(N={},$[P]=N);let L=N[W.id];L===void 0&&(L={},N[W.id]=L);let k=L[Y];return k===void 0&&(k=d(l()),L[Y]=k),k}function d(D){const B=[],W=[],F=[];for(let Y=0;Y<t;Y++)B[Y]=0,W[Y]=0,F[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:W,attributeDivisors:F,object:D,attributes:{},index:null}}function f(D,B,W,F){const Y=r.attributes,$=B.attributes;let P=0;const N=W.getAttributes();for(const L in N)if(N[L].location>=0){const H=Y[L];let K=$[L];if(K===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),H===void 0||H.attribute!==K||K&&H.data!==K.data)return!0;P++}return r.attributesNum!==P||r.index!==F}function m(D,B,W,F){const Y={},$=B.attributes;let P=0;const N=W.getAttributes();for(const L in N)if(N[L].location>=0){let H=$[L];H===void 0&&(L==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),L==="instanceColor"&&D.instanceColor&&(H=D.instanceColor));const K={};K.attribute=H,H&&H.data&&(K.data=H.data),Y[L]=K,P++}r.attributes=Y,r.attributesNum=P,r.index=F}function v(){const D=r.newAttributes;for(let B=0,W=D.length;B<W;B++)D[B]=0}function p(D){g(D,0)}function g(D,B){const W=r.newAttributes,F=r.enabledAttributes,Y=r.attributeDivisors;W[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),Y[D]!==B&&(i.vertexAttribDivisor(D,B),Y[D]=B)}function _(){const D=r.newAttributes,B=r.enabledAttributes;for(let W=0,F=B.length;W<F;W++)B[W]!==D[W]&&(i.disableVertexAttribArray(W),B[W]=0)}function M(D,B,W,F,Y,$,P){P===!0?i.vertexAttribIPointer(D,B,W,Y,$):i.vertexAttribPointer(D,B,W,F,Y,$)}function S(D,B,W,F){v();const Y=F.attributes,$=W.getAttributes(),P=B.defaultAttributeValues;for(const N in $){const L=$[N];if(L.location>=0){let k=Y[N];if(k===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(k=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(k=D.instanceColor)),k!==void 0){const H=k.normalized,K=k.itemSize,re=e.get(k);if(re===void 0)continue;const X=re.buffer,ae=re.type,Se=re.bytesPerElement,me=ae===i.INT||ae===i.UNSIGNED_INT||k.gpuType===pl;if(k.isInterleavedBufferAttribute){const pe=k.data,_e=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,He=k.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Me=0;Me<L.locationSize;Me++)g(L.location+Me,pe.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Me=0;Me<L.locationSize;Me++)p(L.location+Me);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Me=0;Me<L.locationSize;Me++)M(L.location+Me,K/L.locationSize,ae,H,_e*Se,(He+K/L.locationSize*Me)*Se,me)}else{if(k.isInstancedBufferAttribute){for(let pe=0;pe<L.locationSize;pe++)g(L.location+pe,k.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let pe=0;pe<L.locationSize;pe++)p(L.location+pe);i.bindBuffer(i.ARRAY_BUFFER,X);for(let pe=0;pe<L.locationSize;pe++)M(L.location+pe,K/L.locationSize,ae,H,K*Se,K/L.locationSize*pe*Se,me)}}else if(P!==void 0){const H=P[N];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(L.location,H);break;case 3:i.vertexAttrib3fv(L.location,H);break;case 4:i.vertexAttrib4fv(L.location,H);break;default:i.vertexAttrib1fv(L.location,H)}}}}_()}function T(){U();for(const D in n){const B=n[D];for(const W in B){const F=B[W];for(const Y in F){const $=F[Y];for(const P in $)h($[P].object),delete $[P];delete F[Y]}}delete n[D]}}function R(D){if(n[D.id]===void 0)return;const B=n[D.id];for(const W in B){const F=B[W];for(const Y in F){const $=F[Y];for(const P in $)h($[P].object),delete $[P];delete F[Y]}}delete n[D.id]}function x(D){for(const B in n){const W=n[B];for(const F in W){const Y=W[F];if(Y[D.id]===void 0)continue;const $=Y[D.id];for(const P in $)h($[P].object),delete $[P];delete Y[D.id]}}}function y(D){for(const B in n){const W=n[B],F=D.isInstancedMesh===!0?D.id:0,Y=W[F];if(Y!==void 0){for(const $ in Y){const P=Y[$];for(const N in P)h(P[N].object),delete P[N];delete Y[$]}delete W[F],Object.keys(W).length===0&&delete n[B]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function W0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function X0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const y=x===hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==vn&&x!==Pn&&!y&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:S,maxSamples:T,samples:R}}function q0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new mi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{const _=r?0:n,M=_*4;let S=g.clippingState||null;l.value=S,S=h(m,d,M,f);for(let T=0;T!==M;++T)S[T]=t[T];g.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,S=f;M!==v;++M,S+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(p,S),p[S+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Ul extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Cl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Pi});r.uniforms.tEquirect.value=t;const a=new Je(s,r),o=t.minFilter;return t.minFilter===cn&&(t.minFilter=Wt),new tl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const $c=256,Y0=3,$0=20,yu=256,bu=16,Z0=3,K0=new w,J0=new xe;class ir{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new tl(1,10,null),this._boxMesh=new Je(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=K0}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(J0));const p=new tl(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,Jh(e))}_fromTexture(e,t){e.mapping===us||e.mapping===qs?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Zc(e,!1,!1),n=Math.log2(e)-Y0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===us||e.mapping===qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q0(),this._integrationMaterial=j0());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/bu);for(let a=0;a<=n;a++){const o=ir.lodToRoughness(a,n);if(a>n-Z0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(yu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Zc(i,e,t){return new Ul(i,{minFilter:cn,generateMipmaps:e,type:hn,colorSpace:sa,depthBuffer:t})}function or(i,e,t){return new bt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:en,blending:Pi,depthTest:!1,depthWrite:!1})}function Q0(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function j0(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bu}},`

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
	`)}function eg(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$0}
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
	`)}function Kc(){return or("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jc(){return or("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===wa||f===Ea)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Ul(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",c),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===wa||f===Ea,v=f===us||f===qs;if(m||v){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ir(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const _=d.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ir(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===wa?d.mapping=us:f===Ea&&(d.mapping=qs),d}function l(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ng(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ls("WebGLRenderer: "+n+" extension not supported."),s}}}function ig(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){const v=m.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){const v=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const _=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?nu:tu,S=new M(Math.ceil(_/3)*6,1),T=S.array;if(v!==null){const x=v.array;g=v.version;for(let y=0,U=0;y<_;y+=3){const C=x[y+0],D=x[y+1],B=x[y+2];T[U++]=C,T[U++]=D,T[U++]=D,T[U++]=B,T[U++]=B,T[U++]=C}}else{g=p.version;for(let x=0,y=0;x<_;x+=3){const U=x+0,C=x+1,D=x+2;T[y++]=U,T[y++]=C,T[y++]=C,T[y++]=D,T[y++]=D,T[y++]=U}}S.version=g;const R=r.get(m);R&&e.remove(R),r.set(m,S)}function d(m){const v=r.get(m);if(v){const p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function sg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ag(i,e,t){const n=new WeakMap,s=new At;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let U=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let S=o.attributes.position.count*M,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const R=new Float32Array(S*T*4*u),x=new Qh(R,S,T,u);x.type=Pn,x.needsUpdate=!0;const y=M*4;for(let C=0;C<u;C++){const D=p[C],B=g[C],W=_[C],F=S*T*4*C;for(let Y=0;Y<D.count;Y++){const $=Y*y;f===!0&&(s.fromBufferAttribute(D,Y),R[F+$+0]=s.x,R[F+$+1]=s.y,R[F+$+2]=s.z,R[F+$+3]=0),m===!0&&(s.fromBufferAttribute(B,Y),R[F+$+4]=s.x,R[F+$+5]=s.y,R[F+$+6]=s.z,R[F+$+7]=0),v===!0&&(s.fromBufferAttribute(W,Y),R[F+$+8]=s.x,R[F+$+9]=s.y,R[F+$+10]=s.z,R[F+$+11]=W.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new le(S,T)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function og(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const lg={[ll]:"LINEAR_TONE_MAPPING",[cl]:"REINHARD_TONE_MAPPING",[hl]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[dl]:"AGX_TONE_MAPPING",[fl]:"NEUTRAL_TONE_MAPPING",[ul]:"CUSTOM_TONE_MAPPING"};function cg(i,e,t,n,s,r){const a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ft;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));const u=new vu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,u),f=new Nl(-1,1,1,-1,0,1);let m=null,v=null,p=!1,g,_=null,M=[],S=!1;this.setSize=function(T,R){a.setSize(T,R),o!==null&&o.setSize(T,R),l!==null&&l.setSize(T,R);for(let x=0;x<M.length;x++){const y=M[x];y.setSize&&y.setSize(T,R)}},this.setEffects=function(T){M=T,S=M.length>0&&M[0].isRenderPass===!0;const R=a.width,x=a.height;M.length>0&&o===null&&(o=new un(R,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}),l=new un(R,x,{type:hn,depthBuffer:!1,stencilBuffer:!1}));const y=s===!0&&M.some(U=>U.needsDepthTexture===!0);y!==(a.depthTexture!==null)&&(y===!0&&c===null&&(c=new fs(R,x),r===!0&&(c.format=vi,c.type=ds)),a.dispose(),a.depthTexture=y?c:null,a.resolveDepthBuffer=y,a.storeMultisampledDepthBuffer=y);for(let U=0;U<M.length;U++){const C=M[U];C.setSize&&C.setSize(R,x),y&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,R){if(p||T.toneMapping===ti&&M.length===0)return!1;if(_=R,R!==null){const x=R.width,y=R.height;(a.width!==x||a.height!==y)&&this.setSize(x,y)}return S===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=ti,!0},this.hasRenderPass=function(){return S},this.end=function(T,R){T.toneMapping=g,p=!0;let x=a,y=o;for(let U=0;U<M.length;U++){const C=M[U];C.enabled!==!1&&(C.render(T,y,x,R),C.needsSwap!==!1&&(x=y,y=y===o?l:o))}if(m!==T.outputColorSpace||v!==T.toneMapping){m=T.outputColorSpace,v=T.toneMapping,u.defines={},dt.getTransfer(m)===Mt&&(u.defines.SRGB_TRANSFER="");const U=lg[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const wu=new $t,Eu=new fs(1,1),Tu=new au(1),Au=new Qh,Ru=new Xd,Cu=new Cl,Qc=[],jc=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Ms(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ma(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function fg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function pg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Ot(t,n)}}function mg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Ot(t,n)}}function gg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Ot(t,n)}}function vg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function _g(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function Sa(i){return i.version===0&&(i.compareFunction=$h,i.needsUpdate=!0),i}function Eg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Sa(Eu):r=wu,t.setTexture2D(e||r,s)}function Tg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ru,s)}function Ag(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Sa(Tu):r=Cu,t.setTextureCube(e||r,s)}function Rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Au,s)}function Cg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return yg;case 36295:return bg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}function Pg(i,e){i.uniform1fv(this.addr,e)}function Lg(i,e){const t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function Ig(i,e){const t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function Dg(i,e){const t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function Ng(i,e){const t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ug(i,e){const t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Fg(i,e){const t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Og(i,e){i.uniform1iv(this.addr,e)}function Bg(i,e){i.uniform2iv(this.addr,e)}function zg(i,e){i.uniform3iv(this.addr,e)}function kg(i,e){i.uniform4iv(this.addr,e)}function Gg(i,e){i.uniform1uiv(this.addr,e)}function Hg(i,e){i.uniform2uiv(this.addr,e)}function Vg(i,e){i.uniform3uiv(this.addr,e)}function Wg(i,e){i.uniform4uiv(this.addr,e)}function Xg(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Sa(Eu):a=wu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function qg(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ru,r[a])}function Yg(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Sa(Tu):a=Cu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $g(i,e,t){const n=this.cache,s=e.length,r=Ma(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Au,r[a])}function Zg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ng;case 35675:return Ug;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return Bg;case 35668:case 35672:return zg;case 35669:case 35673:return kg;case 5125:return Gg;case 36294:return Hg;case 36295:return Vg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return $g}}class Kg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cg(t.type)}}class Jg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Zg(t.type)}}class Qg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function jg(i,e,t){const n=i.name,s=n.length;for(io.lastIndex=0;;){const r=io.exec(n),a=io.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ih(t,c===void 0?new Kg(o,i,e):new Jg(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Qg(o),ih(t,u)),t=u}}}class ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);jg(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const ev=37297;let tv=0;function nv(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rh=new et;function iv(i){dt._getMatrix(rh,dt.workingColorSpace,i);const e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+nv(i.getShaderSource(e),o)}else return r}function sv(i,e){const t=iv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const rv={[ll]:"Linear",[cl]:"Reinhard",[hl]:"Cineon",[pa]:"ACESFilmic",[dl]:"AgX",[fl]:"Neutral",[ul]:"Custom"};function av(i,e){const t=rv[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wr=new w;function ov(){dt.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),e=Wr.y.toFixed(4),t=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function cv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gs(i){return i!==""}function oh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(i){return i.replace(uv,dv)}function dv(i,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return il(t)}const fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(fv,pv)}function pv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const mv={[Zr]:"SHADOWMAP_TYPE_PCF",[zs]:"SHADOWMAP_TYPE_VSM"};function gv(i){return mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const vv={[qs]:"ENVMAP_MODE_REFRACTION"};function xv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const _v={[Bh]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function Mv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_v[i.combine]||"ENVMAP_BLENDING_NONE"}function Sv(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=gv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=xv(t),u=Mv(t),d=lv(t),f=cv(r),m=s.createProgram();let v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(v=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?rt.tonemapping_pars_fragment:"",t.toneMapping!==ti?av("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,sv("linearToOutputTexel",t.outputColorSpace),ov(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),a=il(a),a=oh(a,t),a=lh(a,t),o=il(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+v+a,M=g+p+o,S=sh(s,s.VERTEX_SHADER,_),T=sh(s,s.FRAGMENT_SHADER,M);s.attachShader(m,S),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(C){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(T)||"",F=D.trim(),Y=B.trim(),$=W.trim();let P=!0,N=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,T);else{const L=ah(s,S,"vertex"),k=ah(s,T,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+L+`
`+k)}else F!==""?je("WebGLProgram: Program Info Log:",F):(Y===""||$==="")&&(N=!1);N&&(C.diagnostics={runnable:P,programLog:F,vertexShader:{log:Y,prefix:v},fragmentShader:{log:$,prefix:p}})}s.deleteShader(S),s.deleteShader(T),x=new ea(s,m),y=hv(s,m)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,ev)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=T,this}let yv=0;class bv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new wv(e),t.set(e,n)),n}}class wv{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function Ev(i){return i===Ni||i===na||i===ia}function Tv(i,e,t,n,s,r){const a=new El,o=new bv,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,y,U,C,D,B){const W=C.fog,F=D.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||Y,$),N=d[x.type];let L=n.precision;x.precision!==null&&(L=n.getMaxPrecision(x.precision),L!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",L,"instead."));const k=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,H=k!==void 0?k.length:0;let K=0;F.morphAttributes.position!==void 0&&(K=1),F.morphAttributes.normal!==void 0&&(K=2),F.morphAttributes.color!==void 0&&(K=3);let re,X,ae,Se;if(N){const Oe=On[N];re=Oe.vertexShader,X=Oe.fragmentShader}else{re=x.vertexShader,X=x.fragmentShader;const Oe=o.getVertexShaderStage(x),St=o.getFragmentShaderStage(x);o.update(x,Oe,St),ae=Oe.id,Se=St.id}const me=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,He=D.isBatchedMesh===!0,Me=!!x.map,Fe=!!x.matcap,Ue=!!P,te=Ue&&P.isPMREMTexture===!0,ue=!!x.aoMap,q=!!x.lightMap,de=!!x.bumpMap&&x.wireframe===!1,V=!!x.normalMap,ve=!!x.displacementMap,Re=!!x.emissiveMap,Ge=!!x.metalnessMap,Ie=!!x.roughnessMap,z=x.anisotropy>0,A=x.clearcoat>0,he=x.diffuseRoughness>0,fe=x.dispersion>0,we=x.retroreflectivity>0,j=x.iridescence>0,Ke=x.sheen>0,Ee=x.transmission>0,ke=z&&!!x.anisotropyMap,I=A&&!!x.clearcoatMap,b=A&&!!x.clearcoatNormalMap,Z=A&&!!x.clearcoatRoughnessMap,ge=he&&!!x.diffuseRoughnessMap,oe=j&&!!x.iridescenceMap,be=j&&!!x.iridescenceThicknessMap,Ae=Ke&&!!x.sheenColorMap,ie=Ke&&!!x.sheenRoughnessMap,se=!!x.specularMap,Pe=!!x.specularColorMap,O=!!x.specularIntensityMap,ce=Ee&&!!x.transmissionMap,ne=Ee&&!!x.thicknessMap,Le=!!x.gradientMap,Te=!!x.alphaMap,Ce=x.alphaTest>0,Ze=!!x.alphaHash,at=!!x.extensions;let ye=ti;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Qe=te?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,st={shaderID:N,shaderType:x.type,shaderName:x.name,vertexShader:re,fragmentShader:X,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:Se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:L,batching:He,batchingColor:He&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Me,matcap:Fe,envMap:Ue,envMapMode:Ue&&P.mapping,envMapPMREM:te,envMapMaxLod:te?Qe.length-1:null,envMapSize:te?Qe[0].width:null,aoMap:ue,lightMap:q,bumpMap:de,normalMap:V,displacementMap:ve,emissiveMap:Re,normalMapObjectSpace:V&&x.normalMapType===pd,normalMapTangentSpace:V&&x.normalMapType===Jo,packedNormalMap:V&&x.normalMapType===Jo&&Ev(x.normalMap.format),metalnessMap:Ge,roughnessMap:Ie,anisotropy:z,anisotropyMap:ke,clearcoat:A,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:Z,diffuseRoughness:he,diffuseRoughnessMap:ge,dispersion:fe,retroreflection:we,iridescence:j,iridescenceMap:oe,iridescenceThicknessMap:be,sheen:Ke,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:se,specularColorMap:Pe,specularIntensityMap:O,transmission:Ee,transmissionMap:ce,thicknessMap:ne,gradientMap:Le,opaque:x.transparent===!1&&x.blending===xi&&x.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ce,alphaHash:Ze,combine:x.combine,mapUv:Me&&f(x.map.channel),aoMapUv:ue&&f(x.aoMap.channel),lightMapUv:q&&f(x.lightMap.channel),bumpMapUv:de&&f(x.bumpMap.channel),normalMapUv:V&&f(x.normalMap.channel),displacementMapUv:ve&&f(x.displacementMap.channel),emissiveMapUv:Re&&f(x.emissiveMap.channel),metalnessMapUv:Ge&&f(x.metalnessMap.channel),roughnessMapUv:Ie&&f(x.roughnessMap.channel),anisotropyMapUv:ke&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&f(x.sheenRoughnessMap.channel),specularMapUv:se&&f(x.specularMap.channel),specularColorMapUv:Pe&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:ce&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:Te&&f(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(V||z),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(Me||Te),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&V===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:K,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:B.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Me&&x.map.isVideoTexture===!0&&dt.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Re&&x.emissiveMap.isVideoTexture===!0&&dt.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mt,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:at&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&x.extensions.multiDraw===!0||He)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function v(x){const y=[];if(x.shaderID?y.push(x.shaderID):(y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)y.push(U),y.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(p(y,x),g(y,x),y.push(i.outputColorSpace)),y.push(x.customProgramCacheKey),y.join()}function p(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbes),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const y=d[x.type];let U;if(y){const C=On[y];U=nr.clone(C.uniforms)}else U=x.uniforms;return U}function M(x,y){let U=h.get(y);return U!==void 0?++U.usedTimes:(U=new Sv(i,y,x,s),c.push(U),h.set(y,U)),U}function S(x){if(--x.usedTimes===0){const y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:R}}function Av(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Rv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function l(d,f,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);const M=o(d,f,m,v,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,f,m,v,p,g){const _=o(d,f,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Rv),n.length>1&&n.sort(f||uh),s.length>1&&s.sort(f||uh)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Cv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Pv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new w,color:new xe};break;case"SpotLight":t={position:new w,direction:new w,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function Lv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Iv=0;function Dv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Nv(i){const e=new Pv,t=Lv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const s=new w,r=new ct,a=new ct;function o(c){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,_=0,M=0,S=0,T=0,R=0,x=0,y=0,U=0,C=0;c.sort(Dv);for(let B=0,W=c.length;B<W;B++){const F=c[B],Y=F.color,$=F.intensity,P=F.distance;let N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ni?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=Y.r*$,u+=Y.g*$,d+=Y.b*$;else if(F.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(F.sh.coefficients[L],$);C++}else if(F.isSunLight){const L=e.get(F);if(L.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const k=F.shadow,H=t.get(F);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[m]=H,n.sunShadowMap[m]=N;const K=k.getViewportCount();for(let re=0;re<K;re++)n.sunShadowMatrix[v+re]=k.getMatrix(re),n.sunShadowCascade[v+re]=k._cascadeData[re];v+=K,m++}n.sun[f]=L,f++}else if(F.isDirectionalLight){const L=e.get(F);if(L.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const k=F.shadow,H=t.get(F);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=N,n.directionalShadowMatrix[p]=F.shadow.matrix,T++}n.directional[p]=L,p++}else if(F.isSpotLight){const L=e.get(F);L.position.setFromMatrixPosition(F.matrixWorld),L.color.copy(Y).multiplyScalar($),L.distance=P,L.coneCos=Math.cos(F.angle),L.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),L.decay=F.decay,n.spot[_]=L;const k=F.shadow;if(F.map&&(n.spotLightMap[y]=F.map,y++,k.updateMatrices(F),F.castShadow&&U++),n.spotLightMatrix[_]=k.matrix,F.castShadow){const H=t.get(F);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=N,x++}_++}else if(F.isRectAreaLight){const L=e.get(F);L.color.copy(Y).multiplyScalar($),L.halfWidth.set(F.width*.5,0,0),L.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=L,M++}else if(F.isPointLight){const L=e.get(F);if(L.color.copy(F.color).multiplyScalar(F.intensity),L.distance=F.distance,L.decay=F.decay,F.castShadow){const k=F.shadow,H=t.get(F);H.shadowIntensity=k.intensity,H.shadowBias=k.bias,H.shadowNormalBias=k.normalBias,H.shadowRadius=k.radius,H.shadowMapSize=k.mapSize,H.shadowCameraNear=k.camera.near,H.shadowCameraFar=k.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=F.shadow.matrix,R++}n.point[g]=L,g++}else if(F.isHemisphereLight){const L=e.get(F);L.skyColor.copy(F.color).multiplyScalar($),L.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[S]=L,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==M||D.hemiLength!==S||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==R||D.numSpotShadows!==x||D.numSpotMaps!==y||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+y-U,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=C,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=M,D.hemiLength=S,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=R,D.numSpotShadows=x,D.numSpotMaps=y,D.numLightProbes=C,n.version=Iv++)}function l(c,h){let u=0,d=0,f=0,m=0,v=0,p=0;const g=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){const S=c[_];if(S.isSunLight){const T=n.sun[u];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),u++}else if(S.isDirectionalLight){const T=n.directional[d];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(S.isSpotLight){const T=n.spot[m];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(S.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(S.isPointLight){const T=n.point[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){const T=n.hemi[p];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function fh(i){const e=new Nv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Uv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fh(i),e.set(s,[o])):r>=a.length?(o=new fh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const Fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Bv=[new w(1,0,0),new w(-1,0,0),new w(0,1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1)],zv=[new w(0,-1,0),new w(0,-1,0),new w(0,0,1),new w(0,0,-1),new w(0,-1,0),new w(0,-1,0)],ph=new ct,Ds=new w,so=new w;function kv(i,e,t){let n=new Js;const s=new le,r=new le,a=new At,o=new $f,l=new Zf,c={},h=t.maxTextureSize,u={[Di]:en,[en]:Di,[mt]:mt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Fv,fragmentShader:Ov}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new ft;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Je(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let g=this.type;this.render=function(R,x,y){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Xu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);const U=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Pi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const W=g!==this.type;W&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(Y=>Y.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,Y=R.length;F<Y;F++){const $=R[F],P=$.shadow;if(P===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);const N=P.getFrameExtents();s.multiply(N),r.copy(P.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,P.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,P.mapSize.y=r.y));const L=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=L,P.map===null||W===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===zs){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new un(s.x,s.y,{format:Ni,type:hn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),P.map.texture.name=$.name+".shadowMap",P.map.depthTexture=new fs(s.x,s.y,Pn),P.map.depthTexture.name=$.name+".shadowMapDepth",P.map.depthTexture.format=Mi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Yt,P.map.depthTexture.magFilter=Yt}else $.isPointLight?(P.map=new Ul(s.x),P.map.depthTexture=new au(s.x,Hn)):(P.map=new un(s.x,s.y),P.map.depthTexture=new fs(s.x,s.y,Hn)),P.map.depthTexture.name=$.name+".shadowMap",P.map.depthTexture.format=Mi,this.type===Zr?(P.map.depthTexture.compareFunction=L?Yh:qh,P.map.depthTexture.minFilter=Wt,P.map.depthTexture.magFilter=Wt):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Yt,P.map.depthTexture.magFilter=Yt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);const k=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();$.isPointLight!==!0&&P.updateMatrices($,y);const H=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:y.layers;for(let K=0;K<k;K++){const re=P.getCamera(K);if($.isPointLight){const X=P.camera,ae=P.matrix,Se=$.distance||X.far;Se!==X.far&&(X.far=Se,X.updateProjectionMatrix()),Ds.setFromMatrixPosition($.matrixWorld),X.position.copy(Ds),so.copy(X.position),so.add(Bv[K]),X.up.copy(zv[K]),X.lookAt(so),X.updateMatrixWorld(),ae.makeTranslation(-Ds.x,-Ds.y,-Ds.z),ph.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),P._frustum.setFromProjectionMatrix(ph,X.coordinateSystem,X.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,K),i.clear();else{K===0&&(i.setRenderTarget(P.map),i.clear());const X=P.getViewport(K);a.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),B.viewport(a)}n=P.getFrustum(K),S(x,y,re,$,H,this.type)}P.isPointLightShadow!==!0&&this.type===zs&&_(P,y),P.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(U,C,D)};function _(R,x){const y=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new un(s.x,s.y,{format:Ni,type:hn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(x,null,y,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(x,null,y,f,v,null)}function M(R,x,y,U){let C=null;const D=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)C=D;else if(C=y.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const B=C.uuid,W=x.uuid;let F=c[B];F===void 0&&(F={},c[B]=F);let Y=F[W];Y===void 0&&(Y=C.clone(),F[W]=Y,x.addEventListener("dispose",T)),C=Y}if(C.visible=x.visible,C.wireframe=x.wireframe,U===zs?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:u[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const B=i.properties.get(C);B.light=y}return C}function S(R,x,y,U,C,D){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&D===zs)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);const F=e.update(R),Y=R.material;if(Array.isArray(Y)){const $=F.groups;for(let P=0,N=$.length;P<N;P++){const L=$[P],k=Y[L.materialIndex];if(k&&k.visible){const H=M(R,k,U,D);R.onBeforeShadow(i,R,x,y,F,H,L),i.renderBufferDirect(y,null,F,H,R,L),R.onAfterShadow(i,R,x,y,F,H,L)}}}else if(Y.visible){const $=M(R,Y,U,D);R.onBeforeShadow(i,R,x,y,F,$,null),i.renderBufferDirect(y,null,F,$,R,null),R.onAfterShadow(i,R,x,y,F,$,null)}}const W=R.children;for(let F=0,Y=W.length;F<Y;F++)S(W[F],x,y,U,C,D)}function T(R){R.target.removeEventListener("dispose",T);for(const y in c){const U=c[y],C=R.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function Gv(i,e){function t(){let O=!1;const ce=new At;let ne=null;const Le=new At(0,0,0,0);return{setMask:function(Te){ne!==Te&&!O&&(i.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){O=Te},setClear:function(Te,Ce,Ze,at,ye){ye===!0&&(Te*=at,Ce*=at,Ze*=at),ce.set(Te,Ce,Ze,at),Le.equals(ce)===!1&&(i.clearColor(Te,Ce,Ze,at),Le.copy(ce))},reset:function(){O=!1,ne=null,Le.set(-1,0,0,0)}}}function n(){let O=!1,ce=!1,ne=null,Le=null,Te=null;return{setReversed:function(Ce){if(ce!==Ce){const Ze=e.get("EXT_clip_control");Ce?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ce=Ce;const at=Te;Te=null,this.setClear(at)}},getReversed:function(){return ce},setTest:function(Ce){Ce?pe(i.DEPTH_TEST):_e(i.DEPTH_TEST)},setMask:function(Ce){ne!==Ce&&!O&&(i.depthMask(Ce),ne=Ce)},setFunc:function(Ce){if(ce&&(Ce=wd[Ce]),Le!==Ce){switch(Ce){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case xo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Le=Ce}},setLocked:function(Ce){O=Ce},setClear:function(Ce){Te!==Ce&&(Te=Ce,ce&&(Ce=1-Ce),i.clearDepth(Ce))},reset:function(){O=!1,ne=null,Le=null,Te=null,ce=!1}}}function s(){let O=!1,ce=null,ne=null,Le=null,Te=null,Ce=null,Ze=null,at=null,ye=null;return{setTest:function(Qe){O||(Qe?pe(i.STENCIL_TEST):_e(i.STENCIL_TEST))},setMask:function(Qe){ce!==Qe&&!O&&(i.stencilMask(Qe),ce=Qe)},setFunc:function(Qe,st,Oe){(ne!==Qe||Le!==st||Te!==Oe)&&(i.stencilFunc(Qe,st,Oe),ne=Qe,Le=st,Te=Oe)},setOp:function(Qe,st,Oe){(Ce!==Qe||Ze!==st||at!==Oe)&&(i.stencilOp(Qe,st,Oe),Ce=Qe,Ze=st,at=Oe)},setLocked:function(Qe){O=Qe},setClear:function(Qe){ye!==Qe&&(i.clearStencil(Qe),ye=Qe)},reset:function(){O=!1,ce=null,ne=null,Le=null,Te=null,Ce=null,Ze=null,at=null,ye=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,S=null,T=null,R=null,x=null,y=new xe(0,0,0),U=0,C=!1,D=null,B=null,W=null,F=null,Y=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,N=0;const L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),P=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),P=N>=2);let k=null,H={};const K=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),X=new At().fromArray(K),ae=new At().fromArray(re);function Se(O,ce,ne,Le){const Te=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(O,Ce),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ne;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Le,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ce+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ce}const me={};me[i.TEXTURE_2D]=Se(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=Se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=Se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=Se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Xs),de(!1),V(tc),pe(i.CULL_FACE),ue(Pi);function pe(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function _e(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function He(O,ce){return d[O]!==ce?(i.bindFramebuffer(O,ce),d[O]=ce,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Me(O,ce){let ne=m,Le=!1;if(O){ne=f.get(ce),ne===void 0&&(ne=[],f.set(ce,ne));const Te=O.textures;if(ne.length!==Te.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Ze=Te.length;Ce<Ze;Ce++)ne[Ce]=i.COLOR_ATTACHMENT0+Ce;ne.length=Te.length,Le=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Le=!0);Le&&i.drawBuffers(ne)}function Fe(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const Ue={[as]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Ue[Zu]=i.MIN,Ue[Ku]=i.MAX;const te={[Ju]:i.ZERO,[Qu]:i.ONE,[ju]:i.SRC_COLOR,[Fh]:i.SRC_ALPHA,[rd]:i.SRC_ALPHA_SATURATE,[id]:i.DST_COLOR,[td]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[Oh]:i.ONE_MINUS_SRC_ALPHA,[sd]:i.ONE_MINUS_DST_COLOR,[nd]:i.ONE_MINUS_DST_ALPHA,[ad]:i.CONSTANT_COLOR,[od]:i.ONE_MINUS_CONSTANT_COLOR,[ld]:i.CONSTANT_ALPHA,[cd]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(O,ce,ne,Le,Te,Ce,Ze,at,ye,Qe){if(O===Pi){p===!0&&(_e(i.BLEND),p=!1);return}if(p===!1&&(pe(i.BLEND),p=!0),O!==qu){if(O!==g||Qe!==C){if((_!==as||T!==as)&&(i.blendEquation(i.FUNC_ADD),_=as,T=as),Qe)switch(O){case xi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ct:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",O);break}else switch(O){case xi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ct:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",O);break}M=null,S=null,R=null,x=null,y.set(0,0,0),U=0,g=O,C=Qe}return}Te=Te||ce,Ce=Ce||ne,Ze=Ze||Le,(ce!==_||Te!==T)&&(i.blendEquationSeparate(Ue[ce],Ue[Te]),_=ce,T=Te),(ne!==M||Le!==S||Ce!==R||Ze!==x)&&(i.blendFuncSeparate(te[ne],te[Le],te[Ce],te[Ze]),M=ne,S=Le,R=Ce,x=Ze),(at.equals(y)===!1||ye!==U)&&(i.blendColor(at.r,at.g,at.b,ye),y.copy(at),U=ye),g=O,C=!1}function q(O,ce){O.side===mt?_e(i.CULL_FACE):pe(i.CULL_FACE);let ne=O.side===en;ce&&(ne=!ne),de(ne),O.blending===xi&&O.transparent===!1?ue(Pi):ue(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Le=O.stencilWrite;o.setTest(Le),Le&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Re(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):_e(i.SAMPLE_ALPHA_TO_COVERAGE)}function de(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function V(O){O!==Vu?(pe(i.CULL_FACE),O!==B&&(O===tc?i.cullFace(i.BACK):O===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_e(i.CULL_FACE),B=O}function ve(O){O!==W&&(P&&i.lineWidth(O),W=O)}function Re(O,ce,ne){O?(pe(i.POLYGON_OFFSET_FILL),(F!==ce||Y!==ne)&&(F=ce,Y=ne,a.getReversed()&&(ce=-ce,ne=-ne),i.polygonOffset(ce,ne))):_e(i.POLYGON_OFFSET_FILL)}function Ge(O){O?pe(i.SCISSOR_TEST):_e(i.SCISSOR_TEST)}function Ie(O){O===void 0&&(O=i.TEXTURE0+$-1),k!==O&&(i.activeTexture(O),k=O)}function z(O,ce,ne){ne===void 0&&(k===null?ne=i.TEXTURE0+$-1:ne=k);let Le=H[ne];Le===void 0&&(Le={type:void 0,texture:void 0},H[ne]=Le),(Le.type!==O||Le.texture!==ce)&&(k!==ne&&(i.activeTexture(ne),k=ne),i.bindTexture(O,ce||me[O]),Le.type=O,Le.texture=ce)}function A(){const O=H[k];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function we(){try{i.texSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function j(){try{i.texSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Ee(){try{i.compressedTexSubImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ke(){try{i.texStorage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function I(){try{i.texStorage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function b(){try{i.texImage2D(...arguments)}catch(O){pt("WebGLState:",O)}}function Z(){try{i.texImage3D(...arguments)}catch(O){pt("WebGLState:",O)}}function ge(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function oe(O,ce){u[O]!==ce&&(i.pixelStorei(O,ce),u[O]=ce)}function be(O){X.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),X.copy(O))}function Ae(O){ae.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),ae.copy(O))}function ie(O,ce){let ne=c.get(ce);ne===void 0&&(ne=new WeakMap,c.set(ce,ne));let Le=ne.get(O);Le===void 0&&(Le=i.getUniformBlockIndex(ce,O.name),i.uniformBlockBinding(ce,Le,Le),ne.set(O,Le))}function se(O,ce,ne){const Te=c.get(ce).get(O);l[Te]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,Te,ne),l[Te]=ne)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,H={},d={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,S=null,T=null,R=null,x=null,y=new xe(0,0,0),U=0,C=!1,D=null,B=null,W=null,F=null,Y=null,X.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:_e,bindFramebuffer:He,drawBuffers:Me,useProgram:Fe,setBlending:ue,setMaterial:q,setFlipSided:de,setCullFace:V,setLineWidth:ve,setPolygonOffset:Re,setScissorTest:Ge,activeTexture:Ie,bindTexture:z,unbindTexture:A,compressedTexImage2D:he,compressedTexImage3D:fe,texImage2D:b,texImage3D:Z,pixelStorei:oe,getParameter:ge,updateUBOMapping:ie,uniformBlockBinding:se,texStorage2D:ke,texStorage3D:I,texSubImage2D:we,texSubImage3D:j,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Ee,scissor:be,viewport:Ae,reset:Pe}}function Hv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(I=>m.delete(I));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return p?new OffscreenCanvas(I,b):Zs("canvas")}function _(I,b,Z){let ge=1;const oe=ke(I);if((oe.width>Z||oe.height>Z)&&(ge=Z/Math.max(oe.width,oe.height)),ge<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const be=Math.floor(ge*oe.width),Ae=Math.floor(ge*oe.height);d===void 0&&(d=g(be,Ae));const ie=b?g(be,Ae):d;return ie.width=be,ie.height=Ae,ie.getContext("2d").drawImage(I,0,0,be,Ae),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+be+"x"+Ae+")."),ie}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),I;return I}function M(I){return I.generateMipmaps}function S(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(I,b,Z,ge,oe,be=!1){if(I!==null){if(i[I]!==void 0)return i[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ae;ge&&(Ae=e.get("EXT_texture_norm16"),Ae||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=b;if(b===i.RED&&(Z===i.FLOAT&&(ie=i.R32F),Z===i.HALF_FLOAT&&(ie=i.R16F),Z===i.UNSIGNED_BYTE&&(ie=i.R8),Z===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),Z===i.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),b===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.R8UI),Z===i.UNSIGNED_SHORT&&(ie=i.R16UI),Z===i.UNSIGNED_INT&&(ie=i.R32UI),Z===i.BYTE&&(ie=i.R8I),Z===i.SHORT&&(ie=i.R16I),Z===i.INT&&(ie=i.R32I)),b===i.RG&&(Z===i.FLOAT&&(ie=i.RG32F),Z===i.HALF_FLOAT&&(ie=i.RG16F),Z===i.UNSIGNED_BYTE&&(ie=i.RG8),Z===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),Z===i.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Z===i.UNSIGNED_INT&&(ie=i.RG32UI),Z===i.BYTE&&(ie=i.RG8I),Z===i.SHORT&&(ie=i.RG16I),Z===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Z===i.UNSIGNED_INT&&(ie=i.RGB32UI),Z===i.BYTE&&(ie=i.RGB8I),Z===i.SHORT&&(ie=i.RGB16I),Z===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Z===i.BYTE&&(ie=i.RGBA8I),Z===i.SHORT&&(ie=i.RGBA16I),Z===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),Z===i.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),b===i.RGBA){const se=be?ra:dt.getTransfer(oe);Z===i.FLOAT&&(ie=i.RGBA32F),Z===i.HALF_FLOAT&&(ie=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ie=se===Mt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),Z===i.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(I,b){let Z;return I?b===null||b===Hn||b===ds?Z=i.DEPTH24_STENCIL8:b===Pn?Z=i.DEPTH32F_STENCIL8:b===Ys&&(Z=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hn||b===ds?Z=i.DEPTH_COMPONENT24:b===Pn?Z=i.DEPTH_COMPONENT32F:b===Ys&&(Z=i.DEPTH_COMPONENT16),Z}function y(I,b){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yt&&I.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function U(I){const b=new WeakRef(I);n.get(I).__ref=b,m.add(b),v.register(I,b,b)}function C(I){const b=n.get(I).__ref;b!==void 0&&(m.delete(b),v.unregister(b))}function D(I){W(I.target)}function B(I){F(I.target)}function W(I){I.removeEventListener("dispose",D),C(I),$(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function F(I){I.removeEventListener("dispose",B),C(I),N(I)}function Y(){for(const I of m){const b=I.deref();b!==void 0&&(b.isRenderTarget===!0?F(b):W(b))}m.clear(),u.clear()}function $(I){const b=n.get(I);if(b.__webglInit===void 0)return;const Z=I.source,ge=f.get(Z);if(ge){const oe=ge[b.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&P(I),Object.keys(ge).length===0&&f.delete(Z)}n.remove(I)}function P(I){const b=n.get(I);i.deleteTexture(b.__webglTexture);const Z=I.source,ge=f.get(Z);delete ge[b.__cacheKey],a.memory.textures--}function N(I){const b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();const Z=I.depthTexture;if(Z&&Z.renderTarget===I&&W(Z),I.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(b.__webglFramebuffer[oe]))for(let be=0;be<b.__webglFramebuffer[oe].length;be++)i.deleteFramebuffer(b.__webglFramebuffer[oe][be]);else i.deleteFramebuffer(b.__webglFramebuffer[oe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[oe])}else{if(Array.isArray(b.__webglFramebuffer))for(let oe=0;oe<b.__webglFramebuffer.length;oe++)i.deleteFramebuffer(b.__webglFramebuffer[oe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let oe=0;oe<b.__webglColorRenderbuffer.length;oe++)b.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[oe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ge=I.textures;for(let oe=0,be=ge.length;oe<be;oe++){const Ae=n.get(ge[oe]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(ge[oe])}n.remove(I)}let L=0;function k(){L=0}function H(){return L}function K(I){L=I}function re(){const I=L;return I>=s.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,I}function X(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function ae(I,b){const Z=n.get(I);if(I.isVideoTexture&&Ke(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){const ge=I.image;if(ge===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{q(Z,I,b);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+b)}function Se(I,b){const Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){q(Z,I,b);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+b)}function me(I,b){const Z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){q(Z,I,b);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+b)}function pe(I,b){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){de(Z,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+b)}const _e={[tn]:i.REPEAT,[ln]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},He={[Yt]:i.NEAREST,[dd]:i.NEAREST_MIPMAP_NEAREST,[hr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[cn]:i.LINEAR_MIPMAP_LINEAR},Me={[gd]:i.NEVER,[$h]:i.ALWAYS,[vd]:i.LESS,[qh]:i.LEQUAL,[xd]:i.EQUAL,[Yh]:i.GEQUAL,[_d]:i.GREATER,[Md]:i.NOTEQUAL};function Fe(I,b){if(b.type===Pn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Wt||b.magFilter===Ta||b.magFilter===hr||b.magFilter===cn||b.minFilter===Wt||b.minFilter===Ta||b.minFilter===hr||b.minFilter===cn)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,_e[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,_e[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,_e[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,He[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,He[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Yt||b.minFilter!==hr&&b.minFilter!==cn||b.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ue(I,b){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",D),U(b));const ge=b.source;let oe=f.get(ge);oe===void 0&&(oe={},f.set(ge,oe));const be=X(b);if(be!==I.__cacheKey){oe[be]===void 0&&(oe[be]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),oe[be].usedTimes++;const Ae=oe[I.__cacheKey];Ae!==void 0&&(oe[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&P(b)),I.__cacheKey=be,I.__webglTexture=oe[be].texture}return Z}function te(I,b,Z){return Math.floor(Math.floor(I/Z)/b)}function ue(I,b,Z,ge){const be=I.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,Z,ge,b.data);else{be.sort((O,ce)=>O.start-ce.start);let Ae=0;for(let O=1;O<be.length;O++){const ce=be[Ae],ne=be[O],Le=ce.start+ce.count,Te=te(ne.start,b.width,4),Ce=te(ce.start,b.width,4);ne.start<=Le+1&&Te===Ce&&te(ne.start+ne.count-1,b.width,4)===Te?ce.count=Math.max(ce.count,ne.start+ne.count-ce.start):(++Ae,be[Ae]=ne)}be.length=Ae+1;const ie=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let O=0,ce=be.length;O<ce;O++){const ne=be[O],Le=Math.floor(ne.start/4),Te=Math.ceil(ne.count/4),Ce=Le%b.width,Ze=Math.floor(Le/b.width),at=Te,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Ze,at,ye,Z,ge,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe)}}function q(I,b,Z){let ge=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ge=i.TEXTURE_3D);const oe=Ue(I,b),be=b.source;t.bindTexture(ge,I.__webglTexture,i.TEXTURE0+Z);const Ae=n.get(be);if(be.version!==Ae.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ye=dt.getPrimaries(dt.workingColorSpace),Qe=b.colorSpace===Bn?null:dt.getPrimaries(b.colorSpace),st=b.colorSpace===Bn||ye===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let se=_(b.image,!1,s.maxTextureSize);se=Ee(b,se);const Pe=r.convert(b.format,b.colorSpace),O=r.convert(b.type);let ce=R(b.internalFormat,Pe,O,b.normalized,b.colorSpace,b.isVideoTexture);Fe(ge,b);let ne;const Le=b.mipmaps,Te=b.isVideoTexture!==!0,Ce=Ae.__version===void 0||oe===!0,Ze=be.dataReady,at=y(b,se);if(b.isDepthTexture)ce=x(b.format===vi,b.type),Ce&&(Te?t.texStorage2D(i.TEXTURE_2D,1,ce,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Pe,O,null));else if(b.isDataTexture)if(Le.length>0){Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,at,ce,Le[0].width,Le[0].height);for(let ye=0,Qe=Le.length;ye<Qe;ye++)ne=Le[ye],Te?Ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Pe,O,ne.data):t.texImage2D(i.TEXTURE_2D,ye,ce,ne.width,ne.height,0,Pe,O,ne.data);b.generateMipmaps=!1}else Te?(Ce&&t.texStorage2D(i.TEXTURE_2D,at,ce,se.width,se.height),Ze&&ue(b,se,Pe,O)):t.texImage2D(i.TEXTURE_2D,0,ce,se.width,se.height,0,Pe,O,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Te&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ce,Le[0].width,Le[0].height,se.depth);for(let ye=0,Qe=Le.length;ye<Qe;ye++)if(ne=Le[ye],b.format!==kn)if(Pe!==null)if(Te){if(Ze)if(b.layerUpdates.size>0){const st=Yc(ne.width,ne.height,b.format,b.type);for(const Oe of b.layerUpdates){const St=ne.data.subarray(Oe*st/ne.data.BYTES_PER_ELEMENT,(Oe+1)*st/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Oe,ne.width,ne.height,1,Pe,St)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,se.depth,Pe,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,ce,ne.width,ne.height,se.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ne.width,ne.height,se.depth,Pe,O,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,ce,ne.width,ne.height,se.depth,0,Pe,O,ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Te&&Ce&&t.texStorage2D(i.TEXTURE_2D,at,ce,Le[0].width,Le[0].height);for(let ye=0,Qe=Le.length;ye<Qe;ye++)ne=Le[ye],b.format!==kn?Pe!==null?Te?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Pe,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,ce,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ne.width,ne.height,Pe,O,ne.data):t.texImage2D(i.TEXTURE_2D,ye,ce,ne.width,ne.height,0,Pe,O,ne.data)}else if(b.isDataArrayTexture)if(Te){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,ce,se.width,se.height,se.depth),Ze)if(b.layerUpdates.size>0){const ye=Yc(se.width,se.height,b.format,b.type);for(const Qe of b.layerUpdates){const st=se.data.subarray(Qe*ye/se.data.BYTES_PER_ELEMENT,(Qe+1)*ye/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,se.width,se.height,1,Pe,O,st)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Pe,O,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,se.width,se.height,se.depth,0,Pe,O,se.data);else if(b.isData3DTexture)Te?(Ce&&t.texStorage3D(i.TEXTURE_3D,at,ce,se.width,se.height,se.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Pe,O,se.data)):t.texImage3D(i.TEXTURE_3D,0,ce,se.width,se.height,se.depth,0,Pe,O,se.data);else if(b.isFramebufferTexture){if(Ce)if(Te)t.texStorage2D(i.TEXTURE_2D,at,ce,se.width,se.height);else{let ye=se.width,Qe=se.height;for(let st=0;st<at;st++)t.texImage2D(i.TEXTURE_2D,st,ce,ye,Qe,0,Pe,O,null),ye>>=1,Qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){const ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),se.parentNode!==ye){ye.appendChild(se),u.add(b),ye.onpaint=Qe=>{const st=Qe.changedElements;for(const Oe of u)st.includes(Oe.image)&&(Oe.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{const st=i.RGBA,Oe=i.RGBA,St=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Oe,St,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Te&&Ce){const ye=ke(Le[0]);t.texStorage2D(i.TEXTURE_2D,at,ce,ye.width,ye.height)}for(let ye=0,Qe=Le.length;ye<Qe;ye++)ne=Le[ye],Te?Ze&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,Pe,O,ne):t.texImage2D(i.TEXTURE_2D,ye,ce,Pe,O,ne);b.generateMipmaps=!1}else if(Te){if(Ce){const ye=ke(se);t.texStorage2D(i.TEXTURE_2D,at,ce,ye.width,ye.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,O,se)}else t.texImage2D(i.TEXTURE_2D,0,ce,Pe,O,se);M(b)&&b.mipmapsAutoUpdate===!0&&S(ge),Ae.__version=be.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function de(I,b,Z){if(b.image.length!==6)return;const ge=Ue(I,b),oe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Z);const be=n.get(oe);if(oe.version!==be.__version||ge===!0){t.activeTexture(i.TEXTURE0+Z);const Ae=dt.getPrimaries(dt.workingColorSpace),ie=b.colorSpace===Bn?null:dt.getPrimaries(b.colorSpace),se=b.colorSpace===Bn||Ae===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const Pe=b.isCompressedTexture||b.image[0].isCompressedTexture,O=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Oe=0;Oe<6;Oe++)!Pe&&!O?ce[Oe]=_(b.image[Oe],!0,s.maxCubemapSize):ce[Oe]=O?b.image[Oe].image:b.image[Oe],ce[Oe]=Ee(b,ce[Oe]);const ne=ce[0],Le=r.convert(b.format,b.colorSpace),Te=r.convert(b.type);let Ce=R(b.internalFormat,Le,Te,b.normalized,b.colorSpace);const Ze=b.isVideoTexture!==!0,at=be.__version===void 0||ge===!0,ye=oe.dataReady;let Qe=y(b,ne);Fe(i.TEXTURE_CUBE_MAP,b);let st;if(b.isDepthTexture){if(Ce=x(b.format===vi,b.type),at)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,ne.width,ne.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,ne.width,ne.height,0,Le,Te,null)}else if(Pe){Ze&&at&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ce,ne.width,ne.height);for(let Oe=0;Oe<6;Oe++){st=ce[Oe].mipmaps;for(let St=0;St<st.length;St++){const Bt=st[St];b.format!==kn?Le!==null?Ze?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St,0,0,Bt.width,Bt.height,Le,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St,Ce,Bt.width,Bt.height,0,Bt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St,0,0,Bt.width,Bt.height,Le,Te,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St,Ce,Bt.width,Bt.height,0,Le,Te,Bt.data)}}}else{if(st=b.mipmaps,Ze&&at){st.length>0&&Qe++;const Oe=ke(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,Ce,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(O){Ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ce[Oe].width,ce[Oe].height,Le,Te,ce[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,ce[Oe].width,ce[Oe].height,0,Le,Te,ce[Oe].data);for(let St=0;St<st.length;St++){const ai=st[St].image[Oe].image;Ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St+1,0,0,ai.width,ai.height,Le,Te,ai.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St+1,Ce,ai.width,ai.height,0,Le,Te,ai.data)}}else{Ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Le,Te,ce[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ce,Le,Te,ce[Oe]);for(let St=0;St<st.length;St++){const Bt=st[St];Ze?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St+1,0,0,Le,Te,Bt.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,St+1,Ce,Le,Te,Bt.image[Oe])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),be.__version=oe.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function V(I,b,Z,ge,oe,be){const Ae=r.convert(Z.format,Z.colorSpace),ie=r.convert(Z.type),se=R(Z.internalFormat,Ae,ie,Z.normalized,Z.colorSpace),Pe=n.get(b),O=n.get(Z);if(O.__renderTarget=b,!Pe.__hasExternalTextures){const ce=Math.max(1,b.width>>be),ne=Math.max(1,b.height>>be);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,be,se,ce,ne,b.depth,0,Ae,ie,null):t.texImage2D(oe,be,se,ce,ne,0,Ae,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,oe,O.__webglTexture,0,we(b)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,oe,O.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(I,b,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){const ge=b.depthTexture,oe=ge&&ge.isDepthTexture?ge.type:null,be=x(b.stencilBuffer,oe),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;j(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),be,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,I)}else{const ge=b.textures;for(let oe=0;oe<ge.length;oe++){const be=ge[oe],Ae=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),se=R(be.internalFormat,Ae,ie,be.normalized,be.colorSpace);j(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we(b),se,b.width,b.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,we(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(I,b,Z){const ge=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const oe=n.get(b.depthTexture);oe.__renderTarget=b;const be=ge?b.depthTexture.image[0]:b.depthTexture.image;(!oe.__webglTexture||be.width!==b.width||be.height!==b.height)&&(be.width=b.width,be.height=b.height,b.depthTexture.needsUpdate=!0),ge?pe(b.depthTexture,0):ae(b.depthTexture,0);const Ae=oe.__webglTexture,ie=we(b),se=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Pe=b.depthTexture.format===vi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Mi)j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,se,Ae,0);else if(b.depthTexture.format===vi)j(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pe,se,Ae,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Pe,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ge(I){const b=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const ge=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ge){const oe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ge.removeEventListener("dispose",oe)};ge.addEventListener("dispose",oe),b.__depthDisposeCallback=oe}b.__boundDepthTexture=ge}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(Z)for(let ge=0;ge<6;ge++)Re(b.__webglFramebuffer[ge],I,ge);else I.texture.mipmaps.length>0?Re(b.__webglFramebuffer[0],I,0):Re(b.__webglFramebuffer,I,0);else if(Z){b.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ge]),b.__webglDepthbuffer[ge]===void 0)b.__webglDepthbuffer[ge]=i.createRenderbuffer(),ve(b.__webglDepthbuffer[ge],I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=b.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ve(b.__webglDepthbuffer,I,!1);else{const oe=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(I,b,Z){const ge=n.get(I);b!==void 0&&V(ge.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ge(I)}function z(I){const b=I.texture,Z=n.get(I),ge=n.get(b);I.addEventListener("dispose",B),U(I);const oe=I.textures,be=I.isWebGLCubeRenderTarget===!0,Ae=oe.length>1;if(Ae||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=b.version,a.memory.textures++),be){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let se=0;se<b.mipmaps.length;se++)Z.__webglFramebuffer[ie][se]=i.createFramebuffer()}else Z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(b.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<b.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ie=0,se=oe.length;ie<se;ie++){const Pe=n.get(oe[ie]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&j(I)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<oe.length;ie++){const se=oe[ie];Z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);const Pe=r.convert(se.format,se.colorSpace),O=r.convert(se.type),ce=R(se.internalFormat,Pe,O,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),ne=we(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ce,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(Z.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,b);for(let ie=0;ie<6;ie++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)V(Z.__webglFramebuffer[ie][se],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else V(Z.__webglFramebuffer[ie],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,se=oe.length;ie<se;ie++){const Pe=oe[ie],O=n.get(Pe);let ce=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ce=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,O.__webglTexture),Fe(ce,Pe),V(Z.__webglFramebuffer,I,Pe,i.COLOR_ATTACHMENT0+ie,ce,0),M(Pe)&&S(ce)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ie=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ge.__webglTexture),Fe(ie,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)V(Z.__webglFramebuffer[se],I,b,i.COLOR_ATTACHMENT0,ie,se);else V(Z.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ie,0);M(b)?S(ie):b.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ge(I)}function A(I){const b=I.textures;for(let Z=0,ge=b.length;Z<ge;Z++){const oe=b[Z];if(M(oe)&&oe.mipmapsAutoUpdate===!0){const be=T(I),Ae=n.get(oe).__webglTexture;t.bindTexture(be,Ae),S(be),t.unbindTexture()}}}const he=[];function fe(I){if(I.samples>0){if(j(I)===!1){const b=I.textures,Z=I.width,ge=I.height;let oe=i.COLOR_BUFFER_BIT;const be=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(I),ie=b.length>1;if(ie)for(let Pe=0;Pe<b.length;Pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Pe=0;Pe<b.length;Pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const O=n.get(b[Pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Z,ge,0,0,Z,ge,oe,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+Pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&he.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Pe=0;Pe<b.length;Pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Pe]);const O=n.get(b[Pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pe,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function we(I){return Math.min(s.maxSamples,I.samples)}function j(I){const b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ke(I){const b=a.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function Ee(I,b){const Z=I.colorSpace,ge=I.format,oe=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==sa&&Z!==Bn&&(dt.getTransfer(Z)===Mt?(ge!==kn||oe!==vn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),b}function ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=k,this.getTextureUnits=H,this.setTextureUnits=K,this.setTexture2D=ae,this.setTexture2DArray=Se,this.setTexture3D=me,this.setTextureCube=pe,this.rebindTextures=Ie,this.setupRenderTarget=z,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=V,this.useMultisampledRTT=j,this.dispose=Y}function Vv(i,e){function t(n,s=Bn){let r;const a=dt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===pl)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===hn)return i.HALF_FLOAT;if(n===Wh)return i.ALPHA;if(n===Xh)return i.RGB;if(n===kn)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===vi)return i.DEPTH_STENCIL;if(n===vl)return i.RED;if(n===xl)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===_l)return i.RG_INTEGER;if(n===Ml)return i.RGBA_INTEGER;if(n===Kr||n===Jr||n===Qr||n===jr)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===So||n===yo||n===bo||n===wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===So)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eo||n===To||n===Ao||n===Ro||n===Co||n===na||n===Po)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eo||n===To)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ao)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ro)return r.COMPRESSED_R11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Ho||n===Vo||n===Wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===No)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wo)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===qo||n===Yo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Zo||n===ia||n===Ko)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const Wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xv=`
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

}`;class qv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new bt({vertexShader:Wv,fragmentShader:Xv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yv extends Oi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new qv,g={},_=t.getContextAttributes();let M=null,S=null;const T=[],R=[],x=new le;let y=null,U=null;const C=new yn;C.viewport=new At;const D=new yn;D.viewport=new At;const B=[C,D],W=new np;let F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ae=T[X];return ae===void 0&&(ae=new Da,T[X]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(X){let ae=T[X];return ae===void 0&&(ae=new Da,T[X]=ae),ae.getGripSpace()},this.getHand=function(X){let ae=T[X];return ae===void 0&&(ae=new Da,T[X]=ae),ae.getHandSpace()};function $(X){const ae=R.indexOf(X.inputSource);if(ae===-1)return;const Se=T[ae];Se!==void 0&&(Se.update(X.inputSource,X.frame,c||a),Se.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let X=0;X<T.length;X++){const ae=R[X];ae!==null&&(R[X]=null,T[X].disconnect(ae))}F=null,Y=null,p.reset();for(const X in g)delete g[X];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,S=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(x.width,x.height,!1),U!==null){const X=U.camera;X.fov=U.fov,X.zoom=U.zoom,X.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,me=null,pe=null;_.depth&&(pe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=_.stencil?vi:Mi,me=_.stencil?ds:Hn);const _e={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new un(d.textureWidth,d.textureHeight,{format:kn,type:vn,depthTexture:new fs(d.textureWidth,d.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new un(f.framebufferWidth,f.framebufferHeight,{format:kn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(X){for(let ae=0;ae<X.removed.length;ae++){const Se=X.removed[ae],me=R.indexOf(Se);me>=0&&(R[me]=null,T[me].disconnect(Se))}for(let ae=0;ae<X.added.length;ae++){const Se=X.added[ae];let me=R.indexOf(Se);if(me===-1){for(let _e=0;_e<T.length;_e++)if(_e>=R.length){R.push(Se),me=_e;break}else if(R[_e]===null){R[_e]=Se,me=_e;break}if(me===-1)break}const pe=T[me];pe&&pe.connect(Se)}}function L(X,ae){ae===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ae.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ae=X.near,Se=X.far;p.texture!==null&&(p.depthNear>0&&(ae=p.depthNear),p.depthFar>0&&(Se=p.depthFar)),W.near=D.near=C.near=ae,W.far=D.far=C.far=Se,(F!==W.near||Y!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),F=W.near,Y=W.far),W.layers.mask=X.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;const me=X.parent,pe=W.cameras;L(W,me);for(let _e=0;_e<pe.length;_e++)L(pe[_e],me);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&X.isPerspectiveCamera&&(U={camera:X,fov:X.fov,zoom:X.zoom}),k(X,W,me)};function k(X,ae,Se){Se===null?X.matrix.copy(ae.matrixWorld):(X.matrix.copy(Se.matrixWorld),X.matrix.invert(),X.matrix.multiply(ae.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ae.projectionMatrix),X.projectionMatrixInverse.copy(ae.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ks*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(X){return g[X]};let H=null;function K(X,ae){if(h=ae.getViewerPose(c||a),m=ae,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let me=!1;Se.length!==W.cameras.length&&(W.cameras.length=0,me=!0);for(let Me=0;Me<Se.length;Me++){const Fe=Se[Me];let Ue=null;if(f!==null)Ue=f.getViewport(Fe);else{const ue=u.getViewSubImage(d,Fe);Ue=ue.viewport,Me===0&&(e.setRenderTargetTextures(S,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(S))}let te=B[Me];te===void 0&&(te=new yn,te.layers.enable(Me),te.viewport=new At,B[Me]=te),te.matrix.fromArray(Fe.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Fe.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),Me===0&&(W.matrix.copy(te.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),me===!0&&W.cameras.push(te)}const pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Me=u.getDepthInformation(Se[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(pe&&pe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Me=0;Me<Se.length;Me++){const Fe=Se[Me].camera;if(Fe){let Ue=g[Fe];Ue||(Ue=new ou,g[Fe]=Ue);const te=u.getCameraImage(Fe);Ue.sourceTexture=te}}}}for(let Se=0;Se<T.length;Se++){const me=R[Se],pe=T[Se];me!==null&&pe!==void 0&&pe.update(me,ae,c||a)}H&&H(X,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}const re=new Mu;re.setAnimationLoop(K),this.setAnimationLoop=function(X){H=X},this.dispose=function(){}}}const $v=new ct,Pu=new et;Pu.set(-1,0,0,0,1,0,0,0,1);function Zv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,gu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,S)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===en&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===en&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,S=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Pu),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kv(i,e,t,n){let s={},r={};function a(_,M){const S=M.program;n.uniformBlockBinding(_,S,s[_.id])}function o(_,M){let S=s[_.id];S===void 0&&(m(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",p));const T=M.program;n.updateUBOMapping(_,T);const R=e.render.frame;r[_.id]!==R&&(c(_),r[_.id]=R)}function l(_){const M=i.createBuffer(),S=_.__size,T=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){const M=s[_.id],S=_.uniforms,T=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,x=S.length;R<x;R++){const y=S[R];if(Array.isArray(y))for(let U=0,C=y.length;U<C;U++)h(y[U],R,U,T);else h(y,R,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,S,T){if(d(_,M,S,T)===!0){const R=_.__offset,x=_.value;if(Array.isArray(x)){let y=0;for(let U=0;U<x.length;U++){const C=x[U],D=v(C,!0);u(C,_.__data,y),y+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}function u(_,M,S){typeof _=="number"||typeof _=="boolean"?M[S]=_:_.isMatrix3?(M[S]=_.elements[0],M[S+1]=_.elements[1],M[S+2]=_.elements[2],M[S+3]=0,M[S+4]=_.elements[3],M[S+5]=_.elements[4],M[S+6]=_.elements[5],M[S+7]=0,M[S+8]=_.elements[6],M[S+9]=_.elements[7],M[S+10]=_.elements[8],M[S+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-S),S):_.toArray(M,S)}function d(_,M,S,T){const R=_.value,x=M+"_"+S;if(Array.isArray(R)){T[x]===void 0&&(T[x]=[]);const y=T[x];let U=!1;for(let C=0;C<R.length;C++)f(R[C],y,C)===!0&&(U=!0);return U}return f(R,T,x)}function f(_,M,S){if(M[S]===void 0)return typeof _=="number"||typeof _=="boolean"?M[S]=_:ArrayBuffer.isView(_)?M[S]=_.slice():M[S]=_.clone(),!0;{const T=M[S];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return M[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function m(_){const M=_.uniforms;let S=0;const T=16;for(let x=0,y=M.length;x<y;x++){const U=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,D=U.length;C<D;C++){const B=U[C],W=Array.isArray(B.value)?B.value:[B.value],F=Array.isArray(M[x])||Array.isArray(B.value);let Y=S;for(let P=0,N=W.length;P<N;P++){const L=W[P],k=v(L,F),H=S%T,K=H%k.boundary,re=H+K;S+=K,re!==0&&T-re<k.storage&&(S+=T-re),P===0&&(Y=S),S+=k.storage}const $=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new $((S-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}const R=S%T;return R>0&&(S+=T-R),_.__size=S,_.__cache={},this}function v(_,M){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):je("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){const M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}const Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function Qv(){return Un===null&&(Un=new su(Jv,16,16,Ni,hn),Un.name="DFG_LUT",Un.minFilter=Wt,Un.magFilter=Wt,Un.wrapS=ln,Un.wrapT=ln,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class jv{constructor(e={}){const{canvas:t=yd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,p=new Set([Ml,_l,xl]),g=new Set([vn,Hn,Ys,ds,ml,gl]),_=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let T=null,R=null;const x=[],y=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let D=!1,B=null,W=null,F=null,Y=null;this._outputColorSpace=xt;let $=0,P=0,N=null,L=-1,k=null;const H=new At,K=new At;let re=null;const X=new xe(0);let ae=0,Se=t.width,me=t.height,pe=1,_e=null,He=null;const Me=new At(0,0,Se,me),Fe=new At(0,0,Se,me);let Ue=!1;const te=new Js,ue=new Al;let q=!1,de=!1;const V=new ct,ve=new w,Re=new At,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ie=!1;function z(){return N===null?pe:1}let A=n;function he(E,G){return t.getContext(E,G)}let fe,we,j,Ke,Ee,ke,I,b,Z,ge,oe,be,Ae,ie,se,Pe,O,ce,ne,Le,Te,Ce,Ze;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ol}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),A===null){const G="webgl2";if(A=he(G,E),A===null)throw he(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(E){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),pt("WebGLRenderer: "+E.message),E}function at(){fe=new ng(A),fe.init(),Te=new Vv(A,fe),we=new X0(A,fe,e,Te),j=new Gv(A,fe),we.reversedDepthBuffer&&d&&j.buffers.depth.setReversed(!0),W=A.createFramebuffer(),F=A.createFramebuffer(),Y=A.createFramebuffer(),Ke=new rg(A),Ee=new Av,ke=new Hv(A,fe,j,Ee,we,Te,Ke),I=new tg(C),b=new op(A),Ce=new V0(A,b),Z=new ig(A,b,Ke,Ce),ge=new og(A,Z,b,Ce,Ke),ce=new ag(A,we,ke),se=new q0(Ee),oe=new Tv(C,I,fe,we,Ce,se),be=new Zv(C,Ee),Ae=new Cv,ie=new Uv(fe),O=new H0(C,I,j,ge,m,l),Pe=new kv(C,ge,we),Ze=new Kv(A,Ke,we,j),ne=new W0(A,fe,Ke),Le=new sg(A,fe,Ke),Ke.programs=oe.programs,C.capabilities=we,C.extensions=fe,C.properties=Ee,C.renderLists=Ae,C.shadowMap=Pe,C.state=j,C.info=Ke}v!==vn&&(U=new cg(v,t.width,t.height,o,s,r));const ye=new Yv(C,A);this.xr=ye,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(E){E!==void 0&&(pe=E,this.setSize(Se,me,!1))},this.getSize=function(E){return E.set(Se,me)},this.setSize=function(E,G,ee=!0){if(ye.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=E,me=G,t.width=Math.floor(E*pe),t.height=Math.floor(G*pe),ee===!0&&(t.style.width=E+"px",t.style.height=G+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(Se*pe,me*pe).floor()},this.setDrawingBufferSize=function(E,G,ee){Se=E,me=G,pe=ee,t.width=Math.floor(E*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(v===vn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(H)},this.getViewport=function(E){return E.copy(Me)},this.setViewport=function(E,G,ee,J){E.isVector4?Me.set(E.x,E.y,E.z,E.w):Me.set(E,G,ee,J),j.viewport(H.copy(Me).multiplyScalar(z()).round())},this.getScissor=function(E){return E.copy(Fe)},this.setScissor=function(E,G,ee,J){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,G,ee,J),j.scissor(K.copy(Fe).multiplyScalar(z()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(E){j.setScissorTest(Ue=E)},this.setOpaqueSort=function(E){_e=E},this.setTransparentSort=function(E){He=E},this.getClearColor=function(E){return E.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,ee=!0){let J=0;if(E){let Q=!1;if(N!==null){const Ne=N.texture.format;Q=p.has(Ne)}if(Q){const Ne=N.texture.type,Ve=g.has(Ne),De=O.getClearColor(),ze=O.getClearAlpha(),qe=De.r,tt=De.g,ht=De.b;Ve?(_[0]=qe,_[1]=tt,_[2]=ht,_[3]=ze,A.clearBufferuiv(A.COLOR,0,_)):(M[0]=qe,M[1]=tt,M[2]=ht,M[3]=ze,A.clearBufferiv(A.COLOR,0,M))}else J|=A.COLOR_BUFFER_BIT}G&&(J|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),O.dispose(),Ae.dispose(),ie.dispose(),ke.dispose(),Ee.dispose(),I.dispose(),ge.dispose(),Z.dispose(),Ce.dispose(),Ze.dispose(),oe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Xl),ye.removeEventListener("sessionend",ql),bi.stop()};function Qe(E){E.preventDefault(),aa("WebGLRenderer: Context Lost."),D=!0}function st(){aa("WebGLRenderer: Context Restored."),D=!1;const E=Ke.autoReset,G=Pe.enabled,ee=Pe.autoUpdate,J=Pe.needsUpdate,Q=Pe.type;at(),Ke.autoReset=E,Pe.enabled=G,Pe.autoUpdate=ee,Pe.needsUpdate=J,Pe.type=Q}function Oe(E){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){const G=E.target;G.removeEventListener("dispose",St),Bt(G)}function Bt(E){ai(E),Ee.remove(E)}function ai(E){const G=Ee.get(E).programs;G!==void 0&&(G.forEach(function(ee){oe.releaseProgram(ee)}),E.isShaderMaterial&&oe.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,ee,J,Q,Ne){G===null&&(G=Ge);const Ve=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,De=ku(E,G,ee,J,Q);j.setMaterial(J,Ve);let ze=ee.index,qe=1;if(J.wireframe===!0){if(ze=Z.getWireframeAttribute(ee),ze===void 0)return;qe=2}const tt=ee.drawRange,ht=ee.attributes.position;let We=tt.start*qe,ut=(tt.start+tt.count)*qe;Ne!==null&&(We=Math.max(We,Ne.start*qe),ut=Math.min(ut,(Ne.start+Ne.count)*qe)),ze!==null?(We=Math.max(We,0),ut=Math.min(ut,ze.count)):ht!=null&&(We=Math.max(We,0),ut=Math.min(ut,ht.count));const Nt=ut-We;if(Nt<0||Nt===1/0)return;Ce.setup(Q,J,De,ee,ze);let wt,yt=ne;if(ze!==null&&(wt=b.get(ze),yt=Le,yt.setIndex(wt)),Q.isMesh)J.wireframe===!0?(j.setLineWidth(J.wireframeLinewidth*z()),yt.setMode(A.LINES)):yt.setMode(A.TRIANGLES);else if(Q.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),j.setLineWidth(Kt*z()),Q.isLineSegments?yt.setMode(A.LINES):Q.isLineLoop?yt.setMode(A.LINE_LOOP):yt.setMode(A.LINE_STRIP)}else Q.isPoints?yt.setMode(A.POINTS):Q.isSprite&&yt.setMode(A.TRIANGLES);if(Q.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))yt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Kt=Q._multiDrawStarts,Xe=Q._multiDrawCounts,nn=Q._multiDrawCount,vt=ze?b.get(ze).bytesPerElement:1,wi=Ee.get(J).currentProgram.getUniforms();for(let Jt=0;Jt<nn;Jt++)wi.setValue(A,"_gl_DrawID",Jt),yt.render(Kt[Jt]/vt,Xe[Jt])}else if(Q.isInstancedMesh)yt.renderInstances(We,Nt,Q.count);else if(ee.isInstancedBufferGeometry){const Kt=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Xe=Math.min(ee.instanceCount,Kt);yt.renderInstances(We,Nt,Xe)}else yt.render(We,Nt)};function Wl(E,G,ee,J){B!==null&&E.isNodeMaterial&&B.setObject(J,E),q===!0&&se.setState(E,ee,!1),E.transparent===!0&&E.side===mt&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,ys(E,G,J),E.side=Di,E.needsUpdate=!0,ys(E,G,J),E.side=mt):ys(E,G,J)}this.compile=function(E,G,ee=null){ee===null&&(ee=E),B!==null&&B.renderStart(E,G,ee),R=ie.get(ee),R.init(G),y.push(R),ee.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),E!==ee&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(G.layers)&&(R.pushLight(Q),Q.castShadow&&R.pushShadow(Q))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),de=this.localClippingEnabled,q=se.init(this.clippingPlanes,de),q===!0&&se.setGlobalState(this.clippingPlanes,G),B!==null&&Pe.render(R.state.shadowsArray,ee,G);const J=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let Ve=0;Ve<Ne.length;Ve++){const De=Ne[Ve];Wl(De,ee,G,Q),J.add(De)}else Wl(Ne,ee,G,Q),J.add(Ne)}),R=y.pop(),B!==null&&B.renderEnd(),J},this.compileAsync=function(E,G,ee=null){const J=this.compile(E,G,ee);return new Promise(Q=>{function Ne(){if(J.forEach(function(Ve){const ze=Ee.get(Ve).currentProgram;(ze===void 0||ze.isReady())&&J.delete(Ve)}),J.size===0){Q(E);return}setTimeout(Ne,10)}fe.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ya=null;function Bu(E){ya&&ya(E)}function Xl(){bi.stop()}function ql(){bi.start()}const bi=new Mu;bi.setAnimationLoop(Bu),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){ya=E,ye.setAnimationLoop(E),E===null?bi.stop():bi.start()},ye.addEventListener("sessionstart",Xl),ye.addEventListener("sessionend",ql),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(E,G);const ee=ye.enabled===!0&&ye.isPresenting===!0,J=U!==null&&(N===null||ee)&&U.begin(C,N);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(G),G=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,G,N),R=ie.get(E,y.length),R.init(G),R.state.textureUnits=ke.getTextureUnits(),y.push(R),V.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ue.setFromArrayCamera(G):te.setFromProjectionMatrix(V,Ln,G.reversedDepth),de=this.localClippingEnabled,q=se.init(this.clippingPlanes,de),T=Ae.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Ve=C.xr.getDepthSensingMesh();Ve!==null&&ba(Ve,G,-1/0,C.sortObjects)}ba(E,G,0,C.sortObjects),T.finish(),B!==null&&B.updateLights(R.state.lightsArray),C.sortObjects===!0&&T.sort(_e,He),Ie=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ie&&O.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),q===!0&&se.beginShadows();const Q=R.state.shadowsArray;if(Pe.render(Q,E,G),q===!0&&se.endShadows(),(J&&U.hasRenderPass())===!1){const Ve=T.opaque,De=T.transmissive;if(R.setupLights(),G.isArrayCamera){const ze=G.cameras;if(De.length>0)for(let qe=0,tt=ze.length;qe<tt;qe++){const ht=ze[qe];$l(Ve,De,E,ht)}Ie&&O.render(E);for(let qe=0,tt=ze.length;qe<tt;qe++){const ht=ze[qe];Yl(T,E,ht,ht.viewport)}}else De.length>0&&$l(Ve,De,E,G),Ie&&O.render(E),Yl(T,E,G)}N!==null&&P===0&&(ke.updateMultisampleRenderTarget(N),ke.updateRenderTargetMipmap(N)),J&&U.end(C),E.isScene===!0&&E.onAfterRender(C,E,G),Ce.resetDefaultState(),L=-1,k=null,y.pop(),y.length>0?(R=y[y.length-1],ke.setTextureUnits(R.state.textureUnits),q===!0&&se.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function ba(E,G,ee,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){const Ve=G.isArrayCamera?ue:te;if(!E.frustumCulled||E.intersectsFrustum(Ve)){J&&Re.setFromMatrixPosition(E.matrixWorld).applyMatrix4(V);const De=ge.update(E),ze=E.material;ze.visible&&T.push(E,De,ze,ee,Re.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){const Ve=G.isArrayCamera?ue:te;if(!E.frustumCulled||E.intersectsFrustum(Ve)){const De=ge.update(E),ze=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Re.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Re.copy(De.boundingSphere.center)),Re.applyMatrix4(E.matrixWorld).applyMatrix4(V)),Array.isArray(ze)){const qe=De.groups;for(let tt=0,ht=qe.length;tt<ht;tt++){const We=qe[tt],ut=ze[We.materialIndex];ut&&ut.visible&&T.push(E,De,ut,ee,Re.z,We,G)}}else ze.visible&&T.push(E,De,ze,ee,Re.z,null,G)}}}const Ne=E.children;for(let Ve=0,De=Ne.length;Ve<De;Ve++)ba(Ne[Ve],G,ee,J)}function Yl(E,G,ee,J){const{opaque:Q,transmissive:Ne,transparent:Ve}=E;R.setupLightsView(ee),q===!0&&se.setGlobalState(C.clippingPlanes,ee),J&&j.viewport(H.copy(J)),Q.length>0&&lr(Q,G,ee),Ne.length>0&&lr(Ne,G,ee),Ve.length>0&&lr(Ve,G,ee),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function $l(E,G,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[J.id]===void 0){const We=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[J.id]=new un(1,1,{generateMipmaps:!0,type:We?hn:vn,minFilter:cn,samples:Math.max(4,we.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Ne=R.state.transmissionRenderTarget[J.id],Ve=J.viewport||H;Ne.setSize(Ve.z*C.transmissionResolutionScale,Ve.w*C.transmissionResolutionScale);const De=C.getRenderTarget(),ze=C.getActiveCubeFace(),qe=C.getActiveMipmapLevel();C.setRenderTarget(Ne),C.getClearColor(X),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),Ie&&O.render(ee);const tt=C.toneMapping;C.toneMapping=ti;const ht=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),R.setupLightsView(J),q===!0&&se.setGlobalState(C.clippingPlanes,J),lr(E,ee,J),ke.updateMultisampleRenderTarget(Ne),ke.updateRenderTargetMipmap(Ne),fe.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ut=0,Nt=G.length;ut<Nt;ut++){const wt=G[ut],{object:yt,geometry:Kt,material:Xe,group:nn}=wt;if(Xe.side===mt&&yt.layers.test(J.layers)){const vt=Xe.side;Xe.side=en,Xe.needsUpdate=!0,Zl(yt,ee,J,Kt,Xe,nn),Xe.side=vt,Xe.needsUpdate=!0,We=!0}}We===!0&&(ke.updateMultisampleRenderTarget(Ne),ke.updateRenderTargetMipmap(Ne))}C.setRenderTarget(De,ze,qe),C.setClearColor(X,ae),ht!==void 0&&(J.viewport=ht),C.toneMapping=tt}function lr(E,G,ee){const J=G.isScene===!0?G.overrideMaterial:null;for(let Q=0,Ne=E.length;Q<Ne;Q++){const Ve=E[Q],{object:De,geometry:ze,group:qe}=Ve;let tt=Ve.material;tt.allowOverride===!0&&J!==null&&(tt=J),De.layers.test(ee.layers)&&Zl(De,G,ee,ze,tt,qe)}}function Zl(E,G,ee,J,Q,Ne){B!==null&&Q.isNodeMaterial&&B.setObject(E,Q),E.onBeforeRender(C,G,ee,J,Q,Ne),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(C,G,ee,J,E,Ne),Q.transparent===!0&&Q.side===mt&&Q.forceSinglePass===!1?(Q.side=en,Q.needsUpdate=!0,C.renderBufferDirect(ee,G,J,Q,E,Ne),Q.side=Di,Q.needsUpdate=!0,C.renderBufferDirect(ee,G,J,Q,E,Ne),Q.side=mt):C.renderBufferDirect(ee,G,J,Q,E,Ne),E.onAfterRender(C,G,ee,J,Q,Ne)}function Kl(E){let G=0;for(const ee of E)ee.texture!==null&&G++;return G}function ys(E,G,ee){G.isScene!==!0&&(G=Ge);const J=Ee.get(E),Q=R.state.lights,Ne=R.state.shadowsArray,Ve=Q.state.version,De=oe.getParameters(E,Q.state,Ne,G,ee,R.state.lightProbeGridArray),ze=oe.getProgramCacheKey(De);let qe=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;const tt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=I.get(E.envMap||J.environment,tt),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",St),qe=new Map,J.programs=qe,J.programVariants=new Map);let ht=qe.get(ze);if(ht!==void 0){if(J.currentProgram===ht&&J.lightsStateVersion===Ve)return Ql(E,De),ht}else De.uniforms=oe.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,ee,De),E.onBeforeCompile(De,C),ht=oe.acquireProgram(De,ze),qe.set(ze,ht),J.uniforms=De.uniforms;const We=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(We.clippingPlanes=se.uniform),Ql(E,De),J.needsLights=Hu(E),J.lightsStateVersion=Ve,J.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.lightProbe.value=Q.state.probe,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),J.numLightProbeGrids=Kl(R.state.lightProbeGridArray),J.currentProgram=ht,J.uniformsList=null,ht}function zu(E,G,ee,J,Q){const Ne=Ee.get(E),Ve=Ne.currentProgram.id+","+J+","+Q;let De=Ne.programVariants.get(Ve);return De===void 0?(De=ys(E,G,ee),Ne.programVariants.set(Ve,De)):(Ne.currentProgram=De,Ne.uniformsList=null,Ne.outputColorSpace=J,Ne.toneMapping=Q),De}function Jl(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=ea.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Ql(E,G){const ee=Ee.get(E);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function ku(E,G,ee,J,Q){G.isScene!==!0&&(G=Ge),ke.resetTextureUnits();const Ne=G.fog,Ve=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,De=N===null?C.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:dt.workingColorSpace,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,qe=I.get(J.envMap||Ve,ze),tt=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,ht=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),We=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,Nt=!!ee.morphAttributes.color;let wt=ti;J.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(wt=C.toneMapping);const yt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Kt=yt!==void 0?yt.length:0,Xe=Ee.get(J),nn=R.state.lights;if(q===!0&&(de===!0||E!==k)){const Tt=E===k&&J.id===L;se.setState(J,E,Tt)}let vt=!1,wi=!1;J.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==nn.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==qe||J.fog===!0&&Xe.fog!==Ne||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==se.numPlanes||Xe.numIntersection!==se.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==ht||Xe.morphTargets!==We||Xe.morphNormals!==ut||Xe.morphColors!==Nt||Xe.morphTargetsCount!==Kt||Xe.numLightProbeGrids!==Kl(R.state.lightProbeGridArray)?vt=!0:(Xe.outputColorSpace!==De||Xe.toneMapping!==wt)&&(wi=!0):(vt=!0,Xe.__version=J.version);let Jt=Xe.currentProgram;(vt===!0||wi===!0)&&(Jt=wi===!0?zu(J,G,Q,De,wt):ys(J,G,Q),B&&J.isNodeMaterial&&B.onUpdateProgram(J,Jt,Xe));let cr=!1,oi=!1,Ei=!1;const gt=Jt.getUniforms(),Xt=Xe.uniforms;if(j.useProgram(Jt.program)&&(cr=!0,oi=!0,Ei=!0),J.id!==L&&(L=J.id,oi=!0),cr||k!==E){j.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),gt.setValue(A,"projectionMatrix",E.projectionMatrix),gt.setValue(A,"viewMatrix",E.matrixWorldInverse);const zt=gt.map.cameraPosition;zt!==void 0&&zt.setValue(A,ve.setFromMatrixPosition(E.matrixWorld)),we.logarithmicDepthBuffer&&gt.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&gt.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,oi=!0,Ei=!0)}if(Xe.needsLights&&(nn.state.sunShadowMap.length>0&&gt.setValue(A,"sunShadowMap",nn.state.sunShadowMap,ke),nn.state.directionalShadowMap.length>0&&gt.setValue(A,"directionalShadowMap",nn.state.directionalShadowMap,ke),nn.state.spotShadowMap.length>0&&gt.setValue(A,"spotShadowMap",nn.state.spotShadowMap,ke),nn.state.pointShadowMap.length>0&&gt.setValue(A,"pointShadowMap",nn.state.pointShadowMap,ke)),Q.isSkinnedMesh){gt.setOptional(A,Q,"bindMatrix"),gt.setOptional(A,Q,"bindMatrixInverse");const Tt=Q.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),gt.setValue(A,"boneTexture",Tt.boneTexture,ke))}Q.isBatchedMesh&&(gt.setOptional(A,Q,"batchingTexture"),gt.setValue(A,"batchingTexture",Q._matricesTexture,ke),gt.setOptional(A,Q,"batchingIdTexture"),gt.setValue(A,"batchingIdTexture",Q._indirectTexture,ke),gt.setOptional(A,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(A,"batchingColorTexture",Q._colorsTexture,ke));const wn=ee.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ce.update(Q,ee,Jt),(oi||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,gt.setValue(A,"receiveShadow",Q.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(Xt.envMapIntensity.value=G.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=Qv()),oi){if(gt.setValue(A,"toneMappingExposure",C.toneMappingExposure),Xe.needsLights&&Gu(Xt,Ei),Ne&&J.fog===!0&&be.refreshFogUniforms(Xt,Ne),be.refreshMaterialUniforms(Xt,J,pe,me,R.state.transmissionRenderTarget[E.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Tt=S;let zt=0;for(const qn of R.state.lightProbeGridArray)qn.texture!==null&&(Tt.textures[zt]=qn.texture,Tt.min[zt]=qn.boundingBox.min,Tt.max[zt]=qn.boundingBox.max,Tt.resolution[zt]=qn.resolution,zt++);for(const qn in Tt)Tt[qn].length=zt;Xt.probesSH.value=Tt.textures,Xt.probesMin.value=Tt.min,Xt.probesMax.value=Tt.max,Xt.probesResolution.value=Tt.resolution}ea.upload(A,Jl(Xe),Xt,ke)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ea.upload(A,Jl(Xe),Xt,ke),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&gt.setValue(A,"center",Q.center),gt.setValue(A,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(A,"normalMatrix",Q.normalMatrix),gt.setValue(A,"modelMatrix",Q.matrixWorld),J.uniformsGroups!==void 0){const Tt=J.uniformsGroups;for(let zt=0,qn=Tt.length;zt<qn;zt++){const ec=Tt[zt];Ze.update(ec,Jt),Ze.bind(ec,Jt)}}return Jt}function Gu(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Hu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,G,ee){const J=Ee.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ee.get(E.texture).__webglTexture=G,Ee.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){const ee=Ee.get(E);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,ee=0){N=E,$=G,P=ee;let J=null,Q=!1,Ne=!1;if(E){const De=Ee.get(E);if(De.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(A.FRAMEBUFFER,De.__webglFramebuffer),H.copy(E.viewport),K.copy(E.scissor),re=E.scissorTest,j.viewport(H),j.scissor(K),j.setScissorTest(re),L=-1;return}else if(De.__webglFramebuffer===void 0)ke.setupRenderTarget(E);else if(De.__hasExternalTextures)ke.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const tt=E.depthTexture;if(De.__boundDepthTexture!==tt){if(tt!==null&&Ee.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(E)}}const ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ne=!0);const qe=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?J=qe[G][ee]:J=qe[G],Q=!0):E.samples>0&&ke.useMultisampledRTT(E)===!1?J=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?J=qe[ee]:J=qe,H.copy(E.viewport),K.copy(E.scissor),re=E.scissorTest}else H.copy(Me).multiplyScalar(pe).floor(),K.copy(Fe).multiplyScalar(pe).floor(),re=Ue;if(ee!==0&&(J=W),j.bindFramebuffer(A.FRAMEBUFFER,J)&&j.drawBuffers(E,J),j.viewport(H),j.scissor(K),j.setScissorTest(re),Q){const De=Ee.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,ee)}else if(Ne){const De=G;for(let ze=0;ze<E.textures.length;ze++){const qe=Ee.get(E.textures[ze]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+ze,qe.__webglTexture,ee,De)}}else if(E!==null&&ee!==0){const De=Ee.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,De.__webglTexture,ee)}L=-1};function jl(E){const G=Ee.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=we.textureFormatReadable(E.format),G.__typeReadable=we.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,ee,J,Q,Ne,Ve,De=0){if(!(E&&E.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze){j.bindFramebuffer(A.FRAMEBUFFER,ze);try{const qe=E.textures[De],tt=qe.format,ht=qe.type;E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+De);const We=jl(qe);if(We.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&ee>=0&&ee<=E.height-Q&&A.readPixels(G,ee,J,Q,Te.convert(tt),Te.convert(ht),Ne)}finally{const qe=N!==null?Ee.get(N).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,G,ee,J,Q,Ne,Ve,De=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ve!==void 0&&(ze=ze[Ve],Array.isArray(ze)&&(ze=ze[0])),ze)if(G>=0&&G<=E.width-J&&ee>=0&&ee<=E.height-Q){j.bindFramebuffer(A.FRAMEBUFFER,ze);const qe=E.textures[De],tt=qe.format,ht=qe.type;E.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+De);const We=jl(qe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ut=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,ut),A.bufferData(A.PIXEL_PACK_BUFFER,Ne.byteLength,A.STREAM_READ),A.readPixels(G,ee,J,Q,Te.convert(tt),Te.convert(ht),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null);const Nt=N!==null?Ee.get(N).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,Nt);const wt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await bd(A,wt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,ut),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ne),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(ut),A.deleteSync(wt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,ee=0){const J=Math.pow(2,-ee),Q=Math.floor(E.image.width*J),Ne=Math.floor(E.image.height*J),Ve=G!==null?G.x:0,De=G!==null?G.y:0;ke.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,ee,0,0,Ve,De,Q,Ne),j.unbindTexture()},this.copyTextureToTexture=function(E,G,ee=null,J=null,Q=0,Ne=0){let Ve,De,ze,qe,tt,ht,We,ut,Nt;const wt=E.isCompressedTexture?E.mipmaps[Ne]:E.image;if(ee!==null)Ve=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,qe=ee.min.x,tt=ee.min.y,ht=ee.isBox3?ee.min.z:0;else{const gt=Math.pow(2,-Q);Ve=Math.floor(wt.width*gt),De=Math.floor(wt.height*gt),E.isDataArrayTexture?ze=wt.depth:E.isData3DTexture?ze=Math.floor(wt.depth*gt):ze=1,qe=0,tt=0,ht=0}J!==null?(We=J.x,ut=J.y,Nt=J.z):(We=0,ut=0,Nt=0);const yt=Te.convert(G.format),Kt=Te.convert(G.type);let Xe;G.isData3DTexture?(ke.setTexture3D(G,0),Xe=A.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(ke.setTexture2DArray(G,0),Xe=A.TEXTURE_2D_ARRAY):(ke.setTexture2D(G,0),Xe=A.TEXTURE_2D),j.activeTexture(A.TEXTURE0),j.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,G.flipY),j.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),j.pixelStorei(A.UNPACK_ALIGNMENT,G.unpackAlignment);const nn=j.getParameter(A.UNPACK_ROW_LENGTH),vt=j.getParameter(A.UNPACK_IMAGE_HEIGHT),wi=j.getParameter(A.UNPACK_SKIP_PIXELS),Jt=j.getParameter(A.UNPACK_SKIP_ROWS),cr=j.getParameter(A.UNPACK_SKIP_IMAGES);j.pixelStorei(A.UNPACK_ROW_LENGTH,wt.width),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,wt.height),j.pixelStorei(A.UNPACK_SKIP_PIXELS,qe),j.pixelStorei(A.UNPACK_SKIP_ROWS,tt),j.pixelStorei(A.UNPACK_SKIP_IMAGES,ht);const oi=E.isDataArrayTexture||E.isData3DTexture,Ei=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){const gt=Ee.get(E),Xt=Ee.get(G),wn=Ee.get(gt.__renderTarget),Tt=Ee.get(Xt.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,wn.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let zt=0;zt<ze;zt++)oi&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,Q,ht+zt),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ee.get(G).__webglTexture,Ne,Nt+zt)),A.blitFramebuffer(qe,tt,qe+Ve,tt+De,We,ut,We+Ve,ut+De,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||Ee.has(E)){const gt=Ee.get(E),Xt=Ee.get(G);j.bindFramebuffer(A.READ_FRAMEBUFFER,F),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,Y);for(let wn=0;wn<ze;wn++)oi?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,gt.__webglTexture,Q,ht+wn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,gt.__webglTexture,Q),Ei?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Xt.__webglTexture,Ne,Nt+wn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Xt.__webglTexture,Ne),Q!==0?A.blitFramebuffer(qe,tt,qe+Ve,tt+De,We,ut,We+Ve,ut+De,A.COLOR_BUFFER_BIT,A.NEAREST):Ei?A.copyTexSubImage3D(Xe,Ne,We,ut,Nt+wn,qe,tt,Ve,De):A.copyTexSubImage2D(Xe,Ne,We,ut,qe,tt,Ve,De);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Ei?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Xe,Ne,We,ut,Nt,Ve,De,ze,yt,Kt,wt.data):G.isCompressedArrayTexture?A.compressedTexSubImage3D(Xe,Ne,We,ut,Nt,Ve,De,ze,yt,wt.data):A.texSubImage3D(Xe,Ne,We,ut,Nt,Ve,De,ze,yt,Kt,wt):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ne,We,ut,Ve,De,yt,Kt,wt.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ne,We,ut,wt.width,wt.height,yt,wt.data):A.texSubImage2D(A.TEXTURE_2D,Ne,We,ut,Ve,De,yt,Kt,wt);j.pixelStorei(A.UNPACK_ROW_LENGTH,nn),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,vt),j.pixelStorei(A.UNPACK_SKIP_PIXELS,wi),j.pixelStorei(A.UNPACK_SKIP_ROWS,Jt),j.pixelStorei(A.UNPACK_SKIP_IMAGES,cr),Ne===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&A.generateMipmap(Xe),j.unbindTexture()},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&ke.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ke.setTextureCube(E,0):E.isData3DTexture?ke.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ke.setTexture2DArray(E,0):ke.setTexture2D(E,0),j.unbindTexture()},this.resetState=function(){$=0,P=0,N=null,j.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}const it={title:"长夜常青",eyebrow:"EVERGREEN · NOCTURNE",subtitle:"一棵属于你的圣诞树",recipient:"给亲爱的你",blessing:"愿这一夜的光，留到很远的以后。",year:"2026",footer:"MERRY CHRISTMAS · 2026",anniversary:"",photos:[{file:"01-winter-window.jpg",id:"winter-window",order:1,aspect:.8,title:"十二月的窗",date:"2026 · 12 · 03",place:"窗边",note:"窗上起了雾，屋里刚好有一盏灯。"},{file:"02-first-snow.jpg",id:"first-snow",order:2,aspect:.8,title:"第一场雪",date:"2026 · 12 · 08",place:"雪街",note:"雪落下来的时候，整条街都安静了。"},{file:"03-hot-cocoa.jpg",id:"hot-cocoa",order:3,aspect:.8,title:"热可可",date:"2026 · 12 · 12",place:"家里",note:"你说冬天最适合捧着一杯热的东西。"},{file:"04-old-record.jpg",id:"old-record",order:4,aspect:.8,title:"旧唱片",date:"2026 · 12 · 16",place:"客厅",note:"同一首歌，今年听起来不太一样。"},{file:"10-snow-tram.jpg",id:"snow-tram",order:5,aspect:1.5,title:"雪夜电车",date:"2026 · 12 · 18",place:"街角",note:"末班车从雪里开过来，像一小段暖色的梦。"},{file:"05-walk-home.jpg",id:"walk-home",order:6,aspect:.8,title:"晚归的路",date:"2026 · 12 · 19",place:"回家的路",note:"灯把影子拉得很长，像一条回家的丝带。"},{file:"06-gifts.jpg",id:"gifts",order:7,aspect:.8,title:"树下的礼物",date:"2026 · 12 · 21",place:"圣诞树下",note:"包装纸有点皱，但心意是平整的。"},{file:"11-fire-cat.jpg",id:"fire-cat",order:8,aspect:.8,title:"炉边猫",date:"2026 · 12 · 22",place:"炉边",note:"它把整个冬天，蜷成了一个温暖的圆。"},{file:"07-kitchen-light.jpg",id:"kitchen-light",order:9,aspect:.8,title:"厨房里的光",date:"2026 · 12 · 23",place:"厨房",note:"烤箱亮着，冬天就有了具体的形状。"},{file:"08-christmas-eve.jpg",id:"christmas-eve",order:10,aspect:.8,title:"平安夜",date:"2026 · 12 · 24",place:"窗边",note:"愿这一夜的光，留到很远的以后。"},{file:"09-eve-table.jpg",id:"eve-table",order:11,aspect:.8,title:"平安夜桌",date:"2026 · 12 · 24",place:"餐桌",note:"两只杯子，一束松枝，窗外正好落雪。"},{file:"12-park-bench.jpg",id:"park-bench",order:12,aspect:1,title:"雪停之后",date:"2026 · 12 · 24",place:"公园",note:"长椅空着，雪替谁坐了一会儿。"}],defaultPhotoTitle:"被记住的一瞬",star:{hint:"轻触树顶的星",lines:["这些微光，","都是与你有关的夜晚。"],signature:"愿你的每一个愿望，都有回音"},letter:{enabled:!0,hint:"还有一封信",kicker:"A LETTER FOR YOU",title:"写在这个圣诞夜",salutation:"给亲爱的你：",paragraphs:["谢谢你愿意和我一起，把普通的日子过成值得记住的夜晚。","这一年里，我们一起看过雪，也一起等过灯亮。很多瞬间很小，小到当时没有拍照，却在后来反复想起。","如果这棵树能替我说一句话，我想说的是：愿以后每一个冬天，我们都能这样坐在一起，慢慢看完一整个夜晚。"],closing:"圣诞快乐。",signature:"一直站在你身边的人",date:"2026 · 圣诞夜"},theme:{ink:"#04121a",skyTop:"#01060b",skyHorizon:"#0b2027",haze:"#14373b",treeDeep:"#14503f",treeMid:"#2b7a5f",treeLight:"#68aa80",frost:"#d7e7e7",gold:"#d9b776",warm:"#ffb877",ember:"#ff8f4d",cool:"#8fd9d0"},options:{autoRotate:!0,idleSpeed:.022,sound:!0,musicVolume:1,snow:1,photoFocus:!0,easterEgg:!0},performance:{maxPixelRatioDesktop:1.75,maxPixelRatioMobile:1.5,bloomScaleDesktop:.5,bloomScaleMobile:.34,targetFps:55}},Gn={time:{value:0},starColor:{value:new xe("#ffd6a0")},egg:{value:0},fogColor:{value:new xe("#071a22")},pixelRatio:{value:1}},Ye=(i,e,t)=>Math.min(t,Math.max(e,i)),bn=(i,e,t)=>i+(e-i)*t,zn=(i,e,t)=>{if(t===void 0){const s=Ye(i,0,1);return s*s*(3-2*s)}const n=Ye((t-i)/Math.max(1e-6,e-i),0,1);return n*n*(3-2*n)},ex=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function Ht(i,e,t,n){return bn(i,e,1-Math.exp(-t*n))}function tx(i){let e=i>>>0;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Zt(i=1){const e=tx(i);return{next:e,range:(t,n)=>t+e()*(n-t),int:(t,n)=>Math.floor(t+e()*(n-t+1)),pick:t=>t[Math.floor(e()*t.length)]}}function nx(i,e){return`${String(i+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`}class ix{constructor(e){this.camera=e,this.target=new w(0,4.45,0),this.theta=.22,this.thetaGoal=.22,this.phi=1.35,this.phiGoal=1.35,this.radius=13,this.radiusGoal=13,this.basePhi=1.35,this.baseRadius=13,this.fov=38,this.fovGoal=38,this.aspect=1,this.isMobile=!1,this.pointer=new le,this.pointerSmooth=new le,this.overrideWeight=0,this.overrideGoal=0,this.overridePos=new w,this.overrideTarget=new w,this.transitionFromPos=new w,this.transitionFromLook=new w,this.transitionT=0,this.transitionDuration=1.45,this.transitioning=!1,this.orbitPos=new w,this.lookTarget=new w,this.blendTarget=new w,this.autoRotate=!0,this.autoSpeed=.035,this.userActive=0}setAspect(e){this.aspect=e,this.isMobile=e<.78,this.isLandscape=e>2,this.isMobile?(this.basePhi=1.32,this.baseRadius=20.6,this.fovGoal=50,this.target.set(0,4.2,0)):e<1.25?(this.basePhi=1.32,this.baseRadius=17.1,this.fovGoal=46,this.target.set(0,4.5,0)):e>1.9?(this.basePhi=1.335,this.baseRadius=16.4,this.fovGoal=44,this.target.set(0,4.7,0)):(this.basePhi=1.335,this.baseRadius=16.7,this.fovGoal=40,this.target.set(0,4.55,0)),this.radiusGoal=this.baseRadius,this.phiGoal=this.basePhi}drag(e,t){this.userActive=1,this.thetaGoal-=e*.0042,this.phiGoal=Ye(this.phiGoal-t*.0026,1.13,1.62)}zoomBy(e){this.userActive=1,this.radiusGoal=Ye(this.radiusGoal*(1+e*.0012),9.4,19.5)}setPointer(e,t){this.pointer.set(Ye(e,-1,1),Ye(t,-1,1))}setOverride(e,t){this.overrideWeight>.35?(this.transitionFromPos.copy(this.camera.position),this.transitionFromLook.copy(this.lookTarget),this.transitionT=0,this.transitioning=!0):this.transitioning=!1,this.overridePos.copy(e),this.overrideTarget.copy(t),this.overrideGoal=1}clearOverride(){this.overrideGoal=0,this.transitioning=!1}update(e,t){this.userActive=Math.max(0,this.userActive-e*.8),this.autoRotate&&this.userActive<.25&&this.overrideGoal<.5&&(this.thetaGoal+=this.autoSpeed*e);const n=1-Ye(this.overrideWeight,0,1);this.theta=Ht(this.theta,this.thetaGoal,4.2,e),this.phi=Ht(this.phi,this.phiGoal,4.2,e),this.radius=Ht(this.radius,this.radiusGoal,4,e),this.fov=Ht(this.fov,this.fovGoal,4,e),this.overrideWeight=Ht(this.overrideWeight,this.overrideGoal,2.8,e),this.pointerSmooth.x=Ht(this.pointerSmooth.x,this.pointer.x,3,e),this.pointerSmooth.y=Ht(this.pointerSmooth.y,this.pointer.y,3,e);const s=this.theta+this.pointerSmooth.x*.075*n,r=Ye(this.phi+this.pointerSmooth.y*.035*n,1.1,1.68),a=this.radius;if(this.orbitPos.set(this.target.x+a*Math.sin(r)*Math.sin(s),this.target.y+a*Math.cos(r),this.target.z+a*Math.sin(r)*Math.cos(s)),this.lookTarget.copy(this.target),this.overrideWeight>5e-4&&(this.orbitPos.lerp(this.overridePos,this.overrideWeight),this.lookTarget.lerp(this.overrideTarget,this.overrideWeight)),this.transitioning){this.transitionT=Math.min(this.transitionDuration,this.transitionT+e);const l=ex(this.transitionT/this.transitionDuration);this.camera.position.copy(this.transitionFromPos).lerp(this.orbitPos,l),this.blendTarget.copy(this.transitionFromLook).lerp(this.lookTarget,l),this.lookTarget.copy(this.blendTarget),this.transitionT>=this.transitionDuration&&(this.transitioning=!1)}else this.camera.position.copy(this.orbitPos);this.camera.lookAt(this.lookTarget);const o=this.fov;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}class sx{constructor(e,t={}){this.canvas=e,this.handlers=t,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.pressX=0,this.pressY=0,this.lastX=0,this.lastY=0,this.pointerNorm=new le,this.suppressTap=!1,this.abort=new AbortController,this.bind()}bind(){const e=this.abort.signal,t=this.canvas;t.addEventListener("pointerdown",s=>{if(!(s.pointerType==="mouse"&&s.button!==0))if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.suppressTap=!1,this.pointers.size===1){this.dragging=!0,this.pressX=s.clientX,this.pressY=s.clientY,this.lastX=s.clientX,this.lastY=s.clientY;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("is-dragging"),this.handlers.onPointerDown?.()}else this.pointers.size===2&&(this.dragging=!1,this.suppressTap=!0,this.pinchDistance=this.distanceBetweenPointers())},{signal:e}),t.addEventListener("pointermove",s=>{const r=t.getBoundingClientRect();if(this.pointerNorm.set((s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1),this.handlers.onPointerMove?.(this.pointerNorm.x,this.pointerNorm.y,s.clientX,s.clientY,s.pointerType),!this.pointers.has(s.pointerId))return;if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.pointers.size===2){const c=this.distanceBetweenPointers();this.pinchDistance>0&&this.handlers.onZoom?.(this.pinchDistance-c),this.pinchDistance=c;return}if(!this.dragging)return;const a=s.clientX-this.lastX,o=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY;const l=Math.hypot(s.clientX-this.pressX,s.clientY-this.pressY);l>7&&(this.suppressTap=!0),l>2&&this.handlers.onDrag?.(a,o)},{signal:e});const n=s=>{const r=this.pointers.has(s.pointerId);this.pointers.delete(s.pointerId);try{t.releasePointerCapture(s.pointerId)}catch{}if(this.pointers.size===0){t.classList.remove("is-dragging");const a=this.dragging;this.dragging=!1,r&&!this.suppressTap&&a&&this.handlers.onTap?.(s.clientX,s.clientY),this.handlers.onPointerUp?.()}else if(this.pointers.size===1){const a=this.pointers.values().next().value;this.lastX=a.x,this.lastY=a.y,this.pressX=a.x,this.pressY=a.y,this.dragging=!0}this.pinchDistance=0};t.addEventListener("pointerup",n,{signal:e}),t.addEventListener("pointercancel",n,{signal:e}),t.addEventListener("pointerleave",()=>{this.handlers.onPointerLeave?.()},{signal:e}),t.addEventListener("wheel",s=>{s.preventDefault(),this.handlers.onZoom?.(s.deltaY*.9)},{passive:!1,signal:e}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:e})}distanceBetweenPointers(){const e=Array.from(this.pointers.values());return e.length<2?0:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}destroy(){this.abort.abort(),this.canvas.classList.remove("is-dragging"),this.pointers.clear()}}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ss{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const rx=new Nl(-1,1,1,-1,0,1);class ax extends ft{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const ox=new ax;class Fl{constructor(e){this._mesh=new Je(ox,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Lu extends Ss{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nr.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mh extends Ss{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class lx extends Ss{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Lu(ta),this.copyPass.material.blending=Pi,this.timer=new ip}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(a instanceof mh?n=!0:a instanceof lx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class hx extends Ss{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new xe}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const ux={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new xe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xs extends Ss{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new xe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new un(r,a,{type:hn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new un(r,a,{type:hn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=ux;this.highPassUniforms=nr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1),new w(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nr.clone(ta.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:Ct,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new xe,this._oldClearAlpha=1,this._basic=new fn,this._fsQuad=new Fl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new bt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}xs.BlurDirectionX=new le(1,0);xs.BlurDirectionY=new le(0,1);const Xr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class dx extends Ss{constructor(){super(),this.isOutputPass=!0,this.uniforms=nr.clone(Xr.uniforms),this.material=new vu({name:Xr.name,uniforms:this.uniforms,vertexShader:Xr.vertexShader,fragmentShader:Xr.fragmentShader}),this._fsQuad=new Fl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},dt.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ll?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===hl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ul&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const fx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new le(1,1)},uVignette:{value:.5},uGrain:{value:.05},uCA:{value:.0016},uFocus:{value:0},uFocusCenter:{value:new le(.5,.47)},uFocusHalf:{value:new le(.16,.3)},uAspect:{value:1}},vertexShader:`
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
  `};class px{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.camera=n,this.mobile=s.mobile??!1;const r=e.getSize(new le),a=e.getDrawingBufferSize(new le);this.composer=new cx(e),this.composer.renderTarget1.samples=this.mobile?0:4,this.composer.renderTarget2.samples=this.mobile?0:4,this.renderPass=new hx(t,n),this.composer.addPass(this.renderPass);const o=new le(Math.max(1,Math.round(a.x*.5)),Math.max(1,Math.round(a.y*.5)));this.bloomPass=new xs(o,.3,.55,1.15),this.composer.addPass(this.bloomPass),this.gradePass=new Lu(fx);const l=s.grain||"light";this.gradePass.uniforms.uGrain.value=l==="0"||l==="off"?0:l==="original"?this.mobile?.02:.016:this.mobile?.0025:.003,this.gradePass.uniforms.uVignette.value=.52,this.composer.addPass(this.gradePass),this.outputPass=new dx,this.composer.addPass(this.outputPass),this.focus=0,this.focusTarget=0,this.composer.setSize(r.x,r.y),this.time=0}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);const n=this.renderer.getDrawingBufferSize(new le);this.gradePass.uniforms.uResolution.value.copy(n),this.gradePass.uniforms.uAspect.value=n.x/Math.max(1,n.y)}setFocus(e,t,n,s,r){this.focusTarget=e?1:0,Number.isFinite(t)&&Number.isFinite(n)&&this.gradePass.uniforms.uFocusCenter.value.set(t,n),Number.isFinite(s)&&Number.isFinite(r)&&this.gradePass.uniforms.uFocusHalf.value.set(Math.max(.05,s),Math.max(.06,r))}updateFocus(e){this.focus=Ht(this.focus,this.focusTarget,4.2,e),this.gradePass.uniforms.uFocus.value=this.focus}setQuality(e){this.bloomPass.enabled=e<3,e<=1?(this.bloomPass.strength=this.mobile?.5:.58,this.bloomPass.radius=.8,this.bloomPass.threshold=.7,this.gradePass.uniforms.uCA.value=.0016):e===2?(this.bloomPass.strength=.45,this.bloomPass.radius=.7,this.bloomPass.threshold=.78,this.gradePass.uniforms.uCA.value=.001):(this.bloomPass.strength=.36,this.bloomPass.radius=.62,this.bloomPass.threshold=.85,this.gradePass.uniforms.uCA.value=6e-4)}render(e){this.time+=e,this.gradePass.uniforms.uTime.value=this.time,this.composer.render(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose?.()}}function Iu({mobile:i,forced:e}){if(e==="low")return 3;if(e==="medium")return 2;if(e==="high")return 1;const t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return i?3:t<=4||n<=4?2:1}class mx{constructor(e=3){this.window=e,this.elapsed=0,this.frames=0,this.average=60,this.settled=!1}feed(e){return this.elapsed+=e,this.frames+=1,this.elapsed>=this.window&&(this.average=this.frames/this.elapsed,this.elapsed=0,this.frames=0,this.settled=!0),this.average}}class gx{constructor({renderer:e,post:t,onLevelChange:n,forced:s}){this.renderer=e,this.post=t,this.onLevelChange=n,this.mobile=matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.level=Iu({mobile:this.mobile,forced:s}),this.maxDpr=this.mobile?1.5:1.75,this.dpr=Math.min(window.devicePixelRatio||1,this.maxDpr),this.frames=new mx(3.2),this.cooldown=4,this.degraded=0}apply(){this.renderer.setPixelRatio(this.dpr),this.post?.setQuality(this.level),this.onLevelChange?.(this.level,this.dpr)}tick(e){this.cooldown-=e;const t=this.frames.feed(e);!this.frames.settled||this.cooldown>0||(t<44&&this.level<3?(this.level+=1,this.dpr=Math.max(1,this.dpr*.85),this.frames.settled=!1,this.cooldown=4,this.degraded+=1,console.info(`[evergreen] quality -> ${this.level} (fps ${t.toFixed(1)})`),this.apply()):t<34&&this.dpr>1&&(this.dpr=Math.max(1,this.dpr*.9),this.cooldown=4,this.degraded+=1,this.apply()))}clampDpr(e){return Ye(e,1,this.maxDpr)}}const Ns=()=>typeof performance<"u"?performance.now():Date.now();function vx(i){return new Promise(e=>setTimeout(e,i))}class xx{constructor({renderer:e=null,health:t=null,retries:n=2,timeout:s=8500}={}){this.renderer=e,this.health=t,this.retries=n,this.timeout=s,this.records=new Map,this.startedAt=Ns()}record(e,t={}){const s={...this.records.get(e)||{name:e,status:"pending",attempts:0,startedAt:Ns(),finishedAt:null,error:null,width:0,height:0,fallback:!1},...t};return this.records.set(e,s),s}loadTexture(e,t,{fallback:n=null,anisotropy:s=8,colorSpace:r=xt,retries:a=this.retries,timeout:o=this.timeout,onStatus:l=null}={}){const c=this.record(e,{url:t,status:"loading",fallback:!!n,error:null,startedAt:Ns()}),h=(async()=>{for(let u=1;u<=a+1;u+=1){c.attempts=u,l?.({...c,status:"loading"});try{const d=await this.loadOnce(t,o);return d.colorSpace=r,d.anisotropy=s,d.minFilter=cn,d.magFilter=Wt,d.needsUpdate=!0,this.renderer?.initTexture&&this.renderer.initTexture(d),c.status="ready",c.finishedAt=Ns(),c.width=d.image?.width||0,c.height=d.image?.height||0,c.ms=Math.round(c.finishedAt-c.startedAt),l?.({...c}),this.health?.record("texture-ready",{name:e,attempt:u,ms:c.ms}),d}catch(d){c.error=String(d?.message||d||"texture load failed"),this.health?.record("texture-error",{name:e,attempt:u,error:c.error}),u<=a&&await vx(260*u)}}return c.status="fallback",c.finishedAt=Ns(),c.fallbackUsed=!0,c.width=n?.image?.width||0,c.height=n?.image?.height||0,c.ms=Math.round(c.finishedAt-c.startedAt),l?.({...c}),this.health?.record("texture-fallback",{name:e,error:c.error,attempts:c.attempts}),n})();return c.promise=h,h}loadOnce(e,t){return new Promise((n,s)=>{let r=!1;const a=setTimeout(()=>{r||(r=!0,s(new Error(`texture timeout after ${t}ms`)))},t);new Ii().load(e,l=>{if(r){l.dispose?.();return}r=!0,clearTimeout(a);const c=l.image;if(!c||!c.width||!c.height){l.dispose?.(),s(new Error("texture decoded to an empty image"));return}n(l)},void 0,l=>{r||(r=!0,clearTimeout(a),s(new Error(l?.message||"texture network/decode error")))})})}get ready(){return Promise.all([...this.records.values()].map(e=>e.promise).filter(Boolean))}get progress(){const e=[...this.records.values()];return e.length===0?0:e.filter(n=>n.status!=="loading"&&n.status!=="pending").length/e.length}snapshot(){return{progress:Number(this.progress.toFixed(3)),records:[...this.records.values()].map(e=>({name:e.name,status:e.status,attempts:e.attempts,error:e.error,width:e.width,height:e.height,ms:e.ms||0,fallbackUsed:!!e.fallbackUsed}))}}}class _x{constructor({ui:e=null,health:t=null,marks:n=null}={}){this.ui=e,this.health=t,this.marks=n,this.progress=0,this.detail=""}mark(e){this.marks?.(e)}set(e,t=""){const n=Math.max(this.progress,Math.min(1,Number(e)||0));return this.progress=n,this.detail=t,this.ui?.setLoading(n),this.ui?.setLoadingDetail?.(t),n}async wait(e,{timeout:t=9e3,fallback:n=null,label:s="",weight:r=.2}={}){const a=this.progress;this.set(a,s);let o=0;const l=await Promise.race([Promise.resolve(e).catch(c=>(this.health?.record("boot-wait-error",{label:s,error:String(c?.message||c)}),n)),new Promise(c=>{o=setTimeout(()=>{this.health?.record("boot-wait-timeout",{label:s,timeout:t}),c(n)},t)})]);return clearTimeout(o),this.set(this.progress+r,s),l}finish(e=""){this.set(1,e)}}class Mx{constructor(){this.startedAt=performance.now(),this.events=[],this.firstFrameAt=null,this.contextLostCount=0,this.contextRestoredCount=0,this.textureFallbacks=0,this.shaderErrors=0,this.photoErrors=0}record(e,t={}){const n={type:e,at:Math.round(performance.now()-this.startedAt),...t};return this.events.push(n),n.type==="texture-fallback"&&(this.textureFallbacks+=1),n.type==="shader-error"&&(this.shaderErrors+=1),n.type==="context-lost"&&(this.contextLostCount+=1),n.type==="context-restored"&&(this.contextRestoredCount+=1),n.type==="photo-error"&&(this.photoErrors+=1),n.type==="first-frame"&&this.firstFrameAt==null&&(this.firstFrameAt=n.at),this.events.length>160&&this.events.splice(0,this.events.length-160),n}snapshot(){return{firstFrameAt:this.firstFrameAt,contextLostCount:this.contextLostCount,contextRestoredCount:this.contextRestoredCount,textureFallbacks:this.textureFallbacks,shaderErrors:this.shaderErrors,photoErrors:this.photoErrors,events:this.events.slice(-60)}}}function Sx(i){const e=new eu,t=[],n=[],s=new _n(18,32,16),r=new fn({color:new xe("#0a2028"),side:en});t.push(s),n.push(r),e.add(new Je(s,r));const a=new Pt(8,4);t.push(a);const o=[{color:"#ffcf9a",position:[-6,7,-4],scale:1.4},{color:"#8fd9cf",position:[8,3,2],scale:1},{color:"#fff2da",position:[0,2,10],scale:1.2},{color:"#7a4b2a",position:[0,-2,-8],scale:1.6}];for(const u of o){const d=new fn({color:new xe(u.color),side:mt});n.push(d);const f=new Je(a,d);f.position.set(...u.position),f.lookAt(0,2,0),f.scale.setScalar(u.scale),e.add(f)}const l=new ir(i);l.compileCubemapShader();const h=l.fromScene(e,.04).texture;for(const u of t)u.dispose();for(const u of n)u.dispose();return l.dispose(),{texture:h,dispose(){h.dispose()}}}function yx(){const e=[];for(let n=0;n<6;n+=1){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0a2028"),a.addColorStop(.55,"#17302f"),a.addColorStop(1,"#2a2018"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=r.createRadialGradient(64*.62,64*.45,2,64*.62,64*.45,64*.42);o.addColorStop(0,"rgba(255, 214, 166, 0.95)"),o.addColorStop(.45,"rgba(255, 178, 108, 0.38)"),o.addColorStop(1,"rgba(255, 150, 80, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const l=r.createRadialGradient(64*.18,64*.72,1,64*.18,64*.72,64*.38);l.addColorStop(0,"rgba(150, 226, 210, 0.55)"),l.addColorStop(1,"rgba(120, 200, 190, 0)"),r.fillStyle=l,r.fillRect(0,0,64,64),e.push(s)}const t=new Cl(e);return t.colorSpace=xt,t.needsUpdate=!0,{texture:t,dispose(){t.dispose()}}}const bx=""+new URL("01-winter-window-CRRO10it.jpg",import.meta.url).href,wx=""+new URL("02-first-snow-Cu6_KP89.jpg",import.meta.url).href,Ex=""+new URL("03-hot-cocoa-DRg2KvDJ.jpg",import.meta.url).href,Tx=""+new URL("04-old-record-B86Z7Ip6.jpg",import.meta.url).href,Ax=""+new URL("05-walk-home-UyKapklV.jpg",import.meta.url).href,Rx=""+new URL("06-gifts-DrfNlOj3.jpg",import.meta.url).href,Cx=""+new URL("07-kitchen-light-CALmHfi-.jpg",import.meta.url).href,Px=""+new URL("08-christmas-eve-Ct-2a0av.jpg",import.meta.url).href,Lx=""+new URL("09-eve-table-DJoVyolS.jpg",import.meta.url).href,Ix=""+new URL("10-snow-tram-Cox5zvpb.jpg",import.meta.url).href,Dx=""+new URL("11-fire-cat-Dsf932OK.jpg",import.meta.url).href,Nx=""+new URL("12-park-bench-DlxRHjqY.jpg",import.meta.url).href,Ux=""+new URL("01-winter-window-BuR7MbZj.jpg",import.meta.url).href,Fx=""+new URL("02-first-snow-DZR5CxIh.jpg",import.meta.url).href,Ox=""+new URL("03-hot-cocoa-vCfH6lcx.jpg",import.meta.url).href,Bx=""+new URL("04-old-record-CdYxG9wa.jpg",import.meta.url).href,zx=""+new URL("05-walk-home-B3pIzmMH.jpg",import.meta.url).href,kx=""+new URL("06-gifts-X5CPjLYu.jpg",import.meta.url).href,Gx=""+new URL("07-kitchen-light-C0TBgYhK.jpg",import.meta.url).href,Hx=""+new URL("08-christmas-eve-Bgud-_VJ.jpg",import.meta.url).href,Vx=""+new URL("09-eve-table-DtuMs32w.jpg",import.meta.url).href,Wx=""+new URL("10-snow-tram-BYcXUNUI.jpg",import.meta.url).href,Xx=""+new URL("11-fire-cat-ay1LgtHf.jpg",import.meta.url).href,qx=""+new URL("12-park-bench-Ct1CmRjt.jpg",import.meta.url).href,Yx=Object.assign({"/src/assets/photos/01-winter-window.jpg":bx,"/src/assets/photos/02-first-snow.jpg":wx,"/src/assets/photos/03-hot-cocoa.jpg":Ex,"/src/assets/photos/04-old-record.jpg":Tx,"/src/assets/photos/05-walk-home.jpg":Ax,"/src/assets/photos/06-gifts.jpg":Rx,"/src/assets/photos/07-kitchen-light.jpg":Cx,"/src/assets/photos/08-christmas-eve.jpg":Px,"/src/assets/photos/09-eve-table.jpg":Lx,"/src/assets/photos/10-snow-tram.jpg":Ix,"/src/assets/photos/11-fire-cat.jpg":Dx,"/src/assets/photos/12-park-bench.jpg":Nx,"/src/assets/photos/thumbs/01-winter-window.jpg":Ux,"/src/assets/photos/thumbs/02-first-snow.jpg":Fx,"/src/assets/photos/thumbs/03-hot-cocoa.jpg":Ox,"/src/assets/photos/thumbs/04-old-record.jpg":Bx,"/src/assets/photos/thumbs/05-walk-home.jpg":zx,"/src/assets/photos/thumbs/06-gifts.jpg":kx,"/src/assets/photos/thumbs/07-kitchen-light.jpg":Gx,"/src/assets/photos/thumbs/08-christmas-eve.jpg":Hx,"/src/assets/photos/thumbs/09-eve-table.jpg":Vx,"/src/assets/photos/thumbs/10-snow-tram.jpg":Wx,"/src/assets/photos/thumbs/11-fire-cat.jpg":Xx,"/src/assets/photos/thumbs/12-park-bench.jpg":qx});function sr(i=""){return i.split(/[\\/]/).pop()||i}function Ol(i=""){return sr(i).replace(/\.[a-z0-9]+$/i,"")}function $x(i=""){return String(i).trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g,"-").replace(/^-+|-+$/g,"")||"memory"}function Zx(i=[]){const e=new Map,t=new Map,n=new Map;return i.forEach((s,r)=>{const a={...s,position:r};s.file&&(e.set(sr(s.file).toLowerCase(),a),t.set(Ol(s.file).toLowerCase(),a)),s.id&&n.set(String(s.id).toLowerCase(),a)}),{byFile:e,byBase:t,byId:n}}function Kx(i,e){const t=sr(i).toLowerCase(),n=Ol(i).toLowerCase();return e.byFile.get(t)||e.byBase.get(n)||e.byId.get(n)||e.byId.get(t)||null}function ro(i,e=[],t=new Map){const n=Zx(e),s=new Map;for(const a of i)(a.path.includes("/thumbs/")||a.path.includes("\\thumbs\\"))&&s.set(sr(a.path).toLowerCase(),a.src);return i.filter(a=>!a.path.includes("/thumbs/")&&!a.path.includes("\\thumbs\\")).map((a,o)=>{const l=Kx(a.path,n),c=sr(a.path);return{path:a.path,src:a.src,file:c,id:l?.id||$x(Ol(c)),order:Number.isFinite(l?.order)?l.order:l?.position??1e3+o,aspect:t.get(a.path)||l?.aspect||.8,configuredAspect:l?.aspect??null,title:l?.title||"",date:l?.date||"",place:l?.place||"",note:l?.note||"",focus:l?.focus||null,thumb:s.get(c.toLowerCase())||null,captionIndex:l?.position??-1}}).sort((a,o)=>a.order-o.order||a.file.localeCompare(o.file,"en")).map((a,o)=>({...a,index:o,title:a.title||"",thumb:a.thumb||a.src}))}async function gh({onProgress:i=null,deferAspect:e=!0,onAspect:t=null}={}){const n=Object.entries(Yx).map(([o,l])=>({path:o,src:l})),s=n.filter(o=>!o.path.includes("/thumbs/")&&!o.path.includes("\\thumbs\\"));if(s.length===0)return i?.(1),Du();const r=async()=>{const o=new Map;let l=0;return await Promise.all(s.map(async c=>{const h=n.find(d=>(d.path.includes("/thumbs/")||d.path.includes("\\thumbs\\"))&&d.path.split(/[\\/]/).pop()===c.path.split(/[\\/]/).pop()),u=await Qx(h?.src||c.src);u&&o.set(c.path,u),l+=1,i?.(l/s.length)})),o};if(e){const o=ro(n,it.photos,new Map);if(!o.some(h=>!h.configuredAspect))return i?.(1),o;const c=await r();return ro(n,it.photos,c)}const a=await r();return t&&setTimeout(()=>{for(const[o,l]of a)t(o,l)},0),ro(n,it.photos,a)}function Jx(i){const e=document.createElement("canvas");e.width=720,e.height=900;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,720,900);n.addColorStop(0,"#0c2a2b"),n.addColorStop(.55,"#123b3a"),n.addColorStop(1,"#081a1d"),t.fillStyle=n,t.fillRect(0,0,720,900);for(let s=0;s<26;s+=1){const r=Math.random()*720,a=Math.random()*900,o=Math.random()*90+10,l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,s%3===0?"rgba(255,190,120,0.22)":"rgba(180,230,220,0.16)"),l.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=l,t.fillRect(r-o,a-o,o*2,o*2)}return t.strokeStyle="rgba(217,183,118,0.45)",t.lineWidth=1,t.strokeRect(46,46,628,808),t.fillStyle="rgba(244,232,212,0.72)",t.font="300 34px Georgia, serif",t.textAlign="center",t.fillText(String(i+1).padStart(2,"0"),360,470),t.fillStyle="rgba(244,232,212,0.42)",t.font='300 16px "Microsoft YaHei", sans-serif',t.fillText("A MEMORY",360,506),e.toDataURL("image/jpeg",.82)}function Du(i=12){const e=Math.max(12,i,it.photos.length);return Array.from({length:e},(t,n)=>{const s=it.photos[n]||{};return{id:s.id||`placeholder-${n+1}`,src:Jx(n),thumb:null,file:s.file||`placeholder-${String(n+1).padStart(2,"0")}.jpg`,index:n,order:n,aspect:s.aspect??.8,title:s.title||`${it.defaultPhotoTitle} ${n+1}`,date:s.date||"",place:s.place||"",note:s.note||"把照片放进 src/assets/photos，它就会挂到这里。",focus:s.focus||null,isPlaceholder:!0}})}function Qx(i){return new Promise(e=>{if(!i){e(null);return}const t=new Image;t.decoding="async",t.onload=()=>{e(t.naturalWidth&&t.naturalHeight?t.naturalWidth/t.naturalHeight:null)},t.onerror=()=>e(null),t.src=i})}function Nu(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=Zt(97),s=i*.5,r=i*.975,a=i*.035,o=(h,u,d,f,m,v,p)=>{const g=d-h,_=f-u,M=Math.hypot(g,_)||1,S=-_/M,T=g/M;t.fillStyle=`rgba(255,255,255,${p})`,t.beginPath(),t.moveTo(h+S*m*.5,u+T*m*.5),t.lineTo(d+S*v*.5,f+T*v*.5),t.lineTo(d-S*v*.5,f-T*v*.5),t.lineTo(h-S*m*.5,u-T*m*.5),t.closePath(),t.fill()};t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=i*.022,t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+i*.012,i*.52,s,a),t.stroke();const l=11;for(let h=0;h<l;h+=1){const u=h/(l-1),d=i*(.86-u*.72),f=i*(.17+(1-u)*.14)*n.range(.85,1.1);for(const m of[-1,1]){const v=Math.PI*(.24+n.range(-.03,.06)),p=s+m*Math.sin(v)*f,g=d-Math.cos(v)*f,_=s+m*i*.012,M=d;o(_,M,p,g,i*.014,i*.004,.88);const S=7;for(let T=0;T<S;T+=1){const R=.16+T/S*.82,x=_+(p-_)*R,y=M+(g-M)*R,U=f*(.42+(1-R)*.1);for(const C of[-1,1]){const D=v*C*.9+(C===1?.28:-.28),B=x+Math.sin(D)*U*C*.55+i*.006*C,W=y-Math.cos(D)*U*.55;o(x,y,B,W,i*.011,i*.002,n.range(.55,.92))}}}}for(let h=0;h<9;h+=1){const u=(h/8-.5)*1.5,d=i*(.12+n.next()*.06);o(s,i*.045,s+Math.sin(u)*d,i*.045-Math.cos(u)*d,i*.01,i*.002,.88)}const c=new on(e);return c.colorSpace=xt,c.anisotropy=8,c.needsUpdate=!0,c}function vh(i=0){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512);const s=Nu(512).image,r=512*.5,a=512*.96,o=i%2===0?[-.52,-.18,.2,.54]:[-.42,-.06,.3,.6];for(let u=0;u<o.length;u+=1)n.save(),n.globalAlpha=.78+u%2*.14,n.translate(r,a),n.rotate(o[u]),n.drawImage(s,-r,-512,512,512),u<2&&(n.globalAlpha=.34,n.drawImage(s,-r+(u===0?-512*.06:512*.06),-512*.92,512,512)),n.restore();n.globalCompositeOperation="source-atop";const l=n.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(30, 76, 48, 0.66)"),l.addColorStop(.55,"rgba(42, 94, 58, 0.56)"),l.addColorStop(1,"rgba(16, 56, 34, 0.72)"),n.fillStyle=l,n.fillRect(0,0,512,512);const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(205,232,220,0.12)"),c.addColorStop(.55,"rgba(255,255,255,0.02)"),c.addColorStop(1,"rgba(120,190,160,0.1)"),n.fillStyle=c,n.fillRect(0,0,512,512),n.globalCompositeOperation="source-over";const h=new on(t);return h.colorSpace=xt,h.anisotropy=4,h.needsUpdate=!0,h}function Si(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,244,224,0.72)"),s.addColorStop(.45,"rgba(255,214,160,0.22)"),s.addColorStop(.78,"rgba(255,190,120,0.05)"),s.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new on(e);return r.colorSpace=xt,r}function Uu(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2;t.clearRect(0,0,i,i);const s=(o,l,c,h)=>{t.save(),t.translate(n,n),t.rotate(o);const u=t.createLinearGradient(-l,0,l,0);u.addColorStop(0,"rgba(255,225,170,0)"),u.addColorStop(.35,`rgba(255,230,185,${h*.5})`),u.addColorStop(.5,`rgba(255,248,225,${h})`),u.addColorStop(.65,`rgba(255,230,185,${h*.5})`),u.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=u,t.fillRect(-l,-c/2,l*2,c),t.restore()};s(0,n*.96,i*.012,.9),s(Math.PI/2,n*.7,i*.01,.75),s(Math.PI/4,n*.34,i*.006,.35),s(-Math.PI/4,n*.34,i*.006,.35);const r=t.createRadialGradient(n,n,0,n,n,n*.2);r.addColorStop(0,"rgba(255,252,240,0.95)"),r.addColorStop(.4,"rgba(255,226,170,0.35)"),r.addColorStop(1,"rgba(255,210,140,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);const a=new on(e);return a.colorSpace=xt,a}function Bl(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(0,0,0,0.72)"),s.addColorStop(.42,"rgba(0,0,0,0.36)"),s.addColorStop(.72,"rgba(0,0,0,0.1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,i,i),new on(e)}function jx(i,e=8,t=256){const n=t,s=Math.round(t*1.22),r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createRadialGradient(n*.5,s*.36,n*.05,n*.5,s*.55,n*.8);o.addColorStop(0,"#17453a"),o.addColorStop(.55,"#0c2a23"),o.addColorStop(1,"#061611"),a.fillStyle=o,a.fillRect(0,0,n,s);const l=Zt(31+i);for(let p=0;p<900;p+=1){const g=l.range(.02,.07);a.fillStyle=`rgba(220,240,225,${g})`,a.fillRect(l.range(0,n),l.range(0,s),1,1)}const c=n*.085;a.strokeStyle="rgba(201,164,92,0.72)",a.lineWidth=2,a.strokeRect(c,c,n-c*2,s-c*2),a.strokeStyle="rgba(201,164,92,0.24)",a.lineWidth=1,a.strokeRect(c+6,c+6,n-c*2-12,s-c*2-12);const h=n*.5,u=s*.38,d=n*.115,f=d*.16;a.beginPath();for(let p=0;p<8;p+=1){const g=p/8*Math.PI*2-Math.PI/2,_=p%2===0?d:f,M=h+Math.cos(g)*_,S=u+Math.sin(g)*_;p===0?a.moveTo(M,S):a.lineTo(M,S)}a.closePath(),a.fillStyle="rgba(224,190,120,0.92)",a.fill(),a.textAlign="center",a.fillStyle="rgba(232,219,190,0.9)",a.font=`600 ${Math.round(n*.072)}px Georgia, 'Times New Roman', serif`,a.fillText("EVERGREEN",h,s*.68),a.fillStyle="rgba(201,164,92,0.78)",a.font=`500 ${Math.round(n*.05)}px Georgia, 'Times New Roman', serif`,a.fillText("A QUIET ARCHIVE",h,s*.745);const m=String(i+1).padStart(2,"0");a.fillStyle="rgba(232,219,190,0.62)",a.font=`500 ${Math.round(n*.045)}px Georgia, 'Times New Roman', serif`,a.fillText(`NO. ${m} / ${String(e).padStart(2,"0")}`,h,s*.86);const v=new on(r);return v.colorSpace=xt,v.anisotropy=4,v.needsUpdate=!0,v}const _t={height:8.85,baseY:.12,baseRadius:3.22,topRadius:.08,tiers:27};function Lt(i){const e=Ye(i,0,1),t=1-Math.pow(e,1.18),n=1+.028*Math.cos(e*Math.PI*7.2)+.012*Math.sin(e*Math.PI*17);return _t.topRadius+(_t.baseRadius-_t.topRadius)*t*n}function Vt(i){return _t.baseY+Ye(i,0,1)*_t.height}function e_(i){return Lt((i-_t.baseY)/_t.height)}const ua=Math.PI*2,xh=new w(0,1,0),t_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,n_=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.0095 * smoothstep( 0.0, 3.2, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.72 + treePos.y * 0.52 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp + sin( swayPhase * 2.3 + 1.7 ) * swayAmp * 0.3;
  treePos.z += cos( swayPhase * 0.83 ) * swayAmp * 0.8;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,i_=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,s_=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.62;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.60, 0.26 ) * diffuseColor.rgb * wave * 3.4;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.30;
  }
`,r_=rt.normal_fragment_begin.replace("normal *= faceDirection;","");function a_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#0a1a12",t.fillRect(0,0,i,i);let n=20261225;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,l=s()*i,c=4+s()*12,h=s()*.5,u=.1+s()*.32;t.strokeStyle=`rgba(${Math.round(18+u*40)},${Math.round(42+u*72)},${Math.round(30+u*46)},${.35+h*.4})`,t.lineWidth=1,t.beginPath(),t.moveTo(o,l),t.lineTo(o+(s()-.5)*3,l+c),t.stroke()}const r=new on(e);return r.colorSpace=xt,r.wrapS=tn,r.wrapT=tn,r.repeat.set(3,5),r.anisotropy=4,r}function o_(){const i=[],e=[],t=[],n=[];for(let a=0;a<7;a+=1){const o=a/7*Math.PI*2+a%2*.22,l=Math.sin(o),c=Math.cos(o),h=Math.cos(o)*.085,u=-Math.sin(o)*.085,d=.22+a%3*.05,f=.86+a%2*.14,m=i.length/3;i.push(-h,0,-u,h,0,u,l*f*.55-h*.55,f*.48-d*.3,c*f*.55-u*.55,l*f*.55+h*.55,f*.48-d*.3,c*f*.55+u*.55,l*f,f-d,c*f);for(let v=0;v<5;v+=1)e.push(0,1,0);t.push(0,0,1,0,.25,.5,.75,.5,.5,1),n.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}const r=new ft;return r.setAttribute("position",new $e(i,3)),r.setAttribute("normal",new $e(e,3)),r.setAttribute("uv",new $e(t,2)),r.setIndex(n),r}function _h(i){const e=[0];for(let t=1;t<i.length;t+=1)e.push(e[t-1]+i[t].distanceTo(i[t-1]));return{cumulative:e,length:e[e.length-1]}}function l_(i,e,t){const n=Ye(t,0,1)*e[e.length-1];let s=0;for(;s<i.length-2&&e[s+1]<n;)s+=1;const r=e[s],a=e[s+1],o=a>r?(n-r)/(a-r):0;return i[s].clone().lerp(i[s+1],o)}function c_(i,e,t,n){const s=Ye(e,0,1)*i.length,{points:r,cumulative:a}=i;let o=0;for(;o<r.length-2&&a[o+1]<s;)o+=1;const l=r[o],c=r[o+1],h=a[o],u=a[o+1],d=u>h?(s-h)/(u-h):0;t.copy(l).lerp(c,d),n.copy(c).sub(l).normalize()}function Mh(i,e,t){const n=new w(e.x*Math.cos(t),Math.sin(t),e.z*Math.cos(t));return new w().crossVectors(i,n).normalize().addScaledVector(e,.3).normalize()}function Fu(i=20261225){const e=Zt(i),t=[],n=[],s=15;for(let r=0;r<s;r+=1){const a=(r+.32)/(s+.1),o=Vt(a),l=Lt(a)*1.015,c=Math.max(4,Math.round(bn(14,5,Math.pow(a,.82)))),h=e.range(0,ua);for(let u=0;u<c;u+=1){const d=h+u/c*ua+e.range(-.1,.1),f=l*e.range(.9,1.05);if(f<.09)continue;const m=e.range(.13,.23),v=e.range(.38,.5),p=new w(Math.cos(d),0,Math.sin(d)),g=new w(-Math.sin(d),0,Math.cos(d)),_=[],M=14;for(let y=0;y<=M;y+=1){const U=y/M,C=f*(1.04*U-.04*U*U),D=o+f*(m*U-v*U*U);_.push(new w(p.x*C,D,p.z*C))}const S=Math.atan((m-v)/1),T={points:_,..._h(_),up:Mh(g,p,S),s:a,isMain:!0,scale:1};t.push(T);const R=_[_.length-1];n.push({position:R.clone(),direction:p.clone(),s:a,t:a});const x=Math.min(8,Math.max(2,Math.round(f*1.55)));for(let y=0;y<=x;y+=1){const U=.14+y/x*.82,C=l_(T.points,T.cumulative,U),B=(y%2===0?1:-1)*(.98-.36*U)+e.range(-.08,.08),W=f*.42*Math.pow(1-U,.72)+.06+e.range(0,.03);if(W<.07)continue;const F=p.clone().applyAxisAngle(xh,B),Y=g.clone().applyAxisAngle(xh,B),$=[],P=6;for(let N=0;N<=P;N+=1){const L=N/P,k=W*L,H=C.y-W*(.06*L+.24*L*L);$.push(new w(C.x+F.x*k,H,C.z+F.z*k))}t.push({points:$,..._h($),up:Mh(Y,F,-.26),s:a,isMain:!1,scale:.74})}}}return{branches:t,tips:n}}function h_(i={}){const e=Math.max(6e3,Math.round(i.count??64e3)),t=Zt(i.seed??20261225),{branches:n,tips:s}=Fu(i.seed??20261225),r=n.reduce((V,ve)=>V+ve.length,0),a=n.map(V=>V.length/r*e),o=a.map(V=>Math.floor(V));let l=e-o.reduce((V,ve)=>V+ve,0);const c=a.map((V,ve)=>({i:ve,fraction:V-Math.floor(V)})).sort((V,ve)=>ve.fraction-V.fraction);for(let V=0;V<c.length&&l>0;V+=1)o[c[V].i]+=1,l-=1;const h=new Float32Array(e*16),u=new Float32Array(e*3),d=new Float32Array(e*4),f=new xe(it.theme.treeDeep),m=new xe(it.theme.treeMid),v=new xe(it.theme.treeLight),p=new xe(it.theme.frost),g=new xe,_=new ct,M=new w,S=new w,T=new w,R=new w,x=new w,y=new w,U=new w,C=new w;let D=0;n.forEach((V,ve)=>{const Re=o[ve];for(let Ge=0;Ge<Re;Ge+=1){const Ie=V.isMain?t.range(.24,1):t.range(.04,1);c_(V,Ie,M,S),T.crossVectors(S,V.up),T.lengthSq()<1e-6&&T.set(1,0,0),T.normalize();const z=t.range(0,ua);R.copy(T).multiplyScalar(Math.cos(z)).addScaledVector(V.up,Math.sin(z)*.55).normalize();const A=t.range(.58,1.16);x.copy(S).multiplyScalar(Math.cos(A)).addScaledVector(R,Math.sin(A)).normalize();const he=V.scale*t.range(.115,.185),fe=he*t.range(.09,.125);y.crossVectors(x,V.up),y.lengthSq()<1e-6&&y.set(1,0,0),y.normalize(),U.crossVectors(x,y).normalize(),C.copy(M).addScaledVector(R,.004),_.makeBasis(y.multiplyScalar(fe),x.multiplyScalar(he),U),_.setPosition(C),_.toArray(h,D*16);const we=Math.hypot(M.x,M.z),j=Math.max(Lt(V.s),.05),Ke=Ye(we/j,0,1.1),Ee=bn(.42,1,zn(.06,.72,Ke));g.copy(f).lerp(m,zn(.1,.62,Ke)),g.lerp(v,zn(.5,1.04,Ke)*t.range(.2,.62)),g.multiplyScalar(Ee*t.range(.82,1.14));const ke=Ye(U.y*.82+.5,0,1),I=.3*zn(.55,1.05,Ke)*Math.pow(t.next(),2.4)*ke;g.lerp(p,Ye(I,0,.62)),u[D*3]=g.r,u[D*3+1]=g.g,u[D*3+2]=g.b,d[D*4]=t.next(),d[D*4+1]=t.next(),d[D*4+2]=V.s,d[D*4+3]=t.next(),D+=1}});const B=Array.from({length:e},(V,ve)=>ve);for(let V=e-1;V>0;V-=1){const ve=Math.floor(t.next()*(V+1));[B[V],B[ve]]=[B[ve],B[V]]}const W=new Float32Array(e*16),F=new Float32Array(e*3),Y=new Float32Array(e*4);for(let V=0;V<e;V+=1){const ve=B[V];W.set(h.subarray(ve*16,ve*16+16),V*16),F.set(u.subarray(ve*3,ve*3+3),V*3),Y.set(d.subarray(ve*4,ve*4+4),V*4)}const $=new ft;$.setAttribute("position",new nt(new Float32Array([-.5,0,0,.5,0,0,.17,1,0,-.17,1,0]),3)),$.setAttribute("normal",new nt(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),$.setIndex([0,1,2,0,2,3]),$.setAttribute("aSeed",new Li(Y,4));const P={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}},N=new lt({color:"#ffffff",roughness:.76,metalness:.02,side:mt,envMapIntensity:.56,emissive:new xe("#0a2417"),emissiveIntensity:.8});N.onBeforeCompile=V=>{Object.assign(V.uniforms,P),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
${t_}`).replace("#include <project_vertex>",n_),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
${i_}`).replace("#include <normal_fragment_begin>",r_).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${s_}`)},N.customProgramCacheKey=()=>"evergreen-v3-needles";const L=new Gt($,N,e);L.instanceMatrix=new Li(W,16),L.instanceColor=new Li(F,3),L.frustumCulled=!1,L.name="foliage";const k=[],H=30;for(let V=0;V<=H;V+=1){const ve=V/H;k.push(new le(Math.max(.015,Lt(ve)*.34),Vt(ve)-.02))}const K=new Gi(k,24),re=a_(),X=new lt({color:"#0b2418",map:re,bumpMap:re,bumpScale:.12,roughness:1,metalness:0,side:mt,emissive:"#04150e",emissiveIntensity:.4}),ae=new Je(K,X);ae.name="tree-core";const Se=1.9,me=new dn(.1,.34,Se,12,1),pe=new lt({color:"#160f0a",roughness:.97,metalness:0}),_e=new Je(me,pe);_e.position.y=Se*.5-.18,_e.name="tree-trunk";const He=Math.max(900,Math.round(e*.03)),Me=o_(),Fe=new lt({color:"#ffffff",roughness:.98,metalness:0,side:mt,emissive:"#061711",emissiveIntensity:.5}),Ue=new Gt(Me,Fe,He);Ue.name="inner-foliage",Ue.frustumCulled=!1;const te=new Et,ue=new xe,q=Zt((i.seed??20261225)+17);for(let V=0;V<He;V+=1){const ve=q.range(.012,.955),Re=q.range(0,ua),Ge=Lt(ve)*q.range(.06,.5),Ie=Vt(ve)+q.range(-.16,.16);te.position.set(Math.sin(Re)*Ge,Ie,Math.cos(Re)*Ge),te.rotation.set(0,Re,0),te.rotateX(Math.PI*.5+q.range(-.32,.1));const z=q.range(.24,.44);te.scale.set(z,z,z),te.updateMatrix(),Ue.setMatrixAt(V,te.matrix),ue.setHSL(.33,q.range(.26,.42),q.range(.05,.09)),Ue.setColorAt(V,ue)}Ue.instanceMatrix.needsUpdate=!0,Ue.instanceColor.needsUpdate=!0;const de=new Dt;return de.name="tree",de.add(L,ae,Ue,_e),{group:de,foliage:L,core:ae,trunk:_e,uniforms:P,branches:n,tips:s,needleCount:e,setNeedleRatio(V){L.count=Math.max(2e3,Math.floor(e*Ye(V,.15,1)))},setWave(V,ve){P.uWave.value=V,P.uWaveStrength.value=ve},setWarm(V){P.uWarm.value=Ye(V,0,1)},update(V){P.uTime.value=V},dispose(){$.dispose(),N.dispose(),K.dispose(),X.dispose(),re.dispose(),Me.dispose(),Fe.dispose(),me.dispose(),pe.dispose()}}}const u_=""+new URL("fir-cluster-a-DCttN715.webp",import.meta.url).href,d_=""+new URL("fir-cluster-b-Du7aFQDy.webp",import.meta.url).href,fi=Math.PI*2,f_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,p_=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.011 * smoothstep( 0.45, 3.4, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.62 + treePos.y * 0.48 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.87 + 1.4 ) * swayAmp * 0.78;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,m_=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,g_=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.58;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.28 ) * diffuseColor.rgb * wave * 3.2;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.20;
  }
`;function v_(){return new Pt(1,1,1,1)}function Rn(i,{position:e,normal:t,tangent:n,width:s,height:r,tint:a,roll:o=0,seed:l=0,flip:c=!1}){const h=t.clone().normalize(),u=n.clone().sub(h.clone().multiplyScalar(n.dot(h)));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new w().crossVectors(h,u).normalize();o&&(u.applyAxisAngle(h,o),d.applyAxisAngle(h,o)),c&&u.multiplyScalar(-1);const f=new ct().makeBasis(u.multiplyScalar(s),d.multiplyScalar(r),h);f.setPosition(e),i.push({matrix:f,color:a,seed:l})}function Fn(i,e,t=!1){const n=new xe;return t?n.setHSL(.335+e.range(-.012,.012),.16,e.range(.34,.48)):n.setHSL(.335+e.range(-.018,.02),.13,e.range(.7,.92)),i>.55&&n.offsetHSL(0,0,(i-.55)*.08),n}function x_(i={}){const e=Ye(i.density??1,.6,1.2),t=Zt(i.seed??20261225),{tips:n}=Fu(i.seed??20261225),s=[],r=[],a=31;for(let N=0;N<a;N+=1){const L=(N+.55)/a,k=Vt(L),H=Lt(L),K=Math.max(11,Math.round(bn(38,15,Math.pow(L,.72))*e)),re=N*2.399963+t.range(-.18,.18),X=.78+Math.min(.2,H*.06);for(let ae=0;ae<K;ae+=1){const Se=re+ae/K*fi+t.range(-.08,.08),me=new w(Math.sin(Se),0,Math.cos(Se)),pe=new w(Math.cos(Se),0,-Math.sin(Se));for(let _e=0;_e<2;_e+=1){const He=H*(_e===0?t.range(.92,1.04):t.range(.72,.9)),Me=k+t.range(-.4,.4)-(1-He/Math.max(H,.05))*.05,Fe=X*t.range(.84,1.14),Ue=new w(me.x*t.range(.12,.3),t.range(.78,1),me.z*t.range(.12,.3)).normalize(),te=me.clone().applyAxisAngle(new w(0,1,0),t.range(-.22,.22)),ue=Fn(L,t);if(Rn(s,{position:new w(me.x*He,Me,me.z*He),normal:Ue,tangent:te,width:Fe,height:Fe*t.range(.5,.64),tint:ue,roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5}),t.next()<.46){const q=t.range(-.5,.5);Rn(s,{position:new w(me.x*He*1.01,Me+t.range(-.1,.06),me.z*He*1.01),normal:new w(me.x,t.range(-.22,.22),me.z).normalize(),tangent:pe.clone().applyAxisAngle(new w(0,1,0),q),width:Fe*t.range(.48,.68),height:Fe*t.range(.46,.58),tint:ue.clone().multiplyScalar(t.range(.8,.96)),roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5})}}for(let _e=0;_e<2;_e+=1){if(t.next()>.64)continue;const He=H*t.range(.36,.86),Me=new w(me.x*t.range(.18,.42),t.range(.55,.9),me.z*t.range(.18,.42)).normalize(),Fe=X*t.range(.86,1.06);Rn(s,{position:new w(me.x*He,k+t.range(-.3,.06),me.z*He),normal:Me,tangent:me.clone().applyAxisAngle(new w(0,1,0),t.range(-.3,.3)),width:Fe,height:Fe*t.range(.5,.64),tint:Fn(L,t,!0).multiplyScalar(1.55),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}if(t.next()<.9){const _e=H*t.range(.9,1.07),He=t.range(.28,.46);Rn(r,{position:new w(me.x*_e,k-t.range(.02,.14),me.z*_e),normal:new w(me.x,t.range(-.4,.4),me.z).normalize(),tangent:pe.clone().applyAxisAngle(new w(0,1,0),t.range(-.6,.6)),width:He,height:He*t.range(.58,.8),tint:Fn(L,t).multiplyScalar(t.range(.86,1.05)),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}}}for(let N=0;N<24;N+=1){const L=N/24*fi+t.range(-.09,.09),k=t.range(1.7,2.35),H=t.range(.95,1.35);Rn(s,{position:new w(Math.sin(L)*k,t.range(.3,.68),Math.cos(L)*k),normal:new w(Math.sin(L)*.2,1,Math.cos(L)*.2).normalize(),tangent:new w(Math.cos(L),0,-Math.sin(L)),width:H,height:H*t.range(.46,.6),tint:Fn(.05,t).multiplyScalar(.9),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}for(let N=0;N<20;N+=1){const L=N/20*fi+t.range(-.12,.12),k=t.range(1.35,2.35),H=t.range(1,1.4);Rn(s,{position:new w(Math.sin(L)*k,t.range(.1,.3),Math.cos(L)*k),normal:new w(Math.sin(L)*.16,1,Math.cos(L)*.16).normalize(),tangent:new w(Math.cos(L),0,-Math.sin(L)),width:H,height:H*t.range(.44,.56),tint:Fn(.02,t,!0).multiplyScalar(1.05),roll:t.range(-.35,.35),seed:t.next(),flip:t.next()<.5})}for(let N=0;N<190;N+=1){const L=t.range(.03,.93),k=Lt(L),H=t.range(0,fi),K=k*t.range(1,1.16),re=t.range(.3,.52);Rn(r,{position:new w(Math.sin(H)*K,Vt(L)+t.range(-.2,.16),Math.cos(H)*K),normal:new w(Math.sin(H),t.range(-.45,.35),Math.cos(H)).normalize(),tangent:new w(Math.cos(H),0,-Math.sin(H)),width:re,height:re*t.range(.52,.76),tint:Fn(L,t).multiplyScalar(t.range(.9,1.08)),roll:t.range(-.7,.7),seed:t.next(),flip:t.next()<.5})}for(let N=0;N<380;N+=1){const L=t.range(.02,.94),k=Lt(L),H=t.range(0,fi),K=k*t.range(.82,1),re=t.range(.5,.82)*(.75+Math.min(.25,k*.06));Rn(s,{position:new w(Math.sin(H)*K,Vt(L)+t.range(-.52,.52),Math.cos(H)*K),normal:new w(Math.sin(H),t.range(-.4,.45),Math.cos(H)).normalize(),tangent:new w(Math.cos(H),0,-Math.sin(H)),width:re,height:re*t.range(.46,.64),tint:Fn(L,t),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}for(let N=0;N<52;N+=1){const L=t.range(.07,.88),k=Lt(L),H=t.range(0,fi),K=new w(Math.sin(H),0,Math.cos(H)),re=new w(Math.cos(H),0,-Math.sin(H)),X=t.range(.9,1.5)*(.7+Math.min(.45,k*.13));Rn(r,{position:new w(K.x*(k*.98+X*.3),Vt(L)-t.range(.08,.28),K.z*(k*.98+X*.3)),normal:new w(re.x,t.range(-.1,.2),re.z).normalize(),tangent:K,width:X,height:X*t.range(.3,.45),tint:Fn(L,t).multiplyScalar(t.range(.88,1.02)),roll:t.range(-.16,.16),seed:t.next(),flip:t.next()<.5})}const o=Math.round(420*e);for(let N=0;N<o;N+=1){const L=t.range(.02,.93),k=Lt(L),H=t.range(0,fi),K=k*t.range(.08,.6),re=t.range(.45,.78);Rn(s,{position:new w(Math.sin(H)*K,Vt(L)+t.range(-.18,.18),Math.cos(H)*K),normal:new w(Math.sin(H)*t.range(.4,1),t.range(-.6,.6),Math.cos(H)*t.range(.4,1)).normalize(),tangent:new w(Math.cos(H),0,-Math.sin(H)),width:re,height:re*t.range(.55,.75),tint:Fn(L,t,!0),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}for(let N=0;N<34;N+=1){const L=t.range(0,fi),k=t.range(.01,.1),H=t.range(.16,.3);Rn(r,{position:new w(Math.sin(L)*k,_t.baseY+_t.height-t.range(.05,.6),Math.cos(L)*k),normal:new w(Math.sin(L),t.range(.2,.8),Math.cos(L)).normalize(),tangent:new w(Math.cos(L),0,-Math.sin(L)),width:H,height:H*t.range(.7,1),tint:Fn(.9,t).multiplyScalar(1.06),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}const l=new Dt;l.name="tree";const c=N=>{const L=new Ii().load(new URL(Object.assign({"../assets/v4/fir-cluster-a.webp":u_,"../assets/v4/fir-cluster-b.webp":d_})[`../assets/v4/${N}`],import.meta.url).href);return L.colorSpace=xt,L.anisotropy=8,L},h=c("fir-cluster-a.webp"),u=c("fir-cluster-b.webp"),d={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}};function f(N,L){const k=new lt({map:N,color:"#ffffff",alphaTest:.34,alphaToCoverage:!1,transparent:!1,side:mt,roughness:.82,metalness:.01,envMapIntensity:.55,emissive:new xe("#123522"),emissiveIntensity:.7});return k.onBeforeCompile=H=>{Object.assign(H.uniforms,d),H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
${f_}`).replace("#include <project_vertex>",p_),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
${m_}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${g_}`)},k.customProgramCacheKey=()=>`evergreen-v4-${L}`,k}const m=f(h,"a"),v=f(u,"b");function p(N,L,k){const H=v_(),K=new Gt(H,k,N.length),re=new Float32Array(N.length*4);return N.forEach((X,ae)=>{K.setMatrixAt(ae,X.matrix),K.setColorAt(ae,X.color),re[ae*4]=X.seed,re[ae*4+1]=t.next(),re[ae*4+2]=.5,re[ae*4+3]=t.next()}),H.setAttribute("aSeed",new Li(re,4)),K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0,K.frustumCulled=!1,K.name=L,K.castShadow=!1,K.receiveShadow=!1,K}const g=s.filter((N,L)=>L%2===0),_=s.filter((N,L)=>L%2===1),M=r.filter((N,L)=>L%2===0),S=r.filter((N,L)=>L%2===1),T=p(g,"foliage-a",m),R=p(_,"foliage-b",v),x=p(M,"fine-foliage-a",m),y=p(S,"fine-foliage-b",v);l.add(T,R,x,y);const U=[],C=28;for(let N=0;N<=C;N+=1){const L=N/C;U.push(new le(Math.max(.015,Lt(L)*.5),Math.max(.62,Vt(L)-.04)))}const D=new Gi(U,20),B=new lt({color:"#123123",roughness:.98,metalness:0,side:mt,emissive:"#071a10",emissiveIntensity:.55}),W=new Je(D,B);W.name="tree-core",l.add(W);const F=.95,Y=new dn(.16,.26,F,10,3),$=new lt({color:"#1a120c",roughness:.96,metalness:0}),P=new Je(Y,$);return P.position.y=_t.baseY+F*.5-.08,P.name="tree-trunk",l.add(P),{group:l,foliage:T,fineFoliage:x,core:W,trunk:P,uniforms:d,tips:n,scheme:"v4",cardCount:s.length+r.length,setNeedleRatio(N){const L=Ye(N,.65,1);x.count=Math.max(20,Math.floor(M.length*L)),y.count=Math.max(20,Math.floor(S.length*L))},setWave(N,L){d.uWave.value=N,d.uWaveStrength.value=L},setWarm(N){d.uWarm.value=Ye(N,0,1)},update(N){d.uTime.value=N},dispose(){[T,R,x,y].forEach(N=>N.geometry.dispose()),m.dispose(),v.dispose(),h.dispose(),u.dispose(),D.dispose(),B.dispose(),Y.dispose(),$.dispose()}}}const gn=Math.PI*2,da=new w(0,1,0),__=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,M_=`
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
`,S_=`
  uniform float uWarm;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,y_=`
  {
    float warmHeight = smoothstep( 0.4, 3.0, vTreePos.y );
    float waveBand = exp( -pow( ( vTreePos.y - uWaveY ) / 0.52, 2.0 ) ) * uWaveStrength;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.10 * warmHeight;
    totalEmissiveRadiance += vec3( 1.0, 0.63, 0.27 ) * waveBand * 0.24;
  }
`;function sl(i,e=new w){const t=Math.abs(i.y)<.86?da:new w(1,0,0);return e.crossVectors(i,t).normalize()}function b_(i,{position:e,tangent:t,normal:n,width:s,height:r,tint:a,seed:o}){const l=n.clone().normalize(),c=t.clone().normalize(),h=new w().crossVectors(c,l);if(h.lengthSq()<1e-6)return;h.normalize(),c.crossVectors(l,h).normalize();const u=new ct().makeBasis(h.multiplyScalar(s*.46),c.multiplyScalar(r*1.85),l);u.setPosition(e),i.push({matrix:u,color:a,seed:o})}function pi(i,e,t=!1){const n=new xe;return t?n.setHSL(.335+e.range(-.014,.016),.22,e.range(.22,.38)):(n.setHSL(.335+e.range(-.02,.02),.2,e.range(.62,.92)),i<.12&&n.offsetHSL(0,0,-.06),i>.72&&n.offsetHSL(0,0,(i-.72)*.13)),n}function qr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=sl(n);for(let l=0;l<4;l+=1){const c=n.clone().addScaledVector(o,e.range(-.16,.16)).add(new w(0,e.range(-.12,.12),0)).normalize(),h=sl(c).applyAxisAngle(c,e.range(0,gn)+l*1.57),u=s*e.range(.78,1.12);b_(i,{position:t.clone().add(new w(e.range(-.04,.04),e.range(-.04,.04),e.range(-.04,.04))),tangent:c,normal:h,width:u,height:u*e.range(.66,.76),tint:r.clone().multiplyScalar(e.range(.88,1.08)),seed:e.next()})}}function w_(){const i=[],e=[],t=[];let s=0;for(let a=0;a<10;a+=1){const o=(a+.5)/10,l=.035+o*.93,c=4;for(let h=0;h<c;h+=1){const u=h/c*gn+a*.62,d=new w(Math.cos(u),0,Math.sin(u)),f=.2-o*.44,m=d.clone().add(new w(0,f,0)).normalize(),v=.125*(.76+.24*Math.sin(a*1.7+h*2.3))*(1-o*.12),p=d.clone().multiplyScalar(.007).add(new w(0,l,0)),g=p.clone().addScaledVector(m,v);g.y-=v*.16;const _=new w().crossVectors(m,da);_.lengthSq()<1e-5&&_.set(1,0,0),_.normalize().multiplyScalar(.0062),i.push(p.x-_.x,p.y-_.y,p.z-_.z,p.x+_.x,p.y+_.y,p.z+_.z,g.x,g.y,g.z);const M=.82+.24*((a*7+h*3)%5)/4;e.push(M,M,M,M,M,M,M,M,M),t.push(s,s+1,s+2),s+=3}}const r=new ft;return r.setAttribute("position",new $e(i,3)),r.setAttribute("color",new $e(e,3)),r.setIndex(t),r.computeVertexNormals(),r}function Yr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=n.clone().normalize(),l=sl(o),c=new w().crossVectors(l,o).normalize(),h=e.range(0,gn);l.applyAxisAngle(o,h),c.applyAxisAngle(o,h);const u=new ct().makeBasis(l.multiplyScalar(s*.72),o.multiplyScalar(s),c.multiplyScalar(s*.72));u.setPosition(t),i.push({matrix:u,color:r,seed:a})}function E_(i={}){const e=Ye(i.density??1,.64,1.2),t=Zt(i.seed??20261225),n=[],s=[],r=[],a=[],o=[],l=[],c=27;function h({start:z,end:A,radiusStart:he,radiusEnd:fe,segments:we=6}){const j=z.clone().lerp(A,.58);j.y+=(A.y-z.y)*.18+.06;const Ke=new xa(z,j,A);let Ee=Ke.getPoint(0);for(let ke=1;ke<=we;ke+=1){const I=Ke.getPoint(ke/we),b=Ee.clone().add(I).multiplyScalar(.5),Z=I.clone().sub(Ee),ge=Z.length();if(ge>1e-4){Z.normalize();const oe=new Vn().setFromUnitVectors(da,Z),be=bn(he,fe,ke/we)*.62,Ae=new ct().compose(b,oe,new w(be,ge*1.03,be));l.push({matrix:Ae,color:new xe("#2a3623")})}Ee=I}return Ke}function u(z,A,he,fe=!0){const we=Math.max(10,Math.round(bn(19,13,he)*(fe?1:.8)*e));for(let Ee=0;Ee<we;Ee+=1){const ke=Ye(.12+(Ee+t.range(.04,.92))/we*.88,.1,.995),I=z.getPoint(ke),b=z.getTangent(ke).normalize(),Z=new w(I.x,0,I.z);Z.lengthSq()<1e-5&&Z.copy(b),Z.normalize();const ge=ke>.58;fe&&ge&&Ee%3===1&&o.push({position:I.clone().addScaledVector(Z,.07).add(new w(0,.04,0))});const oe=(fe?.48:.35)*(.86+Math.min(.28,A*.07))*t.range(.82,1.14);if(qr(n,t,{position:I.clone().addScaledVector(Z,t.range(-.02,.06)),tangent:b,scale:oe,tint:pi(he,t,!ge).multiplyScalar(t.range(.9,1.06)),seed:t.next()}),fe&&(Ee%3===0||ge)&&Yr(r,t,{position:I.clone().addScaledVector(Z,t.range(.05,.16)),tangent:b,scale:oe*t.range(.62,.86),tint:pi(he,t,!1).multiplyScalar(t.range(.88,1.06)),seed:t.next()}),fe&&Ee%3===1){const be=b.clone().applyAxisAngle(da,t.range(.32,.72)*(t.next()<.5?-1:1));be.y-=t.range(.04,.18),be.normalize();const Ae=A*t.range(.24,.42),ie=I.clone().addScaledVector(be,Ae);ie.y-=t.range(.03,.15);const se=h({start:I.clone(),end:ie,radiusStart:.009,radiusEnd:.003,segments:3});u(se,Ae,he,!1)}}const j=z.getPoint(t.range(.9,1)),Ke=z.getTangent(1).normalize();qr(n,t,{position:j,tangent:Ke,scale:.26*t.range(.8,1.2),tint:pi(he,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),Yr(r,t,{position:j.clone().addScaledVector(Ke,.03),tangent:Ke,scale:.4*t.range(.8,1.2),tint:pi(he,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),a.push({position:j.clone(),t:he,angle:Math.atan2(j.z,j.x)})}for(let z=0;z<c;z+=1){const A=.06+z/(c-1)*.94,he=Vt(A),fe=Lt(A),we=Math.max(7,Math.round(bn(15,7,Math.pow(A,.58))*e)),j=z*2.399963+t.range(-.16,.16);for(let Ke=0;Ke<we;Ke+=1){const Ee=j+Ke/we*gn+t.range(-.09,.09),ke=new w(Math.sin(Ee),0,Math.cos(Ee)),I=fe*t.range(.84,1.12);if(I<.08)continue;const b=new w(ke.x*.08,he+t.range(-.24,.24),ke.z*.08),Z=Math.min(I*t.range(.24,.42),Math.max(.06,he-.2)),ge=new w(ke.x*I,he-Z-(A<.12?.02:0),ke.z*I),oe=h({start:b,end:ge,radiusStart:.018+fe*.004,radiusEnd:.004,segments:6});u(oe,I,A,!0)}for(let Ke=0;Ke<3;Ke+=1){const Ee=t.range(0,gn);qr(n,t,{position:new w(Math.cos(Ee)*t.range(.02,.1),he+t.range(-.12,.12),Math.sin(Ee)*t.range(.02,.1)),tangent:new w(Math.cos(Ee),t.range(.15,.5),Math.sin(Ee)).normalize(),scale:t.range(.3,.42),tint:pi(A,t,!1).multiplyScalar(.84),seed:t.next()})}}for(let z=0;z<Math.round(900*e);z+=1){const A=t.range(.02,.94),he=Lt(A),fe=t.range(0,gn),we=he*t.range(.12,.86),j=new w(Math.cos(fe),t.range(-.5,.5),-Math.sin(fe)).normalize();qr(s,t,{position:new w(Math.sin(fe)*we,Vt(A)+t.range(-.24,.24),Math.cos(fe)*we),tangent:j,scale:t.range(.28,.48),tint:pi(A,t,!0).multiplyScalar(t.range(.7,.9)),seed:t.next()})}for(let z=0;z<Math.round(1500*e);z+=1){const A=t.range(.02,.94),he=Lt(A),fe=t.range(0,gn),we=he*t.range(.22,.96),j=new w(Math.cos(fe),t.range(-.6,.3),-Math.sin(fe)).normalize();Yr(r,t,{position:new w(Math.sin(fe)*we,Vt(A)+t.range(-.24,.24),Math.cos(fe)*we),tangent:j,scale:t.range(.34,.52),tint:pi(A,t,!1).multiplyScalar(t.range(.74,.96)),seed:t.next()})}for(let z=0;z<32;z+=1){const A=t.range(0,gn),he=new w(Math.sin(A)*t.range(.01,.12),_t.baseY+_t.height-t.range(.02,.62),Math.cos(A)*t.range(.01,.12));Yr(r,t,{position:he,tangent:new w(Math.sin(A),.55,Math.cos(A)).normalize(),scale:t.range(.26,.4),tint:pi(.92,t).multiplyScalar(1.08),seed:t.next()})}const d=[],f=4;for(let z=0;z<f;z+=1){const A=z/f*gn+t.range(-.18,.18),he=68;for(let fe=0;fe<he;fe+=1){const j=.07+(fe+.5)/he*.9,Ke=Vt(j),Ee=A+j*gn*3.15+Math.sin(j*7.2+z*1.7)*.08,ke=Math.max(.16,Lt(j)*1.055+.05+t.range(-.03,.04));d.push({position:new w(Math.cos(Ee)*ke,Ke+t.range(-.07,.07),Math.sin(Ee)*ke),phase:t.range(0,gn),speed:t.range(.22,2.15),warm:t.next(),strand:z,index:fe})}}for(let z=0;z<100;z+=1){const A=a[t.int(0,a.length-1)];if(!A)break;const he=new w(A.position.x,0,A.position.z).normalize();d.push({position:A.position.clone().addScaledVector(he,.03).add(new w(0,t.range(-.12,-.03),0)),phase:t.range(0,gn),speed:t.range(.22,2.3),warm:t.next()})}const m=new Dt;m.name="tree";const v=i.assets||null,p=vh(0),g=vh(1);let _=p,M=g;const S=new URL(""+new URL("fir-tuft-a-B2KsQus-.png",import.meta.url).href,import.meta.url).href,T=new URL(""+new URL("fir-tuft-b-DMk9cF_e.png",import.meta.url).href,import.meta.url).href,R=(z,A,he)=>{if(!v){const fe=new Ii;return new Promise(we=>{fe.load(z,j=>{j.colorSpace=xt,j.anisotropy=8,j.minFilter=cn,j.magFilter=Wt,he(j),we(j)},void 0,()=>we(A))})}return v.loadTexture(z===S?"fir-tuft-a":"fir-tuft-b",z,{fallback:A,anisotropy:8,timeout:8500,retries:2}).then(fe=>(he(fe),fe))},x={uTime:{value:0},uSway:{value:1},uWarm:{value:0},uWaveY:{value:-20},uWaveStrength:{value:0}};function y(z,A){const he=new lt({map:z,color:"#ffffff",alphaTest:.16,transparent:!1,side:mt,roughness:.72,metalness:.01,envMapIntensity:.38,emissive:new xe("#14351f"),emissiveIntensity:.48});return he.onBeforeCompile=fe=>{Object.assign(fe.uniforms,x),fe.vertexShader=fe.vertexShader.replace("#include <common>",`#include <common>
${__}`).replace("#include <project_vertex>",M_),fe.fragmentShader=fe.fragmentShader.replace("#include <common>",`#include <common>
${S_}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${y_}`)},he.customProgramCacheKey=()=>`evergreen-v5-${A}`,he}const U=y(_,"a"),C=y(M,"b");let D;const B=new Promise(z=>{D=z});let W=0;const F=()=>{W+=1,!(W<2)&&(_===p&&M!==g?(_=M,U.map=M,U.needsUpdate=!0):M===g&&_!==p&&(M=_,C.map=_,C.needsUpdate=!0),D({a:_,b:M,fallbackA:_===p,fallbackB:M===g}))},Y=R(S,p,z=>{_=z||p,_!==p&&(U.map=_,U.needsUpdate=!0)}).finally(F),$=R(T,g,z=>{M=z||g,M!==g&&(C.map=M,C.needsUpdate=!0)}).finally(F);for(let z=r.length-1;z>0;z-=1){const A=t.int(0,z);[r[z],r[A]]=[r[A],r[z]]}const P=w_(),N=new lt({color:"#ffffff",vertexColors:!0,roughness:.76,metalness:0,side:mt,emissive:new xe("#0a2416"),emissiveIntensity:.42,envMapIntensity:.32}),L=new Gt(P,N,Math.max(1,r.length));r.forEach((z,A)=>{L.setMatrixAt(A,z.matrix),L.setColorAt(A,z.color)}),r.length===0&&(L.count=0),L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.frustumCulled=!1,L.name="v5-needles",m.add(L);function k(z,A,he){const fe=new Pt(1,1,1,1),we=new Gt(fe,he,Math.max(1,z.length)),j=new Float32Array(Math.max(1,z.length)*4);return z.forEach((Ke,Ee)=>{we.setMatrixAt(Ee,Ke.matrix),we.setColorAt(Ee,Ke.color),j[Ee*4]=Ke.seed,j[Ee*4+1]=t.next(),j[Ee*4+2]=.5,j[Ee*4+3]=t.next()}),z.length===0&&(we.count=0),fe.setAttribute("aSeed",new Li(j,4)),we.instanceMatrix.needsUpdate=!0,we.instanceColor&&(we.instanceColor.needsUpdate=!0),we.frustumCulled=!1,we.name=A,we}const H=n.filter((z,A)=>A%2===0),K=n.filter((z,A)=>A%2===1),re=s.filter((z,A)=>A%2===0),X=s.filter((z,A)=>A%2===1),ae=k(H,"v5-foliage-a",U),Se=k(K,"v5-foliage-b",C),me=k(re,"v5-fine-a",U),pe=k(X,"v5-fine-b",C);m.add(ae,Se,me,pe);const _e=new dn(1,1,1,5,1,!0),He=new lt({color:"#1c2118",roughness:.96,metalness:0}),Me=new Gt(_e,He,l.length);l.forEach((z,A)=>{Me.setMatrixAt(A,z.matrix),Me.setColorAt(A,z.color)}),Me.instanceMatrix.needsUpdate=!0,Me.instanceColor&&(Me.instanceColor.needsUpdate=!0),Me.frustumCulled=!1,Me.name="v5-branches",m.add(Me);const Fe=[];for(let z=0;z<=22;z+=1){const A=z/22;Fe.push(new le(Math.max(.012,Lt(A)*.42),Math.max(.58,Vt(A)-.03)))}const Ue=new Gi(Fe,18),te=new lt({color:"#10261a",roughness:.98,metalness:0,side:mt,emissive:"#06160d",emissiveIntensity:.36}),ue=new Je(Ue,te);ue.name="v5-core",m.add(ue);const q=new dn(.14,.3,.78,10,2),de=new lt({color:"#21160e",roughness:.97,metalness:0}),V=new Je(q,de);V.position.y=_t.baseY+.34,V.name="v5-trunk",m.add(V);const ve=new _n(1,6,4),Re=new lt({color:"#e6f2f1",roughness:.9,metalness:0,emissive:"#375355",emissiveIntensity:.26,flatShading:!0}),Ge=Math.round(140*e),Ie=new Gt(ve,Re,Math.max(1,Ge));for(let z=0;z<Ge;z+=1){const A=o.length?o[t.int(0,o.length-1)]:{position:a[t.int(0,a.length-1)].position},he=t.range(.055,.105),fe=new ct().compose(A.position.clone().add(new w(t.range(-.06,.06),t.range(.015,.045),t.range(-.06,.06))),new Vn().setFromEuler(new Wn(0,t.range(0,gn),0)),new w(he,he*t.range(.2,.34),he*t.range(1,1.65)));Ie.setMatrixAt(z,fe)}return Ge===0&&(Ie.count=0),Ie.instanceMatrix.needsUpdate=!0,Ie.name="v5-snow-caps",m.add(Ie),{group:m,foliage:ae,fineFoliage:me,branches:Me,core:ue,trunk:V,uniforms:x,tips:a,lightPoints:d,branchCount:l.length,cardCount:n.length+s.length,sprayCount:r.length,scheme:"v5",ready:B,texturePromise:Promise.all([Y,$]),getTextureSnapshot(){return[{name:"fir-tuft-a",map:U.map,fallback:_===p},{name:"fir-tuft-b",map:C.map,fallback:M===g}].map(z=>({name:z.name,fallback:z.fallback,width:z.map?.image?.width||0,height:z.map?.image?.height||0,complete:z.map?.image?.complete??null}))},setNeedleRatio(z){const A=Ye(z,.55,1);L.count=Math.max(200,Math.floor(r.length*A)),me.count=Math.max(10,Math.floor(re.length*A)),pe.count=Math.max(10,Math.floor(X.length*A)),Ie.count=Math.min(Ge,Math.max(12,Math.floor(Ge*(.55+.45*A))))},setWave(z=-20,A=0){x.uWaveY.value=Number.isFinite(z)?z:-20,x.uWaveStrength.value=Ye(Number(A)||0,0,2.2)},setWarm(z){x.uWarm.value=Ye(z,0,1)},update(z){x.uTime.value=z},dispose(){[ae,Se,me,pe,Me,Ie].forEach(A=>A.geometry.dispose()),P.dispose(),N.dispose(),U.dispose(),C.dispose();const z=new Set([_,M,p,g]);for(const A of z)A?.dispose?.();He.dispose(),Ue.dispose(),te.dispose(),q.dispose(),de.dispose(),Re.dispose()}}}function Us(i,e,t,n,s,r,a,o,l=0){const c=new w().crossVectors(t,n).normalize(),h=t.clone().multiplyScalar(s*.5),u=n.clone().multiplyScalar(r*.5),d=[e.clone().sub(h).sub(u),e.clone().add(h).sub(u),e.clone().add(h).add(u),e.clone().sub(h).add(u)],f=[[0,0],[1,0],[1,1],[0,1]],m=Ye(.3+.7*o,0,1),v=[0,1,2,0,2,3];for(const p of v)i.position.push(d[p].x,d[p].y,d[p].z),i.normal.push(c.x,c.y,c.z),i.uv.push(f[p][0],f[p][1]),i.color.push(a.r*m,a.g*m,a.b*m),i.phase.push(l)}function zl(i,e=1.03){const t=[];for(let r=0;r<3;r+=1){const a=r/3*Math.PI*2;for(let o=0;o<268;o+=1){const l=o/267,c=.52+l*(_t.height-.62),u=a+l*Math.PI*2*2.9+Math.sin(l*7.4+r*1.7)*.09+i.range(-.05,.05),d=e_(c)*e+.04+i.range(-.05,.06);t.push({position:new w(Math.cos(u)*d,c+i.range(-.07,.07),Math.sin(u)*d),phase:i.range(0,Math.PI*2),speed:i.range(.35,1.5),warm:i.next()})}}return t}function T_(i={}){const e=Ye(i.density??1,.5,1.2),t=Zt(11),n=new Dt;n.name="tree";const s={position:[],normal:[],uv:[],color:[],phase:[]},r=new xe(it.theme.treeDeep),a=new xe(it.theme.treeMid),o=new xe(it.theme.treeLight),l=new xe(it.theme.frost),c=new xe("#7b4a26"),h=[],u=[],d=Math.max(20,Math.round(_t.tiers*(.82+e*.18)));for(let C=0;C<d;C+=1){const D=C/(d-1),B=Vt(D),W=Lt(D),F=Math.max(5,Math.round(bn(22,6,Math.pow(D,.68))*e)),Y=C*2.399963+t.range(-.3,.3);for(let $=0;$<F;$+=1){const P=Y+$/F*Math.PI*2+t.range(-.09,.09),N=new w(Math.cos(P),0,Math.sin(P)),L=W*t.range(.9,1.05)*(C<3?1.08:1);if(L<.1)continue;const k=L*t.range(.1,.24)+(C<4?.08:0),H=new w(N.x*.1,B+t.range(-.04,.04),N.z*.1),K=new w(N.x*L*.62,B+L*.12-k*.08,N.z*L*.62),re=new w(N.x*L,B-k,N.z*L),X=new xa(H,K,re),ae=Math.max(12,Math.round(bn(22,32,Ye(L/_t.baseRadius,0,1))*t.range(.9,1.1)));for(let me=0;me<ae;me+=1){const pe=Ye(.2+(me+t.range(-.3,.3))/ae*.82,.16,1),_e=X.getPoint(pe),He=X.getTangent(pe).normalize(),Me=new w(_e.x,0,_e.z);Me.lengthSq()<1e-5&&Me.copy(N),Me.normalize();const Fe=t.range(-.9,.9),Ue=Me.clone().applyAxisAngle(He,Fe),te=new w().crossVectors(He,Ue).normalize(),ue=new w().crossVectors(Ue,te).normalize(),de=(.56+L/_t.baseRadius*.3)*t.range(.88,1.18)*(.86+Math.sin(pe*Math.PI)*.2);let V=r.clone().lerp(a,t.range(.35,.95));pe>.7&&V.lerp(o,t.range(.08,.42)),pe<.32&&V.lerp(c,t.range(.02,.1)),V.multiplyScalar(t.range(.86,1.12));const ve=Ye(.32+Math.pow(pe,.7)*.7,0,1)*t.range(.9,1),Re=t.range(0,Math.PI*2);Us(s,_e,te,ue,de*1.02,de*1.08,V,ve,Re);const Ge=Fe+t.range(1.15,1.75),Ie=Me.clone().applyAxisAngle(He,Ge),z=new w().crossVectors(He,Ie).normalize(),A=new w().crossVectors(Ie,z).normalize(),he=V.clone().multiplyScalar(t.range(.78,.96));if(Us(s,_e,z,A,de*.94,de,he,ve*.92,Re+1.7),pe>.8&&t.next()<.12){const fe=V.clone().lerp(l,t.range(.34,.62));Us(s,_e.clone().add(new w(0,.03,0)),te,ue,de*.62,de*.44,fe,ve,Re)}}for(let me=0;me<3;me+=1){const pe=.88+me*.045,_e=X.getPoint(pe),He=X.getTangent(pe).normalize(),Fe=new w(_e.x,0,_e.z).normalize().clone().applyAxisAngle(He,t.range(-.5,.5)),Ue=new w().crossVectors(He,Fe).normalize(),te=new w().crossVectors(Fe,Ue).normalize(),ue=(.76+L/_t.baseRadius*.34)*t.range(.95,1.2),q=a.clone().lerp(o,t.range(.25,.55));Us(s,_e,Ue,te,ue*1.05,ue*1.12,q,.92,t.range(0,6.2))}h.push({curve:X,t:D,angle:P,length:L});const Se=X.getPoint(t.range(.84,.98));u.push({position:Se,t:D,angle:P})}}for(let C=0;C<12;C+=1){const D=C/12*Math.PI*2,B=new w(Math.cos(D),0,Math.sin(D)),W=new w(B.x*.06,_t.baseY+_t.height+t.range(-.06,.16),B.z*.06),F=B.clone(),Y=new w().crossVectors(new w(0,1,0),F).normalize(),$=new w().crossVectors(F,Y).normalize();Us(s,W,Y,$,.34,.78,a.clone().lerp(o,.4),.86,t.range(0,6.28))}const f=zl(t);for(let C=0;C<150;C+=1){const D=u[t.int(0,u.length-1)];if(!D)break;f.push({position:D.position.clone().add(new w(t.range(-.05,.05),t.range(-.16,-.04),t.range(-.05,.05))),phase:t.range(0,Math.PI*2),speed:t.range(.5,1.5),warm:t.next()})}const m=new ft;m.setAttribute("position",new $e(s.position,3)),m.setAttribute("normal",new $e(s.normal,3)),m.setAttribute("uv",new $e(s.uv,2)),m.setAttribute("color",new $e(s.color,3)),m.computeBoundingSphere();const v=Nu(512);v.wrapS=ln,v.wrapT=ln;const p=new lt({map:v,color:"#ffffff",vertexColors:!0,alphaTest:.28,transparent:!1,side:mt,roughness:.74,metalness:.02,emissive:new xe("#0a2419"),emissiveIntensity:.38,envMapIntensity:.32}),g=new Je(m,p);g.name="foliage",n.add(g);const _=[],M=16;for(let C=0;C<=M;C+=1){const D=C/M;_.push(new le(Math.max(.02,Lt(D)*.5),Vt(D)))}const S=new Gi(_,24),T=new lt({color:"#06140f",roughness:1,metalness:0,side:mt}),R=new Je(S,T);R.name="tree-core",n.add(R);const x=new dn(.09,.34,2.2,12,1),y=new lt({color:"#1a110b",roughness:.98,metalness:0}),U=new Je(x,y);return U.position.y=1.05,n.add(U),{group:n,foliage:g,core:R,trunk:U,branches:h,tips:u,lightPoints:f,scheme:"card",setNeedleRatio(){},setWave(){},setWarm(){},update(){},dispose(){m.dispose(),S.dispose(),x.dispose(),p.dispose(),T.dispose(),y.dispose(),v.dispose()}}}function A_(i={}){const e=Zt(11),t=Ye(i.density??1,.4,1.2),n=i.needleCount??62e3,s=h_({count:Math.round(n*t),seed:i.seed??20261225}),r=zl(e,1.08);for(let a=0;a<150;a+=1){const o=s.tips[e.int(0,s.tips.length-1)];if(!o)break;r.push({position:o.position.clone().add(new w(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...s,lightPoints:r,branches:s.branches,scheme:"needle"}}function R_(i={}){const e=Zt(11),t=Ye(i.density??1,.55,1.2),n=x_({density:t,style:i.style==="cluster"?"cluster":"photo",seed:i.seed??20261225}),s=zl(e,1.08);for(let r=0;r<150;r+=1){const a=n.tips[e.int(0,n.tips.length-1)];if(!a)break;s.push({position:a.position.clone().add(new w(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...n,lightPoints:s,scheme:"v4"}}function C_(i={}){return{...E_({density:Ye(i.density??1,.6,1.2),seed:i.seed??20261225,assets:i.assets}),scheme:"v5"}}function P_(i={}){return i.scheme==="card"?T_(i):i.scheme==="needle"?A_(i):i.scheme==="v4"?R_(i):C_(i)}function Fi(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new ft;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Sh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const m=Sh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function Sh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new nt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const L_=`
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
`,I_=`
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
`,D_={gold:{color:"#d8a63e",metalness:1,roughness:.17,clearcoat:.4,envMapIntensity:1.6},glass:{color:"#14614c",metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.3},pearl:{color:"#d8c6a4",metalness:.22,roughness:.42,clearcoat:.5,envMapIntensity:1.2},wine:{color:"#6e2430",metalness:.38,roughness:.15,clearcoat:.9,envMapIntensity:1.7}};function N_(i=.11,e=.045){const t=new Dn;for(let n=0;n<10;n+=1){const s=n%2===0?i:e,r=n/10*Math.PI*2-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}function U_(){const i=[new le(.01,0),new le(.065,.012),new le(.085,.07),new le(.055,.12),new le(.022,.14)],e=new Gi(i,14),t=new ar(.022,.0065,4,10);t.translate(0,.155,0);const n=new _n(.024,8,6);n.translate(0,.035,0);const s=Fi([e,t,n].map(r=>r.toNonIndexed()),!1);return e.dispose(),t.dispose(),n.dispose(),s.computeVertexNormals(),s}function F_(){const i=[],e=new _n(.15,9,8);e.scale(1,1.55,1),i.push(e);const t=new w,n=new Vn,s=new ct,r=new w(0,1,0);for(let l=0;l<4;l+=1){const c=-.17+l*.115,h=.145-Math.abs(c+.02)*.16,u=7+l%2;for(let d=0;d<u;d+=1){const f=d/u*Math.PI*2+l*.55;t.set(Math.cos(f)*.92,-.28,Math.sin(f)*.92).normalize();const m=new rr(.034,.085,3,1);m.translate(0,.038,0),n.setFromUnitVectors(r,t),s.compose(new w(Math.cos(f)*h,c,Math.sin(f)*h),n,new w(1,1,1)),m.applyMatrix4(s),i.push(m)}}const a=new dn(.022,.028,.08,5);a.translate(0,.26,0),i.push(a);const o=Fi(i.map(l=>l.toNonIndexed()),!1);return i.forEach(l=>l.dispose()),o.scale(3.4,3.4,3.4),o.computeVertexNormals(),o}function O_(){const i=[];for(const r of[-1,1])for(let a=0;a<2;a+=1){const o=a===0?1:.82,l=new Dn;l.absellipse(0,0,.19*o,.115*o,0,Math.PI*2,!1,0);const c=new ps;c.absellipse(0,0,.125*o,.06*o,0,Math.PI*2,!0,0),l.holes.push(c);const h=new si(l,{depth:.024,bevelEnabled:!0,bevelSize:.006,bevelThickness:.005,bevelSegments:2,curveSegments:24,steps:1});h.translate(0,0,-.012),h.rotateZ(r*(.18+a*.28)),h.rotateY(r*(a===0?-.38:.28)),h.rotateX(-.16-a*.08),h.translate(r*(.115+a*.025),.04+a*.028,a===0?.015:-.012),i.push(h)}const e=new _n(1,18,12);e.scale(.082,.058,.055),e.translate(0,.045,.02),i.push(e);const t=new Dn;t.moveTo(-.045,0),t.lineTo(.045,0),t.lineTo(.062,-.26),t.lineTo(.018,-.225),t.lineTo(0,-.285),t.lineTo(-.018,-.225),t.lineTo(-.062,-.26),t.closePath();for(const r of[-1,1]){const a=new si(t,{depth:.02,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:4,steps:1});a.translate(0,0,-.01),a.rotateZ(r*.26),a.rotateY(r*.16),a.translate(r*.065,-.015,0),i.push(a)}const n=i.map(r=>{if(!r.index)return r;const a=r.toNonIndexed();return r.dispose(),a}),s=Fi(n,!1);return n.forEach(r=>r.dispose()),s}function B_(i){const e=new Dt;e.name="decor-v5";const t=Zt(2301),n=i.lightPoints??[],s=[];let r=-20,a=0;const o=[],l=[],c=[],h=[],u=[],d=[],f=[],m=["#ffd7a1","#ffc46b","#ff9f58","#ffe6bb","#bcefe6"];n.forEach((z,A)=>{const he=t.next(),fe=new xe(m[he<.4?0:he<.7?1:he<.88?2:he<.96?3:4]);o.push(z.position.x,z.position.y,z.position.z),l.push(fe.r,fe.g,fe.b),c.push(z.phase),h.push(z.speed),u.push(t.range(.07,.13));const we=t.range(.016,.032),j=new ct().compose(z.position.clone(),new Vn().setFromEuler(new Wn(t.range(-.35,.35),t.range(0,Math.PI*2),t.range(-.35,.35))),new w(we,we*t.range(1,1.5),we));d.push(j),f.push(fe)});const v=new ft;v.setAttribute("position",new $e(o,3)),v.setAttribute("aColor",new $e(l,3)),v.setAttribute("aPhase",new $e(c,1)),v.setAttribute("aSpeed",new $e(h,1)),v.setAttribute("aSize",new $e(u,1));const p=(z,A)=>new bt({uniforms:{uTime:Gn.time,uViewScale:{value:1e3},uSizeMul:{value:z},uOpacity:{value:A},uWaveY:{value:-20},uWaveStrength:{value:0}},vertexShader:L_,fragmentShader:I_,transparent:!0,depthWrite:!1,depthTest:!0,blending:Ct}),g=p(.95,.1),_=p(.38,.48),M=new In(v,g);M.name="v5-lights-halo",M.frustumCulled=!1;const S=new In(v,_);S.name="v5-lights-core",S.frustumCulled=!1,e.add(M,S);const T=new lt({color:"#6d4a24",emissive:"#c07a35",emissiveIntensity:.45,roughness:.52,metalness:.35,toneMapped:!0}),R=[];for(let z=0;z<4;z+=1){const A=n.filter(j=>j.strand===z).sort((j,Ke)=>(j.index??0)-(Ke.index??0)).map((j,Ke,Ee)=>{const ke=j.position.clone(),I=Ee.length>1?Ke/(Ee.length-1):0;return ke.y-=Math.sin(I*Math.PI)*.032,ke});if(A.length<3)continue;const he=new Qs(A,!1,"catmullrom",.08),fe=new gs(he,A.length*2,.006,5,!1),we=new Je(fe,T);we.name=`v5-light-wire-${z}`,we.frustumCulled=!1,R.push(we),e.add(we)}const x=new _n(1,8,6),y=new lt({color:"#ffe0ad",emissive:"#ffb15c",emissiveIntensity:1.3,roughness:.28,metalness:.08,toneMapped:!1}),U=new Gt(x,y,d.length);d.forEach((z,A)=>{U.setMatrixAt(A,z),U.setColorAt(A,f[A])}),U.instanceMatrix.needsUpdate=!0,U.instanceColor&&(U.instanceColor.needsUpdate=!0),U.name="v5-bulbs",U.frustumCulled=!1,e.add(U);const C=new Cn("#ffbd72",0,5.2,2);C.name="v5-wave-light",C.position.set(0,5.5,5.8),e.add(C);const D=[...i.tips??[]].filter(z=>z.t<.93&&z.position.y>.72).map(z=>({...z,score:t.next()})).sort((z,A)=>z.score-A.score),B=[];for(const z of D){if(B.length>=68)break;const A=z.position;let he=!1;for(const Ee of B)if(Ee.position.distanceToSquared(A)<.52*.52){he=!0;break}if(he)continue;const fe=new w(A.x,0,A.z);fe.lengthSq()<1e-4&&fe.set(0,0,1),fe.normalize();const we=Ye(.12+t.next()*.095,.12,.215),j=t.next(),Ke=j<.4?"gold":j<.68?"wine":j<.88?"glass":"pearl";B.push({position:A.clone().addScaledVector(fe,.13).add(new w(0,-we*1.15,0)),anchor:A.clone(),radius:we,family:Ke})}const W=new _n(1,20,14),F=new dn(.2,.26,.2,8),Y=new an({color:"#c9a45c",metalness:1,roughness:.26,envMapIntensity:1.4}),$=new Gt(F,Y,B.length);$.name="v5-ornament-caps";const P=[],N=new Et;let L=0;for(const[z,A]of Object.entries(D_)){const he=B.filter(j=>j.family===z);if(he.length===0)continue;const fe=new an({color:A.color,metalness:A.metalness,roughness:A.roughness,clearcoat:A.clearcoat,clearcoatRoughness:.08,envMapIntensity:A.envMapIntensity,emissive:new xe(A.color).multiplyScalar(.08),emissiveIntensity:.16}),we=new Gt(W,fe,he.length);we.name=`v5-ornaments-${z}`,he.forEach((j,Ke)=>{N.position.copy(j.position),N.scale.setScalar(j.radius),N.rotation.set(0,t.range(0,Math.PI*2),0),N.updateMatrix(),we.setMatrixAt(Ke,N.matrix),N.position.copy(j.position).add(new w(0,j.radius*.92,0)),N.scale.setScalar(j.radius),N.rotation.set(0,0,0),N.updateMatrix(),$.setMatrixAt(L,N.matrix),L+=1,P.push(j.anchor.x,j.anchor.y-.03,j.anchor.z),P.push(j.position.x,j.position.y+j.radius*1.1,j.position.z)}),we.instanceMatrix.needsUpdate=!0,s.push(we),e.add(we)}$.instanceMatrix.needsUpdate=!0,e.add($);const k=new ft;k.setAttribute("position",new $e(P,3));const H=new Rl({color:"#b99758",transparent:!0,opacity:.42,depthWrite:!1}),K=new ru(k,H);K.name="v5-ornament-hangers",e.add(K);const re=F_(),X=new lt({color:"#5a3a24",roughness:.9,metalness:0,flatShading:!0}),ae=(i.tips??[]).filter(z=>z.position.z>.12&&z.position.y>1.1),Se=36,me=new Gt(re,X,Se);for(let z=0;z<Se;z+=1){const A=ae[t.int(0,Math.max(0,ae.length-1))]??i.tips?.[t.int(0,(i.tips?.length??1)-1)]??{position:new w(0,2,0)},he=new w(A.position.x,0,A.position.z);he.lengthSq()<1e-4&&he.set(0,0,1),he.normalize();const fe=t.range(.09,.14);N.position.copy(A.position).addScaledVector(he,.22).add(new w(t.range(-.04,.04),-fe*1.6,t.range(-.04,.04))),N.scale.set(fe*.7,fe*1.05,fe*.7),N.rotation.set(t.range(-.3,.3),t.range(0,Math.PI*2),t.range(-.3,.3)),N.updateMatrix(),me.setMatrixAt(z,N.matrix)}me.instanceMatrix.needsUpdate=!0,me.name="v5-pinecones",e.add(me);const pe=U_(),_e=new an({color:"#c9a45c",metalness:1,roughness:.24,clearcoat:.35,envMapIntensity:1.4}),He=18,Me=new Gt(pe,_e,He);for(let z=0;z<He;z+=1){const A=ae[t.int(0,Math.max(0,ae.length-1))]??i.tips?.[t.int(0,(i.tips?.length??1)-1)]??{position:new w(0,2,0)},he=new w(A.position.x,0,A.position.z);he.lengthSq()<1e-4&&he.set(0,0,1),he.normalize();const fe=t.range(1.4,1.9);N.position.copy(A.position).addScaledVector(he,.2).add(new w(t.range(-.06,.06),-.24,t.range(-.06,.06))),N.scale.setScalar(fe),N.rotation.set(0,t.range(0,Math.PI*2),0),N.updateMatrix(),Me.setMatrixAt(z,N.matrix)}Me.instanceMatrix.needsUpdate=!0,Me.name="v5-bells",e.add(Me);const Fe=new Qs([new w(0,-.14,0),new w(.015,.02,0),new w(.04,.14,0),new w(.11,.18,0),new w(.16,.12,0)]),Ue=new gs(Fe,12,.018,5,!1),te=new an({color:"#7c2638",roughness:.3,metalness:.05,clearcoat:.5,clearcoatRoughness:.15,sheen:.7,sheenColor:new xe("#d98c9a")}),ue=new Gt(Ue,te,10);for(let z=0;z<10;z+=1){const A=i.tips?.[t.int(0,(i.tips?.length??1)-1)]??{position:new w(0,2,0)};N.position.copy(A.position).add(new w(t.range(-.1,.1),-.16,t.range(-.1,.1))),N.scale.setScalar(t.range(.8,1.2)),N.rotation.set(0,t.range(0,Math.PI*2),t.range(-.2,.2)),N.updateMatrix(),ue.setMatrixAt(z,N.matrix)}ue.instanceMatrix.needsUpdate=!0,ue.name="v5-candy-canes",e.add(ue);const q=new _a(N_(.1,.042)),de=new an({color:"#d8b06a",metalness:.9,roughness:.24,clearcoat:.3,side:mt,envMapIntensity:1.4}),V=new Gt(q,de,10);for(let z=0;z<10;z+=1){const A=i.tips?.[t.int(0,(i.tips?.length??1)-1)]??{position:new w(0,2,0)};N.position.copy(A.position).add(new w(t.range(-.06,.06),-.18,t.range(-.06,.06))),N.scale.setScalar(t.range(.75,1.1)),N.rotation.set(0,t.range(0,Math.PI*2),0),N.updateMatrix(),V.setMatrixAt(z,N.matrix)}V.instanceMatrix.needsUpdate=!0,V.name="v5-little-stars",e.add(V);const ve=O_(),Re=new an({color:"#6e1f2f",roughness:.52,metalness:0,clearcoat:.18,clearcoatRoughness:.5,sheen:1,sheenRoughness:.58,sheenColor:new xe("#d78a98"),side:mt}),Ge=(i.tips??[]).filter(z=>z.t>.28&&z.t<.78),Ie=new Gt(ve,Re,12);for(let z=0;z<12;z+=1){const A=Ge.length?Ge[t.int(0,Ge.length-1)]:{position:new w(0,3,0)},he=new w(A.position.x,0,A.position.z).normalize();N.position.copy(A.position).addScaledVector(he,.2),N.scale.setScalar(t.range(.8,1.2)),N.rotation.set(t.range(-.3,.3),t.range(0,Math.PI*2),t.range(-.3,.3)),N.updateMatrix(),Ie.setMatrixAt(z,N.matrix)}return Ie.instanceMatrix.needsUpdate=!0,Ie.name="v5-velvet-bows",e.add(Ie),{group:e,ornamentMeshes:s,bulbs:U,corePoints:S,haloPoints:M,setEnvironment(z){y.envMap=z,y.needsUpdate=!0;for(const A of s)A.material.envMap=z,A.material.needsUpdate=!0;Y.envMap=z,Y.needsUpdate=!0,_e.envMap=z,_e.needsUpdate=!0,de.envMap=z,de.needsUpdate=!0,Re.envMap=z,Re.needsUpdate=!0},setWave(z=-20,A=0){r=Number.isFinite(z)?z:-20,a=Ye(Number(A)||0,0,2.2),g.uniforms.uWaveY.value=r,g.uniforms.uWaveStrength.value=a,_.uniforms.uWaveY.value=r,_.uniforms.uWaveStrength.value=a,C.position.y=r,C.intensity=a*.16},update(z,A,he=0){const fe=jn.degToRad(z.fov),we=A/(2*Math.tan(fe/2));g.uniforms.uViewScale.value=we,_.uniforms.uViewScale.value=we,g.uniforms.uOpacity.value=.07+he*.035+a*.012,_.uniforms.uOpacity.value=.46+he*.12+a*.09,y.emissiveIntensity=1.15+Math.sin(Gn.time.value*1.8)*.08+a*.22,C.position.z=5.8+Math.sin(Gn.time.value*2.2)*.2},dispose(){v.dispose(),g.dispose(),_.dispose(),x.dispose(),y.dispose(),T.dispose();for(const z of R)z.geometry.dispose();W.dispose(),F.dispose(),Y.dispose();for(const z of s)z.material.dispose();k.dispose(),H.dispose(),re.dispose(),X.dispose(),pe.dispose(),_e.dispose(),Ue.dispose(),te.dispose(),q.dispose(),de.dispose(),ve.dispose(),Re.dispose()}}}const z_=new xe("#f4c66d"),k_=new xe("#a8761f");function G_(i=.49,e=.194,t=.15){const n=new Dn;for(let r=0;r<10;r+=1){const a=r%2===0?i:e,o=Math.PI/2+r/10*Math.PI*2,l=Math.cos(o)*a,c=Math.sin(o)*a;r===0?n.moveTo(l,c):n.lineTo(l,c)}n.closePath();const s=new si(n,{depth:t,bevelEnabled:!0,bevelThickness:.026,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:2});return s.center(),s}const H_=`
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
`,V_=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (0.8 + 1.4 * core), core * vAlpha);
  }
`;function W_(i={}){const e=new Dt;e.name="top-star";const t=i.touch??!1,n=_t.baseY+_t.height+.52;e.position.set(0,n,0);const s=G_(),r=new an({color:"#d9a44f",metalness:.72,roughness:.34,clearcoat:.18,clearcoatRoughness:.3,envMapIntensity:1,emissive:"#c98534",emissiveIntensity:.16,flatShading:!0}),a=new Je(s,r);a.name="star-solid",e.add(a);const o=new df(s,34),l=new Rl({color:"#ffe1a1",transparent:!0,opacity:.26,depthWrite:!1,blending:Ct,toneMapped:!1}),c=new ru(o,l);c.name="star-edge",c.scale.setScalar(1.002),c.renderOrder=2,a.add(c);const h=new ii({map:Si(128),color:"#ffe9bf",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ct}),u=new _i(h);u.scale.set(.62,.62,1),u.position.z=.12,e.add(u);const d=new ii({map:Si(128),color:"#ffcf8d",transparent:!0,opacity:.035,depthWrite:!1,depthTest:!0,blending:Ct}),f=new _i(d);f.scale.set(1.05,1.05,1),e.add(f);const m=Uu(256),v=new ii({map:m,color:"#ffe2b0",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:Ct}),p=new _i(v);p.scale.set(1.3,1.3,1),e.add(p);const g=new _n(t?1.08:.82,12,8),_=new fn({visible:!1}),M=new Je(g,_);M.name="star-hit",e.add(M);const S=new ar(.74,.009,6,72),T=new fn({color:"#ffd79a",transparent:!0,opacity:0,depthWrite:!1,blending:Ct}),R=new Je(S,T);R.name="star-ring",e.add(R);const x=26,y=new ft,U=new Float32Array(x),C=new Float32Array(x),D=new Float32Array(x),B=new Float32Array(x),W=new Float32Array(x*3);for(let L=0;L<x;L+=1)U[L]=Math.random()*Math.PI*2,C[L]=.72+Math.random()*.5,D[L]=.35+Math.random()*.5,B[L]=.035+Math.random()*.03;y.setAttribute("position",new nt(W,3)),y.setAttribute("aPhase",new nt(U,1)),y.setAttribute("aRadius",new nt(C,1)),y.setAttribute("aSpeed",new nt(D,1)),y.setAttribute("aSize",new nt(B,1));const F=new bt({uniforms:{uTime:{value:0},uScale:{value:1e3}},vertexShader:H_,fragmentShader:V_,transparent:!0,depthWrite:!1,blending:Ct}),Y=new In(y,F);Y.name="star-sparkles",e.add(Y);const $=new Cn("#ffc27a",0,11,2);$.position.set(0,.05,.55),e.add($);const P={flash:0,hover:0,egg:0,pulse:0,charge:0,chargeTarget:0},N=1;return{group:e,mesh:a,glow:f,flare:p,light:$,hit:M,material:r,ring:R,get position(){return e.position},get pulse(){return P.pulse},update(L,k,H=1/60){L&&(e.rotation.y=Math.atan2(L.position.x-e.position.x,L.position.z-e.position.z)),a.rotation.y=Math.sin(k*.42)*.24,a.rotation.z=Math.sin(k*.27)*.03,P.flash=Ht(P.flash,0,1.9,H),P.hover=Ht(P.hover,i.hovered?1:0,6,H),P.charge=Ht(P.charge,P.chargeTarget||0,8,H);const K=.5+.5*Math.sin(k*1.1);P.pulse=K;const re=P.flash,X=P.charge;r.emissiveIntensity=.16+K*.04+re*.7+X*.55,r.emissive.lerpColors(k_,z_,Ye(.55+re+X*.2,0,1)),l.opacity=.2+K*.05+re*.18+X*.24;const ae=1+K*.012+re*.1-X*.055;a.scale.setScalar(N*ae),a.rotation.z=Math.sin(k*.27)*.03+Math.sin(k*15)*X*.018,d.opacity=.028+K*.012+re*.1+X*.12,f.scale.setScalar(1.04+K*.04+re*.3-X*.12),h.opacity=K*.008+re*.05+X*.08,u.scale.setScalar(.5+K*.02+re*.1-X*.06),v.opacity=re*.08+X*.04,p.scale.setScalar(1.15+K*.06+re*.35-X*.2),T.opacity=P.hover*.18+re*.1+X*.12,R.scale.setScalar(1+P.hover*.04+K*.008-X*.08),R.quaternion.copy(L.quaternion),$.intensity=.28+K*.1+re*1.8+X*1.4,$.distance=10+re*6+X*2,F.uniforms.uTime.value=k,F.uniforms.uScale.value=(L.userData.viewScale??900)*1,e.updateMatrixWorld()},setHovered(L){i.hovered=!!L},setEgg(L){P.egg=Ye(L,0,1)},setCharge(L){P.chargeTarget=Ye(Number(L)||0,0,1)},flash(L=1){P.flash=Math.min(2.2,P.flash+L)},dispose(){s.dispose(),r.dispose(),o.dispose(),l.dispose(),h.map?.dispose(),h.dispose(),d.map?.dispose(),d.dispose(),m.dispose(),v.dispose(),g.dispose(),_.dispose(),S.dispose(),T.dispose(),y.dispose(),F.dispose()}}}const yh={desktop:{tStart:.15,tEnd:.9,turns:1.18,startAngle:.26,radiusScale:1,radiusPad:1.12,cardWidth:.9,maxHeight:1.24,minHeight:.62,roll:.16},compact:{tStart:.17,tEnd:.88,turns:1.4,startAngle:.26,radiusScale:.9,radiusPad:1,cardWidth:.74,maxHeight:1,minHeight:.56,roll:.14},landscape:{tStart:.16,tEnd:.88,turns:1.42,startAngle:.26,radiusScale:1,radiusPad:1.24,cardWidth:.8,maxHeight:1.14,minHeight:.6,roll:.15}};function rl(i,e=1){const t=i/Math.max(1,e);return i<780&&t<.85?"compact":t>1.95?"landscape":"desktop"}function X_(i){return Math.round(Math.min(1.8,Math.max(.55,i))*100)/100}function bh({count:i,aspects:e=[],preset:t="desktop"}){const n=yh[t]||yh.desktop,s=Math.max(1,i),r=n.tEnd-n.tStart,a=Math.pow(12/s,.34),o=s<=2?Math.max(n.turns,1.25):Math.max(2.15,Math.min(3,.95+s*.082)),l=n.cardWidth*Math.max(.66,Math.min(1.12,a)),c=Math.max(.12,Math.min(.24,2.6/s)),h=.42,u=.78,d=[];for(let p=0;p<s;p+=1){const g=s===1?.5:p/(s-1),_=n.tStart+r*g,M=Vt(_),S=Lt(_)*n.radiusScale+n.radiusPad,T=n.startAngle+o*Math.PI*2*_,R=Math.sin(T)*S,x=Math.cos(T)*S,y={x:Math.sin(T),y:0,z:Math.cos(T)},U={x:Math.cos(T),y:0,z:-Math.sin(T)},C=e[p]??.8,D=Math.min(1.8,Math.max(.55,C)),B=l,W=Math.min(n.maxHeight,Math.max(n.minHeight,B/D));d.push({index:p,t:_,y:M,angle:T,radius:S,position:{x:R,y:M,z:x},outward:y,tangent:U,width:B,height:W,aspect:D,roll:Math.sin(T*1.7)*n.roll,revealOrder:p,revealDelay:p*c})}const f=h+(s-1)*c+u,m=Math.max(2.35,f+.12),v=Math.max(2.95,m+.55);return{preset:t,items:d,startT:n.tStart,endT:n.tEnd,turns:o,startAngle:n.startAngle,cardWidth:l,radiusPad:n.radiusPad,radiusScale:n.radiusScale,revealStep:c,revealDuration:u,leadIn:h,revealTiming:{count:s,leadIn:h,step:c,duration:u,lastRevealEnd:f,panelAt:m,done:v}}}function wh(i,e){const t=i.startAngle+i.turns*Math.PI*2*e,n=Lt(e)*(i.radiusScale??1)+(i.radiusPad??.52);return{x:Math.sin(t)*n,y:Vt(e)+.02,z:Math.cos(t)*n,angle:t,radius:n}}const q_=`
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
`,Y_=`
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
`,$_=`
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
`,Z_=`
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
`;function Eh(i){const t=[],n=[],s=[],r=[],a=[];for(let l=0;l<620;l+=1){const c=.1+l/619*.8,h=wh(i,c),u=wh(i,Math.min(.905,c+.004));new w(u.x-h.x,u.y-h.y,u.z-h.z).normalize();const d=new w(Math.sin(h.angle),0,Math.cos(h.angle)),f=c>.86?Math.max(.08,1-(c-.86)/.045):1,m=(.24+.05*Math.sin(c*Math.PI)+(c<.14?(.14-c)*3.2:0))*f;for(const v of[-1,1]){const p=new w(h.x-d.x*.012,h.y+v*m*.5,h.z-d.z*.012);t.push(p.x,p.y,p.z),s.push(d.x,.25,d.z),n.push(l/619,v<0?0:1),r.push(c)}if(l>0){const v=(l-1)*2;a.push(v,v+1,v+2,v+1,v+3,v+2)}}const o=new ft;return o.setAttribute("position",new $e(t,3)),o.setAttribute("normal",new $e(s,3)),o.setAttribute("uv",new $e(n,2)),o.setAttribute("aT",new $e(r,1)),o.setIndex(a),o.computeBoundingSphere(),o}function K_(i,e){const t=new Dn,n=.045,s=-i/2,r=-e/2;t.moveTo(s+n,r),t.lineTo(s+i-n,r),t.quadraticCurveTo(s+i,r,s+i,r+n),t.lineTo(s+i,r+e-n),t.quadraticCurveTo(s+i,r+e,s+i-n,r+e),t.lineTo(s+n,r+e),t.quadraticCurveTo(s,r+e,s,r+e-n),t.lineTo(s,r+n),t.quadraticCurveTo(s,r,s+n,r);const a=new ps,o=.075;a.moveTo(s+o+n,r+o),a.lineTo(s+i-o-n,r+o),a.quadraticCurveTo(s+i-o,r+o,s+i-o,r+o+n),a.lineTo(s+i-o,r+e-o-n),a.quadraticCurveTo(s+i-o,r+e-o,s+i-o-n,r+e-o),a.lineTo(s+o+n,r+e-o),a.quadraticCurveTo(s+o,r+e-o,s+o,r+e-o-n),a.lineTo(s+o,r+o+n),a.quadraticCurveTo(s+o,r+o,s+o+n,r+o),t.holes.push(a);const l=new si(t,{depth:.038,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012,curveSegments:3});return l.translate(0,0,-.019),l}function J_(i,e={}){const t=i.map(P=>P.aspect??.8);let n=bh({count:i.length,aspects:t,preset:e.preset??"desktop"});const s=new Dt;s.name="ribbon";const r=[],a=new Map,o=[],l=[],c=Eh(n),h={uProgress:{value:-1},uReveal:{value:0},uOpacity:{value:0},uWine:{value:new xe("#511722")},uWineDeep:{value:new xe("#1d060b")},uGold:{value:new xe("#c9a45c")},uMagic:{value:0},uTime:{value:0}},u=new bt({uniforms:h,vertexShader:$_,fragmentShader:Z_,transparent:!0,depthWrite:!1,side:mt}),d=new Je(c,u);d.name="ribbon-band",s.add(d);const f=Si(128),m=new Ii,v=(P,N)=>{const L=`${X_(P/N)}:${P.toFixed(2)}:${N.toFixed(2)}`;return a.has(L)||a.set(L,K_(P,N)),a.get(L)};i.forEach((P,N)=>{const L=n.items[N],k=new Dt;k.name=`photo-${N}`,k.position.set(L.position.x,L.position.y,L.position.z);const H=v(L.width,L.height),K=new an({color:"#e2d2b3",metalness:.08,roughness:.62,clearcoat:.18,clearcoatRoughness:.5,envMapIntensity:.9,emissive:"#3a2c18",emissiveIntensity:.16,transparent:!0,opacity:0}),re=new Je(H,K);re.name="frame";const X=.13,ae=L.width-X*2,Se=L.height-X*2,me=new lt({color:"#e7dbc3",roughness:.86,metalness:.02,emissive:"#2b2318",emissiveIntensity:.12,transparent:!0,opacity:0,side:mt}),pe=new Je(new Pt(L.width-.15,L.height-.15),me);pe.position.z=.022,pe.name="photo-mat";const _e=new bt({uniforms:{uPhoto:{value:null},uOpacity:{value:0},uFocus:{value:0},uTime:{value:0},uImageAspect:{value:L.aspect},uSlotAspect:{value:L.width/L.height}},vertexShader:q_,fragmentShader:Y_,transparent:!0,side:mt,depthWrite:!1}),He=new Je(new Pt(ae,Se),_e);He.position.z=.03,He.name="photo-surface";const Me=new lt({map:jx(N,i.length,256),roughness:.86,metalness:.05,transparent:!0,opacity:0,side:mt});l.push(Me.map);const Fe=new Je(new Pt(ae,Se),Me);Fe.position.z=-.026,Fe.rotation.y=Math.PI,Fe.name="photo-back";const Ue=new ii({map:f,color:"#ffbf76",transparent:!0,opacity:0,depthWrite:!1,blending:Ct}),te=new _i(Ue);te.scale.set(L.width*2.5,L.height*2.1,1),te.position.z=-.06;const ue=new Je(new Pt(L.width*1.12,L.height*1.1),new fn({visible:!1}));ue.position.z=.04,ue.name="hit",ue.userData.index=N,k.add(te,re,pe,He,Fe,ue),s.add(k);const q={index:N,group:k,frame:re,mat:pe,photo:He,back:Fe,glow:te,hit:ue,layout:L,width:L.width,height:L.height,reveal:0,revealTarget:0,opacity:0,frontFactor:1,basePosition:new w(L.position.x,L.position.y,L.position.z),baseScale:1,focusAmount:0,hoverAmount:0,haloMix:0,haloPosition:new w,haloOutward:new w(L.outward.x,0,L.outward.z),outward:new w(L.outward.x,0,L.outward.z),loaded:!1,failed:!1,hasFull:!!P.thumb,fullRequested:!1,fullLoaded:!1,photoSrc:P.src},de=e.preset==="compact"?3:4.05,V=N/i.length*Math.PI*2+.25;q.haloPosition.set(Math.sin(V)*de,_t.baseY+_t.height*.56+Math.sin(N*1.7)*.12,Math.cos(V)*de*.62),q.haloOutward.set(Math.sin(V),0,Math.cos(V));const ve=Ie=>{Ie.colorSpace=xt,Ie.anisotropy=e.anisotropy??8,Ie.minFilter=cn,Ie.magFilter=Wt,o.push(Ie),_e.uniforms.uPhoto.value=Ie,_e.uniforms.uImageAspect.value=Ie.image?.width&&Ie.image?.height?Ie.image.width/Ie.image.height:L.aspect,_e.needsUpdate=!0,q.loaded=!0,e.onPhotoReady?.(N)},Re=Ie=>{q.failed=!0,e.onPhotoError?.(N,Ie)},Ge=P.thumb||P.src;m.load(Ge,ve,void 0,Ie=>{P.src&&P.src!==Ge?m.load(P.src,ve,void 0,Re):Re(Ie)}),r.push(q)});const p={preset:n.preset,revealed:!1,revealing:!1,revealClock:0,revealDelay:0,collapsing:!1,collapseClock:0,visibleCount:0,focusIndex:-1,orbit:0,haloMode:!1,haloAmount:0,haloMixTarget:0,hoverIndex:-1},g=new w,_=new w,M=new w,S=[];let T=0,R=1,x=1;const y=new w,U=new w,C=new w;function D(P){!P||!P.hasFull||P.fullRequested||P.failed||(P.fullRequested=!0,m.load(P.photoSrc,N=>{N.colorSpace=xt,N.anisotropy=e.anisotropy??8,N.minFilter=cn,N.magFilter=Wt,o.push(N),P.photo.material.uniforms.uPhoto.value=N,P.photo.material.uniforms.uImageAspect.value=N.image?.width&&N.image?.height?N.image.width/N.image.height:P.layout.aspect,P.photo.material.needsUpdate=!0,P.fullLoaded=!0,e.onFullPhotoReady?.(P.index)},void 0,()=>{P.fullRequested=!1}))}function B(P,N,L){const k=g;p.haloAmount>.001?k.copy(P.basePosition).lerp(P.haloPosition,p.haloAmount):k.copy(P.basePosition);const H=P.reveal,K=P.focusAmount,re=P.outward;P.group.position.copy(k);const X=(.58+.42*H)*(1+K*.24)*P.baseScale;P.group.scale.setScalar(Math.max(.001,X));const ae=_.copy(k).addScaledVector(re,.32).lerp(L.position,.86);P.group.lookAt(ae),P.group.rotateZ(P.layout.roll*(1-K*.85)*(1-p.haloAmount*.6));const Se=P.outward.dot(M.copy(L.position).sub(k).normalize()),me=zn(-.42,.12,Se),pe=p.haloAmount>.01?zn(-.3,.2,P.haloOutward.dot(M)):1;P.frontFactor=bn(me,pe,p.haloAmount);const _e=H*(.72+.28*P.frontFactor),He=p.focusIndex===-1||p.focusIndex===P.index?1:1-K*.92,Me=p.focusIndex===P.index;P.opacity=Me?1:_e*He*(1-p.haloAmount*.1),P.frame.material.opacity=Math.min(1,P.opacity*1.55),P.mat.material.opacity=Math.min(1,P.opacity*1.16);const Fe=zn(.06,.72,H);P.photo.material.uniforms.uOpacity.value=P.opacity*Fe,P.photo.material.uniforms.uFocus.value=K,P.back.material.opacity=P.opacity,P.frame.material.emissiveIntensity=.16+(1-Fe)*1.15+K*.25,P.glow.material.opacity=P.opacity*(.1+K*.24)+H*(1-H)*.55,P.group.visible=Me||P.reveal>.006&&P.opacity>.004&&P.frontFactor>.38}function W(P){if(p.preset!=="compact"||p.focusIndex!==-1||p.haloMode)return;const N=Math.max(1,R),L=Math.max(1,x);C.setFromMatrixColumn(P.matrixWorld,0);const k=[],H=r.filter(K=>K.group.visible&&K.frontFactor>.32).sort((K,re)=>re.frontFactor-K.frontFactor);for(const K of H){K.group.getWorldPosition(y),y.project(P),K.group.getWorldPosition(U),U.addScaledVector(C,K.width*.5).project(P);const re=Math.hypot((U.x-y.x)*N*.5,(U.y-y.y)*L*.5),X=(y.x*.5+.5)*N,ae=(-y.y*.5+.5)*L;k.some(me=>Math.hypot(X-me.x,ae-me.y)<(re+me.radius)*1.02)?K.group.visible=!1:k.push({x:X,y:ae,radius:re})}}function F(P){if(p.revealed){p.revealClock+=P;const N=n.leadIn+(i.length-1)*n.revealStep+n.revealDuration;p.revealClock>=N&&(p.revealClock=N,p.revealing=!1)}else p.collapsing&&(p.collapseClock+=P);r.forEach((N,L)=>{if(p.revealed){const K=Ye((p.revealClock-n.leadIn-L*n.revealStep)/n.revealDuration,0,1);N.revealTarget=K}else if(p.collapsing){const K=(i.length-1-L)*.055;N.revealTarget=1-Ye((p.collapseClock-K)/.46,0,1)}else N.revealTarget=0;const k=p.revealed?6.5:7.5;N.reveal=Ht(N.reveal,N.revealTarget,k,P);const H=p.focusIndex===L?1:0;N.focusAmount=Ht(N.focusAmount,H,5.2,P),N.haloMix=Ht(N.haloMix,p.haloMixTarget,3.4,P)}),p.visibleCount=r.filter(N=>N.group.visible&&N.reveal>.06).length,p.haloAmount=r.length>0?r[0].haloMix:0}function Y(P,N){h.uTime.value=N;const L=p.revealed?p.revealClock:-1;h.uProgress.value=bn(h.uProgress.value,L,1-Math.exp(-6*P));const k=p.revealed?1:0;h.uReveal.value=Ht(h.uReveal.value,k,2.2,P);const H=p.revealed&&p.revealClock>=0,K=p.revealed?zn(n.leadIn+.55,n.leadIn+1.05,p.revealClock):0,re=H?(p.focusIndex>=0?.42:.66)*K:0;h.uOpacity.value=Ht(h.uOpacity.value,re,3,P);const X=1-zn(n.leadIn+.55,n.leadIn+1.5,p.revealClock);h.uMagic.value=Ht(h.uMagic.value,X,2.6,P)}const $={group:s,items:r,layout:n,state:p,preset:n.preset,pendingPreset:null,get baseScale(){return 1},get visibleCount(){return p.visibleCount},get revealed(){return p.revealed},get hoverIndex(){return p.hoverIndex},get revealTiming(){return n.revealTiming},setViewport(P,N){R=P,x=N;const L=rl(P,N);L!==p.preset&&($.pendingPreset=L)},setEnvironment(P){for(const N of r)N.frame.material.envMap=P,N.frame.material.needsUpdate=!0},setHaloMode(P){p.haloMode=!!P,p.haloMixTarget=p.haloMode?1:0,p.haloMode&&$.setRevealed(!0)},setRevealed(P,{delay:N=0}={}){const L=!!P;L!==p.revealed&&(L?(p.revealed=!0,p.revealing=!0,p.revealDelay=Math.max(0,Number(N)||0),p.revealClock=-p.revealDelay,p.collapsing=!1,p.focusIndex=-1,S.length=0,r.forEach(k=>{k.hasFull&&S.push(k)}),S.length&&D(S.shift())):(p.revealed=!1,p.revealing=!1,p.collapsing=!0,p.revealDelay=0,p.collapseClock=0,p.revealClock=0,p.focusIndex=-1))},setFocus(P){p.focusIndex=P,d.visible=P<0},setHover(P){p.hoverIndex=P;for(const N of r)N.hoverAmount=N.index===P?1:0},photoWorldPosition(P){return r[P]?.group.position??null},update(P,N,L){const k=p.focusIndex>=0?p.orbit:Math.sin(N*.057)*(p.hoverIndex>=0?.035:.18);p.orbit=Ht(p.orbit,k,p.focusIndex>=0?3:.55,P),s.rotation.y=p.orbit,F(P),Y(P,N),p.revealed&&(T+=P,T>.09&&S.length&&(T=0,D(S.shift())));for(const H of r)(H.group.visible||H.revealTarget>.001)&&B(H,P,L),H.photo.material.uniforms.uTime.value=N;W(L)},relayout(P){if(P===p.preset)return!1;const N=bh({count:i.length,aspects:t,preset:P});n=N,$.layout=N,$.preset=P,p.preset=P;const L=d.geometry;return d.geometry=Eh(N),L.dispose(),r.forEach((k,H)=>{const K=N.items[H];k.layout=K,k.width=K.width,k.height=K.height,k.basePosition.set(K.position.x,K.position.y,K.position.z),k.frame.geometry=v(K.width,K.height);const re=.062;k.photo.geometry.dispose(),k.photo.geometry=new Pt(K.width-re*2,K.height-re*2),k.back.geometry.dispose(),k.back.geometry=new Pt(K.width-re*2,K.height-re*2),k.hit.geometry.dispose(),k.hit.geometry=new Pt(K.width*1.12,K.height*1.1),k.glow.scale.set(K.width*2.5,K.height*2.1,1),k.photo.material.uniforms.uSlotAspect.value=K.width/K.height;const X=N.preset==="compact"?3:4.05,ae=H/i.length*Math.PI*2+.25;k.haloPosition.set(Math.sin(ae)*X,_t.baseY+_t.height*.56+Math.sin(H*1.7)*.12,Math.cos(ae)*X*.62),k.outward.set(K.outward.x,0,K.outward.z),k.haloOutward.set(Math.sin(ae),0,Math.cos(ae))}),!0},dispose(){c.dispose(),u.dispose(),f.dispose();for(const P of a.values())P.dispose();for(const P of o)P.dispose();for(const P of l)P.dispose();for(const P of r)P.frame.material.dispose(),P.mat.geometry.dispose(),P.mat.material.dispose(),P.photo.geometry.dispose(),P.photo.material.dispose(),P.back.geometry.dispose(),P.back.material.dispose(),P.glow.material.dispose(),P.hit.geometry.dispose(),P.hit.material.dispose()}};for(const P of r)P.group.visible=!1;return $}const Q_=`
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
`,j_=`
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
`;function ao(i,e,{near:t=!1,far:n=!1}={}){const s=Zt(e),r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),l=new Float32Array(i),c=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i*3);for(let f=0;f<i;f+=1){const m=n?s.range(18,58):t?s.range(1.2,4.2):s.range(3.6,18),v=s.range(0,Math.PI*2);r[f*3]=Math.cos(v)*m,r[f*3+1]=s.range(0,16),r[f*3+2]=Math.sin(v)*m-2,a[f]=n?s.range(.35,.72):t?s.range(.12,.28):s.range(.42,.95),o[f]=s.range(0,Math.PI*2),l[f]=n?s.range(.03,.055):t?s.range(.03,.058):s.range(.03,.062),c[f]=n?s.range(.24,.48):t?s.range(.1,.2):s.range(.22,.42);const g=new xe(n?"#b8d4da":"#edf7f6").clone().lerp(new xe("#fff0da"),t?.2:s.range(0,.08));u[f*3]=g.r,u[f*3+1]=g.g,u[f*3+2]=g.b;const _=Math.hypot(r[f*3],r[f*3+2]);h[f]=n?0:Math.max(0,1-_/15)*s.range(.2,.9)}const d=new ft;return d.setAttribute("position",new nt(r,3)),d.setAttribute("aSpeed",new nt(a,1)),d.setAttribute("aPhase",new nt(o,1)),d.setAttribute("aSize",new nt(l,1)),d.setAttribute("aOpacity",new nt(c,1)),d.setAttribute("aWarm",new nt(h,1)),d.setAttribute("aTint",new nt(u,3)),d}function eM(i=1){const e=new Dt;e.name="snow-v5";const t=Math.min(1.15,Math.max(.45,i)),n={far:Math.round(1900*t),mid:Math.round(1150*t),near:Math.round(48*t)},s=ao(n.far,61,{far:!0}),r=ao(n.mid,89,{}),a=ao(n.near,137,{near:!0}),o={value:0},l=(v,p,g,_)=>new bt({uniforms:{uTime:o,uViewScale:{value:1e3},uSizeMul:{value:p},uOpacity:{value:v},uWarm:{value:g},uMaxSize:{value:_}},vertexShader:Q_,fragmentShader:j_,transparent:!0,depthWrite:!1,blending:xi}),c=l(.72,.86,0,3.2),h=l(.58,.78,.3,4.8),u=l(.4,1,.3,10),d=new In(s,c);d.name="snow-far",d.frustumCulled=!1;const f=new In(r,h);f.name="snow-mid",f.frustumCulled=!1;const m=new In(a,u);return m.name="snow-near",m.frustumCulled=!1,e.add(d,f,m),{group:e,far:d,mid:f,near:m,count:n.far+n.mid+n.near,nearCount:n.near,rate:1,targetRate:1,setDensity(v){const p=Math.min(1,Math.max(.2,v));s.setDrawRange(0,Math.max(1,Math.floor(n.far*p))),r.setDrawRange(0,Math.max(1,Math.floor(n.mid*p))),a.setDrawRange(0,Math.max(1,Math.floor(n.near*Math.max(.55,p))))},update(v,p,g,_=1){this.rate+=(this.targetRate-this.rate)*Math.min(1,v*2.2),o.value+=v*_*this.rate;const M=jn.degToRad(p.fov),S=g/(2*Math.tan(M/2));for(const T of[c,h,u])T.uniforms.uViewScale.value=S;m.position.set(p.position.x,0,p.position.z),h.uniforms.uOpacity.value=.92+Math.sin(o.value*.7)*.05},setRate(v){this.targetRate=Math.min(1.6,Math.max(.05,v))},dispose(){s.dispose(),r.dispose(),a.dispose(),c.dispose(),h.dispose(),u.dispose()}}}const tM=`
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,nM=`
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
`;function iM(){const i=new _n(70,48,32),e=new bt({uniforms:{uTop:{value:new xe(it.theme.skyTop)},uHorizon:{value:new xe(it.theme.skyHorizon)},uHaze:{value:new xe(it.theme.haze)},uWarm:{value:new xe(it.theme.warm)},uCool:{value:new xe(it.theme.cool)},uTime:Gn.time,uEgg:Gn.egg},vertexShader:tM,fragmentShader:nM,side:en,depthWrite:!1,depthTest:!1}),t=new Je(i,e);t.name="sky",t.renderOrder=-10,t.frustumCulled=!1;const n=150,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let c=0;c<n;c+=1){const h=Math.random()*Math.PI*2,u=22+Math.random()*18;s[c*3]=Math.cos(h)*u,s[c*3+1]=-.4+Math.random()*3.4,s[c*3+2]=Math.sin(h)*u;const d=new xe(it.theme.warm).multiplyScalar(.8+Math.random()*.5);r[c*3]=d.r,r[c*3+1]=d.g,r[c*3+2]=d.b}const a=new ft;a.setAttribute("position",new nt(s,3)),a.setAttribute("aColor",new nt(r,3));const o=new bt({uniforms:{uPixelRatio:Gn.pixelRatio,uTime:Gn.time},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ct}),l=new In(a,o);return l.name="horizon-lights",l.frustumCulled=!1,{mesh:t,dots:l,dispose(){i.dispose(),e.dispose(),a.dispose(),o.dispose()}}}function os(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function oo(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=os(t,n),c=os(t+1,n),h=os(t,n+1),u=os(t+1,n+1);return l*(1-a)*(1-o)+c*a*(1-o)+h*(1-a)*o+u*a*o}function _s(i,e){return oo(i,e)*.55+oo(i*2.02+4.2,e*2.02-1.7)*.28+oo(i*4.13-9.1,e*4.13+6.4)*.17}function sM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Zt(8841),s=t.createImageData(512,512);for(let a=0;a<512;a+=1)for(let o=0;o<512;o+=1){const l=o/512,c=a/512,h=_s(l*5,c*5),u=os(o*1.7,a*1.9),d=126+h*42+(u-.5)*20,f=(a*512+o)*4;s.data[f]=d,s.data[f+1]=d,s.data[f+2]=d,s.data[f+3]=255}t.putImageData(s,0,0);for(let a=0;a<760;a+=1){const o=n.range(0,512),l=n.range(0,512);t.fillStyle=`rgba(255,255,255,${n.range(.14,.34)})`,t.beginPath(),t.arc(o,l,n.range(.45,1),0,Math.PI*2),t.fill()}const r=new on(e);return r.wrapS=tn,r.wrapT=tn,r.repeat.set(8,8),r.colorSpace=Bn,r}function rM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512);for(let r=0;r<512;r+=1)for(let a=0;a<512;a+=1){const o=a/512,l=r/512,c=_s(o*4.2+3.1,l*4.2-5.8),h=_s(o*13-2,l*13+7.4),u=214+(c-.5)*34+(h-.5)*18,d=(r*512+a)*4;n.data[d]=u+4,n.data[d+1]=u+5,n.data[d+2]=u+3,n.data[d+3]=255}t.putImageData(n,0,0);const s=new on(e);return s.colorSpace=xt,s.wrapS=tn,s.wrapT=tn,s.repeat.set(7,7),s}function aM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512),s=(o,l,c)=>{const h=o*c,u=l*c,d=Math.floor(h),f=Math.floor(u),m=h-d,v=u-f,p=m*m*(3-2*m),g=v*v*(3-2*v),_=y=>(y%c+c)%c,M=(y,U)=>os(_(y),_(U)),S=M(d,f),T=M(d+1,f),R=M(d,f+1),x=M(d+1,f+1);return S*(1-p)*(1-g)+T*p*(1-g)+R*(1-p)*g+x*p*g},r=(o,l)=>{const c=o/512,h=l/512;return s(c,h,5)*.55+s(c,h,11)*.3+s(c,h,23)*.15};for(let o=0;o<512;o+=1)for(let l=0;l<512;l+=1){const c=(r(l+1,o)-r(l-1,o))*3.2,h=(r(l,o+1)-r(l,o-1))*3.2,u=Math.hypot(c,h,1),d=(o*512+l)*4;n.data[d]=Math.round((-c/u*.5+.5)*255),n.data[d+1]=Math.round((-h/u*.5+.5)*255),n.data[d+2]=Math.round((1/u*.5+.5)*255),n.data[d+3]=255}t.putImageData(n,0,0);const a=new on(e);return a.wrapS=tn,a.wrapT=tn,a.repeat.set(12,12),a.colorSpace=Bn,a}function oM(){const t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"rgba(126,150,156,0)"),s.addColorStop(.24,"rgba(126,150,156,0.15)"),s.addColorStop(.5,"rgba(110,137,144,0.24)"),s.addColorStop(.76,"rgba(126,150,156,0.15)"),s.addColorStop(1,"rgba(126,150,156,0)"),n.fillStyle=s,n.fillRect(0,0,256,512);const r=(l,c,h,u)=>{n.save(),n.translate(l,c),n.rotate(h),n.scale(u,1),n.fillStyle="rgba(62,83,92,0.32)",n.beginPath(),n.ellipse(0,7,12,19,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(0,-12,10,12,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(238,247,247,0.28)",n.lineWidth=2,n.beginPath(),n.ellipse(0,5,14,21,0,-1.15,1.15),n.stroke(),n.restore()},a=[[84,72,-.18,1],[166,148,.12,-1],[78,248,-.14,1],[170,330,.16,-1],[88,426,-.1,1]];for(const[l,c,h,u]of a)r(l,c,h,u);const o=new on(t);return o.colorSpace=xt,o.wrapS=ln,o.wrapT=tn,o.anisotropy=4,o}function lM(i){const e=[new w(-11.6,0,-17.4),new w(-10.2,0,-12.8),new w(-8.2,0,-7.4),new w(-7,0,-2.4),new w(-6.4,0,2.6),new w(-6,0,7.6)],t=new Qs(e,!1,"catmullrom",.35),n=150,s=.95,r=[],a=[],o=[];let l=0,c=null;for(let m=0;m<=n;m+=1){const v=m/n,p=t.getPoint(v);c&&(l+=p.distanceTo(c)),c=p.clone();const g=t.getTangent(v).setY(0).normalize(),_=new w(-g.z,0,g.x);for(const M of[-1,1]){const S=p.x+_.x*s*M,T=p.z+_.z*s*M;r.push(S,i(S,T)+.014,T),a.push(M<0?0:1,l/3.4)}if(m<n){const M=m*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}const h=new ft;h.setAttribute("position",new $e(r,3)),h.setAttribute("uv",new $e(a,2)),h.setIndex(o),h.computeVertexNormals();const u=oM(),d=new lt({map:u,color:"#c9d7d7",transparent:!0,opacity:.7,roughness:.94,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:mt}),f=new Je(h,d);return f.name="v5-snow-path",f.renderOrder=2,{mesh:f,dispose(){h.dispose(),d.dispose(),u.dispose()}}}function cM(i){const e=[[-14.8,2.4,2.6,.22,1.5],[-16.6,-3.2,2.1,.18,1.3],[-13.6,8.2,3,.2,1.7],[12.6,3.4,2.7,.18,1.5],[15.8,-3.8,2.3,.24,1.4],[11.6,9,2.1,.16,1.6],[-9.8,12,2,.14,1.2],[9.6,13.4,2.3,.15,1.3],[-3.2,12.6,1.6,.12,1],[5.4,11,1.5,.12,1.1]],t=new _n(1,14,8),n=t.attributes.position;for(let o=0;o<n.count;o+=1){const l=n.getX(o),c=n.getY(o),h=n.getZ(o),u=1+.14*Math.sin(l*7.3+h*5.1)+.08*Math.sin(h*11.7-l*3.4);n.setXYZ(o,l*u,c*(1+.05*Math.sin(l*9.1+h*6.7)),h*u)}t.computeVertexNormals();const s=new lt({color:"#dfeae8",roughness:.93,metalness:0,envMapIntensity:.18}),r=new Gt(t,s,e.length);r.name="v5-snow-banks";const a=new Et;return e.forEach(([o,l,c,h,u],d)=>{a.position.set(o,i(o,l)-h*.42,l),a.rotation.set(0,d*1.37,0),a.scale.set(c,h,u),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r.receiveShadow=!0,{mesh:r,dispose(){t.dispose(),s.dispose()}}}function Fs(i,e){const t=Math.hypot(i,e),n=jn.smoothstep(t,2.2,10.5),s=_s(i*.09+2.1,e*.09-4.3),r=_s(i*.34-7.2,e*.34+3.8);let a=(s-.42)*.62+(r-.5)*.14;a*=n;const o=Math.sin(i*.72+Math.sin(e*.22)*2.1+e*.34)*.5+Math.sin(i*1.63-e*.87+1.7)*.24;a+=o*.11*jn.smoothstep(t,3.2,10);const l=Math.sin(i*2.7+e*1.9)*Math.sin(e*2.3-i*.8);a+=l*.028*jn.smoothstep(t,3,10);const c=[[7,-6,2.8,.18],[-9,-2,3.2,.14],[10,4,2.4,.12],[-4,-10,3.6,.11],[2,-18,4.2,.09]];for(const[d,f,m,v]of c){const p=((i-d)*(i-d)+(e-f)*(e-f))/(m*m);a+=v*Math.exp(-p)}a+=Math.exp(-Math.pow(t/2.6,2))*.035;const h=-9.5+Math.sin(e*.07)*1.2,u=Math.exp(-Math.pow((i-h)/2.8,2))*jn.smoothstep(e,-27,-22)*(1-jn.smoothstep(e,2,6));return a-=u*.07,a}function hM(){const i=new Dt;i.name="ground-v5";const e=new Pt(150,150,220,220);e.rotateX(-Math.PI/2);const t=e.attributes.position,n=new Float32Array(t.count*3),s=new xe("#dfe9e4"),r=new xe("#efe7d6"),a=new xe("#9bb2b8");for(let g=0;g<t.count;g+=1){const _=t.getX(g),M=t.getZ(g),S=Fs(_,M);t.setY(g,S);const T=Math.hypot(_,M),R=.55+Math.exp(-T/18)*.3+(_s(_*.3,M*.3)-.5)*.16,x=Math.exp(-T/9)*.16,y=a.clone().lerp(s,jn.clamp(R,0,1));y.lerp(r,Math.max(0,x)),S<-.02&&y.lerp(a,Math.min(.24,Math.abs(S)*.7)),n[g*3]=y.r,n[g*3+1]=y.g,n[g*3+2]=y.b}e.setAttribute("color",new nt(n,3)),e.computeVertexNormals();const o=sM(),l=aM(),c=rM(),h=new lt({color:"#ffffff",map:c,vertexColors:!0,roughness:.84,metalness:0,bumpMap:o,bumpScale:.12,normalMap:l,normalScale:new le(1.15,1.15),envMapIntensity:.28}),u=new Je(e,h);u.name="snow-terrain",u.receiveShadow=!0,i.add(u);const d=lM(Fs),f=cM(Fs);i.add(f.mesh);const m=Bl(256),v=new fn({map:m,transparent:!0,opacity:.42,depthWrite:!1}),p=new Je(new Pt(10.8,10.8),v);return p.rotation.x=-Math.PI/2,p.position.y=Fs(0,0)+.009,p.renderOrder=1,i.add(p),{group:i,mesh:u,sampleHeight:Fs,dispose(){e.dispose(),h.dispose(),o.dispose(),l.dispose(),c.dispose(),m.dispose(),v.dispose(),d.dispose(),f.dispose()}}}const Os=new w;function Sn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Os.copy(e),Os[n]=0,Os.normalize();const c=.5*a/(a+o),h=1-Os.angleTo(i)/l;return Math.sign(Os[t])===1?h*c:o/(a+o)+c+c*(1-h)}class gi extends ki{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new w,c=new w,h=new w(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new w,p=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[_+0]=Sn(v,c,"z","y",r,n),f[_+1]=1-Sn(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-Sn(v,c,"z","y",r,n),f[_+1]=1-Sn(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-Sn(v,c,"x","z",r,e),f[_+1]=Sn(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-Sn(v,c,"x","z",r,e),f[_+1]=1-Sn(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-Sn(v,c,"x","y",r,e),f[_+1]=1-Sn(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=Sn(v,c,"x","y",r,e),f[_+1]=1-Sn(v,c,"y","x",r,t);break}}static fromJSON(e){return new gi(e.width,e.height,e.depth,e.segments,e.radius)}}function $r(i,e,t=1,n="dots"){const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=Zt(t);a.fillStyle=i,a.fillRect(0,0,256,256);for(let c=0;c<2600;c+=1){const h=o.range(0,256),u=o.range(0,256),d=o.range(1,7);a.strokeStyle=o.next()<.5?`rgba(255,255,255,${o.range(.018,.055)})`:`rgba(0,0,0,${o.range(.015,.045)})`,a.lineWidth=o.range(.4,1.1),a.beginPath(),a.moveTo(h,u),a.lineTo(h+d,u+o.range(-.8,.8)),a.stroke()}if(n==="stripes"){a.strokeStyle="rgba(232,196,132,0.42)",a.lineWidth=5;for(let c=-256;c<256*2;c+=34)a.beginPath(),a.moveTo(c,0),a.lineTo(c+256*.55,256),a.stroke()}else if(n==="snowflakes"){a.strokeStyle="rgba(226,190,122,0.5)",a.lineWidth=2.6;const c=22;for(let h=0;h<c;h+=1){const u=o.range(16,240),d=o.range(16,240),f=o.range(9,16);for(let m=0;m<6;m+=1){const v=m/6*Math.PI*2;a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(v)*f,d+Math.sin(v)*f),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v+.55)*f*.82,d+Math.sin(v+.55)*f*.82),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v-.55)*f*.82,d+Math.sin(v-.55)*f*.82),a.stroke()}}}else if(n==="dots"){a.fillStyle=e,a.globalAlpha=.55;for(let c=0;c<288;c+=32)for(let h=0;h<288;h+=32){const u=Math.floor(c/32)%2*16;a.beginPath(),a.arc(h+u,c+16,4.2,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(e){a.fillStyle=e;for(let c=0;c<34;c+=1){const h=o.range(8,248),u=o.range(8,248),d=o.range(.35,.9);a.globalAlpha=o.range(.18,.42),a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}a.globalAlpha=1}const l=new on(r);return l.colorSpace=xt,l.wrapS=tn,l.wrapT=tn,l.repeat.set(2,2),l.anisotropy=4,l}function uM(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#b8b8b8",e.fillRect(0,0,128,128);const t=Zt(913);e.lineWidth=1;for(let s=0;s<260;s+=1){const r=t.range(0,128),a=Math.round(t.range(120,225));e.strokeStyle=`rgba(${a},${a},${a},0.18)`,e.beginPath(),e.moveTo(0,r),e.lineTo(128,r+t.range(-1.2,1.2)),e.stroke()}const n=new on(i);return n.wrapS=tn,n.wrapT=tn,n.repeat.set(6,2),n}function al(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=Fi(e,!1);return i.forEach(n=>n.dispose()),e.forEach(n=>{i.includes(n)||n.dispose()}),t}function dM(i,e,t,n=1){const s=Math.max(.55,Math.min(1.05,Math.min(i,e)*.85*n)),r=[];for(const o of[-1,1]){const l=new Dn;l.absellipse(0,0,.27*s,.12*s,0,Math.PI*2,!1,0);const c=new ps;c.absellipse(0,0,.145*s,.052*s,0,Math.PI*2,!0,0),l.holes.push(c);const h=new si(l,{depth:.036*s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.011*s,bevelThickness:.011*s,curveSegments:24});h.rotateZ(o*.44),h.rotateY(o*-.34),h.rotateX(-.18),h.translate(o*.15*s,t+.12*s,.02*s),r.push(h);const u=new Dn;u.absellipse(0,0,.17*s,.072*s,0,Math.PI*2,!1,0);const d=new ps;d.absellipse(0,0,.072*s,.024*s,0,Math.PI*2,!0,0),u.holes.push(d);const f=new si(u,{depth:.03*s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.009*s,bevelThickness:.009*s,curveSegments:20});f.rotateZ(o*.78),f.rotateY(o*.14),f.rotateX(-.26),f.translate(o*.08*s,t+.145*s,.072*s),r.push(f)}for(const o of[-1,1]){const l=new Dn;l.moveTo(-.055*s,0),l.lineTo(.055*s,0),l.lineTo(.085*s,-.2*s),l.lineTo(.05*s,-.4*s),l.lineTo(.015*s,-.32*s),l.lineTo(0,-.45*s),l.lineTo(-.015*s,-.32*s),l.lineTo(-.05*s,-.4*s),l.lineTo(-.085*s,-.2*s),l.closePath();const c=new si(l,{depth:.026*s,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.007*s,bevelThickness:.007*s,curveSegments:8});c.rotateZ(o*.3),c.rotateX(.12),c.translate(o*.06*s,t-.02,.03),r.push(c)}const a=new gi(.13*s,.1*s,.085*s,3,.028*s);return a.rotateY(.2),a.translate(0,t+.04*s,.055*s),r.push(a),al(r)}function fM({x:i,z:e,w:t,h:n,d:s,baseY:r=0,rotation:a=0,paper:o,ribbon:l,bowScale:c=1,shadowTexture:h}){const u=new Dt;u.position.set(i,r,e),u.rotation.y=a;const d=[],f=new gi(t,n,s,4,Math.min(.055,n*.12));f.translate(0,n*.5,0),d.push(f);const m=Math.max(.07,n*.17),v=new gi(t*1.045,m,s*1.045,3,Math.min(.035,m*.28));v.translate(0,n-m*.5+.004,0),d.push(v);const p=new Je(al(d),o);u.add(p);const g=[],_=new gi(t*1.015,n*.135,s*1.015,2,.018);_.translate(0,n*.49,0),g.push(_);const M=new gi(t*.14,n*1.012,s*1.015,2,.016);M.translate(0,n*.5,0),g.push(M);const S=new gi(t*1.02,.014,s*.14,2,.006);S.translate(0,n+.01,0),g.push(S),g.push(dM(t,s,n,c));const T=new Je(al(g),l);u.add(T);const R=new Je(new Pt(t*2.05,s*2.05),new fn({map:h,transparent:!0,opacity:.46,depthWrite:!1}));return R.rotation.x=-Math.PI/2,R.position.y=.008,u.add(R),u.userData.size={w:t,h:n,d:s},u}function pM(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256*.5);n.addColorStop(0,"#ffffff"),n.addColorStop(.52,"#e8e8e8"),n.addColorStop(.82,"#5a5a5a"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new on(e);return s.wrapS=ln,s.wrapT=ln,s}function mM(i,e,t){const n=new Pt(1,1,32,24),s=n.attributes.position;for(let r=0;r<s.count;r+=1){const a=s.getX(r),o=s.getY(r),l=Math.min(1,Math.hypot(a*2,o*2)),c=t*Math.pow(1-l*l,2);s.setZ(r,c)}return n.rotateX(-Math.PI/2),n.scale(i,1,e),n.computeVertexNormals(),n}function gM({sampleHeight:i=()=>0}={}){const e=new Dt;e.name="winter-scenery";const t=Bl(256),n=Si(128),s=[],r=pM(),a=new lt({color:"#d8e3df",roughness:.93,metalness:0,alphaMap:r,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o=[{x:0,z:0,sx:2.25,sz:1.75,sy:.16},{x:-.55,z:.5,sx:1.45,sz:1.1,sy:.12},{x:.7,z:-.35,sx:1.5,sz:1.15,sy:.11}];for(const M of o){const S=new Je(mM(M.sx,M.sz,M.sy),a);S.position.set(M.x,i(M.x,M.z)+.005,M.z),S.name="tree-snow-mound",e.add(S)}const l={cranberry:new an({map:$r("#6e2230","#d6ad69",3,"dots"),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,sheen:.35,sheenColor:new xe("#b86a70"),bumpMap:null,bumpScale:.012}),cream:new an({map:$r("#cdbb9f","#b48b4f",7,"stripes"),roughness:.7,metalness:0,clearcoat:.03,sheen:.22,sheenColor:new xe("#efe3cd"),bumpScale:.014}),pine:new an({map:$r("#1d3c31","#c5a264",13,"snowflakes"),roughness:.6,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new xe("#6c9a7d"),bumpScale:.012}),plum:new an({map:$r("#432d3e","#c7a66a",19,"dots"),roughness:.58,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new xe("#9b7894"),bumpScale:.012})};for(const M of Object.values(l))M.bumpMap=M.map;const c=new an({color:"#c9a25c",roughness:.42,metalness:.26,clearcoat:.16,clearcoatRoughness:.3,sheen:.6,sheenColor:new xe("#ffe2a4")}),h=new an({color:"#7c2638",roughness:.38,metalness:.08,clearcoat:.2,sheen:.9,sheenColor:new xe("#d98c9a")});for(const M of[c,h])M.side=mt;const u=new an({color:"#d9c7a9",roughness:.42,metalness:.06,clearcoat:.16,sheen:.75,sheenColor:new xe("#fff4de"),side:mt}),d=uM();for(const M of[c,h,u])M.roughnessMap=d,M.bumpMap=d,M.bumpScale=.004;const f=new Dt;f.name="presents";const m=[{x:-3.72,z:1.35,w:1.06,h:.7,d:.88,rotation:.2,paper:l.cranberry,ribbon:c},{x:-3.58,z:1.36,w:.58,h:.42,d:.52,rotation:-.12,baseY:.7,paper:l.cream,ribbon:h},{x:-2.86,z:2.05,w:.62,h:.5,d:.58,rotation:-.38,paper:l.pine,ribbon:u},{x:-4.22,z:.78,w:.56,h:.46,d:.58,rotation:.48,paper:l.cream,ribbon:c},{x:3.08,z:1.6,w:1.18,h:.82,d:.96,rotation:-.14,paper:l.pine,ribbon:c},{x:4,z:.82,w:.66,h:.54,d:.62,rotation:.36,paper:l.cranberry,ribbon:u},{x:2.18,z:2.35,w:.76,h:.58,d:.68,rotation:.1,paper:l.cream,ribbon:h},{x:4.26,z:1.75,w:.48,h:.42,d:.48,rotation:-.24,paper:l.plum,ribbon:c}];for(const M of m)f.add(fM({...M,baseY:i(M.x,M.z)+(M.baseY||0)-.012,shadowTexture:t}));e.add(f);const v=new Je(new Pt(9.4,9.4),new fn({map:t,transparent:!0,opacity:.42,depthWrite:!1}));v.name="tree-contact-shadow",v.rotation.x=-Math.PI/2,v.position.y=i(0,0)+.012,v.renderOrder=-1,e.add(v);const p=new Set,g=new Set,_=new Set([t,n,r]);return e.traverse(M=>{M.geometry&&p.add(M.geometry);const S=Array.isArray(M.material)?M.material:[M.material];for(const T of S)T&&(g.add(T),T.map&&_.add(T.map))}),{group:e,gifts:f,setViewport(M,S=1){const T=M<780&&S>M*1.2;f.scale.setScalar(T?.86:1.06),f.position.set(T?.1:0,0,T?.2:0),v.scale.setScalar(T?.86:1)},update(M,S){for(const T of s)T.sprite.position.x=T.baseX+Math.sin(S*.015+T.phase)*.9,T.sprite.position.z=T.baseZ+Math.cos(S*.012+T.phase)*.5,T.sprite.material.opacity=T.baseOpacity*(.8+.2*Math.sin(S*.05+T.phase))},dispose(){for(const M of p)M.dispose();for(const M of g)M.dispose();for(const M of _)M.dispose()}}}function Ou(){const i=new Pt(1,1,1,1);i.translate(0,.5,0);const e=i.clone();e.rotateY(Math.PI/2);const t=Fi([i,e],!1);return i.dispose(),e.dispose(),t}function Bs({sampleHeight:i,texture:e,radius:t,count:n,minHeight:s,maxHeight:r,color:a,seed:o,jitter:l=3}){const c=Zt(o),h=new Gt(Ou(),new fn({map:e,alphaTest:.26,transparent:!1,side:mt,depthWrite:!0,fog:!1,color:"#ffffff"}),n);h.name=`v5-photo-forest-${t}`;const u=new Et,d=new xe;for(let f=0;f<n;f+=1){const m=Math.PI*2/n,v=f/n*Math.PI*2+c.range(-.52,.52)*m,p=Math.sin(v*3+o*.73)*2.6+Math.sin(v*7+o*1.9)*1,g=t+p+c.range(-l,l),_=Math.cos(v)*g,M=Math.sin(v)*g,S=c.next()<.035?.001:c.range(s,r),T=S*c.range(.56,.7);u.position.set(_,i(_,M)-.16,M),u.rotation.set(0,v+c.range(-.12,.12),0),u.scale.set(T*(c.next()<.34?-1:1),S,T),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.set(a).offsetHSL(c.range(-.012,.012),c.range(-.04,.04),c.range(-.035,.035)),h.setColorAt(f,d)}return h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}function Th({sampleHeight:i,texture:e,specs:t}){const n=new Gt(Ou(),new fn({map:e,alphaTest:.28,transparent:!1,side:mt,depthWrite:!0,fog:!1,color:"#748b93"}),t.length);n.name="v5-photo-midground";const s=new Et,r=new xe;return t.forEach((a,o)=>{const l=a.h*.66;s.position.set(a.x,i(a.x,a.z)-.08,a.z),s.rotation.set(0,a.seed*1.71%(Math.PI*2),0),s.scale.set(l,a.h,l),s.updateMatrix(),n.setMatrixAt(o,s.matrix),r.setHSL(.36,.04,.72+o%3*.032),n.setColorAt(o,r)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n}function vM(){return new lt({color:"#dbe6e5",roughness:.9,metalness:0,envMapIntensity:.2})}function It(i,e,t,n,s,r,a,o=0,l=0,c=0){const h=new Je(new ki(i,e,t),n);return h.position.set(s,r,a),h.rotation.set(o,l,c),h}function xM(i,e){const t=new Pt(7.2,3.35,26,12),n=t.attributes.position;for(let r=0;r<n.count;r+=1){let a=n.getX(r),o=n.getY(r);const l=.04+Math.sin(a*1.7+o*2.3)*.035+Math.sin(a*4.6-o*3.1+1.7)*.022+Math.sin(o*9.4+a*.7)*.014;n.setZ(r,l),Math.abs(a)>3.45&&(a+=Math.sign(a)*Math.sin(o*3.1)*.035),Math.abs(o)>1.55&&(o+=Math.sign(o)*Math.sin(a*2.6)*.045),n.setXY(r,a,o)}t.rotateX(-Math.PI/2),t.rotateX(i*.61),t.translate(0,4.35,i*1.25),t.computeVertexNormals();const s=new Je(t,e);return s.name=`v5-roof-snow-${i}`,s}function _M(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);for(let s=0;s<7;s+=1){const r=i*(.36+Math.random()*.28),a=i*(.36+Math.random()*.28),o=i*(.16+Math.random()*.22),l=t.createRadialGradient(r,a,0,r,a,o);l.addColorStop(0,"rgba(214,224,220,0.20)"),l.addColorStop(.55,"rgba(190,204,203,0.10)"),l.addColorStop(1,"rgba(180,195,195,0)"),t.fillStyle=l,t.fillRect(0,0,i,i)}const n=new on(e);return n.colorSpace=xt,n.needsUpdate=!0,n}function MM({x:i,z:e,sampleHeight:t}){const n=new Dt;n.name="v5-cabin";const s=t(i,e)-.01;n.position.set(i,s,e),n.rotation.y=.18;const r=new Je(new va(1,36),new fn({map:Bl(256),color:"#020708",transparent:!0,opacity:.28,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(0,.025,.15),r.scale.set(4.7,3.5,1),n.add(r);const a=new lt({color:"#4a2e22",roughness:.88,metalness:0}),o=new lt({color:"#2f1d18",roughness:.9}),l=new lt({color:"#5d5b55",roughness:.96}),c=vM(),h=new lt({color:"#2b2421",roughness:.84,metalness:.05}),u=new lt({color:"#ffc98d",emissive:"#ff8a38",emissiveIntensity:.62,roughness:.42,toneMapped:!0});n.add(It(6.4,.42,5.2,l,0,.21,0));const d=[];for(let C=0;C<10;C+=1){const D=.46+C*.245;for(const B of[-1,1]){const W=new dn(.14,.14,6,7,1);W.rotateZ(Math.PI/2),W.translate(0,D,B*2.58),d.push(W)}for(const B of[-1,1]){const W=new dn(.14,.14,5.1,7,1);W.rotateX(Math.PI/2),W.translate(B*2.98,D,0),d.push(W)}}const f=Fi(d,!1);d.forEach(C=>C.dispose()),n.add(new Je(f,a));const m=new Dn;m.moveTo(-2.98,0),m.lineTo(0,2.15),m.lineTo(2.98,0),m.closePath();const v=new _a(m);for(const C of[-1,1]){const D=new Je(v,o);D.position.set(0,2.9,C*2.56),C<0&&(D.rotation.y=Math.PI),n.add(D)}for(const C of[-1,1]){const D=It(7.1,.22,3.4,h,0,4.12,C*1.24,C*.61,0,0);n.add(D),n.add(xM(C,c))}n.add(It(7.5,.2,.24,c,0,4.74,0));for(const C of[-1,1]){const D=new Je(new dn(.13,.17,7.15,7),c);D.rotation.z=Math.PI/2,D.position.set(0,3.3,C*2.86),n.add(D)}const p=[];for(const C of[-1,1])for(let D=0;D<14;D+=1){const B=.12+D*7%5*.055,W=new rr(.026+D%3*.008,B,5,1);W.rotateX(Math.PI),W.translate(-3.3+D*.5,3.24-B*.5,C*2.88),p.push(W)}const g=Fi(p,!1);p.forEach(C=>C.dispose()),n.add(new Je(g,new lt({color:"#bed8df",roughness:.22,metalness:.04,transparent:!0,opacity:.82,emissive:"#1d3941",emissiveIntensity:.35})));const _=new lt({color:"#3d271c",roughness:.9});n.add(It(1.02,1.9,.16,_,0,1.4,2.7)),n.add(It(.07,2.02,.2,o,-.56,1.4,2.72)),n.add(It(.07,2.02,.2,o,.56,1.4,2.72)),n.add(It(1.22,.09,.2,o,0,2.43,2.72)),n.add(It(.1,.1,.1,new lt({color:"#c9a45c",metalness:1,roughness:.3}),.38,1.35,2.8));const M=new lt({color:"#1f4a2f",roughness:.86,metalness:0}),S=new Je(new ar(.24,.05,7,22),M);S.position.set(0,1.78,2.83),n.add(S);const T=new lt({color:"#9d2f34",roughness:.55,metalness:.05});for(let C=0;C<5;C+=1){const D=C*1.26+.3,B=new Je(new _n(.032,6,5),T);B.position.set(Math.cos(D)*.24,1.78+Math.sin(D)*.24,2.87),n.add(B)}n.add(It(.16,.05,.05,T,0,2.05,2.87,0,0,.35));for(const C of[-1.75,1.75]){n.add(It(1.15,1.05,.12,o,C,1.75,2.68));const D=It(.92,.82,.06,u,C,1.75,2.75);n.add(D),n.add(It(.06,.82,.08,o,C,1.75,2.79)),n.add(It(.92,.06,.08,o,C,1.75,2.79)),n.add(It(1.3,.13,.3,c,C,1.19,2.76))}n.add(It(.62,2.2,.62,l,-1.72,4.85,-1.55)),n.add(It(.78,.16,.78,c,-1.72,5.98,-1.55));const R=_M(128),x=new ii({map:R,color:"#c4d1ce",transparent:!0,opacity:.055,depthWrite:!1,blending:xi}),y=[];for(let C=0;C<4;C+=1){const D=new _i(x.clone());D.position.set(-1.72,6.05,-1.55),D.scale.set(.8,.9,1),D.userData.phase=C*.23,D.userData.drift=(C-1.5)*.06,n.add(D),y.push(D)}const U=new _i(new ii({map:Si(128),color:"#ff9c4c",transparent:!0,opacity:.36,depthWrite:!1,blending:Ct}));return U.position.set(0,2,3.15),U.scale.set(3.4,2.6,1),n.add(U),n.userData.glow=U,n.userData.warmMat=u,n.userData.smoke=y,{group:n,dispose(){n.traverse(C=>{C.geometry&&C.geometry.dispose(),C.material&&(C.material.map&&C.material.map.dispose(),C.material.dispose())})}}}function lo({x:i,z:e,scale:t=1,sampleHeight:n}){const s=new Dt;s.name="v5-lantern";const r=n(i,e);s.position.set(i,r,e);const a=new lt({color:"#2b241f",roughness:.52,metalness:.55}),o=new lt({color:"#ffd09a",emissive:"#ff9c45",emissiveIntensity:.65,roughness:.34,metalness:0,toneMapped:!0}),l=new Je(new dn(.045*t,.075*t,2.4*t,8),a);l.position.y=1.2*t,s.add(l),s.add(It(.5*t,.1*t,.5*t,a,0,2.36*t,0));const c=It(.36*t,.5*t,.36*t,o,0,2.58*t,0);s.add(c);for(const d of[-1,1])for(const f of[-1,1])s.add(It(.035*t,.54*t,.035*t,a,d*.165*t,2.58*t,f*.165*t));s.add(It(.37*t,.035*t,.37*t,a,0,2.58*t,0)),s.add(It(.5*t,.08*t,.5*t,a,0,2.86*t,0));const h=new Je(new rr(.34*t,.22*t,4),a);h.position.y=2.98*t,h.rotation.y=Math.PI/4,s.add(h);const u=new _i(new ii({map:Si(128),color:"#ffb768",transparent:!0,opacity:.3,depthWrite:!1,blending:Ct}));return u.position.y=2.58*t,u.scale.set(1.9*t,1.9*t,1),s.add(u),s.userData.glow=u,s}function SM({sampleHeight:i=()=>0}={}){const e=new Dt;e.name="v5-environment";const t=new Ii().load(new URL(""+new URL("fir-full-photo-BhxaaM87.png",import.meta.url).href,import.meta.url).href);t.colorSpace=xt,t.anisotropy=8,t.minFilter=cn;const n=new Ii().load(new URL(""+new URL("fir-alt-a-8jfooXSf.png",import.meta.url).href,import.meta.url).href),s=new Ii().load(new URL(""+new URL("fir-alt-b-CvEr_s4x.png",import.meta.url).href,import.meta.url).href);for(const d of[n,s])d.colorSpace=xt,d.anisotropy=8,d.minFilter=cn;e.add(Bs({sampleHeight:i,texture:n,radius:31,count:24,minHeight:7.6,maxHeight:12.6,color:"#667f89",seed:27,jitter:4.5})),e.add(Bs({sampleHeight:i,texture:n,radius:46,count:68,minHeight:9.2,maxHeight:15.5,color:"#69828c",seed:41})),e.add(Bs({sampleHeight:i,texture:s,radius:47,count:68,minHeight:9.6,maxHeight:15.8,color:"#69828c",seed:47,jitter:3.4})),e.add(Bs({sampleHeight:i,texture:t,radius:58,count:100,minHeight:13,maxHeight:21,color:"#4f6670",seed:63,jitter:4})),e.add(Bs({sampleHeight:i,texture:n,radius:58.5,count:64,minHeight:13.4,maxHeight:20.2,color:"#526a73",seed:71,jitter:4.2}));const r=[{x:-19,z:-22,h:12.8,seed:11},{x:-24.5,z:-30,h:15.2,seed:12},{x:-33,z:-23,h:16.8,seed:13},{x:17,z:-27,h:14.2,seed:14},{x:27,z:-19,h:15.6,seed:15},{x:10.5,z:-36,h:13,seed:16},{x:33,z:-35,h:18,seed:17},{x:-25,z:-8,h:9.6,seed:18},{x:20,z:-6,h:8.8,seed:19}];e.add(Th({sampleHeight:i,texture:n,specs:r.slice(0,5)})),e.add(Th({sampleHeight:i,texture:s,specs:r.slice(5)}));const a=MM({x:-13,z:-19,sampleHeight:i});a.group.scale.setScalar(.88),e.add(a.group);const o=[lo({x:-6.4,z:-5.8,scale:.78,sampleHeight:i}),lo({x:-9.2,z:-10.2,scale:.86,sampleHeight:i}),lo({x:-11.4,z:-14.2,scale:.92,sampleHeight:i})];for(const d of o)e.add(d);const l=new Cn("#ffae67",9,18,1.7);l.position.set(-12.2,2.1,-15.8),e.add(l);const c=new Cn("#ffc07b",6,10,1.8);c.position.set(-8.2,1.8,-9),e.add(c);const h=new Je(new va(4.4,40),new fn({map:Si(256),color:"#ff9d55",transparent:!0,opacity:.09,depthWrite:!1,blending:Ct}));h.rotation.x=-Math.PI/2,h.position.set(-9.6,i(-9.6,-11.5)+.025,-11.5),h.scale.set(1.5,1,1),e.add(h);const u=[];return{group:e,cabin:a,update(d,f){const m=a.group.userData.glow;m&&(m.material.opacity=.31+Math.sin(d*1.3)*.018);const v=a.group.userData.smoke||[];for(let p=0;p<v.length;p+=1){const g=v[p],_=(d*.045+g.userData.phase)%1;g.position.set(-1.72+g.userData.drift*_+Math.sin(d*.22+p)*.08*_,6.05+_*2.1,-1.55+_*.18);const M=.55+_*1.15;g.scale.set(M,M*1.1,1),g.material.opacity=.055*(1-_)*Math.min(1,_*4)}for(let p=0;p<o.length;p+=1){const g=o[p].userData.glow;g&&(g.material.opacity=.24+Math.sin(d*(.8+p*.15)+p*2.1)*.035)}l.intensity=8.2+Math.sin(d*.7)*.35,f&&(h.material.opacity=.13+Math.sin(d*.5)*.01)},dispose(){a.dispose();for(const d of o)d.traverse(f=>{f.geometry&&f.geometry.dispose(),f.material&&(f.material.map&&f.material.map.dispose(),f.material.dispose())});t.dispose(),n.dispose(),s.dispose();for(const d of e.children)d.isMesh&&(d.geometry?.dispose(),d.material?.dispose());for(const d of u)d.dispose?.()}}}const Qn={chargeEnd:.62,burstAt:.55,cascadeStart:1.32,cascadeLength:1.82,revealDelay:2.15,eggPanelAt:4.05,done:5.8,closeLength:1.15};function yM({ribbon:i,star:e,tree:t,decor:n,magic:s,cameraRig:r,ui:a,chime:o,audio:l=null,reducedMotion:c=!1}){const h=_t.baseY+_t.height+.52,u=.55,d=i.revealTiming??{},f={...Qn,revealDelay:Qn.revealDelay,eggPanelAt:Math.max(Qn.eggPanelAt,Qn.revealDelay+(d.panelAt??0)),done:Math.max(Qn.done,Qn.revealDelay+(d.done??0)+.35)},m={act:"sealed",clock:0,cascade:0,waveStrength:0},v={burst:!1,flow:!1,reveal:!1,finale:!1};let p=r.baseRadius,g=r.basePhi;function _(){p=r.baseRadius,g=r.basePhi}function M(){v.burst=!1,v.flow=!1,v.reveal=!1,v.finale=!1}function S(){return m.act!=="sealed"?!1:(_(),m.act="igniting",m.clock=0,m.cascade=0,m.waveStrength=0,M(),e.setCharge(.001),e.flash(1.35),o?.star?.(),l?.setScene("igniting",{fade:2.6}),s?.trigger(),i.setRevealed(!0,{delay:f.revealDelay}),r.radiusGoal=Math.min(19.5,p*1.07),r.phiGoal=Ye(g+.015,1.13,1.62),a.setHint("星光正在醒来 · 让金色光流经过树冠"),!0)}function T(){return m.act==="sealed"||m.act==="closing"?!1:(m.act="closing",m.clock=0,l?.setScene("closing",{fade:2.2}),i.setRevealed(!1),s?.stop(),e.setCharge(0),a.closeEgg(),a.setHint("拖动旋转 · 轻触照片 · 再次点亮树顶的星"),_(),r.radiusGoal=p,r.phiGoal=g,!0)}function R(){m.act="sealed",m.clock=0,m.cascade=0,m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0),e.setCharge(0),e.setEgg(0),l?.setScene("sealed",{fade:1.8})}function x(y,U,C){if(s?.update(y,U,C),m.act==="sealed"){t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0);return}m.clock+=y;const D=m.clock;if(m.act==="igniting"||m.act==="revealing"){const B=Ye(D/Qn.chargeEnd,0,1);e.setCharge(D<Qn.chargeEnd?B:0),!v.burst&&D>=Qn.burstAt&&(v.burst=!0,o?.magicBurst?.());const W=Ye((D-f.cascadeStart)/f.cascadeLength,0,1);if(m.cascade=W,D>=f.cascadeStart&&W<1){v.flow||(v.flow=!0,o?.magicFlow?.());const F=bn(h,u,W),Y=Math.sin(Math.PI*W)*1.35;m.waveStrength=Y,t.setWave(F,Y),n.setWave(F,Y*.92)}else W>=1&&(m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0));t.setWarm(zn(Ye((D-.8)/3.2,0,1))),!v.reveal&&D>=f.revealDelay&&(v.reveal=!0,o?.photoReveal?.()),D>=f.eggPanelAt&&m.act==="igniting"&&(m.act="revealing",l?.setScene("open",{fade:.9}),c||a.openEgg(it.star),a.setHint("光流经过的地方 · 回忆正在一张一张亮起")),D>=f.done&&(m.act="open",m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(1),e.setCharge(0),e.setEgg(1),v.finale||(v.finale=!0,o?.finale?.()),l?.setScene("open",{fade:.9}),a.setHint("轻触照片 · 再次点亮树顶的星收起回忆"));return}if(m.act==="open"){t.setWarm(1),e.setEgg(1);return}if(m.act==="closing"){const B=Ye(D/f.closeLength,0,1);t.setWarm(1-B),n.setWave(-20,0),t.setWave(-20,0),e.setEgg(1-B),e.setCharge(0),B>=1&&R()}}return{get act(){return m.act},get clock(){return m.clock},get cascade(){return m.cascade},get waveStrength(){return m.waveStrength},get open(){return m.act==="open"||m.act==="revealing"},get busy(){return m.act==="igniting"||m.act==="closing"},trigger:S,close:T,update:x,forceClosed:R,timeline:f,magic:s}}const bM=`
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
`,wM=`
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
`,EM=`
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
`,TM=`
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
`,Ah=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Rh=`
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
`,AM=`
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
`,RM=`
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
`,CM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,PM=`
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
`;function LM(i,e){const t=Number(i)||2,n=t>=3,s=t===2,r=n?.48:s?.72:1;return{level:t,low:n,chargeCount:Math.round((e?90:150)*r),burstCount:Math.round((e?170:300)*r),trailCount:Math.round((e?100:180)*r),flowCount:Math.round((e?130:260)*r),ribbonCount:n?2:3,ribbonSegments:n?64:s?96:132,ribbonRadial:n?4:6,rings:n?2:4,rays:n?4:7,afterglow:Math.round((e?60:110)*r)}}function IM(i,{topY:e,height:t}){const n=[];for(let r=0;r<=46;r+=1){const a=r/46,o=1-a,l=e-a*(t+.08),c=Lt(o)*1.08+.72+.08*Math.sin(a*Math.PI*5+i),h=i+a*Math.PI*4.55;n.push(new w(Math.cos(h)*c,l,Math.sin(h)*c))}return new Qs(n,!1,"centripetal",.5)}function DM({topY:i,baseY:e,height:t,quality:n=2,touch:s=!1}={}){const r=LM(n,s),a=new Dt;a.name="magic-flow-v7",a.visible=!1;const o=Zt(71211),l=Si(128),c=Uu(256),h=new ft,u=new Float32Array(r.chargeCount*3),d=new Float32Array(r.chargeCount),f=new Float32Array(r.chargeCount);for(let q=0;q<r.chargeCount;q+=1){const de=o.range(0,Math.PI*2),V=o.range(.55,2.8),ve=o.range(.2,2.8);u[q*3]=Math.cos(de)*V,u[q*3+1]=i-.4+ve,u[q*3+2]=Math.sin(de)*V,d[q]=o.range(.045,.13),f[q]=o.next()}h.setAttribute("position",new nt(u,3)),h.setAttribute("aStart",new nt(u,3)),h.setAttribute("aSize",new nt(d,1)),h.setAttribute("aSeed",new nt(f,1));const m=new bt({uniforms:{uCharge:{value:0},uOpacity:{value:0},uScale:{value:900},uTopY:{value:i}},vertexShader:bM,fragmentShader:wM,transparent:!0,depthWrite:!1,blending:Ct}),v=new In(h,m);v.frustumCulled=!1,a.add(v);const p=new ft,g=new Float32Array(r.burstCount*3),_=new Float32Array(r.burstCount*3),M=new Float32Array(r.burstCount),S=new Float32Array(r.burstCount),T=new Float32Array(r.burstCount),R=new Float32Array(r.burstCount);for(let q=0;q<r.burstCount;q+=1){const de=o.range(0,Math.PI*2),V=o.range(-.55,1),ve=Math.hypot(1,V);_[q*3]=Math.cos(de)*(1-Math.abs(V)*.36)/ve,_[q*3+1]=(V*.8+.18)/ve,_[q*3+2]=Math.sin(de)*(1-Math.abs(V)*.36)/ve,M[q]=o.range(.38,1.5),S[q]=o.next()*.2,T[q]=o.range(.045,.12),R[q]=o.next()}p.setAttribute("position",new nt(g,3)),p.setAttribute("aDir",new nt(_,3)),p.setAttribute("aSpeed",new nt(M,1)),p.setAttribute("aDelay",new nt(S,1)),p.setAttribute("aSize",new nt(T,1)),p.setAttribute("aSeed",new nt(R,1));const x=new bt({uniforms:{uProgress:{value:0},uScale:{value:900},uOrigin:{value:new w(0,i,0)}},vertexShader:EM,fragmentShader:TM,transparent:!0,depthWrite:!1,blending:Ct}),y=new In(p,x);y.frustumCulled=!1,a.add(y);const U=[];for(let q=0;q<r.rays;q+=1){const de=new ii({map:c,color:q%3===0?"#ffe4af":"#ffc979",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:Ct}),V=new _i(de);V.position.set(0,i,0),V.scale.setScalar(4.2),a.add(V),U.push({sprite:V,material:de,angle:q/r.rays*Math.PI*2+o.range(-.2,.2),speed:o.range(.7,1.25),size:o.range(2.8,5.4)})}const C=new Pt(1,1),D=[];for(let q=0;q<r.rings;q+=1){const de=new bt({uniforms:{uOpacity:{value:0},uColor:{value:new xe(q%2===0?"#ffd38c":"#fff0cd")}},vertexShader:CM,fragmentShader:PM,transparent:!0,depthWrite:!1,depthTest:!1,side:mt,blending:Ct}),V=new Je(C,de);q%2===0?V.rotation.x=-Math.PI/2:V.rotation.set(0,0,q/r.rings*Math.PI+.2),V.position.y=i-.15-q*.36,V.visible=!1,V.renderOrder=5,a.add(V),D.push({mesh:V,material:de,delay:q*.11,span:q<2?1:1.35})}const B=[],W=[],F=[],Y=[],$=[],P=Math.max(1,Math.round(r.flowCount/r.ribbonCount));for(let q=0;q<r.ribbonCount;q+=1){const de=IM(q*(Math.PI*2/r.ribbonCount)+.36,{topY:i,height:t}),V=new gs(de,r.ribbonSegments,(r.low?.058:.075)+q%2*.011,r.ribbonRadial,!1),ve=new bt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Ah,fragmentShader:Rh,transparent:!0,depthWrite:!1,blending:xi,side:mt}),Re=new Je(V,ve);if(Re.renderOrder=3,a.add(Re),B.push({mesh:Re,material:ve,curve:de,offset:q*.055}),!r.low&&r.level===0){const Ge=new gs(de,Math.max(28,Math.round(r.ribbonSegments*.6)),.2,4,!1),Ie=new bt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Ah,fragmentShader:Rh,transparent:!0,depthWrite:!1,blending:Ct,side:mt}),z=new Je(Ge,Ie);z.renderOrder=2,a.add(z),W.push({mesh:z,material:Ie,offset:q*.055})}for(let Ge=0;Ge<P;Ge+=1){const Ie=(Ge+o.range(.15,.85))/P,z=de.getPointAt(Ye(Ie,0,1));F.push(z.x+o.range(-.12,.12),z.y,z.z+o.range(-.12,.12)),Y.push(Ie),$.push(o.next())}}const N=new ft,L=new Float32Array(F),k=new Float32Array(Y),H=new Float32Array($),K=new Float32Array(Y.length);for(let q=0;q<K.length;q+=1)K[q]=o.range(.035,.095);N.setAttribute("position",new nt(L,3)),N.setAttribute("aT",new nt(k,1)),N.setAttribute("aSeed",new nt(H,1)),N.setAttribute("aSize",new nt(K,1));const re=new bt({uniforms:{uProgress:{value:0},uTime:{value:0},uScale:{value:900},uOpacity:{value:0}},vertexShader:AM,fragmentShader:RM,transparent:!0,depthWrite:!1,blending:Ct}),X=new In(N,re);X.frustumCulled=!1,a.add(X);const ae=new ft,Se=new Float32Array(r.afterglow*3),me=new Float32Array(r.afterglow),pe=new Float32Array(r.afterglow);for(let q=0;q<r.afterglow;q+=1){const de=o.next(),V=o.range(0,Math.PI*2),ve=Lt(de)+o.range(.2,1.3);Se[q*3]=Math.cos(V)*ve,Se[q*3+1]=e+de*t+o.range(-.2,.3),Se[q*3+2]=Math.sin(V)*ve,me[q]=o.next(),pe[q]=o.range(.03,.075)}ae.setAttribute("position",new nt(Se,3)),ae.setAttribute("aSeed",new nt(me,1)),ae.setAttribute("aSize",new nt(pe,1));const _e=new bt({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:900}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ct}),He=new In(ae,_e);He.frustumCulled=!1,a.add(He);const Me=new Cn("#ffc77a",0,9.5,2);Me.position.set(0,i-.25,1.1),a.add(Me);let Fe=!1,Ue=0;const te=6.9,ue={charge:0,burst:0,flow:0,afterglow:0};return{group:a,duration:te,preset:r,get active(){return Fe},get clock(){return Ue},trigger(){Fe=!0,Ue=0,a.visible=!0,m.uniforms.uCharge.value=0,m.uniforms.uOpacity.value=0,x.uniforms.uProgress.value=0,re.uniforms.uProgress.value=0,re.uniforms.uOpacity.value=0,D.forEach(q=>{q.mesh.visible=!0,q.mesh.scale.setScalar(.2)}),U.forEach(q=>{q.sprite.visible=!0,q.material.opacity=0}),Me.intensity=0},stop(){Fe=!1,Ue=0,a.visible=!1,D.forEach(q=>{q.mesh.visible=!1}),U.forEach(q=>{q.sprite.visible=!1})},update(q,de,V){if(!Fe)return;Ue+=q;const ve=Ye(Ue/.62,0,1),Re=1-Ye((Ue-.54)/.22,0,1),Ge=Ye((Ue-.55)/1.12,0,1),Ie=Ye((Ue-1.28)/2.08,0,1),z=Ye((Ue-4.7)/1.4,0,1);ue.charge=ve,ue.burst=Ge,ue.flow=Ie,ue.afterglow=z,m.uniforms.uCharge.value=ve,m.uniforms.uOpacity.value=Re*.8*(r.low?.8:1),m.uniforms.uScale.value=V,x.uniforms.uProgress.value=Ge,x.uniforms.uScale.value=V,Me.intensity=Ge>0?(1-Math.min(1,Math.max(0,(Ue-.55-.9)/.8)))*(r.low?3.4:7.2):0,U.forEach((he,fe)=>{const we=Ye((Ue-.56-fe*.025)/.75,0,1),j=1-Ye((Ue-1)/.7,0,1);he.material.opacity=we*j*(r.low?.22:.35),he.material.rotation=he.angle+we*.6,he.sprite.scale.setScalar(he.size*(.48+we*1.25))}),D.forEach((he,fe)=>{const we=Ye((Ue-.58-he.delay)/he.span,0,1);he.material.uniforms.uOpacity.value=we>0&&we<1?Math.sin(Math.PI*we)*(r.low?.18:.26):0;const j=.2+we*(r.low?1.05:1.38);he.mesh.scale.setScalar(j),we>=1&&(he.mesh.visible=!1)});const A=NM((Ue-1.22)/.4)*(1-Ye((Ue-4.55)/1.55,0,1));B.forEach(he=>{const fe=Ye(Ie-he.offset,0,1);he.material.uniforms.uProgress.value=fe,he.material.uniforms.uTime.value=de,he.material.uniforms.uOpacity.value=A*(r.low?.62:.72),he.mesh.visible=fe>.001&&A>.01}),W.forEach(he=>{const fe=Ye(Ie-he.offset,0,1);he.material.uniforms.uProgress.value=fe,he.material.uniforms.uTime.value=de,he.material.uniforms.uOpacity.value=A*.12,he.mesh.visible=fe>.001&&A>.01}),re.uniforms.uProgress.value=Ie,re.uniforms.uTime.value=de,re.uniforms.uScale.value=V,re.uniforms.uOpacity.value=A*(r.low?.7:1),_e.uniforms.uTime.value=de,_e.uniforms.uScale.value=V,_e.uniforms.uOpacity.value=z*(.28+.28*Math.sin(de*.5)),He.visible=z>.01,Ue>te&&(Fe=!1,a.visible=!1,D.forEach(he=>{he.mesh.visible=!1}),U.forEach(he=>{he.sprite.visible=!1}))},debug(){return{active:Fe,clock:Number(Ue.toFixed(2)),...ue,ribbons:B.length,burst:r.burstCount,charge:r.chargeCount,quality:r.level}},dispose(){h.dispose(),m.dispose(),p.dispose(),x.dispose(),C.dispose(),D.forEach(q=>q.material.dispose()),U.forEach(q=>q.material.dispose()),B.forEach(q=>{q.mesh.geometry.dispose(),q.material.dispose()}),W.forEach(q=>{q.mesh.geometry.dispose(),q.material.dispose()}),N.dispose(),re.dispose(),ae.dispose(),_e.dispose(),l.dispose(),c.dispose()}}}function NM(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}class Ch{constructor(){this.el={loading:document.getElementById("loading"),loadingBar:document.getElementById("loading-bar"),loadingTrack:document.querySelector(".loading-track"),loadingDetail:document.getElementById("loading-detail"),masthead:document.getElementById("masthead"),eyebrow:document.getElementById("masthead-eyebrow"),title:document.getElementById("masthead-title"),lede:document.getElementById("masthead-lede"),hint:document.getElementById("hint"),caption:document.getElementById("caption"),capIndex:document.getElementById("cap-index"),capTitle:document.getElementById("cap-title"),capDate:document.getElementById("cap-date"),capNote:document.getElementById("cap-note"),capClose:document.getElementById("cap-close"),egg:document.getElementById("egg"),eggClose:document.getElementById("egg-close"),eggLines:Array.from(document.querySelectorAll(".egg-line")),eggSign:document.querySelector(".egg-sign"),letterOpen:document.getElementById("letter-open"),sound:document.getElementById("sound"),soundLabel:document.querySelector(".sound-label"),soundCue:document.getElementById("sound-cue"),volume:document.getElementById("volume"),toast:document.getElementById("toast"),fallback:document.getElementById("fallback"),starKey:document.getElementById("star-key"),a11y:document.getElementById("a11y-photos"),foot:document.getElementById("foot"),footMark:document.getElementById("foot-mark")},this.toastTimer=0,this.abort=new AbortController,this.lastFocus=null,this.el.caption.inert=!0,this.el.egg.inert=!0,this.applyContent(it)}applyContent(e){document.title=`${e.title} · Evergreen Nocturne`,this.el.eyebrow.textContent=e.eyebrow,this.el.title.textContent=e.title,this.el.lede.textContent=e.subtitle,this.el.footMark.textContent=e.footer,this.el.letterOpen.textContent=e.letter?.hint||"还有一封信",this.el.letterOpen.hidden=!e.letter?.enabled,this.el.hint.textContent=e.star?.hint||"点亮树顶的星"}bind({onClosePhoto:e,onCloseEgg:t,onToggleSound:n,onVolume:s,onStarKey:r,onOpenLetter:a}){const o=this.abort.signal;this.el.capClose.addEventListener("click",()=>e?.(),{signal:o}),this.el.eggClose.addEventListener("click",()=>t?.(),{signal:o}),this.el.sound.addEventListener("click",()=>n?.(),{signal:o}),this.el.soundCue.addEventListener("click",()=>n?.(),{signal:o}),this.el.volume.addEventListener("input",l=>s?.(Number(l.target.value)),{signal:o}),this.el.starKey.addEventListener("click",()=>r?.(),{signal:o}),this.el.letterOpen.addEventListener("click",()=>a?.(),{signal:o})}setLoading(e){const t=Math.round(e*100);this.el.loadingBar.style.width=`${t}%`,this.el.loadingTrack?.classList.toggle("is-busy",e>.58&&e<1)}setLoadingDetail(e){this.el.loadingDetail&&(this.el.loadingDetail.textContent=e||"")}finishLoading(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showRecovering(){document.body.classList.add("is-booting"),this.el.loading.classList.remove("is-done"),this.setLoading(.34),this.setLoadingDetail("画面暂时中断，正在恢复这一夜的光")}hideRecovering(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showFallback(){this.el.fallback.hidden=!1}showStaticCard({onStar:e,onPhoto:t,onOpenLetter:n,onToggleSound:s}={}){const r=it.letter||{},a=it.blessing||"愿这一夜的光，留到很远的以后。",l=window.__EVERGREEN_STATIC_SCENE__||"./fallback-scene.webp";this.el.fallback.hidden=!1,this.el.fallback.classList.add("is-card"),this.el.fallback.innerHTML=`
      <img class="static-scene" src="${l}" alt="雪夜里的常青圣诞树" />
      <div class="static-veil" aria-hidden="true"></div>
      <div class="static-content">
        <p class="eyebrow">${it.eyebrow||"EVERGREEN · NOCTURNE"}</p>
        <h1>${it.title||"长夜常青"}</h1>
        <p class="static-lede">${it.subtitle||"一棵属于你的圣诞树"}</p>
        <p class="static-blessing">${a}</p>
        <button class="static-star" id="static-star" type="button" aria-label="点亮树顶的星">
          <span aria-hidden="true">✦</span>
          <b>点亮树顶的星</b>
        </button>
        <p class="static-hint" id="static-hint">轻触星星，让这个圣诞夜亮起来</p>
        <div class="static-actions">
          <button id="static-album" type="button">打开回忆相册</button>
          ${r.enabled?'<button id="static-letter" type="button">还有一封信</button>':""}
          <button id="static-sound" type="button">开启声音</button>
        </div>
        <p class="static-foot">MERRY CHRISTMAS &middot; ${it.year||"2026"}</p>
      </div>
    `,document.getElementById("static-star")?.addEventListener("click",()=>e?.()),document.getElementById("static-album")?.addEventListener("click",()=>t?.(0)),document.getElementById("static-letter")?.addEventListener("click",()=>n?.()),document.getElementById("static-sound")?.addEventListener("click",()=>s?.())}playStaticMagic(){const e=this.el.fallback;if(!e)return;e.classList.remove("is-magic"),e.offsetWidth,e.classList.add("is-magic");const t=document.getElementById("static-hint");t&&(t.textContent="金色星尘正沿着树冠落下来"),clearTimeout(this.staticMagicTimer),this.staticMagicTimer=setTimeout(()=>{e.classList.remove("is-magic"),t&&(t.textContent="轻触照片，慢慢看这一晚的回忆")},5200)}setSoundState(e){const t=!!e?.playing,n=!!e?.loading;this.el.sound.setAttribute("aria-pressed",String(t)),this.el.sound.classList.toggle("is-on",t),this.el.sound.classList.toggle("is-loading",n),this.el.soundLabel.textContent=t?"音乐开启":n?"正在开启":"开启声音";const s=!!(e?.enabled&&!t&&!n&&(e?.blocked||!e?.unlocked));this.el.soundCue.hidden=!s,s&&(this.el.soundCue.lastElementChild.textContent="开启声音，聆听这个圣诞夜");const r=document.getElementById("static-sound");if(r&&(r.textContent=t?"音乐开启":n?"正在开启声音":"开启声音",r.setAttribute("aria-pressed",String(t))),e&&Number.isFinite(e.volume)){const a=String(Math.round(e.volume*100)/100);this.el.volume.value!==a&&(this.el.volume.value=a)}}setHint(e){this.el.hint.textContent=e}hideMasthead(){this.el.masthead.style.opacity="0",this.el.masthead.style.transform="translateY(-8px)"}openCaption(e,t){const n=this.el;this.lastFocus=document.activeElement,n.caption.inert=!1,n.capIndex.textContent=nx(e.index,t),n.capTitle.textContent=e.title,n.capDate.textContent=e.date||"",n.capNote.textContent=e.note||"",n.capDate.style.display=e.date?"":"none",n.capNote.style.display=e.note?"":"none",n.caption.classList.add("is-open"),n.caption.setAttribute("aria-hidden","false"),n.capClose.focus({preventScroll:!0})}closeCaption(){this.el.caption.classList.remove("is-open"),this.el.caption.setAttribute("aria-hidden","true"),this.el.caption.inert=!0,this.restoreFocus()}openEgg(e){const t=this.el;this.lastFocus=document.activeElement,t.egg.inert=!1;const n=t.eggLines;n[0]&&(n[0].textContent=e.lines?.[0]||""),n[1]&&(n[1].textContent=e.lines?.[1]||""),t.eggSign&&(t.eggSign.textContent=e.signature||""),t.letterOpen.hidden=!it.letter?.enabled,t.egg.classList.add("is-open"),t.egg.setAttribute("aria-hidden","false"),t.eggClose.focus({preventScroll:!0})}closeEgg(){this.el.egg.classList.remove("is-open"),this.el.egg.setAttribute("aria-hidden","true"),this.el.egg.inert=!0,this.el.letterOpen.hidden=!0,this.restoreFocus()}restoreFocus(){const e=this.lastFocus;this.lastFocus=null,e&&e.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}toast(e,t=2600){const n=this.el.toast;n.textContent=e,n.classList.add("is-open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("is-open"),t)}buildA11y(e,t){const n=this.el.a11y;n.innerHTML="",e.forEach((s,r)=>{const a=document.createElement("button");a.type="button",a.textContent=`打开照片 ${r+1}：${s.title}`,a.addEventListener("click",()=>t(r)),n.appendChild(a)})}setStarKeyVisible(e){this.el.starKey.style.display=e?"":"none"}setFocusModeUI(e){this.el.masthead.style.opacity=e?"0":"",this.el.masthead.style.transform=e?"translateY(-8px)":"",this.el.foot.style.opacity=e?"0":"",this.el.hint.style.opacity=e?"0":"",this.el.starKey.style.display=e?"none":"";const t=this.el.egg.classList.contains("is-open");this.el.egg.style.opacity=e?"0":"",this.el.egg.style.pointerEvents=e?"none":"",this.el.egg.inert=e?!0:!t}destroy(){this.abort.abort(),clearTimeout(this.toastTimer),clearTimeout(this.staticMagicTimer),this.el.a11y.innerHTML=""}}class Ph{constructor({onPrev:e,onNext:t,onClose:n}={}){this.el={root:document.getElementById("photo-viewer"),image:document.getElementById("viewer-image"),figure:document.getElementById("viewer-figure"),index:document.getElementById("viewer-index"),title:document.getElementById("viewer-title"),meta:document.getElementById("viewer-meta"),note:document.getElementById("viewer-note"),prev:document.getElementById("viewer-prev"),next:document.getElementById("viewer-next"),close:document.getElementById("viewer-close"),counter:document.getElementById("viewer-counter")},this.onPrev=e,this.onNext=t,this.onClose=n,this.photos=[],this.index=-1,this.open=!1,this.lastFocus=null,this.loadToken=0,this.switchTimer=0,this.abort=new AbortController,this.bind(),this.el.root.inert=!0}bind(){const e=this.abort.signal;this.el.prev.addEventListener("click",()=>this.onPrev?.(),{signal:e}),this.el.next.addEventListener("click",()=>this.onNext?.(),{signal:e}),this.el.close.addEventListener("click",()=>this.onClose?.(),{signal:e});let t=null;this.el.figure.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&(t={x:n.clientX,y:n.clientY,id:n.pointerId})},{signal:e}),this.el.figure.addEventListener("pointerup",n=>{if(!t||n.pointerId!==t.id)return;const s=n.clientX-t.x,r=n.clientY-t.y;t=null,Math.abs(s)>48&&Math.abs(s)>Math.abs(r)*1.2&&(s>0?this.onPrev?.():this.onNext?.())},{signal:e}),this.el.figure.addEventListener("pointercancel",()=>{t=null},{signal:e})}show(e,t){if(!t?.length)return;const n=!this.open;this.photos=t,this.index=(e%t.length+t.length)%t.length,this.open=!0,n&&(this.lastFocus=document.activeElement,this.el.root.inert=!1,this.el.root.classList.add("is-open"),this.el.root.setAttribute("aria-hidden","false"),document.body.classList.add("is-viewing-photo"),this.el.close.focus({preventScroll:!0})),this.render({animate:!n})}render({animate:e=!0}={}){const t=this.photos[this.index];if(!t)return;const n=++this.loadToken;clearTimeout(this.switchTimer);const s=()=>{if(n!==this.loadToken)return;this.el.image.src=t.thumb||t.src,this.el.image.alt=`${t.title||"回忆照片"}${t.place?`，${t.place}`:""}`;const r=t.aspect||.8;this.el.figure.style.setProperty("--photo-aspect",String(r)),this.el.figure.classList.toggle("is-portrait",r<.92),this.el.figure.classList.toggle("is-square",r>=.92&&r<=1.12),this.el.figure.classList.toggle("is-landscape",r>1.12),this.el.index.textContent=String(this.index+1).padStart(2,"0"),this.el.counter.textContent=`${String(this.index+1).padStart(2,"0")} / ${String(this.photos.length).padStart(2,"0")}`,this.el.title.textContent=t.title||it.defaultPhotoTitle;const a=[t.date,t.place].filter(Boolean).join(" · ");if(this.el.meta.textContent=a,this.el.meta.hidden=!a,this.el.note.textContent=t.note||"",this.el.note.hidden=!t.note,this.el.prev.disabled=this.photos.length<2,this.el.next.disabled=this.photos.length<2,this.el.image.classList.remove("is-switching"),this.el.figure.classList.remove("is-switching"),!t.thumb||t.thumb===t.src)return;const o=new Image;o.decoding="async",o.onload=()=>{n===this.loadToken&&(this.el.image.src=t.src)},o.src=t.src};e?(this.el.image.classList.add("is-switching"),this.el.figure.classList.add("is-switching"),this.switchTimer=setTimeout(s,180)):s();for(const r of[-1,1,2]){const a=this.photos[(this.index+r+this.photos.length)%this.photos.length];if(a){const o=new Image;o.decoding="async",o.src=a.src}}}next(){!this.open||this.photos.length<2||(this.index=(this.index+1)%this.photos.length,this.render())}prev(){!this.open||this.photos.length<2||(this.index=(this.index-1+this.photos.length)%this.photos.length,this.render())}close(){if(!this.open)return;this.open=!1,this.loadToken+=1,clearTimeout(this.switchTimer),this.el.root.classList.remove("is-open"),this.el.root.setAttribute("aria-hidden","true"),this.el.root.inert=!0,document.body.classList.remove("is-viewing-photo");const e=this.lastFocus;this.lastFocus=null,e?.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}get currentIndex(){return this.index}destroy(){this.abort.abort(),clearTimeout(this.switchTimer),this.close()}}class Lh{constructor({onClose:e}={}){this.el={root:document.getElementById("letter"),kicker:document.getElementById("letter-kicker"),title:document.getElementById("letter-title"),salutation:document.getElementById("letter-salutation"),body:document.getElementById("letter-body"),closing:document.getElementById("letter-closing"),signature:document.getElementById("letter-signature"),date:document.getElementById("letter-date"),close:document.getElementById("letter-close")},this.onClose=e,this.open=!1,this.lastFocus=null,this.abort=new AbortController,this.el.close.addEventListener("click",()=>this.onClose?.(),{signal:this.abort.signal}),this.el.root.addEventListener("click",t=>{t.target===this.el.root&&this.onClose?.()},{signal:this.abort.signal}),this.el.root.inert=!0}get enabled(){return!!it.letter?.enabled}show(){if(!this.enabled||this.open)return;const e=it.letter;this.open=!0,this.lastFocus=document.activeElement,this.el.kicker.textContent=e.kicker||"",this.el.title.textContent=e.title||"",this.el.salutation.textContent=e.salutation||"",this.el.body.innerHTML="";for(const t of e.paragraphs||[]){const n=document.createElement("p");n.textContent=t,this.el.body.appendChild(n)}this.el.closing.textContent=e.closing||"",this.el.signature.textContent=e.signature||"",this.el.date.textContent=e.date||"",this.el.root.inert=!1,this.el.root.classList.add("is-open"),this.el.root.setAttribute("aria-hidden","false"),this.el.close.focus({preventScroll:!0})}close(){if(!this.open)return;this.open=!1,this.el.root.classList.remove("is-open"),this.el.root.setAttribute("aria-hidden","true"),this.el.root.inert=!0;const e=this.lastFocus;this.lastFocus=null,e?.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}destroy(){this.abort.abort(),this.close()}}class Ih{constructor({music:e=null}={}){this.music=e,this.context=null,this.master=null,this.enabled=!1}attach(e){this.music=e}ensure(){if(this.music){const e=this.music.ensureContext();return e?(this.context=e,this.master=this.music.sfxBus,e):null}if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.35,this.master.connect(this.context.destination)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}setEnabled(e){this.enabled=e}bell(e,t=0,n=.5,s=1.4){const r=this.context;if(!r||!this.master)return;const a=r.currentTime+t,o=r.createOscillator(),l=r.createOscillator(),c=r.createGain(),h=r.createBiquadFilter();o.type="sine",o.frequency.value=e,l.type="sine",l.frequency.value=e*.5,h.type="lowpass",h.frequency.value=e*3.2,h.Q.value=.7,c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.04),c.gain.exponentialRampToValueAtTime(1e-4,a+s),o.connect(h),l.connect(h),h.connect(c),c.connect(this.master),o.start(a),l.start(a),o.stop(a+s+.05),l.stop(a+s+.05)}star(){if(!this.enabled||!this.ensure())return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.bell(n,s*.16,.35-s*.05,1.6)),this.bell(1318.5,.72,.18,2.2)}charge(){!this.enabled||!this.ensure()||[1567.98,1975.53,2349.32].forEach((t,n)=>{this.bell(t,n*.09,.07-n*.015,.8)})}magicBurst(){!this.enabled||!this.ensure()||[523.25,659.25,987.77,1318.5].forEach((t,n)=>{this.bell(t,n*.055,.2-n*.025,1.5)})}magicFlow(){!this.enabled||!this.ensure()||[1046.5,880,783.99,659.25,523.25].forEach((t,n)=>{this.bell(t,n*.19,.12,1.2)})}photoReveal(){!this.enabled||!this.ensure()||(this.bell(783.99,0,.11,1),this.bell(1174.66,.08,.08,1.1))}finale(){!this.enabled||!this.ensure()||[392,523.25,659.25,783.99].forEach((t,n)=>{this.bell(t,n*.12,.11-n*.018,2)})}photo(){!this.enabled||!this.ensure()||this.bell(880,0,.16,.9)}click(){!this.enabled||!this.ensure()||this.bell(660,0,.08,.5)}dispose(){this.enabled=!1,!this.music&&this.context&&this.context.close?.().catch(()=>{}),this.context=null,this.master=null}}const UM=""+new URL("christmas-nocturne-D8H-c14g.m4a",import.meta.url).href,FM=""+new URL("memory-nocturne-BbzbD2xk.m4a",import.meta.url).href,qt={tracks:{christmas:{id:"christmas",title:"长夜常青 · 圣诞夜",author:"SeedMusic 原创生成",src:UM,license:"AI 原创纯音乐，随本项目分发；不含第三方商业录音",sourceUrl:"https://aka.doubaocdn.com/s/E7lHe3YE1X",generatedAt:"2026-12-11",volume:.62,fadeIn:2.4,fadeOut:2.4,loop:!0},memory:{id:"memory",title:"长夜常青 · 给你的回忆",author:"SeedMusic 原创生成",src:FM,license:"AI 原创纯音乐，随本项目分发；不含第三方商业录音",sourceUrl:"https://aka.doubaocdn.com/s/e9pV3aAvxB",generatedAt:"2026-12-11",volume:.56,fadeIn:2.8,fadeOut:2.4,loop:!0}},sceneTracks:{sealed:"christmas",igniting:"memory",revealing:"memory",open:"memory",focus:"memory",closing:"christmas",hidden:null,disposed:null},masterVolume:.9,sfxVolume:.55,crossfade:2.4,autoplayPrompt:"开启声音，聆听这个圣诞夜",storageKey:"evergreen-nocturne-v6-sound",volumeStorageKey:"evergreen-nocturne-v6-volume"},OM={enabled:!0,unlocked:!1,playing:!1,loading:!1,blocked:!1,hidden:!1,scene:"sealed",desiredTrack:"christmas",currentTrack:null,volume:1,error:null};function Dh(i,e=null){try{return window.localStorage.getItem(i)??e}catch{return e}}function co(i,e){try{window.localStorage.setItem(i,e)}catch{}}function ho(i){return Math.max(0,Math.min(1,Number(i)))}function uo(i,e,t=32,n="in"){const s=new Float32Array(t+1);for(let r=0;r<=t;r+=1){const a=r/t,o=n==="out"?Math.cos(a*Math.PI/2):Math.sin(a*Math.PI/2),l=n==="out"?i*o:i+(e-i)*o;s[r]=Math.max(1e-4,l)}return s}class Nh{constructor({enabled:e=!0,volume:t=1,onState:n=null}={}){const s=Dh(qt.storageKey),r=Dh(qt.volumeStorageKey);this.state={...OM,enabled:s==="0"?!1:!!e,volume:r==null?ho(t):ho(r)},this.context=null,this.master=null,this.sfxBus=null,this.capture=null,this.buffers=new Map,this.bufferPromises=new Map,this.active=new Map,this.positions=new Map,this.timers=new Set,this.onState=n,this.disposed=!1,this.attempted=!1,this.preloaded=!1,this._playToken=0,this.emit()}emit(){this.onState&&this.onState(this.state)}get captureStream(){return this.capture?.stream??null}get contextState(){return this.context?.state??"closed"}get targetVolume(){return qt.masterVolume*this.state.volume}ensureContext(){if(this.disposed)return null;if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return this.state.error="当前浏览器不支持 Web Audio",this.emit(),null;this.context=new e({latencyHint:"playback"}),this.master=this.context.createGain(),this.master.gain.value=this.state.enabled?this.targetVolume:1e-4,this.master.connect(this.context.destination);try{this.capture=this.context.createMediaStreamDestination(),this.master.connect(this.capture)}catch{this.capture=null}this.sfxBus=this.context.createGain(),this.sfxBus.gain.value=qt.sfxVolume,this.sfxBus.connect(this.master)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}async unlock(){if(this.disposed||!this.state.enabled)return!1;const e=this.ensureContext();if(!e)return!1;try{if(e.state==="suspended"){const n=e.resume().catch(()=>{});await Promise.race([n,new Promise(s=>setTimeout(s,350))])}}catch{}const t=e.state==="running";return this.state.unlocked=t,this.state.blocked=!t,this.emit(),t?(this.state.blocked=!1,await this.playDesired(),!0):!1}async tryAutoplay(){return this.disposed||!this.state.enabled||this.attempted?!1:(this.attempted=!0,this.unlock())}setScene(e,{fade:t=qt.crossfade}={}){if(this.disposed)return;this.state.scene=e;const n=qt.sceneTracks[e];if(n&&(this.state.desiredTrack=n),e==="disposed"){this.stopAll(.2);return}this.emit(),this.state.enabled&&this.state.unlocked&&this.state.desiredTrack&&this._playTrack(this.state.desiredTrack,t).catch(s=>this.fail(s))}async playDesired({fade:e=qt.crossfade}={}){if(this.disposed||!this.state.enabled)return!1;const t=this.state.desiredTrack;if(!t||!this.context&&!this.ensureContext())return!1;if(this.context.state==="suspended")try{await this.context.resume()}catch{return this.state.blocked=!0,this.emit(),!1}return this._playTrack(t,e)}async _load(e){if(this.buffers.has(e))return this.buffers.get(e);if(this.bufferPromises.has(e))return this.bufferPromises.get(e);const t=qt.tracks[e];if(!t)throw new Error(`unknown track: ${e}`);const n=(async()=>{const s=this.ensureContext();if(!s)throw new Error("AudioContext unavailable");const r=await fetch(t.src,{cache:"force-cache"});if(!r.ok)throw new Error(`music HTTP ${r.status}`);const a=await r.arrayBuffer(),o=await s.decodeAudioData(a.slice(0));if(!o?.duration)throw new Error("music decode returned empty buffer");return this.buffers.set(e,o),o})();this.bufferPromises.set(e,n);try{return await n}catch(s){throw this.bufferPromises.delete(e),s}}_fadeOut(e,t){const n=this.active.get(e);if(!n||!this.context)return;const s=this.context.currentTime,r=Math.max(.05,t),a=n.gain.gain,o=Math.max(1e-4,a.value);a.cancelScheduledValues(s),a.setValueAtTime(o,s);try{a.setValueCurveAtTime(uo(o,1e-4,32,"out"),s,r)}catch{a.linearRampToValueAtTime(1e-4,s+r)}this.positions.set(e,this._positionOf(n));try{n.source.stop(s+r+.06)}catch{}n.source.onended=()=>{try{n.source.disconnect()}catch{}try{n.gain.disconnect()}catch{}},this.active.delete(e)}_positionOf(e){if(!this.context||!e)return 0;const n=e.source.buffer?.duration||1;return((this.context.currentTime-e.startedAt)%n+n)%n}async _playTrack(e,t=qt.crossfade){if(this.disposed||!this.state.enabled||!e)return!1;const n=++this._playToken;this.state.loading=!0,this.state.error=null,this.emit();let s;try{s=await this._load(e)}catch(m){return this.fail(m),!1}if(this.disposed||!this.state.enabled||this.state.desiredTrack!==e||n!==this._playToken)return this.state.loading=!1,this.emit(),!1;const r=this.ensureContext();if(!r||r.state!=="running")return this.state.loading=!1,this.state.blocked=!0,this.state.playing=!1,this.emit(),!1;const a=this.active.get(e);if(a&&this.state.currentTrack===e){const m=r.currentTime;a.gain.gain.cancelScheduledValues(m),a.gain.gain.setValueAtTime(Math.max(1e-4,a.gain.gain.value),m);try{a.gain.gain.setValueCurveAtTime(uo(a.gain.gain.value,qt.tracks[e].volume,32,"in"),m,Math.max(.2,t))}catch{a.gain.gain.linearRampToValueAtTime(qt.tracks[e].volume,m+Math.max(.2,t))}return this.state.playing=!0,this.state.loading=!1,this.emit(),!0}for(const m of[...this.active.keys()])m!==e&&this._fadeOut(m,t);const o=qt.tracks[e],l=r.createBufferSource();l.buffer=s,l.loop=o.loop!==!1;const c=r.createGain();c.gain.value=1e-4,l.connect(c),c.connect(this.master);const h=this.positions.get(e)||0,u=s.duration>0?h%s.duration:0;l.start(0,u);const d=r.currentTime,f=Math.max(.18,t);c.gain.cancelScheduledValues(d),c.gain.setValueAtTime(1e-4,d);try{c.gain.setValueCurveAtTime(uo(1e-4,o.volume,32,"in"),d,f)}catch{c.gain.linearRampToValueAtTime(o.volume,d+f)}if(this.active.set(e,{source:l,gain:c,startedAt:d-u,volume:o.volume}),this.state.currentTrack=e,this.state.playing=!0,this.state.loading=!1,this.state.unlocked=!0,this.state.blocked=!1,this.emit(),!this.preloaded){this.preloaded=!0;const m=setTimeout(()=>{if(this.timers.delete(m),!this.disposed)for(const v of Object.keys(qt.tracks))v!==e&&this._load(v).catch(()=>{})},650);this.timers.add(m)}return!0}fail(e){this.state.loading=!1,this.state.error=String(e?.message||e||"music error");const t=[...this.active.entries()].find(([n])=>n!==this.state.desiredTrack);t?(this.state.playing=!0,this.state.currentTrack=t[0]):(this.state.playing=!1,this.state.currentTrack=null),this.emit()}async enable(){if(this.disposed)return!1;this.state.enabled=!0,co(qt.storageKey,"1"),this.emit();const e=this.ensureContext();if(e&&this.master){const t=e.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),t),this.master.gain.linearRampToValueAtTime(this.targetVolume,t+.7)}return this.unlock()}disable(){if(!this.disposed){if(this.state.enabled=!1,co(qt.storageKey,"0"),this.context&&this.master){const e=this.context.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.linearRampToValueAtTime(1e-4,e+.6)}this.stopAll(.55),this.state.playing=!1,this.state.currentTrack=null,this.emit()}}toggle(){return this.state.enabled?(this.disable(),!1):this.enable()}setVolume(e){const t=ho(e);if(this.state.volume=t,co(qt.volumeStorageKey,String(t)),this.context&&this.master&&this.state.enabled&&!this.state.hidden){const n=this.context.currentTime;this.master.gain.cancelScheduledValues(n),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),n),this.master.gain.linearRampToValueAtTime(this.targetVolume,n+.2)}this.emit()}setHidden(e){if(this.state.hidden=!!e,!this.context||!this.master){this.emit();return}const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),t);const n=e?this.targetVolume*.06:this.targetVolume;this.master.gain.linearRampToValueAtTime(Math.max(1e-4,n),t+(e?.8:.5)),!e&&this.state.enabled&&(this.context.resume().catch(()=>{}),this.state.playing||this.playDesired({fade:.8}).catch(s=>this.fail(s))),this.emit()}stopAll(e=.4){for(const t of[...this.active.keys()])this._fadeOut(t,e);this.state.playing=!1,this.emit()}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.timers)clearTimeout(e);this.timers.clear();for(const e of this.active.values()){try{e.source.stop()}catch{}try{e.source.disconnect()}catch{}try{e.gain.disconnect()}catch{}}this.active.clear(),this.buffers.clear(),this.bufferPromises.clear();try{this.capture?.disconnect()}catch{}try{this.sfxBus?.disconnect()}catch{}try{this.master?.disconnect()}catch{}this.context?.close?.().catch(()=>{}),this.context=null,this.master=null,this.sfxBus=null,this.capture=null,this.state.playing=!1,this.state.loading=!1,this.state.enabled=!1,this.state.scene="disposed",this.onState?.(this.state),this.onState=null}}debugState(){return{...this.state,contextState:this.contextState,tracks:Object.fromEntries(Object.entries(qt.tracks).map(([e,t])=>[e,{title:t.title,src:t.src,volume:t.volume,loop:t.loop,duration:this.buffers.get(e)?.duration??null}])),active:[...this.active.keys()],currentTime:this.context?.currentTime??0}}}const BM="拖动旋转 · 点亮树顶的星";function zM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))}catch{return!1}}function kM(i){try{const e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)}catch{return!1}}class GM{constructor(){if(this.stage=document.getElementById("stage"),this.canvas=document.getElementById("scene"),this.params=new URLSearchParams(window.location.search),this.forcedQuality=this.params.get("quality"),this.forceFallback=this.params.get("fallback")==="1",this.treeScheme=this.params.get("tree")==="card"?"card":this.params.get("tree")==="needle"?"needle":this.params.get("tree")==="v4"?"v4":"v5",this.haloMode=this.params.get("ring")==="1",this.errors=[],this.health=new Mx,this.fallbackMode=!1,this.photoLoaded=0,this.ready=!1,this.focusIndex=-1,this.timeScale=1,this.elapsed=0,this.realElapsed=0,this.fps=60,this.idleTime=0,this.resizePending=!0,this.hoverDirty=!1,this.pointerInside=!1,this.lastPointer={x:0,y:0},this.destroyed=!1,this.contextLost=!1,this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raycaster=new rp,this.ndc=new le,this.tmpVec=new w,this.tmpVecB=new w,this.abort=new AbortController,this.onWindowError=e=>{const t=String(e.message||e.error||"unknown error");this.errors.push(t),this.health.record("window-error",{message:t.slice(0,400)})},!zM()||this.forceFallback){this.startFallback().catch(e=>{console.error("[evergreen] static fallback failed",e),this.errors.push(String(e?.message||e)),this.ui?.showFallback?.(),this.ui?.finishLoading?.()});return}try{this.init().catch(e=>{console.error("[evergreen] init failed",e),this.errors.push(String(e?.message||e)),this.showFallback(e)})}catch(e){console.error("[evergreen] init failed",e),this.errors.push(String(e?.message||e)),this.showFallback(e)}}get mode(){return this.fallbackMode?"fallback":this.ready?this.focusIndex>=0?"focus":this.egg&&this.egg.act!=="sealed"?"egg":"idle":this.bootMode||"boot"}get act(){return this.egg?.act??"boot"}async startFallback(e){if(this.fallbackMode){e&&console.error("[evergreen]",e);return}this.fallbackMode=!0,this.bootMode="fallback",this.stopLoop();try{this.music?.dispose?.()}catch{}this.music=null,this.health.record("static-fallback",{error:String(e?.message||e||"WebGL unavailable")}),e&&console.warn("[evergreen]",e),this.ui=new Ch,this.ui.setLoading(.12),this.ui.setLoadingDetail("正在准备一张可以打开的圣诞贺卡"),this.viewer=new Ph({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new Lh({onClose:()=>this.closeLetter()}),this.music=new Nh({enabled:!!it.options.sound,volume:it.options.musicVolume??1,onState:t=>this.ui.setSoundState(t)}),this.chimes=new Ih({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state);try{this.photos=await gh({deferAspect:!0,onProgress:t=>this.ui.setLoading(.18+t*.68)})}catch(t){this.errors.push(`fallback photos: ${t}`),this.photos=Du()}this.egg={act:"open",open:!0,busy:!1,update(){},trigger(){return!1},close(){return!1}},this.ui.showStaticCard({onStar:()=>this.staticMagic(),onPhoto:t=>this.showStaticPhoto(t),onOpenLetter:()=>this.openLetter(),onToggleSound:()=>this.toggleSound()}),this.ui.setSoundState(this.music.state),this.ui.setLoading(1),this.ui.setLoadingDetail(""),this.ui.finishLoading(),this.ready=!0,this.music.tryAutoplay().catch(()=>{}),this.exposeApi()}staticMagic(){this.ui?.playStaticMagic?.(),this.chimes?.star?.(),this.music?.setScene("open",{fade:2.2})}showStaticPhoto(e){this.photos?.length&&(this.focusIndex=Math.max(0,Math.min(this.photos.length-1,Number(e)||0)),this.viewer?.show(this.focusIndex,this.photos),this.chimes?.photo?.(),this.stage?.classList.add("is-focus"))}showFallback(e){if(this.fallbackMode){this.ui?.toast?.("贺卡模式已经打开",1800);return}this.startFallback(e)}async init(){this.bootPhases={};const e=r=>{this.bootPhases[r]=Math.round(performance.now())};this._mark=e,e("start"),this.ui=new Ch,this.boot=new _x({ui:this.ui,health:this.health,marks:e}),this.boot.set(.04,"正在准备第一束灯光"),this.mobile=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.adaptive=this.params.get("adaptive")!=="0",this.dprCap=this.mobile?it.performance.maxPixelRatioMobile:it.performance.maxPixelRatioDesktop,this.initialLevel=Iu({mobile:this.mobile,forced:this.forcedQuality}),this.viewer=new Ph({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new Lh({onClose:()=>this.closeLetter()}),this.music=new Nh({enabled:!!it.options.sound,volume:it.options.musicVolume??1,onState:r=>this.ui.setSoundState(r)}),this.chimes=new Ih({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state),this.photos=await gh({deferAspect:!0,onProgress:r=>this.boot.set(.05+r*.09,"正在整理回忆的照片")}),this.boot.set(.14,"正在搭建冬夜"),this.renderer=new jv({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=xt,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(new xe(it.theme.ink),1);const t=Math.max(1,this.stage.clientWidth),n=Math.max(1,this.stage.clientHeight);this.renderer.setSize(t,n,!1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(r,a,o,l)=>{const c=r.getProgramInfoLog(a)||"",h=r.getShaderInfoLog(o)||"",u=r.getShaderInfoLog(l)||"";this.health.record("shader-error",{program:String(c).slice(0,500),vertex:String(h).slice(0,500),fragment:String(u).slice(0,500)}),this.errors.push(`shader: ${String(c||h||u).slice(0,240)}`)},this.assets=new xx({renderer:this.renderer,health:this.health,retries:1,timeout:this.mobile?9e3:7e3}),e("renderer"),this.scene=new eu,this.scene.fog=new Tl("#0a2024",.021),this.scene.background=new xe(it.theme.ink),this.camera=new yn(38,t/n,.1,140),this.cameraRig=new ix(this.camera),this.cameraRig.setAspect(t/n),this.cameraRig.autoRotate=!!it.options.autoRotate,this.cameraRig.autoSpeed=it.options.idleSpeed??.035,e("preWorld"),this.post=new px(this.renderer,this.scene,this.camera,{mobile:this.mobile,grain:this.params.get("grain")}),this.setupLights(),this.setupWorld(),e("world"),this.quality=new gx({renderer:this.renderer,post:this.post,forced:this.forcedQuality,onLevelChange:r=>{this.post.setQuality(r),this.applySnowDensity(r),this.applyNeedleDensity(r),this.resizePending=!0}}),this.mobile=this.quality.mobile,this.quality.apply(),this.ui.bind({onClosePhoto:()=>this.closeFocus(),onCloseEgg:()=>this.exitEgg(),onToggleSound:()=>this.toggleSound(),onVolume:r=>this.music.setVolume(r),onStarKey:()=>this.illuminate(),onOpenLetter:()=>this.openLetter()}),this.ui.setSoundState(this.music.state),this.ui.setStarKeyVisible(!1),e("quality"),this.egg=yM({star:this.star,ribbon:this.ribbon,tree:this.tree,decor:this.decor,magic:this.magic,cameraRig:this.cameraRig,ui:this.ui,chime:this.chimes,audio:this.music,reducedMotion:this.reduceMotion}),this.input=new sx(this.canvas,{onDrag:(r,a)=>{this.focusIndex<0&&this.cameraRig.drag(r,a)},onZoom:r=>{this.focusIndex<0&&this.cameraRig.zoomBy(r)},onTap:(r,a)=>this.handleTap(r,a),onPointerMove:(r,a,o,l,c)=>this.handlePointerMove(r,a,o,l,c),onPointerLeave:()=>this.handlePointerLeave(),onPointerUp:()=>{this.hoverDirty=!0}}),this.bindWindowEvents(),this.resize(),this.applySnowDensity(this.quality.level),this.applyNeedleDensity(this.quality.level),this.ui.buildA11y(this.photos,r=>this.focusPhoto(r)),this.cameraRig.update(.016,0);const s=this.compileBootShaders();this.clock=null,this.lastFrame=performance.now(),this.startLoop(),e("loop"),this.boot.set(.3,"正在准备灯光与树影"),this.finishBoot(s),e("finishBoot"),this.exposeApi()}setupLights(){this.hemi=new jf("#7fa8ad","#040d11",.78),this.scene.add(this.hemi),this.keyLight=new no("#c4d9de",1.35),this.keyLight.position.set(-5.5,10,7),this.scene.add(this.keyLight),this.treeGlow=new Cn("#ffb26e",7.2,13,2),this.treeGlow.position.set(0,3.9,4.8),this.scene.add(this.treeGlow),this.treeTopGlow=new Cn("#ffc07a",4.6,8,2),this.treeTopGlow.position.set(-.4,6.5,4.2),this.scene.add(this.treeTopGlow),this.fillLight=new Cn("#ffd0a3",2.8,13,2),this.fillLight.position.set(3.6,2.2,6.2),this.scene.add(this.fillLight),this.rimLight=new Cn("#70c9c3",5.6,16,2),this.rimLight.position.set(-5.5,4.2,-6),this.scene.add(this.rimLight),this.baseGlow=new Cn("#ffc185",5.8,8.5,2),this.baseGlow.position.set(.9,1.15,3.8),this.scene.add(this.baseGlow),this.leftFill=new Cn("#b9dcd6",2.5,14,2),this.leftFill.position.set(-5.6,5.2,5.4),this.scene.add(this.leftFill),this.moonLight=new no("#8fc6d2",.8),this.moonLight.position.set(-12,16,-18),this.scene.add(this.moonLight),this.snowRake=new no("#a9cdd5",.68),this.snowRake.position.set(-14,4,7),this.scene.add(this.snowRake)}setupWorld(){const e=this.initialLevel,t=e===3?.82:e===2?.92:1,n=this.mobile?54e3:9e4,s=Number(this.params.get("photos"));if(this.params.get("stress")==="1"&&s>this.photos.length&&s<=48){const l=this.photos.slice();this.photos=Array.from({length:s},(c,h)=>{const u=l[h%l.length];return{...u,id:`${u.id}-stress-${h+1}`,index:h,title:`${u.title} · ${String(h+1).padStart(2,"0")}`}})}this.tree=P_({scheme:this.treeScheme,density:t,needleCount:n,seed:20261225,assets:this.assets}),this.scene.add(this.tree.group),this.decor=B_(this.tree),this.scene.add(this.decor.group),this.star=W_({touch:this.mobile}),this.scene.add(this.star.group);const r=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight);this.ribbon=J_(this.photos,{preset:rl(r,a),anisotropy:this.renderer.capabilities.getMaxAnisotropy(),onPhotoReady:()=>{this.photoLoaded+=1},onPhotoError:l=>{this.errors.push(`photo ${l+1} failed to decode`),this.health.record("photo-error",{index:l,source:"ribbon-thumb"})}}),this.scene.add(this.ribbon.group);const o=e===3?.55:e===2?.8:1;this.snow=eM(o),this.scene.add(this.snow.group),this.reduceMotion&&(this.cameraRig.autoRotate=!1,this.snow.setRate(.3)),this.sky=iM(),this.scene.add(this.sky.mesh),this.scene.add(this.sky.dots),this.ground=hM(),this.scene.add(this.ground.group),this.winter=gM({sampleHeight:this.ground.sampleHeight}),this.winter.setViewport(r,a),this.scene.add(this.winter.group),this.environmentV5=SM({sampleHeight:this.ground.sampleHeight}),this.scene.add(this.environmentV5.group),this.magic=DM({topY:_t.baseY+_t.height+.52,baseY:.55,height:_t.height,quality:this.initialLevel,touch:this.mobile}),this.magic.group.visible=!1,this.scene.add(this.magic.group),this.softwareRenderer=kM(this.renderer),this.environment=this.softwareRenderer?yx():Sx(this.renderer),this.decor.setEnvironment(this.environment.texture),this.ribbon.setEnvironment(this.environment.texture),this.star.material.envMap=this.environment.texture,this.star.material.needsUpdate=!0,this.haloMode&&this.ribbon.setHaloMode(!0)}applySnowDensity(e){this.snow&&this.snow.setDensity(e===3?.55:e===2?.8:1)}applyNeedleDensity(e){if(this.tree){if(this.tree.scheme==="v5"){this.tree.setNeedleRatio(e===3?.72:e===2?.88:1);return}if(this.tree.scheme==="v4"){this.tree.setNeedleRatio(e===3?.82:e===2?.92:1);return}this.tree.scheme==="needle"&&this.tree.setNeedleRatio(e===3?.48:e===2?.74:1)}}bindWindowEvents(){const e=this.abort.signal;this.onResize=()=>{this.resizePending=!0},window.addEventListener("resize",this.onResize,{signal:e}),window.visualViewport?.addEventListener("resize",this.onResize,{signal:e}),window.addEventListener("keydown",n=>{if(this.letter?.open){n.key==="Escape"&&this.closeLetter();return}if(this.viewer?.open){n.key==="Escape"?this.closeFocus():n.key==="ArrowLeft"?this.stepFocus(-1):n.key==="ArrowRight"&&this.stepFocus(1);return}n.key==="Escape"&&(this.focusIndex>=0?this.closeFocus():this.egg&&this.egg.act!=="sealed"&&this.exitEgg())},{signal:e});const t=()=>{this.music?.state.enabled&&!this.music.state.playing&&this.music.unlock().catch(()=>{})};window.addEventListener("pointerdown",t,{signal:e,once:!0}),window.addEventListener("keydown",t,{signal:e,once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.stopLoop(),this.music?.setHidden(!0)):this.contextLost||(this.lastFrame=performance.now(),this.startLoop(),this.music?.setHidden(!1))},{signal:e}),this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.health.record("context-lost",{}),this.stopLoop(),this.ui?.showRecovering?.(),this.ui.toast("画面暂时中断，正在等待图形上下文恢复…",4e3),this.errors.push("webgl context lost"),clearTimeout(this.recoveryTimer),this.recoveryTimer=setTimeout(()=>{this.contextLost&&!this.fallbackMode&&this.startFallback(new Error("WebGL context did not recover")).catch(()=>{})},3200)},{signal:e}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,clearTimeout(this.recoveryTimer),this.lastFrame=performance.now(),this.health.record("context-restored",{}),this.ui?.hideRecovering?.();const n=this.tree?.getTextureSnapshot?.()??[];for(const r of n)if(r.map&&this.renderer?.initTexture)try{this.renderer.initTexture(r.map)}catch{}(this.renderer.compileAsync?this.renderer.compileAsync(this.scene,this.camera).catch(()=>null):Promise.resolve(null)).finally(()=>{this.health.record("context-restore-render",{textures:n.length,treeReady:this.tree?.ready?"promise":"unknown"}),this.startLoop(),this.ui.toast("画面已恢复")})},{signal:e}),window.addEventListener("error",this.onWindowError,{signal:e}),window.addEventListener("unhandledrejection",n=>{this.errors.push(`promise: ${n.reason}`),this.health.record("unhandled-rejection",{reason:String(n.reason).slice(0,400)})},{signal:e})}resize(){if(!this.renderer)return;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);if(this.lastWidth=e,this.lastHeight=t,this.renderer.setPixelRatio(this.quality?this.quality.dpr:Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cameraRig.setAspect(e/t),this.post.setSize(e,t),this.ribbon){this.ribbon.setViewport(e,t);const n=rl(e,t);this.ribbon.state.preset!==n&&this.ribbon.relayout(n)}this.winter?.setViewport(e,t),Gn.pixelRatio.value=this.renderer.getPixelRatio(),this.resizePending=!1}needsResize(){if(!this.renderer)return!1;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);return this.resizePending||e!==this.lastWidth||t!==this.lastHeight}startLoop(){if(this.rafId||this.destroyed)return;this.lastFrame=performance.now();const e=()=>{if(this.destroyed)return;this.rafId=requestAnimationFrame(e);const t=performance.now(),n=Math.min((t-this.lastFrame)/1e3,.05);this.lastFrame=t,this.realElapsed+=n;const s=n*this.timeScale;this.elapsed+=s,Gn.time.value=this.elapsed,this.fps=this.fps*.9+1/Math.max(n,.001)*.1,this.renderTick(s,n)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0}viewScale(){const e=jn.degToRad(this.camera.fov);return this.renderer.domElement.height/(2*Math.tan(e/2))}renderTick(e,t){this.needsResize()&&this.resize(),this.stepWorld(e),this.hoverDirty&&this.focusIndex<0&&this.updateHover(),this.renderer.info.reset(),this.post.render(t),this.captureInfo(),this.ready&&this.adaptive&&!this.egg.busy&&this.timeScale>0&&this.quality.tick(t)}stepWorld(e){this.cameraRig.update(e,this.elapsed);const t=this.viewScale();if(this.egg.update(e,this.elapsed,t),this.camera.userData.viewScale=t,this.star.update(this.camera,this.elapsed,e),this.decor.update(this.camera,this.renderer.domElement.height,this.egg.open?.7:0),this.ribbon.update(e,this.elapsed,this.camera),this.snow.update(e,this.camera,this.renderer.domElement.height,1),this.winter.update(e,this.elapsed),this.environmentV5.update(this.elapsed,this.camera),this.focusIndex>=0&&this.ribbon?.group.visible){const n=this.photoScreenRect(this.focusIndex);n?this.post.setFocus(!0,n.cx,n.cy,n.hx,n.hy):this.post.setFocus(!1)}else this.post.setFocus(!1);this.post.updateFocus(e),document.body.dataset.act!==this.egg.act&&(document.body.dataset.act=this.egg.act)}advance(e){this.needsResize()&&this.resize();const t=Ye(Number(e)||0,0,16),n=1/60;let s=0;for(;s<t;){const r=Math.min(n,t-s);this.elapsed+=r,Gn.time.value=this.elapsed,this.realElapsed+=r,this.stepWorld(r),s+=r}this.renderer.info.reset(),this.post.render(n),this.captureInfo()}captureInfo(){const e=this.renderer.info;this.lastInfo={drawCalls:e.render.calls,triangles:e.render.triangles,points:e.render.points,lines:e.render.lines,programs:e.programs?.length??0,geometries:e.memory.geometries,textures:e.memory.textures}}handlePointerMove(e,t,n,s,r){this.pointerInside=!0,this.hoverDirty=!0,this.lastPointer.x=n,this.lastPointer.y=s,r==="mouse"&&this.cameraRig.setPointer(e,t)}handlePointerLeave(){this.pointerInside=!1,this.hoverDirty=!1,this.cameraRig.setPointer(0,0),this.ribbon.setHover(-1),this.star.setHovered(!1),this.canvas.classList.remove("is-pointing")}updateHover(){if(this.hoverDirty=!1,!this.pointerInside)return;const e=this.pick(this.lastPointer.x,this.lastPointer.y);this.star.setHovered(e?.type==="star"),e?.type==="photo"?(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(e.index)):(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(-1)),e||this.canvas.classList.remove("is-pointing")}pick(e,t){if(!this.ribbon||!this.star)return null;const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.scene.updateMatrixWorld(!0);const s=[...this.ribbon.items.filter(a=>a.reveal>.72).map(a=>a.hit),this.star.hit],r=this.raycaster.intersectObjects(s,!1);for(const a of r){const o=a.object;let l=o,c=!0;for(;l;){if(l.visible===!1){c=!1;break}l=l.parent}if(c){if(o===this.star.hit)return{type:"star"};if(typeof o.userData.index=="number")return{type:"photo",index:o.userData.index}}}return null}handleTap(e,t){if(!this.ready)return;const n=this.pick(e,t);if(n?.type==="star"){this.toggleStar();return}if(n?.type==="photo"){this.focusPhoto(n.index);return}this.focusIndex>=0&&this.closeFocus()}toggleStar(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}(this.egg.act==="open"||this.egg.act==="revealing")&&this.exitEgg()}}illuminate(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}this.egg.act==="sealed"&&(this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0)}}focusPhoto(e){if(!this.ready)return;if(this.fallbackMode){this.showStaticPhoto(e);return}const t=this.ribbon?.items[e];if(!t||t.reveal<.72||!t.loaded)return;if(this.focusIndex>=0){this.focusIndex=e,this.viewer.show(e,this.photos),this.chimes.photo();return}const n=this.cameraRig.target.clone().sub(this.camera.position).normalize(),s=this.camera.position.clone().addScaledVector(n,.82);this.cameraRig.setOverride(s,this.cameraRig.target.clone()),this.focusIndex=e,this.ribbon.setFocus(e),this.ribbon.group.visible=!1,this.tree&&(this.tree.group.visible=!1),this.decor&&(this.decor.group.visible=!1),this.star&&(this.star.group.visible=!1),this.magic&&(this.magic.group.visible=!1),this.ui.setFocusModeUI(!0),this.stage.classList.add("is-focus"),this.viewer.show(e,this.photos),this.chimes.photo(),this.canvas.classList.remove("is-pointing"),this.ribbon.setHover(-1),this.post.setFocus(!1)}stepFocus(e){this.focusIndex<0||!this.viewer?.open||(e>0?this.viewer.next():this.viewer.prev(),this.focusIndex=this.viewer.currentIndex,this.chimes.photo())}closeFocus(){this.focusIndex<0&&!this.viewer?.open||(this.viewer?.close(),this.ribbon?.setFocus(-1),this.ribbon&&(this.ribbon.group.visible=!0),this.tree&&(this.tree.group.visible=!0),this.decor&&(this.decor.group.visible=!0),this.star&&(this.star.group.visible=!0),this.magic&&(this.magic.group.visible=!!(this.egg&&this.egg.act!=="sealed")),this.ui?.setFocusModeUI(!1),this.stage?.classList.remove("is-focus"),this.cameraRig?.clearOverride(),this.focusIndex=-1,this.idleTime=0,this.chimes?.click(),this.post?.setFocus(!1),!this.fallbackMode&&this.egg&&this.egg.act!=="sealed"&&(this.cameraRig.radiusGoal=Math.min(19.5,this.cameraRig.baseRadius*1.07),this.cameraRig.phiGoal=this.cameraRig.basePhi+.015))}openLetter(){this.letter?.enabled&&(!this.fallbackMode&&this.egg?.act==="sealed"||(this.letter.show(),this.chimes?.click()))}closeLetter(){this.letter?.close(),this.chimes.click()}getPhotoPose(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.photos[e],s=new w;t.group.getWorldDirection(s),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize();const r=t.group.getWorldPosition(new w),a=this.camera.position.clone().sub(r);return s.dot(a)<0&&s.negate(),{index:e,position:r,normal:s,title:n?.title||it.defaultPhotoTitle,date:n?.date||"",note:n?.note||"",width:t.width,height:t.height}}exitEgg(){!this.egg||this.egg.act==="sealed"||(this.focusIndex>=0&&this.closeFocus(),this.egg.close(),this.idleTime=0,this.ribbon?.setHaloMode(!1))}async toggleSound(){if(this.music.state.playing){this.music.disable(),this.chimes.setEnabled(!1),this.ui.toast("声音已关闭",1600);return}this.chimes.setEnabled(!0),await this.music.enable()?(this.chimes.click(),this.ui.toast("声音已开启",1600)):this.ui.toast("浏览器还在等待一次点击，再试一次即可",2400)}photoScreenPosition(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return this.tmpVec.setFromMatrixPosition(t.group.matrixWorld),this.tmpVec.project(this.camera),{x:n.left+(this.tmpVec.x*.5+.5)*n.width,y:n.top+(-this.tmpVec.y*.5+.5)*n.height,visible:this.tmpVec.z<1&&t.group.visible&&t.group.scale.x>.1&&t.reveal>.72&&t.opacity>.2,reveal:t.reveal,opacity:t.opacity,width:t.width,height:t.height}}photoScreenRect(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();if(n.width<1||n.height<1)return null;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const s=t.width*.56,r=t.height*.6,a=[[-s,-r],[s,-r],[s,r],[-s,r]];let o=1/0,l=1/0,c=-1/0,h=-1/0;for(const[d,f]of a){this.tmpVec.set(d,f,.05).applyMatrix4(t.group.matrixWorld).project(this.camera);const m=this.tmpVec.x*.5+.5,v=-this.tmpVec.y*.5+.5;o=Math.min(o,m),c=Math.max(c,m),l=Math.min(l,v),h=Math.max(h,v)}const u=.025;return{cx:(o+c)*.5,cy:(l+h)*.5,hx:(c-o)*.5+u,hy:(h-l)*.5+u}}async finishBoot(e=Promise.resolve(null)){const t=this.tree?.ready||this.tree?.texturePromise||Promise.resolve(!0);await this.boot.wait(t,{timeout:this.mobile?6500:6e3,label:"正在展开树冠",weight:.34}),await this.boot.wait(e,{timeout:this.mobile?4200:6500,label:"正在点亮灯饰",weight:.22}),await this.boot.wait(this.waitForFirstFrame(),{timeout:3500,label:"正在调整最后一束光",weight:.12}),this.boot.finish("圣诞夜准备好了"),this.ready=!0,this.ui.finishLoading(),this.ui.setStarKeyVisible(!0),this.ui.setHint(it.star?.hint||BM),this.ui.setFocusModeUI(!1),this.scheduleMagicPrecompile(),this.music.tryAutoplay().catch(()=>{}),this.ui.setSoundState(this.music.state),this.reduceMotion?(this.cameraRig.radius=this.cameraRig.baseRadius,this.cameraRig.phi=this.cameraRig.basePhi,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi):(this.cameraRig.radius=this.cameraRig.baseRadius*1.16,this.cameraRig.phi=1.41,this.cameraRig.theta=this.cameraRig.theta+.28,this.cameraRig.thetaGoal=this.cameraRig.theta-.28,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi)}waitForFirstFrame(e=3500){return new Promise(t=>{const n=performance.now(),s=()=>{if((this.lastInfo?.drawCalls||0)>0&&(this.lastInfo?.triangles||0)>0){this.health.record("first-frame",{drawCalls:this.lastInfo.drawCalls,triangles:this.lastInfo.triangles,textures:this.lastInfo.textures}),t(!0);return}if(performance.now()-n>e){this.health.record("first-frame-timeout",{timeout:e}),t(!1);return}requestAnimationFrame(s)};s()})}async compileBootShaders(){if(!this.renderer?.compileAsync)return!0;const e=[["sky",this.sky?.mesh,this.sky?.dots],["ground",this.ground?.group],["tree",this.tree?.group],["star",this.star?.group],["decor",this.decor?.group],["winter",this.winter?.group],["forest",this.environmentV5?.group],["ribbon",this.ribbon?.group]];for(const[t,...n]of e){for(const s of n.filter(Boolean)){const r=performance.now();try{if(this.params.get("shaderfail")==="1"&&t==="tree")throw new Error("injected shader compile failure");await this.renderer.compileAsync(s,this.camera),this.health.record("shader-compiled",{group:t,ms:Math.round(performance.now()-r),programs:this.renderer.info.programs?.length??0})}catch(a){this.health.record("shader-compile-error",{group:t,error:String(a?.message||a)})}}await new Promise(s=>requestAnimationFrame(s))}return!0}scheduleMagicPrecompile(){if(!this.renderer?.compileAsync||!this.magic)return;const e=setTimeout(()=>{if(this.disposed||this.magic.active)return;this.magic.group.visible=!0;const t=performance.now();this.renderer.compileAsync(this.magic.group,this.camera).catch(()=>null).finally(()=>{this.magic?.active||(this.magic.group.visible=!1),this.health.record("magic-precompiled",{ms:Math.round(performance.now()-t),programs:this.renderer.info.programs?.length??0})})},1600);this.timers?.add?.(e),this.magicPrecompileTimer=e}waitForPhotos(e=15e3){return new Promise(t=>{const n=performance.now(),s=()=>{const r=this.photos.length?this.photoLoaded/this.photos.length:1;if(this.ui.setLoading(.3+r*.62),this.photoLoaded>=this.photos.length||performance.now()-n>e){t();return}setTimeout(s,80)};s()})}stats(){const e=this.lastInfo||{};return{ready:this.ready,mode:this.mode,act:this.act,camera:this.camera?this.camera.position.toArray().map(t=>Number(t.toFixed(2))):null,fps:Number(this.fps.toFixed(1)),drawCalls:e.drawCalls??0,triangles:e.triangles??0,points:e.points??0,lines:e.lines??0,geometries:e.geometries??0,textures:e.textures??0,programs:e.programs??0,dpr:this.renderer?.getPixelRatio()??0,size:[this.renderer?.domElement.width??0,this.renderer?.domElement.height??0],photos:this.photos?.length??0,loaded:this.photoLoaded,photoAspects:this.photos?.map(t=>Number(Number(t.aspect).toFixed(3)))??[],visiblePhotos:this.ribbon?.visibleCount??0,revealed:this.ribbon?.revealed??!1,needles:this.tree?.needleCount??0,treeScheme:this.tree?.scheme??"",halo:!!this.haloMode,quality:this.quality?.level??0,software:!!this.softwareRenderer,music:this.music?.state??null,musicContext:this.music?.contextState??"none",bootPhases:this.bootPhases||null,assets:this.assets?.snapshot?.()??null,health:this.health?.snapshot?.()??null,treeTextures:this.tree?.getTextureSnapshot?.()??null,loading:{progress:this.boot?.progress??null,detail:this.boot?.detail??"",visible:!this.ui?.el?.loading?.classList.contains("is-done")},errors:this.errors.slice(),heapMB:performance.memory&&performance.memory.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576):null}}exposeApi(){const e=this;window.__evergreen={app:e,get ready(){return e.ready},get mode(){return e.mode},get act(){return e.act},get focusIndex(){return e.focusIndex},stats:()=>e.stats(),focusPhoto:t=>e.focusPhoto(t),closeFocus:()=>e.closeFocus(),nextPhoto:()=>e.stepFocus(1),prevPhoto:()=>e.stepFocus(-1),toggleSound:()=>e.toggleSound(),setSound:async t=>t?e.music.enable():(e.music.disable(),!1),setVolume:t=>e.music.setVolume(t),musicState:()=>e.music?.debugState(),captureStream:()=>e.music?.captureStream??null,openLetter:()=>e.openLetter(),closeLetter:()=>e.closeLetter(),triggerStar:()=>e.toggleStar(),enterEgg:()=>e.illuminate(),exitEgg:()=>e.exitEgg(),photoScreenPosition:t=>e.photoScreenPosition(t),setQuality:t=>{e.quality&&(e.quality.level=Ye(Number(t)||1,1,3),e.quality.apply())},freeze:()=>{e.timeScale=0},unfreeze:()=>{e.timeScale=1},setTimeScale:t=>{e.timeScale=Number(t)||0},advance:t=>e.advance(t),hoverPhoto:t=>e.ribbon?.setHover(t),setHalo:t=>{e.haloMode=!!t,e.ribbon?.setHaloMode(e.haloMode)},resetCamera:()=>{e.cameraRig&&(e.cameraRig.clearOverride(),e.cameraRig.thetaGoal=.22,e.cameraRig.radiusGoal=e.cameraRig.baseRadius,e.cameraRig.phiGoal=e.cameraRig.basePhi)},setView:(t={})=>{const n=e.cameraRig;n&&(n.autoRotate=!1,n.clearOverride(),Number.isFinite(t.theta)&&(n.theta=n.thetaGoal=t.theta),Number.isFinite(t.radius)&&(n.radius=n.radiusGoal=t.radius),Number.isFinite(t.phi)&&(n.phi=n.phiGoal=t.phi),Number.isFinite(t.targetY)&&(n.target.y=t.targetY),Number.isFinite(t.targetX)&&(n.target.x=t.targetX),Number.isFinite(t.targetZ)&&(n.target.z=t.targetZ),Number.isFinite(t.fov)&&(n.fov=n.fovGoal=t.fov))},errors:e.errors}}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.abort.abort(),this.magicPrecompileTimer&&clearTimeout(this.magicPrecompileTimer),this.input?.destroy(),this.ribbon?.dispose(),this.tree?.dispose(),this.decor?.dispose(),this.star?.dispose(),this.magic?.dispose(),this.snow?.dispose(),this.sky?.dispose(),this.ground?.dispose(),this.winter?.dispose(),this.environmentV5?.dispose(),this.environment?.dispose(),this.post?.dispose(),this.viewer?.destroy(),this.letter?.destroy(),this.chimes?.dispose(),this.music?.dispose(),this.ui?.destroy(),this.renderer?.dispose(),this.renderer?.forceContextLoss?.())}}function Uh(){try{const i=new GM}catch(i){console.error("[evergreen] failed to start",i);const e=document.getElementById("fallback"),t=document.getElementById("loading");e&&(e.hidden=!1),t&&t.classList.add("is-done")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Uh,{once:!0}):Uh();
