(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const al="187",Yu=0,tc=1,$u=2,Zr=1,Zu=2,ks=3,Ui=0,Qt=1,vt=2,Ii=0,Si=1,At=2,nc=3,ic=4,Ku=5,os=100,Ju=101,Qu=102,ju=103,ed=104,td=200,nd=201,id=202,sd=203,zh=204,kh=205,rd=206,ad=207,od=208,ld=209,cd=210,hd=211,ud=212,dd=213,fd=214,uo=0,fo=1,po=2,qs=3,mo=4,go=5,vo=6,xo=7,Gh=0,pd=1,md=2,si=0,ol=1,ll=2,cl=3,pa=4,hl=5,ul=6,dl=7,Hh=300,ds=301,Ys=302,ba=303,wa=304,Ut=1e3,dn=1001,_o=1002,Jt=1003,gd=1004,ur=1005,$t=1006,Ea=1007,pn=1008,Mn=1009,Vh=1010,Wh=1011,$s=1012,fl=1013,Xn=1014,Ln=1015,mn=1016,pl=1017,ml=1018,fs=1020,Xh=35902,qh=35899,Yh=1021,$h=1022,Gn=1023,yi=1026,Mi=1027,gl=1028,vl=1029,Fi=1030,xl=1031,_l=1033,Kr=33776,Jr=33777,Qr=33778,jr=33779,Mo=35840,So=35841,yo=35842,bo=35843,wo=36196,Eo=37492,To=37496,Ao=37488,Ro=37489,na=37490,Co=37491,Po=37808,Lo=37809,Io=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,ia=36285,Zo=36286,vd=3200,Ko=0,xd=1,zn="",mt="srgb",sa="srgb-linear",ra="linear",St="srgb",Ta=7680,_d=519,Md=512,Sd=513,yd=514,Zh=515,bd=516,wd=517,Kh=518,Jh=519,Qh=35044,sc="300 es",In=2e3,Zs=2001;function Ed(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){const i=Ks("canvas");return i.style.display="block",i}const rc={};function aa(...i){const e="THREE."+i.shift();console.log(e,...i)}function jh(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function gt(...i){i=jh(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function cs(...i){const e=i.join(" ");e in rc||(rc[e]=!0,Je(...i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Rd={[uo]:uo,[po]:vo,[mo]:mo,[qs]:go,[fo]:fo,[vo]:po,[xo]:xo,[go]:qs};class Bi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ac=1234567;const hs=Math.PI/180,Js=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Ml(i,e){return(i%e+e)%e}function Cd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Pd(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function Ld(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function Id(i,e=1){return e-Math.abs(Ml(i,e*2)-e)}function Dd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Nd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Ud(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Fd(i,e){return i+Math.random()*(e-i)}function Od(i){return i*(.5-Math.random())}function Bd(i){i!==void 0&&(ac=i);let e=ac+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zd(i){return i*hs}function kd(i){return i*Js}function Gd(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function eu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vd(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,c*u,c*d,o*l);break;case"YZY":i.set(c*d,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*d,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:Je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ma(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yl(i,e){if(e.constructor===Float32Array)return i;const t=ma(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const ni={DEG2RAD:hs,RAD2DEG:Js,generateUUID:ci,clamp:ct,euclideanModulo:Ml,mapLinear:Cd,inverseLerp:Pd,lerp:Vs,damp:Ld,pingpong:Id,smoothstep:Dd,smootherstep:Nd,randInt:Ud,randFloat:Fd,randFloatSpread:Od,seededRandom:Bd,degToRad:zd,radToDeg:kd,isPowerOfTwo:Gd,ceilPowerOfTwo:Hd,floorPowerOfTwo:eu,setQuaternionFromProperEuler:Vd,normalize:yl,denormalize:Sl},kl=class kl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kl.prototype.isVector2=!0;let ue=kl;class qn{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==m){let p=c*d+l*f+h*m+u*v;p<0&&(d=-d,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){const _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o}else{c=c*g+d*o,l=l*g+f*o,h=h*g+m*o,u=u*g+v*o;const _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-o*f,e[t+2]=l*m+h*f+o*d-c*u,e[t+3]=h*m-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Gl=class Gl{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(oc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(oc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Aa.copy(this).projectOnVector(e),this.sub(Aa)}reflect(e){return this.sub(Aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Gl.prototype.isVector3=!0;let E=Gl;const Aa=new E,oc=new qn,Hl=class Hl{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],M=s[4],y=s[7],A=s[2],R=s[5],x=s[8];return r[0]=a*v+o*_+c*A,r[3]=a*p+o*M+c*R,r[6]=a*g+o*y+c*x,r[1]=l*v+h*_+u*A,r[4]=l*p+h*M+u*R,r[7]=l*g+h*y+u*x,r[2]=d*v+f*_+m*A,r[5]=d*p+f*M+m*R,r[8]=d*g+f*y+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=t*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(s*l-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*c-l*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ra.makeScale(e,t)),this}rotate(e){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ra.makeRotation(-e)),this}translate(e,t){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Hl.prototype.isMatrix3=!0;let et=Hl;const Ra=new et,lc=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cc=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){const i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mt},outputColorSpaceConfig:{drawingBufferColorSpace:mt}},[mt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:lc,fromXYZ:cc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mt}}}),i}const ft=Wd();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Hi;class Xd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hi===void 0&&(Hi=Ks("canvas")),Hi.width=e.width,Hi.height=e.height;const s=Hi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ks("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qd=0;class bl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ca(s[a].image)):r.push(Ca(s[a]))}else r=Ca(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ca(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}let Yd=0;const Pa=new E;class jt extends Bi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=dn,s=dn,r=$t,a=pn,o=Gn,c=Mn,l=jt.DEFAULT_ANISOTROPY,h=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=ci(),this.name="",this.source=new bl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pa).x}get height(){return this.source.getSize(Pa).y}get depth(){return this.source.getSize(Pa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ut:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ut:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Hh;jt.DEFAULT_ANISOTROPY=1;const Vl=class Vl{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],v=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(l+1)/2,y=(f+1)/2,A=(g+1)/2,R=(h+d)/4,x=(u+v)/4,b=(m+p)/4;return M>y&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=x/n):y>A?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vl.prototype.isVector4=!0;let Lt=Vl;class $d extends Bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new bl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class gn extends $d{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tu extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Zd extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fa=class fa{constructor(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p)}set(e,t,n,s,r,a,o,c,l,h,u,d,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fa().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d+v*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*c,f=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Jd)}lookAt(e,t,n){const s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),di.crossVectors(n,vn),di.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),di.crossVectors(n,vn)),di.normalize(),dr.crossVectors(vn,di),s[0]=di.x,s[4]=dr.x,s[8]=vn.x,s[1]=di.y,s[5]=dr.y,s[9]=vn.y,s[2]=di.z,s[6]=dr.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],A=n[15],R=s[0],x=s[4],b=s[8],F=s[12],L=s[1],D=s[5],B=s[9],$=s[13],N=s[2],U=s[6],G=s[10],C=s[14],I=s[3],P=s[7],V=s[11],X=s[15];return r[0]=a*R+o*L+c*N+l*I,r[4]=a*x+o*D+c*U+l*P,r[8]=a*b+o*B+c*G+l*V,r[12]=a*F+o*$+c*C+l*X,r[1]=h*R+u*L+d*N+f*I,r[5]=h*x+u*D+d*U+f*P,r[9]=h*b+u*B+d*G+f*V,r[13]=h*F+u*$+d*C+f*X,r[2]=m*R+v*L+p*N+g*I,r[6]=m*x+v*D+p*U+g*P,r[10]=m*b+v*B+p*G+g*V,r[14]=m*F+v*$+p*C+g*X,r[3]=_*R+M*L+y*N+A*I,r[7]=_*x+M*D+y*U+A*P,r[11]=_*b+M*B+y*G+A*V,r[15]=_*F+M*$+y*C+A*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],_=c*f-l*d,M=o*f-l*u,y=o*d-c*u,A=a*f-l*h,R=a*d-c*h,x=a*u-o*h;return t*(v*_-p*M+g*y)-n*(m*_-p*A+g*R)+s*(m*M-v*A+g*x)-r*(m*y-v*R+p*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=t*o-n*a,M=t*c-s*a,y=t*l-r*a,A=n*c-s*o,R=n*l-r*o,x=s*l-r*c,b=h*v-u*m,F=h*p-d*m,L=h*g-f*m,D=u*p-d*v,B=u*g-f*v,$=d*g-f*p,N=_*$-M*B+y*D+A*L-R*F+x*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/N;return e[0]=(o*$-c*B+l*D)*U,e[1]=(s*B-n*$-r*D)*U,e[2]=(v*x-p*R+g*A)*U,e[3]=(d*R-u*x-f*A)*U,e[4]=(c*L-a*$-l*F)*U,e[5]=(t*$-s*L+r*F)*U,e[6]=(p*y-m*x-g*M)*U,e[7]=(h*x-d*y+f*M)*U,e[8]=(a*B-o*L+l*b)*U,e[9]=(n*L-t*B-r*b)*U,e[10]=(m*R-v*y+g*_)*U,e[11]=(u*y-h*R-f*_)*U,e[12]=(o*F-a*D-c*b)*U,e[13]=(t*D-n*F+s*b)*U,e[14]=(v*M-m*A-p*_)*U,e[15]=(h*A-u*M+d*_)*U,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,v=a*h,p=a*u,g=o*u,_=c*l,M=c*h,y=c*u,A=n.x,R=n.y,x=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+y)*A,s[2]=(m-M)*A,s[3]=0,s[4]=(f-y)*R,s[5]=(1-(d+g))*R,s[6]=(p+_)*R,s[7]=0,s[8]=(m+M)*x,s[9]=(p-_)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Vi.set(s[0],s[1],s[2]).length();const o=Vi.set(s[4],s[5],s[6]).length(),c=Vi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);const l=1/a,h=1/o,u=1/c;return An.elements[0]*=l,An.elements[1]*=l,An.elements[2]*=l,An.elements[4]*=h,An.elements[5]*=h,An.elements[6]*=h,An.elements[8]*=u,An.elements[9]*=u,An.elements[10]*=u,t.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=In,c=!1){const l=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,v;if(c)m=r/(a-r),v=a*r/(a-r);else if(o===In)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Zs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,c=!1){const l=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let m,v;if(c)m=1/(a-r),v=a/(a-r);else if(o===In)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Zs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};fa.prototype.isMatrix4=!0;let at=fa;const Vi=new E,An=new at,Kd=new E(0,0,0),Jd=new E(1,1,1),di=new E,dr=new E,vn=new E,hc=new at,uc=new qn;class Yn{constructor(e=0,t=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uc.setFromEuler(this),this.setFromQuaternion(uc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qd=0;const dc=new E,Wi=new qn,Kn=new at,fr=new E,ws=new E,jd=new E,ef=new qn,fc=new E(1,0,0),pc=new E(0,1,0),mc=new E(0,0,1),gc={type:"added"},tf={type:"removed"},Xi={type:"childadded",child:null},La={type:"childremoved",child:null};class Tt extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new E,t=new Yn,n=new qn,s=new E(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new et}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(fc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(mc,e)}translateOnAxis(e,t){return dc.copy(e).applyQuaternion(this.quaternion),this.position.add(dc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(mc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(ws,fr,this.up):Kn.lookAt(fr,ws,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Kn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tf),La.child=e,this.dispatchEvent(La),La.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,jd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,ef,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new E(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Dt extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const nf={type:"move"};class Ia{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(l,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(nf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const nu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Da(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class _e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=Ml(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Da(a,r,e+1/3),this.g=Da(a,r,e),this.b=Da(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){const n=nu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ft.workingToColorSpace(sn.copy(this),e),Math.round(ct(sn.r*255,0,255))*65536+Math.round(ct(sn.g*255,0,255))*256+Math.round(ct(sn.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(sn.copy(this),t);const n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=mt){ft.workingToColorSpace(sn.copy(this),e);const t=sn.r,n=sn.g,s=sn.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(pr);const n=Vs(fi.h,pr.h,t),s=Vs(fi.s,pr.s,t),r=Vs(fi.l,pr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const sn=new _e;_e.NAMES=nu;class El{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new El(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class iu extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Rn=new E,Jn=new E,Na=new E,Qn=new E,qi=new E,Yi=new E,vc=new E,Ua=new E,Fa=new E,Oa=new E,Ba=new Lt,za=new Lt,ka=new Lt;class Sn{constructor(e=new E,t=new E,n=new E){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Rn.subVectors(e,t),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Rn.subVectors(s,t),Jn.subVectors(n,t),Na.subVectors(e,t);const a=Rn.dot(Rn),o=Rn.dot(Jn),c=Rn.dot(Na),l=Jn.dot(Jn),h=Jn.dot(Na),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ba.setScalar(0),za.setScalar(0),ka.setScalar(0),Ba.fromBufferAttribute(e,t),za.fromBufferAttribute(e,n),ka.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ba,r.x),a.addScaledVector(za,r.y),a.addScaledVector(ka,r.z),a}static isFrontFacing(e,t,n,s){return Rn.subVectors(n,t),Jn.subVectors(e,t),Rn.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Sn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Ua.subVectors(e,n);const c=qi.dot(Ua),l=Yi.dot(Ua);if(c<=0&&l<=0)return t.copy(n);Fa.subVectors(e,s);const h=qi.dot(Fa),u=Yi.dot(Fa);if(h>=0&&u<=h)return t.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(qi,a);Oa.subVectors(e,r);const f=qi.dot(Oa),m=Yi.dot(Oa);if(m>=0&&f<=m)return t.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Yi,o);const p=h*m-f*u;if(p<=0&&u-h>=0&&f-m>=0)return vc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(vc,o);const g=1/(p+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zi{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Cn):Cn.fromBufferAttribute(r,a),Cn.applyMatrix4(e.matrixWorld),this.expandByPoint(Cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(e.matrixWorld),this.union(mr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cn),Cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),gr.subVectors(this.max,Es),$i.subVectors(e.a,Es),Zi.subVectors(e.b,Es),Ki.subVectors(e.c,Es),pi.subVectors(Zi,$i),mi.subVectors(Ki,Zi),Ri.subVectors($i,Ki);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ri.z,Ri.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ri.z,0,-Ri.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ri.y,Ri.x,0];return!Ga(t,$i,Zi,Ki,gr)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,$i,Zi,Ki,gr))?!1:(vr.crossVectors(pi,mi),t=[vr.x,vr.y,vr.z],Ga(t,$i,Zi,Ki,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const jn=[new E,new E,new E,new E,new E,new E,new E,new E],Cn=new E,mr=new zi,$i=new E,Zi=new E,Ki=new E,pi=new E,mi=new E,Ri=new E,Es=new E,gr=new E,vr=new E,Ci=new E;function Ga(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);const o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=e.dot(Ci),l=t.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const Ot=new E,xr=new ue;let sf=0;class nt extends Bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Qh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?ma(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yl(e,this.array)}}class su extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class ru extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class $e extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const rf=new zi,Ts=new E,Ha=new E;class ki{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):rf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ts.subVectors(e,this.center);const t=Ts.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ts.copy(e.center).add(Ha)),this.expandByPoint(Ts.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let af=0;const yn=new at,Va=new Tt,Ji=new E,xn=new zi,As=new zi,Wt=new E;class pt extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ed(e)?ru:su)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return Va.lookAt(e),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $e(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Wt.addVectors(xn.min,As.min),xn.expandByPoint(Wt),Wt.addVectors(xn.max,As.max),xn.expandByPoint(Wt)):(xn.expandByPoint(As.min),xn.expandByPoint(As.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Wt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Wt.fromBufferAttribute(o,l),c&&(Ji.fromBufferAttribute(e,l),Wt.add(Ji)),s=Math.max(s,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new E,c[F]=new E;const h=new E,u=new E,d=new E,f=new ue,m=new ue,v=new ue,p=new E,g=new E;function _(F,L,D){l[F]=l[L]=l[D]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,L),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,F),m.fromBufferAttribute(r,L),v.fromBufferAttribute(r,D),u.sub(h),d.sub(h),m.sub(f),v.sub(f);const B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(d,-m.y).multiplyScalar(B),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),o[F].add(p),o[L].add(p),o[D].add(p),c[F].add(g),c[L].add(g),c[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let F=0,L=M.length;F<L;++F){const D=M[F],B=D.start,$=D.count;for(let N=B,U=B+$;N<U;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const y=new E,A=new E,R=new E,x=new E;function b(F){R.fromBufferAttribute(s,F),x.copy(R);const L=o[F];y.copy(L),y.sub(R.multiplyScalar(R.dot(L))).normalize(),A.crossVectors(x,L);const B=A.dot(c[F])<0?-1:1;a.setXYZW(F,y.x,y.y,y.z,B)}for(let F=0,L=n.count;F<L;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new E,r=new E,a=new E,o=new E,c=new E,l=new E,h=new E,u=new E;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)d[m++]=l[f++]}return new nt(d,h,u)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,n);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class of{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Qh,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function xc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ci()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const on=new E;class oa{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ma(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new oa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):yl(e,this.data.array)}}const Wa=new E,lf=new E,cf=new et;class xi{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Wa.subVectors(n,t).cross(lf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Wa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||cf.getNormalMatrix(e),s=this.coplanarPoint(Wa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hf=0;class bi extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=Si,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zh,this.blendDst=kh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ta,this.stencilZFail=Ta,this.stencilZPass=Ta,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Hn extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Qi;const Rs=new E,ji=new E,es=new E,ts=new ue,Cs=new ue,au=new at,_r=new E,Ps=new E,Mr=new E,_c=new ue,Xa=new ue,Mc=new ue;class ai extends Tt{constructor(e=new Hn){if(super(),this.isSprite=!0,this.type="Sprite",Qi===void 0){Qi=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new of(t,5);Qi.setIndex([0,1,2,0,2,3]),Qi.setAttribute("position",new oa(n,3,0,!1)),Qi.setAttribute("uv",new oa(n,2,3,!1))}this.geometry=Qi,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ji.setFromMatrixScale(this.matrixWorld),au.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),es.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ji.multiplyScalar(-es.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Sr(_r.set(-.5,-.5,0),es,a,ji,s,r),Sr(Ps.set(.5,-.5,0),es,a,ji,s,r),Sr(Mr.set(.5,.5,0),es,a,ji,s,r),_c.set(0,0),Xa.set(1,0),Mc.set(1,1);let o=e.ray.intersectTriangle(_r,Ps,Mr,!1,Rs);if(o===null&&(Sr(Ps.set(-.5,.5,0),es,a,ji,s,r),Xa.set(0,1),o=e.ray.intersectTriangle(_r,Mr,Ps,!1,Rs),o===null))return;const c=e.ray.origin.distanceTo(Rs);c<e.near||c>e.far||t.push({distance:c,point:Rs.clone(),uv:Sn.getInterpolation(Rs,_r,Ps,Mr,_c,Xa,Mc,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Sr(i,e,t,n,s,r){ts.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Cs.x=r*ts.x-s*ts.y,Cs.y=s*ts.x+r*ts.y):Cs.copy(ts),i.copy(e),i.x+=Cs.x,i.y+=Cs.y,i.applyMatrix4(au)}const ei=new E,qa=new E,yr=new E,br=new E;class ga{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qa.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),br.copy(this.origin).sub(qa);const r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=br.dot(this.direction),c=-br.dot(yr),l=br.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(qa).addScaledVector(yr,d),f}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);const n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(c),A=Math.abs(l),R=Math.abs(h);let x,b,F,L,D,B,$,N,U,G,C,I;if(y>=A&&y>=R?(F=c,B=u,U=m,I=g,c>=0?(x=l,b=h,L=d,D=f,$=v,N=p,G=_,C=M):(x=h,b=l,L=f,D=d,$=p,N=v,G=M,C=_)):A>=R?(F=l,B=d,U=v,I=_,l>=0?(x=h,b=c,L=f,D=u,$=p,N=m,G=M,C=g):(x=c,b=h,L=u,D=f,$=m,N=p,G=g,C=M)):(F=h,B=f,U=p,I=M,h>=0?(x=c,b=l,L=u,D=d,$=m,N=v,G=g,C=_):(x=l,b=c,L=d,D=u,$=v,N=m,G=_,C=g)),F===0)return null;const P=x/F,V=b/F,X=1/F,K=L-P*B,oe=D-V*B,Y=$-P*U,de=N-V*U,he=G-P*I,xe=C-V*I,ge=he*de-xe*Y,ye=K*xe-oe*he,Oe=Y*oe-de*K;if(s){if(ge<0||ye<0||Oe<0)return null}else if((ge<0||ye<0||Oe<0)&&(ge>0||ye>0||Oe>0))return null;const Ae=ge+ye+Oe;if(Ae===0)return null;const Le=X*(ge*B+ye*U+Oe*I);return(Ae>0?Le<0:Le>0)?null:this.at(Le/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rn extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new at,Pi=new ga,wr=new ki,yc=new E,Er=new E,Tr=new E,Ar=new E,Ya=new E,Rr=new E,bc=new E,Cr=new E;class Xe extends Tt{constructor(e=new pt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ya.fromBufferAttribute(u,e),a?Rr.addScaledVector(Ya,h):Rr.addScaledVector(Ya.sub(t),h))}t.add(Rr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!(wr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(wr,yc)===null||Pi.origin.distanceToSquared(yc)>(e.far-e.near)**2))&&(Sc.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){const R=o.getX(y),x=o.getX(y+1),b=o.getX(y+2);s=Pr(this,g,e,n,l,h,u,R,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=Pr(this,a,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=a[p.materialIndex],_=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,A=M;y<A;y+=3){const R=y,x=y+1,b=y+2;s=Pr(this,g,e,n,l,h,u,R,x,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=p,M=p+1,y=p+2;s=Pr(this,a,e,n,l,h,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function uf(i,e,t,n,s,r,a,o){let c;if(e.side===Qt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ui,o),c===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Cr);return l<t.near||l>t.far?null:{distance:l,point:Cr.clone(),object:i}}function Pr(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Er),i.getVertexPosition(c,Tr),i.getVertexPosition(l,Ar);const h=uf(i,e,t,n,Er,Tr,Ar,bc);if(h){const u=new E;Sn.getBarycoord(bc,Er,Tr,Ar,u),s&&(h.uv=Sn.getInterpolatedAttribute(s,o,c,l,u,new ue)),r&&(h.uv1=Sn.getInterpolatedAttribute(r,o,c,l,u,new ue)),a&&(h.normal=Sn.getInterpolatedAttribute(a,o,c,l,u,new E),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new E,materialIndex:0};Sn.getNormal(Er,Tr,Ar,d.normal),h.face=d,h.barycoord=u}return h}class ou extends jt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Jt,h=Jt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ns=new at,wc=new at,Lr=[],Ec=new zi,df=new at,Ls=new Xe,Is=new ki;class Xt extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,df)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Ec.copy(e.boundingBox).applyMatrix4(ns),this.boundingBox.union(Ec)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ns),Is.copy(e.boundingSphere).applyMatrix4(ns),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ns),wc.multiplyMatrices(n,ns),Ls.matrixWorld=wc,Ls.raycast(e,Lr);for(let a=0,o=Lr.length;a<o;a++){const c=Lr[a];c.instanceId=r,c.object=this,t.push(c)}Lr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ou(new Float32Array(s*this.count),s,this.count,gl,Ln));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Li=new ki,ff=new ue(.5,.5),Ir=new E;class Qs{constructor(e=new xi,t=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,g-m,A-_).normalize(),s[1].setComponents(l+a,f+h,g+m,A+_).normalize(),s[2].setComponents(l+o,f+u,g+v,A+M).normalize(),s[3].setComponents(l-o,f-u,g-v,A-M).normalize(),n)s[4].setComponents(c,d,p,y).normalize(),s[5].setComponents(l-c,f-d,g-p,A-y).normalize();else if(s[4].setComponents(l-c,f-d,g-p,A-y).normalize(),t===In)s[5].setComponents(l+c,f+d,g+p,A+y).normalize();else if(t===Zs)s[5].setComponents(c,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(e){Li.center.set(0,0,0);const t=ff.distanceTo(e.center);return Li.radius=.7071067811865476+t,Li.applyMatrix4(e.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ir.x=s.normal.x>0?e.max.x:e.min.x,Ir.y=s.normal.y>0?e.max.y:e.min.y,Ir.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Tc=new at;class Tl{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Tl().copy(this)}}class Al extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const la=new E,ca=new E,Ac=new at,Ds=new ga,Dr=new ki,$a=new E,Rc=new E;class pf extends Tt{constructor(e=new pt,t=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)la.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);e.setAttribute("lineDistance",new $e(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,e.ray.intersectsSphere(Dr)===!1)return;Ac.copy(s).invert(),Ds.copy(e.ray).applyMatrix4(Ac);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){const g=h.getX(v),_=h.getX(v+1),M=Nr(this,e,Ds,c,g,_,v);M&&t.push(M)}if(this.isLineLoop){const v=h.getX(m-1),p=h.getX(f),g=Nr(this,e,Ds,c,v,p,m-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,p=m-1;v<p;v+=l){const g=Nr(this,e,Ds,c,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){const v=Nr(this,e,Ds,c,m-1,f,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Nr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(la.fromBufferAttribute(o,s),ca.fromBufferAttribute(o,r),t.distanceSqToSegment(la,ca,$a,Rc)>n)return;$a.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($a);if(!(l<e.near||l>e.far))return{distance:l,point:Rc.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Cc=new E,Pc=new E;class lu extends pf{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Cc.fromBufferAttribute(t,s),Pc.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Cc.distanceTo(Pc);e.setAttribute("lineDistance",new $e(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mf extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lc=new at,Jo=new ga,Ur=new ki,Fr=new E;class Dn extends Tt{constructor(e=new pt,t=new mf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),Ur.radius+=r,e.ray.intersectsSphere(Ur)===!1)return;Lc.copy(s).invert(),Jo.copy(e.ray).applyMatrix4(Lc);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const p=l.getX(m);Fr.fromBufferAttribute(u,p),Ic(Fr,p,c,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,v=f;m<v;m++)Fr.fromBufferAttribute(u,m),Ic(Fr,m,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ic(i,e,t,n,s,r,a){const o=Jo.distanceSqToPoint(i);if(o<t){const c=new E;Jo.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Rl extends jt{constructor(e=[],t=ds,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class zt extends jt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ps extends jt{constructor(e,t,n=Xn,s,r,a,o=Jt,c=Jt,l,h=yi,u=1){if(h!==yi&&h!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class cu extends ps{constructor(e,t=Xn,n=ds,s,r,a=Jt,o=Jt,c,l=yi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hu extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class wi extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function m(v,p,g,_,M,y,A,R,x,b,F){const L=y/x,D=A/b,B=y/2,$=A/2,N=R/2,U=x+1,G=b+1;let C=0,I=0;const P=new E;for(let V=0;V<G;V++){const X=V*D-$;for(let K=0;K<U;K++){const oe=K*L-B;P[v]=oe*_,P[p]=X*M,P[g]=N,l.push(P.x,P.y,P.z),P[v]=0,P[p]=0,P[g]=R>0?1:-1,h.push(P.x,P.y,P.z),u.push(K/x),u.push(1-V/b),C+=1}}for(let V=0;V<b;V++)for(let X=0;X<x;X++){const K=d+X+U*V,oe=d+X+U*(V+1),Y=d+(X+1)+U*(V+1),de=d+(X+1)+U*V;c.push(K,oe,de),c.push(oe,Y,de),I+=6}o.addGroup(f,I,F),f+=I,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class va extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],l=new E,h=new ue;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(o,3)),this.setAttribute("uv",new $e(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Yt extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const v=[],p=n/2;let g=0;_(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function _(){const y=new E,A=new E;let R=0;const x=(t-e)/n;for(let b=0;b<=r;b++){const F=[],L=b/r,D=L*(t-e)+e;for(let B=0;B<=s;B++){const $=B/s,N=$*c+o,U=Math.sin(N),G=Math.cos(N);A.x=D*U,A.y=-L*n+p,A.z=D*G,u.push(A.x,A.y,A.z),y.set(U,x,G).normalize(),d.push(y.x,y.y,y.z),f.push($,1-L),F.push(m++)}v.push(F)}for(let b=0;b<s;b++)for(let F=0;F<r;F++){const L=v[F][b],D=v[F+1][b],B=v[F+1][b+1],$=v[F][b+1];(e>0||F!==0)&&(h.push(L,D,$),R+=3),(t>0||F!==r-1)&&(h.push(D,B,$),R+=3)}l.addGroup(g,R,0),g+=R}function M(y){const A=m,R=new ue,x=new E;let b=0;const F=y===!0?e:t,L=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*L,0),d.push(0,L,0),f.push(.5,.5),m++;const D=m;for(let B=0;B<=s;B++){const N=B/s*c+o,U=Math.cos(N),G=Math.sin(N);x.x=F*G,x.y=p*L,x.z=F*U,u.push(x.x,x.y,x.z),d.push(0,L,0),R.x=U*.5+.5,R.y=G*.5*L+.5,f.push(R.x,R.y),m++}for(let B=0;B<s;B++){const $=A+B,N=D+B;y===!0?h.push(N,N+1,$):h.push(N+1,N,$),b+=3}l.addGroup(g,b,y===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ar extends Yt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ar(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Or=new E,Br=new E,Za=new E,zr=new Sn;class gf extends pt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(hs*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let m=0;m<c;m+=3){a?(l[0]=a.getX(m),l[1]=a.getX(m+1),l[2]=a.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);const{a:v,b:p,c:g}=zr;if(v.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),g.fromBufferAttribute(o,l[2]),zr.getNormal(Za),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let _=0;_<3;_++){const M=(_+1)%3,y=u[_],A=u[M],R=zr[h[_]],x=zr[h[M]],b=`${y}_${A}`,F=`${A}_${y}`,L=d.get(F);L?(Za.dot(L.normal)<=r&&(f.push(R.x,R.y,R.z),f.push(x.x,x.y,x.z)),d.set(F,null)):d.has(b)||d.set(b,{index0:l[_],index1:l[M],normal:Za.clone()})}}for(const m of d.values())if(m){const{index0:v,index1:p}=m;Or.fromBufferAttribute(o,v),Br.fromBufferAttribute(o,p),f.push(Or.x,Or.y,Or.z),f.push(Br.x,Br.y,Br.z)}this.setAttribute("position",new $e(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ue:new E);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new E,s=[],r=[],a=[],o=new E,c=new at;for(let f=0;f<=e;f++){const m=f/e;s[f]=this.getTangentAt(m,new E)}r[0]=new E,a[0]=new E;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Cl extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class vf extends Cl{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return i+e*r+t*a+n*o}}}const Dc=new E,Nc=new E,Ka=new Pl,Ja=new Pl,Qa=new Pl;class js extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new E){const n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),l=Nc);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Dc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Ka.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,v,p),Ja.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,v,p),Qa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Ja.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Qa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Ka.calc(c),Ja.calc(c),Qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new E().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(i,e,t,n,s){const r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function xf(i,e){const t=1-i;return t*t*e}function _f(i,e){return 2*(1-i)*i*e}function Mf(i,e){return i*i*e}function Ws(i,e,t,n){return xf(i,e)+_f(i,t)+Mf(i,n)}function Sf(i,e){const t=1-i;return t*t*t*e}function yf(i,e){const t=1-i;return 3*t*t*i*e}function bf(i,e){return 3*(1-i)*i*i*e}function wf(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return Sf(i,e)+yf(i,t)+bf(i,n)+wf(i,s)}class uu extends $n{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Ef extends $n{constructor(e=new E,t=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class du extends $n{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Tf extends $n{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fu extends $n{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xa extends $n{constructor(e=new E,t=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new E){const n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Uc(o,c.x,l.x,h.x,u.x),Uc(o,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new ue().fromArray(s))}return this}}var ha=Object.freeze({__proto__:null,ArcCurve:vf,CatmullRomCurve3:js,CubicBezierCurve:uu,CubicBezierCurve3:Ef,EllipseCurve:Cl,LineCurve:du,LineCurve3:Tf,QuadraticBezierCurve:fu,QuadraticBezierCurve3:xa,SplineCurve:pu});class Af extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ha[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new ha[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class ms extends Af{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new du(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new fu(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){const o=new uu(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new pu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){const l=new Cl(e,t,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Vn extends ms{constructor(e){super(e),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new ms().fromJSON(s))}return this}}function Rf(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=mu(i,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Df(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,u=c;for(let d=t;d<s;d+=t){const f=i[d],m=i[d+1];f<o&&(o=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return er(r,a,t,o,c,l,0),a}function mu(i,e,t,n,s){let r;if(s===Wf(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Fc(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Fc(a/n|0,i[a],i[a+1],r);return r&&gs(r,r.next)&&(nr(r),r=r.next),r}function Oi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(gs(t,t.next)||It(t.prev,t,t.next)===0)){if(nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function er(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bf(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?Pf(i,n,s,r):Cf(i)){e.push(c.i,i.i,l.i),nr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Lf(Oi(i),e),er(i,e,t,n,s,r,2)):a===2&&If(i,e,t,n,s,r):er(Oi(i),e,t,n,s,r,1);break}}}function Cf(i){const e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;const s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Gs(s,o,r,c,a,l,m.x,m.y)&&It(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Pf(i,e,t,n){const s=i.prev,r=i,a=i.next;if(It(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),m=Math.min(h,u,d),v=Math.max(o,c,l),p=Math.max(h,u,d),g=Qo(f,m,e,t,n),_=Qo(v,p,e,t,n);let M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Gs(o,h,c,u,l,d,M.x,M.y)&&It(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Gs(o,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&Gs(o,h,c,u,l,d,M.x,M.y)&&It(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&Gs(o,h,c,u,l,d,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Lf(i,e){let t=i;do{const n=t.prev,s=t.next.next;!gs(n,s)&&vu(n,t,t.next,s)&&tr(n,s)&&tr(s,n)&&(e.push(n.i,t.i,s.i),nr(t),nr(t.next),t=i=s),t=t.next}while(t!==i);return Oi(t)}function If(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gf(a,o)){let c=xu(a,o);a=Oi(a,a.next),c=Oi(c,c.next),er(a,e,t,n,s,r,0),er(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Df(i,e,t,n){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=mu(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(kf(l))}s.sort(Nf);for(let r=0;r<s.length;r++)t=Uf(s[r],t);return t}function Nf(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Uf(i,e){const t=Ff(i,e);if(!t)return e;const n=xu(t,i);return Oi(n,n.next),Oi(t,t.next)}function Ff(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,a;if(gs(i,t))return t;do{if(gs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&gu(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){const u=Math.abs(s-t.y)/(n-t.x);tr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Of(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Of(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function Bf(i,e,t,n){let s=i;do s.z===0&&(s.z=Qo(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zf(s)}function zf(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Qo(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kf(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gu(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Gs(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&gu(i,e,t,n,s,r,a,o)}function Gf(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hf(i,e)&&(tr(i,e)&&tr(e,i)&&Vf(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||gs(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gs(i,e){return i.x===e.x&&i.y===e.y}function vu(i,e,t,n){const s=Gr(It(i,e,t)),r=Gr(It(i,e,n)),a=Gr(It(t,n,i)),o=Gr(It(t,n,e));return!!(s!==r&&a!==o||s===0&&kr(i,t,e)||r===0&&kr(i,n,e)||a===0&&kr(t,i,n)||o===0&&kr(t,e,n))}function kr(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Gr(i){return i>0?1:i<0?-1:0}function Hf(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vu(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tr(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function Vf(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function xu(i,e){const t=jo(i.i,i.x,i.y),n=jo(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fc(i,e,t,n){const s=jo(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jo(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wf(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Xf{static triangulate(e,t,n=2){return Rf(e,t,n)}}class ii{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return ii.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];Oc(e),Bc(n,e);let a=e.length;t.forEach(Oc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Bc(n,t[c]);const o=Xf.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Oc(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bc(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class oi extends pt{constructor(e=new Vn([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new $e(s,3)),this.setAttribute("uv",new $e(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:qf;let M,y=!1,A,R,x,b;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;const se=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,se),R=new E,x=new E,b=new E}d||(p=0,f=0,m=0,v=0);const F=o.extractPoints(l);let L=F.shape;const D=F.holes;if(!ii.isClockWise(L)){L=L.reverse();for(let se=0,fe=D.length;se<fe;se++){const Z=D[se];ii.isClockWise(Z)&&(D[se]=Z.reverse())}}function $(se){const Z=10000000000000001e-36;let pe=se[0];for(let q=1;q<=se.length;q++){const ve=q%se.length,Ce=se[ve],Be=Ce.x-pe.x,De=Ce.y-pe.y,We=Be*Be+De*De,H=Math.max(Math.abs(Ce.x),Math.abs(Ce.y),Math.abs(pe.x),Math.abs(pe.y)),ke=Z*H*H;if(We<=ke){se.splice(ve,1),q--;continue}pe=Ce}}$(L),D.forEach($);const N=D.length,U=L;for(let se=0;se<N;se++){const fe=D[se];L=L.concat(fe)}function G(se,fe,Z){return fe||gt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(fe,Z)}const C=L.length;function I(se,fe,Z){let pe,q,ve;const Ce=se.x-fe.x,Be=se.y-fe.y,De=Z.x-se.x,We=Z.y-se.y,H=Ce*Ce+Be*Be,ke=Ce*We-Be*De;if(Math.abs(ke)>Number.EPSILON){const Ye=Math.sqrt(H),je=Math.sqrt(De*De+We*We),Me=fe.x-Be/Ye,ht=fe.y+Ce/Ye,Q=Z.x-We/je,k=Z.y+De/je,w=((Q-Me)*We-(k-ht)*De)/(Ce*We-Be*De);pe=Me+Ce*w-se.x,q=ht+Be*w-se.y;const S=pe*pe+q*q;if(S<=2)return new ue(pe,q);ve=Math.sqrt(S/2)}else{let Ye=!1;Ce>Number.EPSILON?De>Number.EPSILON&&(Ye=!0):Ce<-Number.EPSILON?De<-Number.EPSILON&&(Ye=!0):Math.sign(Be)===Math.sign(We)&&(Ye=!0),Ye?(pe=-Be,q=Ce,ve=Math.sqrt(H)):(pe=Ce,q=Be,ve=Math.sqrt(H/2))}return new ue(pe/ve,q/ve)}const P=[];for(let se=0,fe=U.length,Z=fe-1,pe=se+1;se<fe;se++,Z++,pe++)Z===fe&&(Z=0),pe===fe&&(pe=0),P[se]=I(U[se],U[Z],U[pe]);const V=[];let X,K=P.concat();for(let se=0,fe=N;se<fe;se++){const Z=D[se];X=[];for(let pe=0,q=Z.length,ve=q-1,Ce=pe+1;pe<q;pe++,ve++,Ce++)ve===q&&(ve=0),Ce===q&&(Ce=0),X[pe]=I(Z[pe],Z[ve],Z[Ce]);V.push(X),K=K.concat(X)}let oe;if(p===0)oe=ii.triangulateShape(U,D);else{const se=[],fe=[];for(let Z=0;Z<p;Z++){const pe=Z/p,q=f*Math.cos(pe*Math.PI/2),ve=m*Math.sin(pe*Math.PI/2)+v;for(let Ce=0,Be=U.length;Ce<Be;Ce++){const De=G(U[Ce],P[Ce],ve);ye(De.x,De.y,-q),pe===0&&se.push(De)}for(let Ce=0,Be=N;Ce<Be;Ce++){const De=D[Ce];X=V[Ce];const We=[];for(let H=0,ke=De.length;H<ke;H++){const Ye=G(De[H],X[H],ve);ye(Ye.x,Ye.y,-q),pe===0&&We.push(Ye)}pe===0&&fe.push(We)}}oe=ii.triangulateShape(se,fe)}const Y=oe.length,de=m+v;for(let se=0;se<C;se++){const fe=d?G(L[se],K[se],de):L[se];y?(x.copy(A.normals[0]).multiplyScalar(fe.x),R.copy(A.binormals[0]).multiplyScalar(fe.y),b.copy(M[0]).add(x).add(R),ye(b.x,b.y,b.z)):ye(fe.x,fe.y,0)}for(let se=1;se<=h;se++)for(let fe=0;fe<C;fe++){const Z=d?G(L[fe],K[fe],de):L[fe];y?(x.copy(A.normals[se]).multiplyScalar(Z.x),R.copy(A.binormals[se]).multiplyScalar(Z.y),b.copy(M[se]).add(x).add(R),ye(b.x,b.y,b.z)):ye(Z.x,Z.y,u/h*se)}for(let se=p-1;se>=0;se--){const fe=se/p,Z=f*Math.cos(fe*Math.PI/2),pe=m*Math.sin(fe*Math.PI/2)+v;for(let q=0,ve=U.length;q<ve;q++){const Ce=G(U[q],P[q],pe);ye(Ce.x,Ce.y,u+Z)}for(let q=0,ve=D.length;q<ve;q++){const Ce=D[q];X=V[q];for(let Be=0,De=Ce.length;Be<De;Be++){const We=G(Ce[Be],X[Be],pe);y?ye(We.x,We.y+M[h-1].y,M[h-1].x+Z):ye(We.x,We.y,u+Z)}}}he(),xe();function he(){const se=s.length/3;if(d){let fe=0,Z=C*fe;for(let pe=0;pe<Y;pe++){const q=oe[pe];Oe(q[2]+Z,q[1]+Z,q[0]+Z)}fe=h+p*2,Z=C*fe;for(let pe=0;pe<Y;pe++){const q=oe[pe];Oe(q[0]+Z,q[1]+Z,q[2]+Z)}}else{for(let fe=0;fe<Y;fe++){const Z=oe[fe];Oe(Z[2],Z[1],Z[0])}for(let fe=0;fe<Y;fe++){const Z=oe[fe];Oe(Z[0]+C*h,Z[1]+C*h,Z[2]+C*h)}}n.addGroup(se,s.length/3-se,0)}function xe(){const se=s.length/3;let fe=0;ge(U,fe),fe+=U.length;for(let Z=0,pe=D.length;Z<pe;Z++){const q=D[Z];ge(q,fe),fe+=q.length}n.addGroup(se,s.length/3-se,1)}function ge(se,fe){let Z=se.length;for(;--Z>=0;){const pe=Z;let q=Z-1;q<0&&(q=se.length-1);for(let ve=0,Ce=h+p*2;ve<Ce;ve++){const Be=C*ve,De=C*(ve+1),We=fe+pe+Be,H=fe+q+Be,ke=fe+q+De,Ye=fe+pe+De;Ae(We,H,ke,Ye)}}}function ye(se,fe,Z){c.push(se),c.push(fe),c.push(Z)}function Oe(se,fe,Z){Le(se),Le(fe),Le(Z);const pe=s.length/3,q=_.generateTopUV(n,s,pe-3,pe-2,pe-1);Re(q[0]),Re(q[1]),Re(q[2])}function Ae(se,fe,Z,pe){Le(se),Le(fe),Le(pe),Le(fe),Le(Z),Le(pe);const q=s.length/3,ve=_.generateSideWallUV(n,s,q-6,q-3,q-2,q-1);Re(ve[0]),Re(ve[1]),Re(ve[3]),Re(ve[1]),Re(ve[2]),Re(ve[3])}function Le(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function Re(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yf(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];n.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ha[s.type]().fromJSON(s)),new oi(n,e.options)}}const qf={generateTopUV:function(i,e,t,n,s){const r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new ue(r,a),new ue(o,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ue(a,1-c),new ue(l,1-u),new ue(d,1-m),new ue(v,1-g)]:[new ue(o,1-c),new ue(h,1-u),new ue(f,1-m),new ue(p,1-g)]}};function Yf(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gi extends pt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);const r=[],a=[],o=[],c=[],l=[],h=1/t,u=new E,d=new ue,f=new E,m=new E,v=new E;let p=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),c.push(v.x,v.y,v.z);break;default:p=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=g*1,f.y=-p,f.z=g*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(m)}for(let _=0;_<=t;_++){const M=n+_*h*s,y=Math.sin(M),A=Math.cos(M);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*y,u.y=e[R].y,u.z=e[R].x*A,a.push(u.x,u.y,u.z),d.x=_/t,d.y=R/(e.length-1),o.push(d.x,d.y);const x=c[3*R+0]*y,b=c[3*R+1],F=c[3*R+0]*A;l.push(x,b,F)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){const y=M+_*e.length,A=y,R=y+e.length,x=y+e.length+1,b=y+1;r.push(A,R,b),r.push(x,b,R)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("uv",new $e(o,2)),this.setAttribute("normal",new $e(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.points,e.segments,e.phiStart,e.phiLength)}}class Pt extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){const _=g*d-a;for(let M=0;M<l;M++){const y=M*u-r;m.push(y,-_,0),v.push(0,0,1),p.push(M/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<o;_++){const M=_+l*g,y=_+l*(g+1),A=_+1+l*(g+1),R=_+1+l*g;f.push(M,y,R),f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ll extends pt{constructor(e=new Vn([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],a=[];let o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function l(h){const u=s.length/3,d=h.extractPoints(t);let f=d.shape;const m=d.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,g=m.length;p<g;p++){const _=m[p];ii.isClockWise(_)===!0&&(m[p]=_.reverse())}const v=ii.triangulateShape(f,m);for(let p=0,g=m.length;p<g;p++){const _=m[p];f=f.concat(_)}for(let p=0,g=f.length;p<g;p++){const _=f[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){const _=v[p],M=_[0]+u,y=_[1]+u,A=_[2]+u;n.push(M,y,A),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return $f(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];n.push(a)}return new Ll(n,e.curveSegments)}}function $f(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class fn extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new E,d=new E,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){const _=[],M=g/n,y=a+M*o,A=e*Math.cos(y),R=Math.sqrt(e*e-A*A);let x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){const F=b/t,L=s+F*r;u.x=-R*Math.cos(L),u.y=A,u.z=R*Math.sin(L),m.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),p.push(F+x,1-M),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){const M=h[g][_+1],y=h[g][_],A=h[g+1][_],R=h[g+1][_+1];(g!==0||a>0)&&f.push(M,y,R),(g!==n-1||c<Math.PI)&&f.push(y,A,R)}this.setIndex(f),this.setAttribute("position",new $e(m,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class or extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const c=[],l=[],h=[],u=[],d=new E,f=new E,m=new E;for(let v=0;v<=n;v++){const p=a+v/n*o;for(let g=0;g<=s;g++){const _=g/s*r;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),l.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){const g=(s+1)*v+p-1,_=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,y=(s+1)*v+p;c.push(g,_,y),c.push(_,M,y)}this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class vs extends pt{constructor(e=new xa(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new E,c=new E,l=new ue;let h=new E;const u=[],d=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),_(),g()}function p(M){h=e.getPointAt(M/t,h);const y=a.normals[M],A=a.binormals[M];for(let R=0;R<=s;R++){const x=R/s*Math.PI*2,b=Math.sin(x),F=-Math.cos(x);c.x=F*y.x+b*A.x,c.y=F*y.y+b*A.y,c.z=F*y.z+b*A.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){const A=(s+1)*(M-1)+(y-1),R=(s+1)*M+(y-1),x=(s+1)*M+y,b=(s+1)*(M-1)+y;m.push(A,R,b),m.push(R,x,b)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)l.x=M/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new vs(new ha[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function xs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(zc(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zc(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){const e={};for(let t=0;t<i.length;t++){const n=xs(i[t]);for(const s in n)e[s]=n[s]}return e}function zc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zf(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _u(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const ir={clone:xs,merge:ln};var Kf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kf,this.fragmentShader=Jf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=Zf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new E().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Mu extends wt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class lt extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class hn extends lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Qf extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class jf extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ja={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kc(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kc(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kc(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class ep{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const tp=new ep;class Il{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Il.DEFAULT_MATERIAL_NAME="__DEFAULT";const is=new WeakMap;class np extends Il{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=ja.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=is.get(a);u===void 0&&(u=[],is.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=Ks("img");function c(){h(),t&&t(this);const u=is.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}is.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),ja.remove(`image:${e}`);const d=is.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}is.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ja.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class Ni extends Il{constructor(e){super(e)}load(e,t,n,s){const r=new jt,a=new np(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Dl extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ip extends Dl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const eo=new at,Gc=new E,Hc=new E;class Su{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(eo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Zs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hr=new E,Vr=new qn,Nn=new E;class yu extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hr,Vr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,Nn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Hr,Vr,Nn),Nn.x===1&&Nn.y===1&&Nn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hr,Vr,Nn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gi=new E,Vc=new ue,Wc=new ue;class wn extends yu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Wc),t.subVectors(Wc,Vc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class sp extends Su{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}}class un extends Dl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Nl extends yu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class rp extends Su{constructor(){super(new Nl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class to extends Dl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new rp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const ss=-90,rs=1;class el extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new wn(ss,rs,e,t);s.layers=this.layers,this.add(s);const r=new wn(ss,rs,e,t);r.layers=this.layers,this.add(r);const a=new wn(ss,rs,e,t);a.layers=this.layers,this.add(a);const o=new wn(ss,rs,e,t);o.layers=this.layers,this.add(o);const c=new wn(ss,rs,e,t);c.layers=this.layers,this.add(c);const l=new wn(ss,rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ap extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class op{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lp(){this._document.hidden===!1&&this.reset()}const Xc=new at;class cp{constructor(e,t,n=0,s=1/0){this.ray=new ga(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new wl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):gt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,n=[]){return tl(e,this,n,t),n.sort(qc),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)tl(e[s],this,n,t);return n.sort(qc),n}}function qc(i,e){return i.distance-e.distance}function tl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)tl(r[a],e,t,!0)}}function Yc(i,e,t,n){const s=hp(n);switch(t){case Yh:return i*e;case gl:return i*e/s.components*s.byteLength;case vl:return i*e/s.components*s.byteLength;case Fi:return i*e*2/s.components*s.byteLength;case xl:return i*e*2/s.components*s.byteLength;case $h:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case Kr:case Jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qr:case jr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case bo:return Math.max(i,16)*Math.max(e,8)/4;case Mo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case wo:case Eo:case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case To:case na:case Co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ia:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(i){switch(i){case Mn:case Vh:return{byteLength:1,components:1};case $s:case Wh:case mn:return{byteLength:2,components:1};case pl:case ml:return{byteLength:2,components:4};case Xn:case fl:case Ln:return{byteLength:4,components:1};case Xh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:al}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=al);function bu(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function up(i){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],v=u[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const v=u[f];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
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
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xp=`#ifdef USE_AOMAP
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
#endif`,_p=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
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
#endif`,Tp=`#ifdef USE_BUMPMAP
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
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Up=`#define PI 3.141592653589793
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
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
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
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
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
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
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
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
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
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ENVMAP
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
#endif`,sm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#endif`,cm=`uniform sampler2D dfgLUT;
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_m=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sm=`#if defined( USE_POINTS_UV )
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
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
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
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,km=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r0=`#ifdef USE_TRANSMISSION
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
#endif`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform float backgroundBlurriness;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,x0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 diffuse;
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
}`,A0=`#define LAMBERT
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define MATCAP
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
}`,P0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,D0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,U0=`#define STANDARD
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
}`,F0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,B0=`#define TOON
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
}`,z0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,H0=`uniform vec3 color;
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
}`,V0=`uniform float rotation;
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
}`,W0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:dp,alphahash_pars_fragment:fp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:vp,aomap_fragment:xp,aomap_pars_fragment:_p,batching_pars_vertex:Mp,batching_vertex:Sp,begin_vertex:yp,beginnormal_vertex:bp,bsdfs:wp,iridescence_fragment:Ep,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Ip,color_pars_vertex:Dp,color_vertex:Np,common:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:Bp,emissivemap_fragment:zp,emissivemap_pars_fragment:kp,colorspace_fragment:Gp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Zp,fog_fragment:Kp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:jp,lights_lambert_fragment:em,lights_lambert_pars_fragment:tm,lights_pars_begin:nm,lights_toon_fragment:sm,lights_toon_pars_fragment:rm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:vm,map_fragment:xm,map_pars_fragment:_m,map_particle_fragment:Mm,map_particle_pars_fragment:Sm,metalnessmap_fragment:ym,metalnessmap_pars_fragment:bm,morphinstance_vertex:wm,morphcolor_vertex:Em,morphnormal_vertex:Tm,morphtarget_pars_vertex:Am,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Im,normal_vertex:Dm,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:km,premultiplied_alpha_fragment:Gm,project_vertex:Hm,dithering_fragment:Vm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:$m,shadowmap_vertex:Zm,shadowmask_pars_fragment:Km,skinbase_vertex:Jm,skinning_pars_vertex:Qm,skinning_vertex:jm,skinnormal_vertex:e0,specularmap_fragment:t0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:s0,transmission_fragment:r0,transmission_pars_fragment:a0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:v0,depth_frag:x0,distance_vert:_0,distance_frag:M0,equirect_vert:S0,equirect_frag:y0,linedashed_vert:b0,linedashed_frag:w0,meshbasic_vert:E0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:I0,meshphong_vert:D0,meshphong_frag:N0,meshphysical_vert:U0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:B0,points_vert:z0,points_frag:k0,shadow_vert:G0,shadow_frag:H0,sprite_vert:V0,sprite_frag:W0},Ue={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Bn={basic:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new _e(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:ln([Ue.points,Ue.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:ln([Ue.common,Ue.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:ln([Ue.sprite,Ue.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:ln([Ue.lights,Ue.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Bn.physical={uniforms:ln([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const Wr={r:0,b:0,g:0},X0=new at,wu=new et;wu.set(-1,0,0,0,1,0,0,0,1);function q0(i,e,t,n,s,r){const a=new _e(0);let o=s===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){const y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(_){let M=!1;const y=f(_);y===null?p(a,o):y&&y.isColor&&(p(y,1),M=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(_,M){const y=f(M);y&&y.isCubeTexture?(l===void 0&&(l=new Xe(new wi(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:xs(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wu),l.material.toneMapped=ft.getTransfer(y.colorSpace)!==St,(h!==y||u!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Xe(new Pt(2,2),new wt({name:"BackgroundMaterial",uniforms:xs(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ft.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Wr,_u(i)),t.buffers.color.setClear(Wr.r,Wr.g,Wr.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),o=M,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,p(a,o)},render:m,addToRenderList:v,dispose:g}}function Y0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(D,B,$,N,U){let G=!1;const C=u(D,N,$,B);r!==C&&(r=C,l(r.object)),G=f(D,N,$,U),G&&m(D,N,$,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,y(D,B,$,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,B,$,N){const U=N.wireframe===!0;let G=n[B.id];G===void 0&&(G={},n[B.id]=G);const C=D.isInstancedMesh===!0?D.id:0;let I=G[C];I===void 0&&(I={},G[C]=I);let P=I[$.id];P===void 0&&(P={},I[$.id]=P);let V=P[U];return V===void 0&&(V=d(c()),P[U]=V),V}function d(D){const B=[],$=[],N=[];for(let U=0;U<t;U++)B[U]=0,$[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:$,attributeDivisors:N,object:D,attributes:{},index:null}}function f(D,B,$,N){const U=r.attributes,G=B.attributes;let C=0;const I=$.getAttributes();for(const P in I)if(I[P].location>=0){const X=U[P];let K=G[P];if(K===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),X===void 0||X.attribute!==K||K&&X.data!==K.data)return!0;C++}return r.attributesNum!==C||r.index!==N}function m(D,B,$,N){const U={},G=B.attributes;let C=0;const I=$.getAttributes();for(const P in I)if(I[P].location>=0){let X=G[P];X===void 0&&(P==="instanceMatrix"&&D.instanceMatrix&&(X=D.instanceMatrix),P==="instanceColor"&&D.instanceColor&&(X=D.instanceColor));const K={};K.attribute=X,X&&X.data&&(K.data=X.data),U[P]=K,C++}r.attributes=U,r.attributesNum=C,r.index=N}function v(){const D=r.newAttributes;for(let B=0,$=D.length;B<$;B++)D[B]=0}function p(D){g(D,0)}function g(D,B){const $=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;$[D]=1,N[D]===0&&(i.enableVertexAttribArray(D),N[D]=1),U[D]!==B&&(i.vertexAttribDivisor(D,B),U[D]=B)}function _(){const D=r.newAttributes,B=r.enabledAttributes;for(let $=0,N=B.length;$<N;$++)B[$]!==D[$]&&(i.disableVertexAttribArray($),B[$]=0)}function M(D,B,$,N,U,G,C){C===!0?i.vertexAttribIPointer(D,B,$,U,G):i.vertexAttribPointer(D,B,$,N,U,G)}function y(D,B,$,N){v();const U=N.attributes,G=$.getAttributes(),C=B.defaultAttributeValues;for(const I in G){const P=G[I];if(P.location>=0){let V=U[I];if(V===void 0&&(I==="instanceMatrix"&&D.instanceMatrix&&(V=D.instanceMatrix),I==="instanceColor"&&D.instanceColor&&(V=D.instanceColor)),V!==void 0){const X=V.normalized,K=V.itemSize,oe=e.get(V);if(oe===void 0)continue;const Y=oe.buffer,de=oe.type,he=oe.bytesPerElement,xe=de===i.INT||de===i.UNSIGNED_INT||V.gpuType===fl;if(V.isInterleavedBufferAttribute){const ge=V.data,ye=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Oe=V.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ae=0;Ae<P.locationSize;Ae++)g(P.location+Ae,ge.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ae=0;Ae<P.locationSize;Ae++)p(P.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let Ae=0;Ae<P.locationSize;Ae++)M(P.location+Ae,K/P.locationSize,de,X,ye*he,(Oe+K/P.locationSize*Ae)*he,xe)}else{if(V.isInstancedBufferAttribute){for(let ge=0;ge<P.locationSize;ge++)g(P.location+ge,V.meshPerAttribute);D.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ge=0;ge<P.locationSize;ge++)p(P.location+ge);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ge=0;ge<P.locationSize;ge++)M(P.location+ge,K/P.locationSize,de,X,K*he,K/P.locationSize*ge*he,xe)}}else if(C!==void 0){const X=C[I];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(P.location,X);break;case 3:i.vertexAttrib3fv(P.location,X);break;case 4:i.vertexAttrib4fv(P.location,X);break;default:i.vertexAttrib1fv(P.location,X)}}}}_()}function A(){F();for(const D in n){const B=n[D];for(const $ in B){const N=B[$];for(const U in N){const G=N[U];for(const C in G)h(G[C].object),delete G[C];delete N[U]}}delete n[D]}}function R(D){if(n[D.id]===void 0)return;const B=n[D.id];for(const $ in B){const N=B[$];for(const U in N){const G=N[U];for(const C in G)h(G[C].object),delete G[C];delete N[U]}}delete n[D.id]}function x(D){for(const B in n){const $=n[B];for(const N in $){const U=$[N];if(U[D.id]===void 0)continue;const G=U[D.id];for(const C in G)h(G[C].object),delete G[C];delete U[D.id]}}}function b(D){for(const B in n){const $=n[B],N=D.isInstancedMesh===!0?D.id:0,U=$[N];if(U!==void 0){for(const G in U){const C=U[G];for(const I in C)h(C[I].object),delete C[I];delete U[G]}delete $[N],Object.keys($).length===0&&delete n[B]}}}function F(){L(),a=!0,r!==s&&(r=s,l(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:L,dispose:A,releaseStatesOfGeometry:R,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function $0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Z0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const b=x===mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Mn&&x!==Ln&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(Je("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),R=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:A,samples:R}}function K0(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new xi,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{const _=r?0:n,M=_*4;let y=g.clippingState||null;c.value=y,y=h(m,d,M,f);for(let A=0;A!==M;++A)y[A]=t[A];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,m!==!0||p===null){const g=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=f;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}class Ul extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Rl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wi(5,5,5),r=new wt({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Ii});r.uniforms.tEquirect.value=t;const a=new Xe(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=$t),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const $c=256,J0=3,Q0=20,Eu=256,Tu=16,j0=3,eg=new E,tg=new _e;class sr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new el(1,10,null),this._boxMesh=new Xe(new wi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=eg}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(tg));const p=new el(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,eu(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===Ys?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Zc(e,!1,!1),n=Math.log2(e)-J0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Tu);for(let a=0;a<=n;a++){const o=sr.lodToRoughness(a,n);if(a>n-j0)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(Eu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Zc(i,e,t){return new Ul(i,{minFilter:pn,generateMipmaps:e,type:mn,colorSpace:sa,depthBuffer:t})}function lr(i,e,t){return new wt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Qt,blending:Ii,depthTest:!1,depthWrite:!1})}function ng(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eu}u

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
	`)}function ig(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Tu}},`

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
	`)}function sg(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function Kc(){return lr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jc(){return lr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===ba||f===wa)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const v=new Ul(m.height);return v.fromEquirectangularTexture(i,d),e.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===ba||f===wa,v=f===ds||f===Ys;if(m||v){let p=t.get(d);const g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{const _=d.image;return m&&_&&_.height>0||v&&_&&c(_)?(n===null&&(n=new sr(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===ba?d.mapping=ds:f===wa&&(d.mapping=Ys),d}function c(d){let f=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function ag(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&cs("WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(const p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){const v=m.attributes;for(const p in v)e.update(v[p],i.ARRAY_BUFFER)}function u(m){const v=m.index,p=m.attributes.position;let g=0;if(p===void 0)return;const _=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?ru:su,y=new M(Math.ceil(_/3)*6,1),A=y.array;if(v!==null){const x=v.array;g=v.version;for(let b=0,F=0;b<_;b+=3){const L=x[b+0],D=x[b+1],B=x[b+2];A[F++]=L,A[F++]=D,A[F++]=D,A[F++]=B,A[F++]=B,A[F++]=L}}else{g=p.version;for(let x=0,b=0;x<_;x+=3){const F=x+0,L=x+1,D=x+2;A[b++]=F,A[b++]=L,A[b++]=L,A[b++]=D,A[b++]=D,A[b++]=F}}y.version=g;const R=r.get(m);R&&e.remove(R),r.set(m,y)}function d(m){const v=r.get(m);if(v){const p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const v=s[m].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function lg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let v=0;for(let p=0;p<f;p++)v+=d[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function cg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function hg(i,e,t){const n=new WeakMap,s=new Lt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let F=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;f===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,A=1;y>e.maxTextureSize&&(A=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const R=new Float32Array(y*A*4*u),x=new tu(R,y,A,u);x.type=Ln,x.needsUpdate=!0;const b=M*4;for(let L=0;L<u;L++){const D=p[L],B=g[L],$=_[L],N=y*A*4*L;for(let U=0;U<D.count;U++){const G=U*b;f===!0&&(s.fromBufferAttribute(D,U),R[N+G+0]=s.x,R[N+G+1]=s.y,R[N+G+2]=s.z,R[N+G+3]=0),m===!0&&(s.fromBufferAttribute(B,U),R[N+G+4]=s.x,R[N+G+5]=s.y,R[N+G+6]=s.z,R[N+G+7]=0),v===!0&&(s.fromBufferAttribute($,U),R[N+G+8]=s.x,R[N+G+9]=s.y,R[N+G+10]=s.z,R[N+G+11]=$.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new ue(y,A)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function ug(i,e,t,n,s){let r=new WeakMap;function a(l){const h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const dg={[ol]:"LINEAR_TONE_MAPPING",[ll]:"REINHARD_TONE_MAPPING",[cl]:"CINEON_TONE_MAPPING",[pa]:"ACES_FILMIC_TONE_MAPPING",[ul]:"AGX_TONE_MAPPING",[dl]:"NEUTRAL_TONE_MAPPING",[hl]:"CUSTOM_TONE_MAPPING"};function fg(i,e,t,n,s,r){const a=new gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new pt;h.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $e([0,2,0,0,2,0],2));const u=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Xe(h,u),f=new Nl(-1,1,1,-1,0,1);let m=null,v=null,p=!1,g,_=null,M=[],y=!1;this.setSize=function(A,R){a.setSize(A,R),o!==null&&o.setSize(A,R),c!==null&&c.setSize(A,R);for(let x=0;x<M.length;x++){const b=M[x];b.setSize&&b.setSize(A,R)}},this.setEffects=function(A){M=A,y=M.length>0&&M[0].isRenderPass===!0;const R=a.width,x=a.height;M.length>0&&o===null&&(o=new gn(R,x,{type:mn,depthBuffer:!1,stencilBuffer:!1}),c=new gn(R,x,{type:mn,depthBuffer:!1,stencilBuffer:!1}));const b=s===!0&&M.some(F=>F.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&l===null&&(l=new ps(R,x),r===!0&&(l.format=Mi,l.type=fs)),a.dispose(),a.depthTexture=b?l:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let F=0;F<M.length;F++){const L=M[F];L.setSize&&L.setSize(R,x),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(A,R){if(p||A.toneMapping===si&&M.length===0)return!1;if(_=R,R!==null){const x=R.width,b=R.height;(a.width!==x||a.height!==b)&&this.setSize(x,b)}return y===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=si,!0},this.hasRenderPass=function(){return y},this.end=function(A,R){A.toneMapping=g,p=!0;let x=a,b=o;for(let F=0;F<M.length;F++){const L=M[F];L.enabled!==!1&&(L.render(A,b,x,R),L.needsSwap!==!1&&(x=b,b=b===o?c:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,u.defines={},ft.getTransfer(m)===St&&(u.defines.SRGB_TRANSFER="");const F=dg[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(_),A.render(d,f),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}const Au=new jt,Ru=new ps(1,1),Cu=new cu(1),Pu=new tu,Lu=new Zd,Iu=new Rl,Qc=[],jc=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Ss(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function kt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _a(i,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function xg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Gt(t,n)}}function _g(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Gt(t,n)}}function Mg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(kt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(kt(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Gt(t,n)}}function Sg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Eg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function Rg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Ma(i){return i.version===0&&(i.compareFunction=Jh,i.needsUpdate=!0),i}function Cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ma(Ru):r=Au,t.setTexture2D(e||r,s)}function Pg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lu,s)}function Lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ma(Cu):r=Iu,t.setTextureCube(e||r,s)}function Ig(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Pu,s)}function Dg(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return _g;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Ng(i,e){i.uniform1fv(this.addr,e)}function Ug(i,e){const t=Ss(e,this.size,2);i.uniform2fv(this.addr,t)}function Fg(i,e){const t=Ss(e,this.size,3);i.uniform3fv(this.addr,t)}function Og(i,e){const t=Ss(e,this.size,4);i.uniform4fv(this.addr,t)}function Bg(i,e){const t=Ss(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function zg(i,e){const t=Ss(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function kg(i,e){const t=Ss(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Gg(i,e){i.uniform1iv(this.addr,e)}function Hg(i,e){i.uniform2iv(this.addr,e)}function Vg(i,e){i.uniform3iv(this.addr,e)}function Wg(i,e){i.uniform4iv(this.addr,e)}function Xg(i,e){i.uniform1uiv(this.addr,e)}function qg(i,e){i.uniform2uiv(this.addr,e)}function Yg(i,e){i.uniform3uiv(this.addr,e)}function $g(i,e){i.uniform4uiv(this.addr,e)}function Zg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ma(Ru):a=Au;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Kg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lu,r[a])}function Jg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ma(Cu):a=Iu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Qg(i,e,t){const n=this.cache,s=e.length,r=_a(t,s);kt(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Pu,r[a])}function jg(i){switch(i){case 5126:return Ng;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return Bg;case 35675:return zg;case 35676:return kg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class ev{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dg(t.type)}}class tv{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class nv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const no=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function iv(i,e,t){const n=i.name,s=n.length;for(no.lastIndex=0;;){const r=no.exec(n),a=no.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ih(t,l===void 0?new ev(o,i,e):new tv(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new nv(o),ih(t,u)),t=u}}}class ea{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);iv(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function sh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const sv=37297;let rv=0;function av(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const rh=new et;function ov(i){ft._getMatrix(rh,ft.workingColorSpace,i);const e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+av(i.getShaderSource(e),o)}else return r}function lv(i,e){const t=ov(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const cv={[ol]:"Linear",[ll]:"Reinhard",[cl]:"Cineon",[pa]:"ACESFilmic",[ul]:"AgX",[dl]:"Neutral",[hl]:"Custom"};function hv(i,e){const t=cv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Xr=new E;function uv(){ft.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),e=Xr.y.toFixed(4),t=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function fv(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pv(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Hs(i){return i!==""}function oh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function nl(i){return i.replace(mv,gv)}function gv(i,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nl(t)}const vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(vv,xv)}function xv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}const _v={[Zr]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return _v[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Sv={[Ys]:"ENVMAP_MODE_REFRACTION"};function yv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bv={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[pd]:"ENVMAP_BLENDING_MIX",[md]:"ENVMAP_BLENDING_ADD"};function wv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Mv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=yv(t),u=wv(t),d=dv(t),f=fv(r),m=s.createProgram();let v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(v=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?rt.tonemapping_pars_fragment:"",t.toneMapping!==si?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,lv("linearToOutputTexel",t.outputColorSpace),uv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hs).join(`
`)),a=nl(a),a=oh(a,t),a=lh(a,t),o=nl(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=g+v+a,M=g+p+o,y=sh(s,s.VERTEX_SHADER,_),A=sh(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function R(L){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",$=s.getShaderInfoLog(A)||"",N=D.trim(),U=B.trim(),G=$.trim();let C=!0,I=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,A);else{const P=ah(s,y,"vertex"),V=ah(s,A,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+P+`
`+V)}else N!==""?Je("WebGLProgram: Program Info Log:",N):(U===""||G==="")&&(I=!1);I&&(L.diagnostics={runnable:C,programLog:N,vertexShader:{log:U,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(A),x=new ea(s,m),b=pv(s,m)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(m,sv)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=A,this}let Tv=0;class Av{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Rv(e),t.set(e,n)),n}}class Rv{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}}function Cv(i){return i===Fi||i===na||i===ia}function Pv(i,e,t,n,s,r){const a=new wl,o=new Av,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function m(x,b,F,L,D,B){const $=L.fog,N=D.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?L.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,C=e.get(x.envMap||U,G),I=d[x.type];let P=n.precision;x.precision!==null&&(P=n.getMaxPrecision(x.precision),P!==x.precision&&Je("WebGLProgram.getParameters:",x.precision,"not supported, using",P,"instead."));const V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,X=V!==void 0?V.length:0;let K=0;N.morphAttributes.position!==void 0&&(K=1),N.morphAttributes.normal!==void 0&&(K=2),N.morphAttributes.color!==void 0&&(K=3);let oe,Y,de,he;if(I){const Ne=Bn[I];oe=Ne.vertexShader,Y=Ne.fragmentShader}else{oe=x.vertexShader,Y=x.fragmentShader;const Ne=o.getVertexShaderStage(x),yt=o.getFragmentShaderStage(x);o.update(x,Ne,yt),de=Ne.id,he=yt.id}const xe=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),ye=D.isInstancedMesh===!0,Oe=D.isBatchedMesh===!0,Ae=!!x.map,Le=!!x.matcap,Re=!!C,se=Re&&C.isPMREMTexture===!0,fe=!!x.aoMap,Z=!!x.lightMap,pe=!!x.bumpMap&&x.wireframe===!1,q=!!x.normalMap,ve=!!x.displacementMap,Ce=!!x.emissiveMap,Be=!!x.metalnessMap,De=!!x.roughnessMap,We=x.anisotropy>0,H=x.clearcoat>0,ke=x.diffuseRoughness>0,Ye=x.dispersion>0,je=x.retroreflectivity>0,Me=x.iridescence>0,ht=x.sheen>0,Q=x.transmission>0,k=We&&!!x.anisotropyMap,w=H&&!!x.clearcoatMap,S=H&&!!x.clearcoatNormalMap,z=H&&!!x.clearcoatRoughnessMap,ee=ke&&!!x.diffuseRoughnessMap,J=Me&&!!x.iridescenceMap,le=Me&&!!x.iridescenceThicknessMap,me=ht&&!!x.sheenColorMap,ne=ht&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Se=!!x.specularColorMap,O=!!x.specularIntensityMap,ce=Q&&!!x.transmissionMap,re=Q&&!!x.thicknessMap,Ee=!!x.gradientMap,we=!!x.alphaMap,Te=x.alphaTest>0,Ze=!!x.alphaHash,ot=!!x.extensions;let be=si;x.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(be=i.toneMapping);const Ke=se?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,st={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:Y,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:P,batching:Oe,batchingColor:Oe&&D._colorsTexture!==null,instancing:ye,instancingColor:ye&&D.instanceColor!==null,instancingMorph:ye&&D.morphTexture!==null,outputColorSpace:xe===null?i.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ae,matcap:Le,envMap:Re,envMapMode:Re&&C.mapping,envMapPMREM:se,envMapMaxLod:se?Ke.length-1:null,envMapSize:se?Ke[0].width:null,aoMap:fe,lightMap:Z,bumpMap:pe,normalMap:q,displacementMap:ve,emissiveMap:Ce,normalMapObjectSpace:q&&x.normalMapType===xd,normalMapTangentSpace:q&&x.normalMapType===Ko,packedNormalMap:q&&x.normalMapType===Ko&&Cv(x.normalMap.format),metalnessMap:Be,roughnessMap:De,anisotropy:We,anisotropyMap:k,clearcoat:H,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:ke,diffuseRoughnessMap:ee,dispersion:Ye,retroreflection:je,iridescence:Me,iridescenceMap:J,iridescenceThicknessMap:le,sheen:ht,sheenColorMap:me,sheenRoughnessMap:ne,specularMap:ae,specularColorMap:Se,specularIntensityMap:O,transmission:Q,transmissionMap:ce,thicknessMap:re,gradientMap:Ee,opaque:x.transparent===!1&&x.blending===Si&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ze,combine:x.combine,mapUv:Ae&&f(x.map.channel),aoMapUv:fe&&f(x.aoMap.channel),lightMapUv:Z&&f(x.lightMap.channel),bumpMapUv:pe&&f(x.bumpMap.channel),normalMapUv:q&&f(x.normalMap.channel),displacementMapUv:ve&&f(x.displacementMap.channel),emissiveMapUv:Ce&&f(x.emissiveMap.channel),metalnessMapUv:Be&&f(x.metalnessMap.channel),roughnessMapUv:De&&f(x.roughnessMap.channel),anisotropyMapUv:k&&f(x.anisotropyMap.channel),clearcoatMapUv:w&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ee&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:le&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(x.sheenRoughnessMap.channel),specularMapUv:ae&&f(x.specularMap.channel),specularColorMapUv:Se&&f(x.specularColorMap.channel),specularIntensityMapUv:O&&f(x.specularIntensityMap.channel),transmissionMapUv:ce&&f(x.transmissionMap.channel),thicknessMapUv:re&&f(x.thicknessMap.channel),alphaMapUv:we&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(q||We),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!N.attributes.uv&&(Ae||we),fog:!!$,useFog:x.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&q===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:K,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:B.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:be,decodeVideoTexture:Ae&&x.map.isVideoTexture===!0&&ft.getTransfer(x.map.colorSpace)===St,decodeVideoTextureEmissive:Ce&&x.emissiveMap.isVideoTexture===!0&&ft.getTransfer(x.emissiveMap.colorSpace)===St,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===vt,flipSided:x.side===Qt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ot&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&x.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st}function v(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)b.push(F),b.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(p(b,x),g(b,x),b.push(i.outputColorSpace)),b.push(x.customProgramCacheKey),b.join()}function p(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbes),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function g(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const b=d[x.type];let F;if(b){const L=Bn[b];F=ir.clone(L.uniforms)}else F=x.uniforms;return F}function M(x,b){let F=h.get(b);return F!==void 0?++F.usedTimes:(F=new Ev(i,b,x,s),l.push(F),h.set(b,F)),F}function y(x){if(--x.usedTimes===0){const b=l.indexOf(x);l[b]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function R(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:A,programs:l,dispose:R}}function Lv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,v,p,g){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:p,group:g},i[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=p,_.group=g),e++,_}function c(d,f,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);const M=o(d,f,m,v,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function l(d,f,m,v,p,g){const _=o(d,f,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Iv),n.length>1&&n.sort(f||uh),s.length>1&&s.sort(f||uh)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Dv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new E,color:new _e};break;case"SpotLight":t={position:new E,direction:new E,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new E,halfWidth:new E,halfHeight:new E};break}return i[e.id]=t,t}}}function Uv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){const e=new Nv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new E);const s=new E,r=new at,a=new at;function o(l){let h=0,u=0,d=0;for(let B=0;B<9;B++)n.probe[B].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,_=0,M=0,y=0,A=0,R=0,x=0,b=0,F=0,L=0;l.sort(Ov);for(let B=0,$=l.length;B<$;B++){const N=l[B],U=N.color,G=N.intensity,C=N.distance;let I=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Fi?I=N.shadow.map.texture:I=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*G,u+=U.g*G,d+=U.b*G;else if(N.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(N.sh.coefficients[P],G);L++}else if(N.isSunLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[m]=X,n.sunShadowMap[m]=I;const K=V.getViewportCount();for(let oe=0;oe<K;oe++)n.sunShadowMatrix[v+oe]=V.getMatrix(oe),n.sunShadowCascade[v+oe]=V._cascadeData[oe];v+=K,m++}n.sun[f]=P,f++}else if(N.isDirectionalLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=I,n.directionalShadowMatrix[p]=N.shadow.matrix,A++}n.directional[p]=P,p++}else if(N.isSpotLight){const P=e.get(N);P.position.setFromMatrixPosition(N.matrixWorld),P.color.copy(U).multiplyScalar(G),P.distance=C,P.coneCos=Math.cos(N.angle),P.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),P.decay=N.decay,n.spot[_]=P;const V=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,V.updateMatrices(N),N.castShadow&&F++),n.spotLightMatrix[_]=V.matrix,N.castShadow){const X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,n.spotShadow[_]=X,n.spotShadowMap[_]=I,x++}_++}else if(N.isRectAreaLight){const P=e.get(N);P.color.copy(U).multiplyScalar(G),P.halfWidth.set(N.width*.5,0,0),P.halfHeight.set(0,N.height*.5,0),n.rectArea[M]=P,M++}else if(N.isPointLight){const P=e.get(N);if(P.color.copy(N.color).multiplyScalar(N.intensity),P.distance=N.distance,P.decay=N.decay,N.castShadow){const V=N.shadow,X=t.get(N);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=I,n.pointShadowMatrix[g]=N.shadow.matrix,R++}n.point[g]=P,g++}else if(N.isHemisphereLight){const P=e.get(N);P.skyColor.copy(N.color).multiplyScalar(G),P.groundColor.copy(N.groundColor).multiplyScalar(G),n.hemi[y]=P,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==m||D.numDirectionalShadows!==A||D.numPointShadows!==R||D.numSpotShadows!==x||D.numSpotMaps!==b||D.numLightProbes!==L)&&(n.sun.length=f,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.pointShadowMatrix.length=R,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-F,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=L,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=_,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=m,D.numDirectionalShadows=A,D.numPointShadows=R,D.numSpotShadows=x,D.numSpotMaps=b,D.numLightProbes=L,n.version=Fv++)}function c(l,h){let u=0,d=0,f=0,m=0,v=0,p=0;const g=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){const y=l[_];if(y.isSunLight){const A=n.sun[u];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),u++}else if(y.isDirectionalLight){const A=n.directional[d];A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(y.isSpotLight){const A=n.spot[m];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(y.isRectAreaLight){const A=n.rectArea[v];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(y.width*.5,0,0),A.halfHeight.set(0,y.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const A=n.point[f];A.position.setFromMatrixPosition(y.matrixWorld),A.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){const A=n.hemi[p];A.direction.setFromMatrixPosition(y.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function fh(i){const e=new Bv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new fh(i),e.set(s,[o])):r>=a.length?(o=new fh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Hv=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],Vv=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],ph=new at,Ns=new E,io=new E;function Wv(i,e,t){let n=new Qs;const s=new ue,r=new ue,a=new Lt,o=new Qf,c=new jf,l={},h=t.maxTextureSize,u={[Ui]:Qt,[Qt]:Ui,[vt]:vt},d=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xe(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let g=this.type;this.render=function(R,x,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;this.type===Zu&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);const F=i.getRenderTarget(),L=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ii),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const $=g!==this.type;$&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=R.length;N<U;N++){const G=R[N],C=G.shadow;if(C===void 0){Je("WebGLShadowMap:",G,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);const I=C.getFrameExtents();s.multiply(I),r.copy(C.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/I.x),s.x=r.x*I.x,C.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/I.y),s.y=r.y*I.y,C.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=P,C.map===null||$===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===ks){if(G.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new gn(s.x,s.y,{format:Fi,type:mn,minFilter:$t,magFilter:$t,generateMipmaps:!1}),C.map.texture.name=G.name+".shadowMap",C.map.depthTexture=new ps(s.x,s.y,Ln),C.map.depthTexture.name=G.name+".shadowMapDepth",C.map.depthTexture.format=yi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt}else G.isPointLight?(C.map=new Ul(s.x),C.map.depthTexture=new cu(s.x,Xn)):(C.map=new gn(s.x,s.y),C.map.depthTexture=new ps(s.x,s.y,Xn)),C.map.depthTexture.name=G.name+".shadowMap",C.map.depthTexture.format=yi,this.type===Zr?(C.map.depthTexture.compareFunction=P?Kh:Zh,C.map.depthTexture.minFilter=$t,C.map.depthTexture.magFilter=$t):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=Jt,C.map.depthTexture.magFilter=Jt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);const V=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();G.isPointLight!==!0&&C.updateMatrices(G,b);const X=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:b.layers;for(let K=0;K<V;K++){const oe=C.getCamera(K);if(G.isPointLight){const Y=C.camera,de=C.matrix,he=G.distance||Y.far;he!==Y.far&&(Y.far=he,Y.updateProjectionMatrix()),Ns.setFromMatrixPosition(G.matrixWorld),Y.position.copy(Ns),io.copy(Y.position),io.add(Hv[K]),Y.up.copy(Vv[K]),Y.lookAt(io),Y.updateMatrixWorld(),de.makeTranslation(-Ns.x,-Ns.y,-Ns.z),ph.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),C._frustum.setFromProjectionMatrix(ph,Y.coordinateSystem,Y.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,K),i.clear();else{K===0&&(i.setRenderTarget(C.map),i.clear());const Y=C.getViewport(K);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(a)}n=C.getFrustum(K),y(x,b,oe,G,X,this.type)}C.isPointLightShadow!==!0&&this.type===ks&&_(C,b),C.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(F,L,D)};function _(R,x){const b=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null?R.mapPass=new gn(s.x,s.y,{format:Fi,type:mn}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),d.uniforms.shadow_pass.value=R.map.depthTexture,d.uniforms.resolution.value.set(R.map.width,R.map.height),d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(x,null,b,d,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(x,null,b,f,v,null)}function M(R,x,b,F){let L=null;const D=b.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(D!==void 0)L=D;else if(L=b.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const B=L.uuid,$=x.uuid;let N=l[B];N===void 0&&(N={},l[B]=N);let U=N[$];U===void 0&&(U=L.clone(),N[$]=U,x.addEventListener("dispose",A)),L=U}if(L.visible=x.visible,L.wireframe=x.wireframe,F===ks?L.side=x.shadowSide!==null?x.shadowSide:x.side:L.side=x.shadowSide!==null?x.shadowSide:u[x.side],L.alphaMap=x.alphaMap,L.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,L.map=x.map,L.clipShadows=x.clipShadows,L.clippingPlanes=x.clippingPlanes,L.clipIntersection=x.clipIntersection,L.displacementMap=x.displacementMap,L.displacementScale=x.displacementScale,L.displacementBias=x.displacementBias,L.wireframeLinewidth=x.wireframeLinewidth,L.linewidth=x.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){const B=i.properties.get(L);B.light=b}return L}function y(R,x,b,F,L,D){if(R.visible===!1)return;if(R.layers.test(L)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&D===ks)&&(!R.frustumCulled||R.intersectsFrustum(n))){R.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,R.matrixWorld);const N=e.update(R),U=R.material;if(Array.isArray(U)){const G=N.groups;for(let C=0,I=G.length;C<I;C++){const P=G[C],V=U[P.materialIndex];if(V&&V.visible){const X=M(R,V,F,D);R.onBeforeShadow(i,R,x,b,N,X,P),i.renderBufferDirect(b,null,N,X,R,P),R.onAfterShadow(i,R,x,b,N,X,P)}}}else if(U.visible){const G=M(R,U,F,D);R.onBeforeShadow(i,R,x,b,N,G,null),i.renderBufferDirect(b,null,N,G,R,null),R.onAfterShadow(i,R,x,b,N,G,null)}}const $=R.children;for(let N=0,U=$.length;N<U;N++)y($[N],x,b,F,L,D)}function A(R){R.target.removeEventListener("dispose",A);for(const b in l){const F=l[b],L=R.target.uuid;L in F&&(F[L].dispose(),delete F[L])}}}function Xv(i,e){function t(){let O=!1;const ce=new Lt;let re=null;const Ee=new Lt(0,0,0,0);return{setMask:function(we){re!==we&&!O&&(i.colorMask(we,we,we,we),re=we)},setLocked:function(we){O=we},setClear:function(we,Te,Ze,ot,be){be===!0&&(we*=ot,Te*=ot,Ze*=ot),ce.set(we,Te,Ze,ot),Ee.equals(ce)===!1&&(i.clearColor(we,Te,Ze,ot),Ee.copy(ce))},reset:function(){O=!1,re=null,Ee.set(-1,0,0,0)}}}function n(){let O=!1,ce=!1,re=null,Ee=null,we=null;return{setReversed:function(Te){if(ce!==Te){const Ze=e.get("EXT_clip_control");Te?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ce=Te;const ot=we;we=null,this.setClear(ot)}},getReversed:function(){return ce},setTest:function(Te){Te?ge(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(Te){re!==Te&&!O&&(i.depthMask(Te),re=Te)},setFunc:function(Te){if(ce&&(Te=Rd[Te]),Ee!==Te){switch(Te){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case vo:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=Te}},setLocked:function(Te){O=Te},setClear:function(Te){we!==Te&&(we=Te,ce&&(Te=1-Te),i.clearDepth(Te))},reset:function(){O=!1,re=null,Ee=null,we=null,ce=!1}}}function s(){let O=!1,ce=null,re=null,Ee=null,we=null,Te=null,Ze=null,ot=null,be=null;return{setTest:function(Ke){O||(Ke?ge(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(Ke){ce!==Ke&&!O&&(i.stencilMask(Ke),ce=Ke)},setFunc:function(Ke,st,Ne){(re!==Ke||Ee!==st||we!==Ne)&&(i.stencilFunc(Ke,st,Ne),re=Ke,Ee=st,we=Ne)},setOp:function(Ke,st,Ne){(Te!==Ke||Ze!==st||ot!==Ne)&&(i.stencilOp(Ke,st,Ne),Te=Ke,Ze=st,ot=Ne)},setLocked:function(Ke){O=Ke},setClear:function(Ke){be!==Ke&&(i.clearStencil(Ke),be=Ke)},reset:function(){O=!1,ce=null,re=null,Ee=null,we=null,Te=null,Ze=null,ot=null,be=null}}}const r=new t,a=new n,o=new s;let c={};const l=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,y=null,A=null,R=null,x=null,b=new _e(0,0,0),F=0,L=!1,D=null,B=null,$=null,N=null,U=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,I=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(P)[1]),C=I>=1):P.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),C=I>=2);let V=null,X={};const K=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),Y=new Lt().fromArray(K),de=new Lt().fromArray(oe);function he(O,ce,re,Ee){const we=new Uint8Array(4),Te=i.createTexture();i.bindTexture(O,Te),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<re;Ze++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(ce+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Te}const xe={};xe[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(qs),pe(!1),q(tc),ge(i.CULL_FACE),fe(Ii);function ge(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ye(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function Oe(O,ce){return d[O]!==ce?(i.bindFramebuffer(O,ce),d[O]=ce,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ce),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ae(O,ce){let re=m,Ee=!1;if(O){re=f.get(ce),re===void 0&&(re=[],f.set(ce,re));const we=O.textures;if(re.length!==we.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Ze=we.length;Te<Ze;Te++)re[Te]=i.COLOR_ATTACHMENT0+Te;re.length=we.length,Ee=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(re)}function Le(O){return v!==O?(i.useProgram(O),v=O,!0):!1}const Re={[os]:i.FUNC_ADD,[Ju]:i.FUNC_SUBTRACT,[Qu]:i.FUNC_REVERSE_SUBTRACT};Re[ju]=i.MIN,Re[ed]=i.MAX;const se={[td]:i.ZERO,[nd]:i.ONE,[id]:i.SRC_COLOR,[zh]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[rd]:i.DST_ALPHA,[sd]:i.ONE_MINUS_SRC_COLOR,[kh]:i.ONE_MINUS_SRC_ALPHA,[ld]:i.ONE_MINUS_DST_COLOR,[ad]:i.ONE_MINUS_DST_ALPHA,[hd]:i.CONSTANT_COLOR,[ud]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[fd]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(O,ce,re,Ee,we,Te,Ze,ot,be,Ke){if(O===Ii){p===!0&&(ye(i.BLEND),p=!1);return}if(p===!1&&(ge(i.BLEND),p=!0),O!==Ku){if(O!==g||Ke!==L){if((_!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),_=os,A=os),Ke)switch(O){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFunc(i.ONE,i.ONE);break;case nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:gt("WebGLState: Invalid blending: ",O);break}else switch(O){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case At:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nc:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ic:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",O);break}M=null,y=null,R=null,x=null,b.set(0,0,0),F=0,g=O,L=Ke}return}we=we||ce,Te=Te||re,Ze=Ze||Ee,(ce!==_||we!==A)&&(i.blendEquationSeparate(Re[ce],Re[we]),_=ce,A=we),(re!==M||Ee!==y||Te!==R||Ze!==x)&&(i.blendFuncSeparate(se[re],se[Ee],se[Te],se[Ze]),M=re,y=Ee,R=Te,x=Ze),(ot.equals(b)===!1||be!==F)&&(i.blendColor(ot.r,ot.g,ot.b,be),b.copy(ot),F=be),g=O,L=!1}function Z(O,ce){O.side===vt?ye(i.CULL_FACE):ge(i.CULL_FACE);let re=O.side===Qt;ce&&(re=!re),pe(re),O.blending===Si&&O.transparent===!1?fe(Ii):fe(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Ee=O.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ce(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function pe(O){D!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),D=O)}function q(O){O!==Yu?(ge(i.CULL_FACE),O!==B&&(O===tc?i.cullFace(i.BACK):O===$u?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),B=O}function ve(O){O!==$&&(C&&i.lineWidth(O),$=O)}function Ce(O,ce,re){O?(ge(i.POLYGON_OFFSET_FILL),(N!==ce||U!==re)&&(N=ce,U=re,a.getReversed()&&(ce=-ce,re=-re),i.polygonOffset(ce,re))):ye(i.POLYGON_OFFSET_FILL)}function Be(O){O?ge(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function De(O){O===void 0&&(O=i.TEXTURE0+G-1),V!==O&&(i.activeTexture(O),V=O)}function We(O,ce,re){re===void 0&&(V===null?re=i.TEXTURE0+G-1:re=V);let Ee=X[re];Ee===void 0&&(Ee={type:void 0,texture:void 0},X[re]=Ee),(Ee.type!==O||Ee.texture!==ce)&&(V!==re&&(i.activeTexture(re),V=re),i.bindTexture(O,ce||xe[O]),Ee.type=O,Ee.texture=ce)}function H(){const O=X[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ke(){try{i.compressedTexImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Ye(){try{i.compressedTexImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function je(){try{i.texSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Me(){try{i.texSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function ht(){try{i.compressedTexSubImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function Q(){try{i.compressedTexSubImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function k(){try{i.texStorage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function w(){try{i.texStorage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function S(){try{i.texImage2D(...arguments)}catch(O){gt("WebGLState:",O)}}function z(){try{i.texImage3D(...arguments)}catch(O){gt("WebGLState:",O)}}function ee(O){return u[O]!==void 0?u[O]:i.getParameter(O)}function J(O,ce){u[O]!==ce&&(i.pixelStorei(O,ce),u[O]=ce)}function le(O){Y.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Y.copy(O))}function me(O){de.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),de.copy(O))}function ne(O,ce){let re=l.get(ce);re===void 0&&(re=new WeakMap,l.set(ce,re));let Ee=re.get(O);Ee===void 0&&(Ee=i.getUniformBlockIndex(ce,O.name),i.uniformBlockBinding(ce,Ee,Ee),re.set(O,Ee))}function ae(O,ce,re){const we=l.get(ce).get(O);c[we]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,we,re),c[we]=re)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},V=null,X={},d={},c={},f=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,y=null,A=null,R=null,x=null,b=new _e(0,0,0),F=0,L=!1,D=null,B=null,$=null,N=null,U=null,Y.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:ye,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:Le,setBlending:fe,setMaterial:Z,setFlipSided:pe,setCullFace:q,setLineWidth:ve,setPolygonOffset:Ce,setScissorTest:Be,activeTexture:De,bindTexture:We,unbindTexture:H,compressedTexImage2D:ke,compressedTexImage3D:Ye,texImage2D:S,texImage3D:z,pixelStorei:J,getParameter:ee,updateUBOMapping:ne,uniformBlockBinding:ae,texStorage2D:k,texStorage3D:w,texSubImage2D:je,texSubImage3D:Me,compressedTexSubImage2D:ht,compressedTexSubImage3D:Q,scissor:le,viewport:me,reset:Se}}function qv(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,v=new FinalizationRegistry(w=>m.delete(w));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,S){return p?new OffscreenCanvas(w,S):Ks("canvas")}function _(w,S,z){let ee=1;const J=k(w);if((J.width>z||J.height>z)&&(ee=z/Math.max(J.width,J.height)),ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const le=Math.floor(ee*J.width),me=Math.floor(ee*J.height);d===void 0&&(d=g(le,me));const ne=S?g(le,me):d;return ne.width=le,ne.height=me,ne.getContext("2d").drawImage(w,0,0,le,me),Je("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+me+")."),ne}else return"data"in w&&Je("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function M(w){return w.generateMipmaps}function y(w){i.generateMipmap(w)}function A(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(w,S,z,ee,J,le=!1){if(w!==null){if(i[w]!==void 0)return i[w];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let me;ee&&(me=e.get("EXT_texture_norm16"),me||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===i.RED&&(z===i.FLOAT&&(ne=i.R32F),z===i.HALF_FLOAT&&(ne=i.R16F),z===i.UNSIGNED_BYTE&&(ne=i.R8),z===i.UNSIGNED_SHORT&&me&&(ne=me.R16_EXT),z===i.SHORT&&me&&(ne=me.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.R8UI),z===i.UNSIGNED_SHORT&&(ne=i.R16UI),z===i.UNSIGNED_INT&&(ne=i.R32UI),z===i.BYTE&&(ne=i.R8I),z===i.SHORT&&(ne=i.R16I),z===i.INT&&(ne=i.R32I)),S===i.RG&&(z===i.FLOAT&&(ne=i.RG32F),z===i.HALF_FLOAT&&(ne=i.RG16F),z===i.UNSIGNED_BYTE&&(ne=i.RG8),z===i.UNSIGNED_SHORT&&me&&(ne=me.RG16_EXT),z===i.SHORT&&me&&(ne=me.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RG8UI),z===i.UNSIGNED_SHORT&&(ne=i.RG16UI),z===i.UNSIGNED_INT&&(ne=i.RG32UI),z===i.BYTE&&(ne=i.RG8I),z===i.SHORT&&(ne=i.RG16I),z===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),z===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),z===i.UNSIGNED_INT&&(ne=i.RGB32UI),z===i.BYTE&&(ne=i.RGB8I),z===i.SHORT&&(ne=i.RGB16I),z===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),z===i.UNSIGNED_INT&&(ne=i.RGBA32UI),z===i.BYTE&&(ne=i.RGBA8I),z===i.SHORT&&(ne=i.RGBA16I),z===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&me&&(ne=me.RGB16_EXT),z===i.SHORT&&me&&(ne=me.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){const ae=le?ra:ft.getTransfer(J);z===i.FLOAT&&(ne=i.RGBA32F),z===i.HALF_FLOAT&&(ne=i.RGBA16F),z===i.UNSIGNED_BYTE&&(ne=ae===St?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&me&&(ne=me.RGBA16_EXT),z===i.SHORT&&me&&(ne=me.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function x(w,S){let z;return w?S===null||S===Xn||S===fs?z=i.DEPTH24_STENCIL8:S===Ln?z=i.DEPTH32F_STENCIL8:S===$s&&(z=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===fs?z=i.DEPTH_COMPONENT24:S===Ln?z=i.DEPTH_COMPONENT32F:S===$s&&(z=i.DEPTH_COMPONENT16),z}function b(w,S){return M(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==$t?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function F(w){const S=new WeakRef(w);n.get(w).__ref=S,m.add(S),v.register(w,S,S)}function L(w){const S=n.get(w).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function D(w){$(w.target)}function B(w){N(w.target)}function $(w){w.removeEventListener("dispose",D),L(w),G(w),w.isVideoTexture&&h.delete(w),w.isHTMLTexture&&u.delete(w)}function N(w){w.removeEventListener("dispose",B),L(w),I(w)}function U(){for(const w of m){const S=w.deref();S!==void 0&&(S.isRenderTarget===!0?N(S):$(S))}m.clear(),u.clear()}function G(w){const S=n.get(w);if(S.__webglInit===void 0)return;const z=w.source,ee=f.get(z);if(ee){const J=ee[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(w),Object.keys(ee).length===0&&f.delete(z)}n.remove(w)}function C(w){const S=n.get(w);i.deleteTexture(S.__webglTexture);const z=w.source,ee=f.get(z);delete ee[S.__cacheKey],a.memory.textures--}function I(w){const S=n.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=w.depthTexture;if(z&&z.renderTarget===w&&$(z),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let le=0;le<S.__webglFramebuffer[J].length;le++)i.deleteFramebuffer(S.__webglFramebuffer[J][le]);else i.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)i.deleteFramebuffer(S.__webglFramebuffer[J]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const ee=w.textures;for(let J=0,le=ee.length;J<le;J++){const me=n.get(ee[J]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ee[J])}n.remove(w)}let P=0;function V(){P=0}function X(){return P}function K(w){P=w}function oe(){const w=P;return w>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,w}function Y(w){const S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function de(w,S){const z=n.get(w);if(w.isVideoTexture&&ht(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&z.__version!==w.version){const ee=w.image;if(ee===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,w,S);return}}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function he(w,S){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Z(z,w,S);return}else w.isExternalTexture&&(z.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function xe(w,S){const z=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){Z(z,w,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function ge(w,S){const z=n.get(w);if(w.version>0&&z.__version!==w.version){pe(z,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const ye={[Ut]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},Oe={[Jt]:i.NEAREST,[gd]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[$t]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},Ae={[Md]:i.NEVER,[Jh]:i.ALWAYS,[Sd]:i.LESS,[Zh]:i.LEQUAL,[yd]:i.EQUAL,[Kh]:i.GEQUAL,[bd]:i.GREATER,[wd]:i.NOTEQUAL};function Le(w,S){if(S.type===Ln&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===$t||S.magFilter===Ea||S.magFilter===ur||S.magFilter===pn||S.minFilter===$t||S.minFilter===Ea||S.minFilter===ur||S.minFilter===pn)&&Je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ye[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ye[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ye[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Oe[S.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Oe[S.minFilter]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Jt||S.minFilter!==ur&&S.minFilter!==pn||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Re(w,S){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",D),F(S));const ee=S.source;let J=f.get(ee);J===void 0&&(J={},f.set(ee,J));const le=Y(S);if(le!==w.__cacheKey){J[le]===void 0&&(J[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[le].usedTimes++;const me=J[w.__cacheKey];me!==void 0&&(J[w.__cacheKey].usedTimes--,me.usedTimes===0&&C(S)),w.__cacheKey=le,w.__webglTexture=J[le].texture}return z}function se(w,S,z){return Math.floor(Math.floor(w/z)/S)}function fe(w,S,z,ee){const le=w.updateRanges;if(le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,ee,S.data);else{le.sort((O,ce)=>O.start-ce.start);let me=0;for(let O=1;O<le.length;O++){const ce=le[me],re=le[O],Ee=ce.start+ce.count,we=se(re.start,S.width,4),Te=se(ce.start,S.width,4);re.start<=Ee+1&&we===Te&&se(re.start+re.count-1,S.width,4)===we?ce.count=Math.max(ce.count,re.start+re.count-ce.start):(++me,le[me]=re)}le.length=me+1;const ne=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let O=0,ce=le.length;O<ce;O++){const re=le[O],Ee=Math.floor(re.start/4),we=Math.ceil(re.count/4),Te=Ee%S.width,Ze=Math.floor(Ee/S.width),ot=we,be=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Te,Ze,ot,be,z,ee,S.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Z(w,S,z){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);const J=Re(w,S),le=S.source;t.bindTexture(ee,w.__webglTexture,i.TEXTURE0+z);const me=n.get(le);if(le.version!==me.__version||J===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const be=ft.getPrimaries(ft.workingColorSpace),Ke=S.colorSpace===zn?null:ft.getPrimaries(S.colorSpace),st=S.colorSpace===zn||be===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ae=_(S.image,!1,s.maxTextureSize);ae=Q(S,ae);const Se=r.convert(S.format,S.colorSpace),O=r.convert(S.type);let ce=R(S.internalFormat,Se,O,S.normalized,S.colorSpace,S.isVideoTexture);Le(ee,S);let re;const Ee=S.mipmaps,we=S.isVideoTexture!==!0,Te=me.__version===void 0||J===!0,Ze=le.dataReady,ot=b(S,ae);if(S.isDepthTexture)ce=x(S.format===Mi,S.type),Te&&(we?t.texStorage2D(i.TEXTURE_2D,1,ce,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,O,null));else if(S.isDataTexture)if(Ee.length>0){we&&Te&&t.texStorage2D(i.TEXTURE_2D,ot,ce,Ee[0].width,Ee[0].height);for(let be=0,Ke=Ee.length;be<Ke;be++)re=Ee[be],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,O,re.data):t.texImage2D(i.TEXTURE_2D,be,ce,re.width,re.height,0,Se,O,re.data);S.generateMipmaps=!1}else we?(Te&&t.texStorage2D(i.TEXTURE_2D,ot,ce,ae.width,ae.height),Ze&&fe(S,ae,Se,O)):t.texImage2D(i.TEXTURE_2D,0,ce,ae.width,ae.height,0,Se,O,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){we&&Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ce,Ee[0].width,Ee[0].height,ae.depth);for(let be=0,Ke=Ee.length;be<Ke;be++)if(re=Ee[be],S.format!==Gn)if(Se!==null)if(we){if(Ze)if(S.layerUpdates.size>0){const st=Yc(re.width,re.height,S.format,S.type);for(const Ne of S.layerUpdates){const yt=re.data.subarray(Ne*st/re.data.BYTES_PER_ELEMENT,(Ne+1)*st/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Ne,re.width,re.height,1,Se,yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ae.depth,Se,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ce,re.width,re.height,ae.depth,0,re.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,re.width,re.height,ae.depth,Se,O,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ce,re.width,re.height,ae.depth,0,Se,O,re.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{we&&Te&&t.texStorage2D(i.TEXTURE_2D,ot,ce,Ee[0].width,Ee[0].height);for(let be=0,Ke=Ee.length;be<Ke;be++)re=Ee[be],S.format!==Gn?Se!==null?we?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,re.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ce,re.width,re.height,0,re.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,re.width,re.height,Se,O,re.data):t.texImage2D(i.TEXTURE_2D,be,ce,re.width,re.height,0,Se,O,re.data)}else if(S.isDataArrayTexture)if(we){if(Te&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,ce,ae.width,ae.height,ae.depth),Ze)if(S.layerUpdates.size>0){const be=Yc(ae.width,ae.height,S.format,S.type);for(const Ke of S.layerUpdates){const st=ae.data.subarray(Ke*be/ae.data.BYTES_PER_ELEMENT,(Ke+1)*be/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,ae.width,ae.height,1,Se,O,st)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,O,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,ae.width,ae.height,ae.depth,0,Se,O,ae.data);else if(S.isData3DTexture)we?(Te&&t.texStorage3D(i.TEXTURE_3D,ot,ce,ae.width,ae.height,ae.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,O,ae.data)):t.texImage3D(i.TEXTURE_3D,0,ce,ae.width,ae.height,ae.depth,0,Se,O,ae.data);else if(S.isFramebufferTexture){if(Te)if(we)t.texStorage2D(i.TEXTURE_2D,ot,ce,ae.width,ae.height);else{let be=ae.width,Ke=ae.height;for(let st=0;st<ot;st++)t.texImage2D(i.TEXTURE_2D,st,ce,be,Ke,0,Se,O,null),be>>=1,Ke>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const be=i.canvas;if(be.hasAttribute("layoutsubtree")||be.setAttribute("layoutsubtree","true"),ae.parentNode!==be){be.appendChild(ae),u.add(S),be.onpaint=Ke=>{const st=Ke.changedElements;for(const Ne of u)st.includes(Ne.image)&&(Ne.needsUpdate=!0)},be.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ae);else{const st=i.RGBA,Ne=i.RGBA,yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Ne,yt,ae)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(we&&Te){const be=k(Ee[0]);t.texStorage2D(i.TEXTURE_2D,ot,ce,be.width,be.height)}for(let be=0,Ke=Ee.length;be<Ke;be++)re=Ee[be],we?Ze&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Se,O,re):t.texImage2D(i.TEXTURE_2D,be,ce,Se,O,re);S.generateMipmaps=!1}else if(we){if(Te){const be=k(ae);t.texStorage2D(i.TEXTURE_2D,ot,ce,be.width,be.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,O,ae)}else t.texImage2D(i.TEXTURE_2D,0,ce,Se,O,ae);M(S)&&S.mipmapsAutoUpdate===!0&&y(ee),me.__version=le.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function pe(w,S,z){if(S.image.length!==6)return;const ee=Re(w,S),J=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const le=n.get(J);if(J.version!==le.__version||ee===!0){t.activeTexture(i.TEXTURE0+z);const me=ft.getPrimaries(ft.workingColorSpace),ne=S.colorSpace===zn?null:ft.getPrimaries(S.colorSpace),ae=S.colorSpace===zn||me===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Se=S.isCompressedTexture||S.image[0].isCompressedTexture,O=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let Ne=0;Ne<6;Ne++)!Se&&!O?ce[Ne]=_(S.image[Ne],!0,s.maxCubemapSize):ce[Ne]=O?S.image[Ne].image:S.image[Ne],ce[Ne]=Q(S,ce[Ne]);const re=ce[0],Ee=r.convert(S.format,S.colorSpace),we=r.convert(S.type);let Te=R(S.internalFormat,Ee,we,S.normalized,S.colorSpace);const Ze=S.isVideoTexture!==!0,ot=le.__version===void 0||ee===!0,be=J.dataReady;let Ke=b(S,re);Le(i.TEXTURE_CUBE_MAP,S);let st;if(S.isDepthTexture){if(Te=x(S.format===Mi,S.type),ot)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Te,re.width,re.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,re.width,re.height,0,Ee,we,null)}else if(Se){Ze&&ot&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Te,re.width,re.height);for(let Ne=0;Ne<6;Ne++){st=ce[Ne].mipmaps;for(let yt=0;yt<st.length;yt++){const Ht=st[yt];S.format!==Gn?Ee!==null?Ze?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt,0,0,Ht.width,Ht.height,Ee,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt,Te,Ht.width,Ht.height,0,Ht.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt,0,0,Ht.width,Ht.height,Ee,we,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt,Te,Ht.width,Ht.height,0,Ee,we,Ht.data)}}}else{if(st=S.mipmaps,Ze&&ot){st.length>0&&Ke++;const Ne=k(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Te,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(O){Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,ce[Ne].width,ce[Ne].height,Ee,we,ce[Ne].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,ce[Ne].width,ce[Ne].height,0,Ee,we,ce[Ne].data);for(let yt=0;yt<st.length;yt++){const hi=st[yt].image[Ne].image;Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt+1,0,0,hi.width,hi.height,Ee,we,hi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt+1,Te,hi.width,hi.height,0,Ee,we,hi.data)}}else{Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Ee,we,ce[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Te,Ee,we,ce[Ne]);for(let yt=0;yt<st.length;yt++){const Ht=st[yt];Ze?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt+1,0,0,Ee,we,Ht.image[Ne]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,yt+1,Te,Ee,we,Ht.image[Ne])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),le.__version=J.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function q(w,S,z,ee,J,le){const me=r.convert(z.format,z.colorSpace),ne=r.convert(z.type),ae=R(z.internalFormat,me,ne,z.normalized,z.colorSpace),Se=n.get(S),O=n.get(z);if(O.__renderTarget=S,!Se.__hasExternalTextures){const ce=Math.max(1,S.width>>le),re=Math.max(1,S.height>>le);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,le,ae,ce,re,S.depth,0,me,ne,null):t.texImage2D(J,le,ae,ce,re,0,me,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,J,O.__webglTexture,0,je(S)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,J,O.__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(w,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){const ee=S.depthTexture,J=ee&&ee.isDepthTexture?ee.type:null,le=x(S.stencilBuffer,J),me=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),le,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),le,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,le,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,w)}else{const ee=S.textures;for(let J=0;J<ee.length;J++){const le=ee[J],me=r.convert(le.format,le.colorSpace),ne=r.convert(le.type),ae=R(le.internalFormat,me,ne,le.normalized,le.colorSpace);Me(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je(S),ae,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,je(S),ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(w,S,z){const ee=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=n.get(S.depthTexture);J.__renderTarget=S;const le=ee?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||le.width!==S.width||le.height!==S.height)&&(le.width=S.width,le.height=S.height,S.depthTexture.needsUpdate=!0),ee?ge(S.depthTexture,0):de(S.depthTexture,0);const me=J.__webglTexture,ne=je(S),ae=ee?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Se=S.depthTexture.format===Mi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===yi)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,me,0);else if(S.depthTexture.format===Mi)Me(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,me,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Be(w){const S=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){const ee=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",J)};ee.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=ee}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let ee=0;ee<6;ee++)Ce(S.__webglFramebuffer[ee],w,ee);else w.texture.mipmaps.length>0?Ce(S.__webglFramebuffer[0],w,0):Ce(S.__webglFramebuffer,w,0);else if(z){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),ve(S.__webglDepthbuffer[ee],w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ve(S.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(w,S,z){const ee=n.get(w);S!==void 0&&q(ee.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Be(w)}function We(w){const S=w.texture,z=n.get(w),ee=n.get(S);w.addEventListener("dispose",B),F(w);const J=w.textures,le=w.isWebGLCubeRenderTarget===!0,me=J.length>1;if(me||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,a.memory.textures++),le){z.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){z.__webglFramebuffer[ne]=[];for(let ae=0;ae<S.mipmaps.length;ae++)z.__webglFramebuffer[ne][ae]=i.createFramebuffer()}else z.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)z.__webglFramebuffer[ne]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(me)for(let ne=0,ae=J.length;ne<ae;ne++){const Se=n.get(J[ne]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(w.samples>0&&Me(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ne=0;ne<J.length;ne++){const ae=J[ne];z.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ne]);const Se=r.convert(ae.format,ae.colorSpace),O=r.convert(ae.type),ce=R(ae.internalFormat,Se,O,ae.normalized,ae.colorSpace,w.isXRRenderTarget===!0),re=je(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,z.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ve(z.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Le(i.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)q(z.__webglFramebuffer[ne][ae],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ae);else q(z.__webglFramebuffer[ne],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);M(S)?y(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ne=0,ae=J.length;ne<ae;ne++){const Se=J[ne],O=n.get(Se);let ce=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ce=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,O.__webglTexture),Le(ce,Se),q(z.__webglFramebuffer,w,Se,i.COLOR_ATTACHMENT0+ne,ce,0),M(Se)&&y(ce)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ee.__webglTexture),Le(ne,S),S.mipmaps.length>0)for(let ae=0;ae<S.mipmaps.length;ae++)q(z.__webglFramebuffer[ae],w,S,i.COLOR_ATTACHMENT0,ne,ae);else q(z.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,ne,0);M(S)?y(ne):S.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Be(w)}function H(w){const S=w.textures;for(let z=0,ee=S.length;z<ee;z++){const J=S[z];if(M(J)&&J.mipmapsAutoUpdate===!0){const le=A(w),me=n.get(J).__webglTexture;t.bindTexture(le,me),y(le),t.unbindTexture()}}}const ke=[];function Ye(w){if(w.samples>0){if(Me(w)===!1){const S=w.textures,z=w.width,ee=w.height;let J=i.COLOR_BUFFER_BIT;const le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(w),ne=S.length>1;if(ne)for(let Se=0;Se<S.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Se=0;Se<S.length;Se++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);const O=n.get(S[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,z,ee,0,0,z,ee,J,i.NEAREST),c===!0&&(ke.length=0,ke.push(i.COLOR_ATTACHMENT0+Se),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&ke.push(le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Se=0;Se<S.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,me.__webglColorRenderbuffer[Se]);const O=n.get(S[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&c){const S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function je(w){return Math.min(s.maxSamples,w.samples)}function Me(w){const S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(w){const S=a.render.frame;h.get(w)!==S&&(h.set(w,S),w.update())}function Q(w,S){const z=w.colorSpace,ee=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==sa&&z!==zn&&(ft.getTransfer(z)===St?(ee!==Gn||J!==Mn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",z)),S}function k(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=oe,this.resetTextureUnits=V,this.getTextureUnits=X,this.setTextureUnits=K,this.setTexture2D=de,this.setTexture2DArray=he,this.setTexture3D=xe,this.setTextureCube=ge,this.rebindTextures=De,this.setupRenderTarget=We,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Me,this.dispose=U}function Yv(i,e){function t(n,s=zn){let r;const a=ft.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Wh)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===fl)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Yh)return i.ALPHA;if(n===$h)return i.RGB;if(n===Gn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Mi)return i.DEPTH_STENCIL;if(n===gl)return i.RED;if(n===vl)return i.RED_INTEGER;if(n===Fi)return i.RG;if(n===xl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===Kr||n===Jr||n===Qr||n===jr)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mo||n===So||n===yo||n===bo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===Eo||n===To||n===Ao||n===Ro||n===na||n===Co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===Eo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===To)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===na)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Po||n===Lo||n===Io||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Go||n===Ho||n===Vo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Io)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ho)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===ia||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const $v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`;class Kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new hu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new wt({vertexShader:$v,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new Pt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jv extends Bi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const v=typeof XRWebGLBinding<"u",p=new Kv,g={},_=t.getContextAttributes();let M=null,y=null;const A=[],R=[],x=new ue;let b=null,F=null;const L=new wn;L.viewport=new Lt;const D=new wn;D.viewport=new Lt;const B=[L,D],$=new ap;let N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=A[Y];return de===void 0&&(de=new Ia,A[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=A[Y];return de===void 0&&(de=new Ia,A[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=A[Y];return de===void 0&&(de=new Ia,A[Y]=de),de.getHandSpace()};function G(Y){const de=R.indexOf(Y.inputSource);if(de===-1)return;const he=A[de];he!==void 0&&(he.update(Y.inputSource,Y.frame,l||a),he.dispatchEvent({type:Y.type,data:Y.inputSource}))}function C(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",I);for(let Y=0;Y<A.length;Y++){const de=R[Y];de!==null&&(R[Y]=null,A[Y].disconnect(de))}N=null,U=null,p.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(M),f=null,d=null,u=null,s=null,y=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),F!==null){const Y=F.camera;Y.fov=F.fov,Y.zoom=F.zoom,Y.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",C),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,xe=null,ge=null;_.depth&&(ge=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?Mi:yi,xe=_.stencil?fs:Xn);const ye={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ye),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new gn(d.textureWidth,d.textureHeight,{format:Gn,type:Mn,depthTexture:new ps(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new gn(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function I(Y){for(let de=0;de<Y.removed.length;de++){const he=Y.removed[de],xe=R.indexOf(he);xe>=0&&(R[xe]=null,A[xe].disconnect(he))}for(let de=0;de<Y.added.length;de++){const he=Y.added[de];let xe=R.indexOf(he);if(xe===-1){for(let ye=0;ye<A.length;ye++)if(ye>=R.length){R.push(he),xe=ye;break}else if(R[ye]===null){R[ye]=he,xe=ye;break}if(xe===-1)break}const ge=A[xe];ge&&ge.connect(he)}}function P(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let de=Y.near,he=Y.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(he=p.depthFar)),$.near=D.near=L.near=de,$.far=D.far=L.far=he,(N!==$.near||U!==$.far)&&(s.updateRenderState({depthNear:$.near,depthFar:$.far}),N=$.near,U=$.far),$.layers.mask=Y.layers.mask|6,L.layers.mask=$.layers.mask&-5,D.layers.mask=$.layers.mask&-3;const xe=Y.parent,ge=$.cameras;P($,xe);for(let ye=0;ye<ge.length;ye++)P(ge[ye],xe);$.projectionMatrix.copy(L.projectionMatrix),$.projectionMatrixInverse.copy(L.projectionMatrixInverse),F===null&&Y.isPerspectiveCamera&&(F={camera:Y,fov:Y.fov,zoom:Y.zoom}),V(Y,$,xe)};function V(Y,de,he){he===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(he.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Js*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh($)},this.getCameraTexture=function(Y){return g[Y]};let X=null;function K(Y,de){if(h=de.getViewerPose(l||a),m=de,h!==null){const he=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let xe=!1;he.length!==$.cameras.length&&($.cameras.length=0,xe=!0);for(let Ae=0;Ae<he.length;Ae++){const Le=he[Ae];let Re=null;if(f!==null)Re=f.getViewport(Le);else{const fe=u.getViewSubImage(d,Le);Re=fe.viewport,Ae===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let se=B[Ae];se===void 0&&(se=new wn,se.layers.enable(Ae),se.viewport=new Lt,B[Ae]=se),se.matrix.fromArray(Le.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Le.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Re.x,Re.y,Re.width,Re.height),Ae===0&&($.matrix.copy(se.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),xe===!0&&$.cameras.push(se)}const ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();const Ae=u.getDepthInformation(he[0]);Ae&&Ae.isValid&&Ae.texture&&p.init(Ae,s.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let Ae=0;Ae<he.length;Ae++){const Le=he[Ae].camera;if(Le){let Re=g[Le];Re||(Re=new hu,g[Le]=Re);const se=u.getCameraImage(Le);Re.sourceTexture=se}}}}for(let he=0;he<A.length;he++){const xe=R[he],ge=A[he];xe!==null&&ge!==void 0&&ge.update(xe,de,l||a)}X&&X(Y,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}const oe=new bu;oe.setAnimationLoop(K),this.setAnimationLoop=function(Y){X=Y},this.dispose=function(){}}}const Qv=new at,Du=new et;Du.set(-1,0,0,0,1,0,0,0,1);function jv(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,_u(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,_,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Qt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Qt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=e.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Qv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Du),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Qt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ex(i,e,t,n){let s={},r={};function a(_,M){const y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(m(_),y=c(_),s[_.id]=y,_.addEventListener("dispose",p));const A=M.program;n.updateUBOMapping(_,A);const R=e.render.frame;r[_.id]!==R&&(l(_),r[_.id]=R)}function c(_){const M=i.createBuffer(),y=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){const M=s[_.id],y=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,x=y.length;R<x;R++){const b=y[R];if(Array.isArray(b))for(let F=0,L=b.length;F<L;F++)h(b[F],R,F,A);else h(b,R,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,A){if(d(_,M,y,A)===!0){const R=_.__offset,x=_.value;if(Array.isArray(x)){let b=0;for(let F=0;F<x.length;F++){const L=x[F],D=v(L,!0);u(L,_.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,R,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,A){const R=_.value,x=M+"_"+y;if(Array.isArray(R)){A[x]===void 0&&(A[x]=[]);const b=A[x];let F=!1;for(let L=0;L<R.length;L++)f(R[L],b,L)===!0&&(F=!0);return F}return f(R,A,x)}function f(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{const A=M[y];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){const M=_.uniforms;let y=0;const A=16;for(let x=0,b=M.length;x<b;x++){const F=Array.isArray(M[x])?M[x]:[M[x]];for(let L=0,D=F.length;L<D;L++){const B=F[L],$=Array.isArray(B.value)?B.value:[B.value],N=Array.isArray(M[x])||Array.isArray(B.value);let U=y;for(let C=0,I=$.length;C<I;C++){const P=$[C],V=v(P,N),X=y%A,K=X%V.boundary,oe=X+K;y+=K,oe!==0&&A-oe<V.storage&&(y+=A-oe),C===0&&(U=y),y+=V.storage}const G=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new G((y-U)/Float32Array.BYTES_PER_ELEMENT),B.__offset=U}}const R=y%A;return R>0&&(y+=A-R),_.__size=y,_.__cache={},this}function v(_,M){const y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){const M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(const _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}const tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Un=null;function nx(){return Un===null&&(Un=new ou(tx,16,16,Fi,mn),Un.name="DFG_LUT",Un.minFilter=$t,Un.magFilter=$t,Un.wrapS=dn,Un.wrapT=dn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}class ix{constructor(e={}){const{canvas:t=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Mn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const v=f,p=new Set([_l,xl,vl]),g=new Set([Mn,Xn,$s,fs,pl,ml]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let A=null,R=null;const x=[],b=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const L=this;let D=!1,B=null,$=null,N=null,U=null;this._outputColorSpace=mt;let G=0,C=0,I=null,P=-1,V=null;const X=new Lt,K=new Lt;let oe=null;const Y=new _e(0);let de=0,he=t.width,xe=t.height,ge=1,ye=null,Oe=null;const Ae=new Lt(0,0,he,xe),Le=new Lt(0,0,he,xe);let Re=!1;const se=new Qs,fe=new Tl;let Z=!1,pe=!1;const q=new at,ve=new E,Ce=new Lt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function We(){return I===null?ge:1}let H=n;function ke(T,W){return t.getContext(T,W)}let Ye,je,Me,ht,Q,k,w,S,z,ee,J,le,me,ne,ae,Se,O,ce,re,Ee,we,Te,Ze;try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${al}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),H===null){const W="webgl2";if(H=ke(W,T),H===null)throw ke(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(T){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),gt("WebGLRenderer: "+T.message),T}function ot(){Ye=new ag(H),Ye.init(),we=new Yv(H,Ye),je=new Z0(H,Ye,e,we),Me=new Xv(H,Ye),je.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),$=H.createFramebuffer(),N=H.createFramebuffer(),U=H.createFramebuffer(),ht=new cg(H),Q=new Lv,k=new qv(H,Ye,Me,Q,je,we,ht),w=new rg(L),S=new up(H),Te=new Y0(H,S),z=new og(H,S,ht,Te),ee=new ug(H,z,S,Te,ht),ce=new hg(H,je,k),ae=new K0(Q),J=new Pv(L,w,Ye,je,Te,ae),le=new jv(L,Q),me=new Dv,ne=new zv(Ye),O=new q0(L,w,Me,ee,m,c),Se=new Wv(L,ee,je),Ze=new ex(H,ht,je,Me),re=new $0(H,Ye,ht),Ee=new lg(H,Ye,ht),ht.programs=J.programs,L.capabilities=je,L.extensions=Ye,L.properties=Q,L.renderLists=me,L.shadowMap=Se,L.state=Me,L.info=ht}v!==Mn&&(F=new fg(v,t.width,t.height,o,s,r));const be=new Jv(L,H);this.xr=be,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const T=Ye.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Ye.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(he,xe,!1))},this.getSize=function(T){return T.set(he,xe)},this.setSize=function(T,W,ie=!0){if(be.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}he=T,xe=W,t.width=Math.floor(T*ge),t.height=Math.floor(W*ge),ie===!0&&(t.style.width=T+"px",t.style.height=W+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,T,W)},this.getDrawingBufferSize=function(T){return T.set(he*ge,xe*ge).floor()},this.setDrawingBufferSize=function(T,W,ie){he=T,xe=W,ge=ie,t.width=Math.floor(T*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,T,W)},this.setEffects=function(T){if(v===Mn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let W=0;W<T.length;W++)if(T[W].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,W,ie,j){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,W,ie,j),Me.viewport(X.copy(Ae).multiplyScalar(We()).round())},this.getScissor=function(T){return T.copy(Le)},this.setScissor=function(T,W,ie,j){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,W,ie,j),Me.scissor(K.copy(Le).multiplyScalar(We()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(T){Me.setScissorTest(Re=T)},this.setOpaqueSort=function(T){ye=T},this.setTransparentSort=function(T){Oe=T},this.getClearColor=function(T){return T.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,ie=!0){let j=0;if(T){let te=!1;if(I!==null){const Ie=I.texture.format;te=p.has(Ie)}if(te){const Ie=I.texture.type,ze=g.has(Ie),Pe=O.getClearColor(),Fe=O.getClearAlpha(),qe=Pe.r,tt=Pe.g,ut=Pe.b;ze?(_[0]=qe,_[1]=tt,_[2]=ut,_[3]=Fe,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=qe,M[1]=tt,M[2]=ut,M[3]=Fe,H.clearBufferiv(H.COLOR,0,M))}else j|=H.COLOR_BUFFER_BIT}W&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),B=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),O.dispose(),me.dispose(),ne.dispose(),k.dispose(),Q.dispose(),w.dispose(),ee.dispose(),z.dispose(),Te.dispose(),Ze.dispose(),J.dispose(),be.dispose(),be.removeEventListener("sessionstart",Xl),be.removeEventListener("sessionend",ql),Ei.stop()};function Ke(T){T.preventDefault(),aa("WebGLRenderer: Context Lost."),D=!0}function st(){aa("WebGLRenderer: Context Restored."),D=!1;const T=ht.autoReset,W=Se.enabled,ie=Se.autoUpdate,j=Se.needsUpdate,te=Se.type;ot(),ht.autoReset=T,Se.enabled=W,Se.autoUpdate=ie,Se.needsUpdate=j,Se.type=te}function Ne(T){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function yt(T){const W=T.target;W.removeEventListener("dispose",yt),Ht(W)}function Ht(T){hi(T),Q.remove(T)}function hi(T){const W=Q.get(T).programs;W!==void 0&&(W.forEach(function(ie){J.releaseProgram(ie)}),T.isShaderMaterial&&J.releaseShaderCache(T))}this.renderBufferDirect=function(T,W,ie,j,te,Ie){W===null&&(W=Be);const ze=te.isMesh&&te.matrixWorld.determinantAffine()<0,Pe=Wu(T,W,ie,j,te);Me.setMaterial(j,ze);let Fe=ie.index,qe=1;if(j.wireframe===!0){if(Fe=z.getWireframeAttribute(ie),Fe===void 0)return;qe=2}const tt=ie.drawRange,ut=ie.attributes.position;let Ge=tt.start*qe,dt=(tt.start+tt.count)*qe;Ie!==null&&(Ge=Math.max(Ge,Ie.start*qe),dt=Math.min(dt,(Ie.start+Ie.count)*qe)),Fe!==null?(Ge=Math.max(Ge,0),dt=Math.min(dt,Fe.count)):ut!=null&&(Ge=Math.max(Ge,0),dt=Math.min(dt,ut.count));const Ft=dt-Ge;if(Ft<0||Ft===1/0)return;Te.setup(te,j,Pe,ie,Fe);let Et,bt=re;if(Fe!==null&&(Et=S.get(Fe),bt=Ee,bt.setIndex(Et)),te.isMesh)j.wireframe===!0?(Me.setLineWidth(j.wireframeLinewidth*We()),bt.setMode(H.LINES)):bt.setMode(H.TRIANGLES);else if(te.isLine){let en=j.linewidth;en===void 0&&(en=1),Me.setLineWidth(en*We()),te.isLineSegments?bt.setMode(H.LINES):te.isLineLoop?bt.setMode(H.LINE_LOOP):bt.setMode(H.LINE_STRIP)}else te.isPoints?bt.setMode(H.POINTS):te.isSprite&&bt.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))bt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const en=te._multiDrawStarts,He=te._multiDrawCounts,an=te._multiDrawCount,_t=Fe?S.get(Fe).bytesPerElement:1,Ti=Q.get(j).currentProgram.getUniforms();for(let tn=0;tn<an;tn++)Ti.setValue(H,"_gl_DrawID",tn),bt.render(en[tn]/_t,He[tn])}else if(te.isInstancedMesh)bt.renderInstances(Ge,Ft,te.count);else if(ie.isInstancedBufferGeometry){const en=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,He=Math.min(ie.instanceCount,en);bt.renderInstances(Ge,Ft,He)}else bt.render(Ge,Ft)};function Wl(T,W,ie,j){B!==null&&T.isNodeMaterial&&B.setObject(j,T),Z===!0&&ae.setState(T,ie,!1),T.transparent===!0&&T.side===vt&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,bs(T,W,j),T.side=Ui,T.needsUpdate=!0,bs(T,W,j),T.side=vt):bs(T,W,j)}this.compile=function(T,W,ie=null){ie===null&&(ie=T),B!==null&&B.renderStart(T,W,ie),R=ne.get(ie),R.init(W),b.push(R),ie.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),T!==ie&&T.traverseVisible(function(te){te.isLight&&te.layers.test(W.layers)&&(R.pushLight(te),te.castShadow&&R.pushShadow(te))}),R.setupLights(),B!==null&&B.updateLights(R.state.lightsArray),pe=this.localClippingEnabled,Z=ae.init(this.clippingPlanes,pe),Z===!0&&ae.setGlobalState(this.clippingPlanes,W),B!==null&&Se.render(R.state.shadowsArray,ie,W);const j=new Set;return T.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Ie=te.material;if(Ie)if(Array.isArray(Ie))for(let ze=0;ze<Ie.length;ze++){const Pe=Ie[ze];Wl(Pe,ie,W,te),j.add(Pe)}else Wl(Ie,ie,W,te),j.add(Ie)}),R=b.pop(),B!==null&&B.renderEnd(),j},this.compileAsync=function(T,W,ie=null){const j=this.compile(T,W,ie);return new Promise(te=>{function Ie(){if(j.forEach(function(ze){const Fe=Q.get(ze).currentProgram;(Fe===void 0||Fe.isReady())&&j.delete(ze)}),j.size===0){te(T);return}setTimeout(Ie,10)}Ye.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let Sa=null;function Hu(T){Sa&&Sa(T)}function Xl(){Ei.stop()}function ql(){Ei.start()}const Ei=new bu;Ei.setAnimationLoop(Hu),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(T){Sa=T,be.setAnimationLoop(T),T===null?Ei.stop():Ei.start()},be.addEventListener("sessionstart",Xl),be.addEventListener("sessionend",ql),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(T,W);const ie=be.enabled===!0&&be.isPresenting===!0,j=F!==null&&(I===null||ie)&&F.begin(L,I);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(be.cameraAutoUpdate===!0&&be.updateCamera(W),W=be.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,W,I),R=ne.get(T,b.length),R.init(W),R.state.textureUnits=k.getTextureUnits(),b.push(R),q.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?fe.setFromArrayCamera(W):se.setFromProjectionMatrix(q,In,W.reversedDepth),pe=this.localClippingEnabled,Z=ae.init(this.clippingPlanes,pe),A=me.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,be.enabled===!0&&be.isPresenting===!0){const ze=L.xr.getDepthSensingMesh();ze!==null&&ya(ze,W,-1/0,L.sortObjects)}ya(T,W,0,L.sortObjects),A.finish(),B!==null&&B.updateLights(R.state.lightsArray),L.sortObjects===!0&&A.sort(ye,Oe),De=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,De&&O.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ae.beginShadows();const te=R.state.shadowsArray;if(Se.render(te,T,W),Z===!0&&ae.endShadows(),(j&&F.hasRenderPass())===!1){const ze=A.opaque,Pe=A.transmissive;if(R.setupLights(),W.isArrayCamera){const Fe=W.cameras;if(Pe.length>0)for(let qe=0,tt=Fe.length;qe<tt;qe++){const ut=Fe[qe];$l(ze,Pe,T,ut)}De&&O.render(T);for(let qe=0,tt=Fe.length;qe<tt;qe++){const ut=Fe[qe];Yl(A,T,ut,ut.viewport)}}else Pe.length>0&&$l(ze,Pe,T,W),De&&O.render(T),Yl(A,T,W)}I!==null&&C===0&&(k.updateMultisampleRenderTarget(I),k.updateRenderTargetMipmap(I)),j&&F.end(L),T.isScene===!0&&T.onAfterRender(L,T,W),Te.resetDefaultState(),P=-1,V=null,b.pop(),b.length>0?(R=b[b.length-1],k.setTextureUnits(R.state.textureUnits),Z===!0&&ae.setGlobalState(L.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,B!==null&&B.renderEnd()};function ya(T,W,ie,j){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)ie=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){const ze=W.isArrayCamera?fe:se;if(!T.frustumCulled||T.intersectsFrustum(ze)){j&&Ce.setFromMatrixPosition(T.matrixWorld).applyMatrix4(q);const Pe=ee.update(T),Fe=T.material;Fe.visible&&A.push(T,Pe,Fe,ie,Ce.z,null,W)}}else if(T.isMesh||T.isLine||T.isPoints){const ze=W.isArrayCamera?fe:se;if(!T.frustumCulled||T.intersectsFrustum(ze)){const Pe=ee.update(T),Fe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ce.copy(T.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ce.copy(Pe.boundingSphere.center)),Ce.applyMatrix4(T.matrixWorld).applyMatrix4(q)),Array.isArray(Fe)){const qe=Pe.groups;for(let tt=0,ut=qe.length;tt<ut;tt++){const Ge=qe[tt],dt=Fe[Ge.materialIndex];dt&&dt.visible&&A.push(T,Pe,dt,ie,Ce.z,Ge,W)}}else Fe.visible&&A.push(T,Pe,Fe,ie,Ce.z,null,W)}}}const Ie=T.children;for(let ze=0,Pe=Ie.length;ze<Pe;ze++)ya(Ie[ze],W,ie,j)}function Yl(T,W,ie,j){const{opaque:te,transmissive:Ie,transparent:ze}=T;R.setupLightsView(ie),Z===!0&&ae.setGlobalState(L.clippingPlanes,ie),j&&Me.viewport(X.copy(j)),te.length>0&&cr(te,W,ie),Ie.length>0&&cr(Ie,W,ie),ze.length>0&&cr(ze,W,ie),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function $l(T,W,ie,j){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[j.id]===void 0){const Ge=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[j.id]=new gn(1,1,{generateMipmaps:!0,type:Ge?mn:Mn,minFilter:pn,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ft.workingColorSpace})}const Ie=R.state.transmissionRenderTarget[j.id],ze=j.viewport||X;Ie.setSize(ze.z*L.transmissionResolutionScale,ze.w*L.transmissionResolutionScale);const Pe=L.getRenderTarget(),Fe=L.getActiveCubeFace(),qe=L.getActiveMipmapLevel();L.setRenderTarget(Ie),L.getClearColor(Y),de=L.getClearAlpha(),de<1&&L.setClearColor(16777215,.5),L.clear(),De&&O.render(ie);const tt=L.toneMapping;L.toneMapping=si;const ut=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),R.setupLightsView(j),Z===!0&&ae.setGlobalState(L.clippingPlanes,j),cr(T,ie,j),k.updateMultisampleRenderTarget(Ie),k.updateRenderTargetMipmap(Ie),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let dt=0,Ft=W.length;dt<Ft;dt++){const Et=W[dt],{object:bt,geometry:en,material:He,group:an}=Et;if(He.side===vt&&bt.layers.test(j.layers)){const _t=He.side;He.side=Qt,He.needsUpdate=!0,Zl(bt,ie,j,en,He,an),He.side=_t,He.needsUpdate=!0,Ge=!0}}Ge===!0&&(k.updateMultisampleRenderTarget(Ie),k.updateRenderTargetMipmap(Ie))}L.setRenderTarget(Pe,Fe,qe),L.setClearColor(Y,de),ut!==void 0&&(j.viewport=ut),L.toneMapping=tt}function cr(T,W,ie){const j=W.isScene===!0?W.overrideMaterial:null;for(let te=0,Ie=T.length;te<Ie;te++){const ze=T[te],{object:Pe,geometry:Fe,group:qe}=ze;let tt=ze.material;tt.allowOverride===!0&&j!==null&&(tt=j),Pe.layers.test(ie.layers)&&Zl(Pe,W,ie,Fe,tt,qe)}}function Zl(T,W,ie,j,te,Ie){B!==null&&te.isNodeMaterial&&B.setObject(T,te),T.onBeforeRender(L,W,ie,j,te,Ie),T.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),te.onBeforeRender(L,W,ie,j,T,Ie),te.transparent===!0&&te.side===vt&&te.forceSinglePass===!1?(te.side=Qt,te.needsUpdate=!0,L.renderBufferDirect(ie,W,j,te,T,Ie),te.side=Ui,te.needsUpdate=!0,L.renderBufferDirect(ie,W,j,te,T,Ie),te.side=vt):L.renderBufferDirect(ie,W,j,te,T,Ie),T.onAfterRender(L,W,ie,j,te,Ie)}function Kl(T){let W=0;for(const ie of T)ie.texture!==null&&W++;return W}function bs(T,W,ie){W.isScene!==!0&&(W=Be);const j=Q.get(T),te=R.state.lights,Ie=R.state.shadowsArray,ze=te.state.version,Pe=J.getParameters(T,te.state,Ie,W,ie,R.state.lightProbeGridArray),Fe=J.getProgramCacheKey(Pe);let qe=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?W.environment:null,j.fog=W.fog;const tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=w.get(T.envMap||j.environment,tt),j.envMapRotation=j.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,qe===void 0&&(T.addEventListener("dispose",yt),qe=new Map,j.programs=qe,j.programVariants=new Map);let ut=qe.get(Fe);if(ut!==void 0){if(j.currentProgram===ut&&j.lightsStateVersion===ze)return Ql(T,Pe),ut}else Pe.uniforms=J.getUniforms(T),B!==null&&T.isNodeMaterial&&B.build(T,ie,Pe),T.onBeforeCompile(Pe,L),ut=J.acquireProgram(Pe,Fe),qe.set(Fe,ut),j.uniforms=Pe.uniforms;const Ge=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ge.clippingPlanes=ae.uniform),Ql(T,Pe),j.needsLights=qu(T),j.lightsStateVersion=ze,j.needsLights&&(Ge.ambientLightColor.value=te.state.ambient,Ge.lightProbe.value=te.state.probe,Ge.sunLights.value=te.state.sun,Ge.sunLightShadows.value=te.state.sunShadow,Ge.directionalLights.value=te.state.directional,Ge.directionalLightShadows.value=te.state.directionalShadow,Ge.spotLights.value=te.state.spot,Ge.spotLightShadows.value=te.state.spotShadow,Ge.rectAreaLights.value=te.state.rectArea,Ge.ltc_1.value=te.state.rectAreaLTC1,Ge.ltc_2.value=te.state.rectAreaLTC2,Ge.pointLights.value=te.state.point,Ge.pointLightShadows.value=te.state.pointShadow,Ge.hemisphereLights.value=te.state.hemi,Ge.sunShadowMatrix.value=te.state.sunShadowMatrix,Ge.sunShadowCascade.value=te.state.sunShadowCascade,Ge.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ge.spotLightMatrix.value=te.state.spotLightMatrix,Ge.spotLightMap.value=te.state.spotLightMap,Ge.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=Kl(R.state.lightProbeGridArray),j.currentProgram=ut,j.uniformsList=null,ut}function Vu(T,W,ie,j,te){const Ie=Q.get(T),ze=Ie.currentProgram.id+","+j+","+te;let Pe=Ie.programVariants.get(ze);return Pe===void 0?(Pe=bs(T,W,ie),Ie.programVariants.set(ze,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=j,Ie.toneMapping=te),Pe}function Jl(T){if(T.uniformsList===null){const W=T.currentProgram.getUniforms();T.uniformsList=ea.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Ql(T,W){const ie=Q.get(T);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function Wu(T,W,ie,j,te){W.isScene!==!0&&(W=Be),k.resetTextureUnits();const Ie=W.fog,ze=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?W.environment:null,Pe=I===null?L.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ft.workingColorSpace,Fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,qe=w.get(j.envMap||ze,Fe),tt=j.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,ut=!!ie.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ge=!!ie.morphAttributes.position,dt=!!ie.morphAttributes.normal,Ft=!!ie.morphAttributes.color;let Et=si;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Et=L.toneMapping);const bt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,en=bt!==void 0?bt.length:0,He=Q.get(j),an=R.state.lights;if(Z===!0&&(pe===!0||T!==V)){const Ct=T===V&&j.id===P;ae.setState(j,T,Ct)}let _t=!1,Ti=!1;j.version===He.__version?He.needsLights&&He.lightsStateVersion!==an.state.version||te.isBatchedMesh&&He.batching===!1||!te.isBatchedMesh&&He.batching===!0||te.isBatchedMesh&&He.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&He.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&He.instancing===!1||!te.isInstancedMesh&&He.instancing===!0||te.isSkinnedMesh&&He.skinning===!1||!te.isSkinnedMesh&&He.skinning===!0||te.isInstancedMesh&&He.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&He.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&He.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&He.instancingMorph===!1&&te.morphTexture!==null||He.envMap!==qe||j.fog===!0&&He.fog!==Ie||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ae.numPlanes||He.numIntersection!==ae.numIntersection)||He.vertexAlphas!==tt||He.vertexTangents!==ut||He.morphTargets!==Ge||He.morphNormals!==dt||He.morphColors!==Ft||He.morphTargetsCount!==en||He.numLightProbeGrids!==Kl(R.state.lightProbeGridArray)?_t=!0:(He.outputColorSpace!==Pe||He.toneMapping!==Et)&&(Ti=!0):(_t=!0,He.__version=j.version);let tn=He.currentProgram;(_t===!0||Ti===!0)&&(tn=Ti===!0?Vu(j,W,te,Pe,Et):bs(j,W,te),B&&j.isNodeMaterial&&B.onUpdateProgram(j,tn,He));let hr=!1,ui=!1,Ai=!1;const xt=tn.getUniforms(),Zt=He.uniforms;if(Me.useProgram(tn.program)&&(hr=!0,ui=!0,Ai=!0),j.id!==P&&(P=j.id,ui=!0),hr||V!==T){Me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),xt.setValue(H,"projectionMatrix",T.projectionMatrix),xt.setValue(H,"viewMatrix",T.matrixWorldInverse);const Vt=xt.map.cameraPosition;Vt!==void 0&&Vt.setValue(H,ve.setFromMatrixPosition(T.matrixWorld)),je.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&xt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),V!==T&&(V=T,ui=!0,Ai=!0)}if(He.needsLights&&(an.state.sunShadowMap.length>0&&xt.setValue(H,"sunShadowMap",an.state.sunShadowMap,k),an.state.directionalShadowMap.length>0&&xt.setValue(H,"directionalShadowMap",an.state.directionalShadowMap,k),an.state.spotShadowMap.length>0&&xt.setValue(H,"spotShadowMap",an.state.spotShadowMap,k),an.state.pointShadowMap.length>0&&xt.setValue(H,"pointShadowMap",an.state.pointShadowMap,k)),te.isSkinnedMesh){xt.setOptional(H,te,"bindMatrix"),xt.setOptional(H,te,"bindMatrixInverse");const Ct=te.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),xt.setValue(H,"boneTexture",Ct.boneTexture,k))}te.isBatchedMesh&&(xt.setOptional(H,te,"batchingTexture"),xt.setValue(H,"batchingTexture",te._matricesTexture,k),xt.setOptional(H,te,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",te._indirectTexture,k),xt.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",te._colorsTexture,k));const Tn=ie.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&ce.update(te,ie,tn),(ui||He.receiveShadow!==te.receiveShadow)&&(He.receiveShadow=te.receiveShadow,xt.setValue(H,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&W.environment!==null&&(Zt.envMapIntensity.value=W.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=nx()),ui){if(xt.setValue(H,"toneMappingExposure",L.toneMappingExposure),He.needsLights&&Xu(Zt,Ai),Ie&&j.fog===!0&&le.refreshFogUniforms(Zt,Ie),le.refreshMaterialUniforms(Zt,j,ge,xe,R.state.transmissionRenderTarget[T.id]),He.needsLights&&He.numLightProbeGrids>0){const Ct=y;let Vt=0;for(const Zn of R.state.lightProbeGridArray)Zn.texture!==null&&(Ct.textures[Vt]=Zn.texture,Ct.min[Vt]=Zn.boundingBox.min,Ct.max[Vt]=Zn.boundingBox.max,Ct.resolution[Vt]=Zn.resolution,Vt++);for(const Zn in Ct)Ct[Zn].length=Vt;Zt.probesSH.value=Ct.textures,Zt.probesMin.value=Ct.min,Zt.probesMax.value=Ct.max,Zt.probesResolution.value=Ct.resolution}ea.upload(H,Jl(He),Zt,k)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ea.upload(H,Jl(He),Zt,k),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&xt.setValue(H,"center",te.center),xt.setValue(H,"modelViewMatrix",te.modelViewMatrix),xt.setValue(H,"normalMatrix",te.normalMatrix),xt.setValue(H,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){const Ct=j.uniformsGroups;for(let Vt=0,Zn=Ct.length;Vt<Zn;Vt++){const ec=Ct[Vt];Ze.update(ec,tn),Ze.bind(ec,tn)}}return tn}function Xu(T,W){T.ambientLightColor.needsUpdate=W,T.lightProbe.needsUpdate=W,T.sunLights.needsUpdate=W,T.sunLightShadows.needsUpdate=W,T.directionalLights.needsUpdate=W,T.directionalLightShadows.needsUpdate=W,T.pointLights.needsUpdate=W,T.pointLightShadows.needsUpdate=W,T.spotLights.needsUpdate=W,T.spotLightShadows.needsUpdate=W,T.rectAreaLights.needsUpdate=W,T.hemisphereLights.needsUpdate=W}function qu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,W,ie){const j=Q.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Q.get(T.texture).__webglTexture=W,Q.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ie,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){const ie=Q.get(T);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(T,W=0,ie=0){I=T,G=W,C=ie;let j=null,te=!1,Ie=!1;if(T){const Pe=Q.get(T);if(Pe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),X.copy(T.viewport),K.copy(T.scissor),oe=T.scissorTest,Me.viewport(X),Me.scissor(K),Me.setScissorTest(oe),P=-1;return}else if(Pe.__webglFramebuffer===void 0)k.setupRenderTarget(T);else if(Pe.__hasExternalTextures)k.rebindTextures(T,Q.get(T.texture).__webglTexture,Q.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const tt=T.depthTexture;if(Pe.__boundDepthTexture!==tt){if(tt!==null&&Q.has(tt)&&(T.width!==tt.image.width||T.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(T)}}const Fe=T.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ie=!0);const qe=Q.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?j=qe[W][ie]:j=qe[W],te=!0):T.samples>0&&k.useMultisampledRTT(T)===!1?j=Q.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?j=qe[ie]:j=qe,X.copy(T.viewport),K.copy(T.scissor),oe=T.scissorTest}else X.copy(Ae).multiplyScalar(ge).floor(),K.copy(Le).multiplyScalar(ge).floor(),oe=Re;if(ie!==0&&(j=$),Me.bindFramebuffer(H.FRAMEBUFFER,j)&&Me.drawBuffers(T,j),Me.viewport(X),Me.scissor(K),Me.setScissorTest(oe),te){const Pe=Q.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+W,Pe.__webglTexture,ie)}else if(Ie){const Pe=W;for(let Fe=0;Fe<T.textures.length;Fe++){const qe=Q.get(T.textures[Fe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Fe,qe.__webglTexture,ie,Pe)}}else if(T!==null&&ie!==0){const Pe=Q.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,ie)}P=-1};function jl(T){const W=Q.get(T);return(W.__readFormat!==T.format||W.__readType!==T.type)&&(W.__readFormat=T.format,W.__readType=T.type,W.__formatReadable=je.textureFormatReadable(T.format),W.__typeReadable=je.textureTypeReadable(T.type)),W}this.readRenderTargetPixels=function(T,W,ie,j,te,Ie,ze,Pe=0){if(!(T&&T.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Me.bindFramebuffer(H.FRAMEBUFFER,Fe);try{const qe=T.textures[Pe],tt=qe.format,ut=qe.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const Ge=jl(qe);if(Ge.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ge.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=T.width-j&&ie>=0&&ie<=T.height-te&&H.readPixels(W,ie,j,te,we.convert(tt),we.convert(ut),Ie)}finally{const qe=I!==null?Q.get(I).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(T,W,ie,j,te,Ie,ze,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Q.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ze!==void 0&&(Fe=Fe[ze],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(W>=0&&W<=T.width-j&&ie>=0&&ie<=T.height-te){Me.bindFramebuffer(H.FRAMEBUFFER,Fe);const qe=T.textures[Pe],tt=qe.format,ut=qe.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const Ge=jl(qe);if(Ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(W,ie,j,te,we.convert(tt),we.convert(ut),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Ft=I!==null?Q.get(I).__webglFramebuffer:null;Me.bindFramebuffer(H.FRAMEBUFFER,Ft);const Et=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ad(H,Et,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(Et),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,W=null,ie=0){const j=Math.pow(2,-ie),te=Math.floor(T.image.width*j),Ie=Math.floor(T.image.height*j),ze=W!==null?W.x:0,Pe=W!==null?W.y:0;k.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,ie,0,0,ze,Pe,te,Ie),Me.unbindTexture()},this.copyTextureToTexture=function(T,W,ie=null,j=null,te=0,Ie=0){let ze,Pe,Fe,qe,tt,ut,Ge,dt,Ft;const Et=T.isCompressedTexture?T.mipmaps[Ie]:T.image;if(ie!==null)ze=ie.max.x-ie.min.x,Pe=ie.max.y-ie.min.y,Fe=ie.isBox3?ie.max.z-ie.min.z:1,qe=ie.min.x,tt=ie.min.y,ut=ie.isBox3?ie.min.z:0;else{const xt=Math.pow(2,-te);ze=Math.floor(Et.width*xt),Pe=Math.floor(Et.height*xt),T.isDataArrayTexture?Fe=Et.depth:T.isData3DTexture?Fe=Math.floor(Et.depth*xt):Fe=1,qe=0,tt=0,ut=0}j!==null?(Ge=j.x,dt=j.y,Ft=j.z):(Ge=0,dt=0,Ft=0);const bt=we.convert(W.format),en=we.convert(W.type);let He;W.isData3DTexture?(k.setTexture3D(W,0),He=H.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(k.setTexture2DArray(W,0),He=H.TEXTURE_2D_ARRAY):(k.setTexture2D(W,0),He=H.TEXTURE_2D),Me.activeTexture(H.TEXTURE0),Me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,W.flipY),Me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Me.pixelStorei(H.UNPACK_ALIGNMENT,W.unpackAlignment);const an=Me.getParameter(H.UNPACK_ROW_LENGTH),_t=Me.getParameter(H.UNPACK_IMAGE_HEIGHT),Ti=Me.getParameter(H.UNPACK_SKIP_PIXELS),tn=Me.getParameter(H.UNPACK_SKIP_ROWS),hr=Me.getParameter(H.UNPACK_SKIP_IMAGES);Me.pixelStorei(H.UNPACK_ROW_LENGTH,Et.width),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et.height),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,qe),Me.pixelStorei(H.UNPACK_SKIP_ROWS,tt),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,ut);const ui=T.isDataArrayTexture||T.isData3DTexture,Ai=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){const xt=Q.get(T),Zt=Q.get(W),Tn=Q.get(xt.__renderTarget),Ct=Q.get(Zt.__renderTarget);Me.bindFramebuffer(H.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Vt=0;Vt<Fe;Vt++)ui&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Q.get(T).__webglTexture,te,ut+Vt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Q.get(W).__webglTexture,Ie,Ft+Vt)),H.blitFramebuffer(qe,tt,qe+ze,tt+Pe,Ge,dt,Ge+ze,dt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||T.isRenderTargetTexture||Q.has(T)){const xt=Q.get(T),Zt=Q.get(W);Me.bindFramebuffer(H.READ_FRAMEBUFFER,N),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Tn=0;Tn<Fe;Tn++)ui?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,te,ut+Tn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,te),Ai?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Zt.__webglTexture,Ie,Ft+Tn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Zt.__webglTexture,Ie),te!==0?H.blitFramebuffer(qe,tt,qe+ze,tt+Pe,Ge,dt,Ge+ze,dt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):Ai?H.copyTexSubImage3D(He,Ie,Ge,dt,Ft+Tn,qe,tt,ze,Pe):H.copyTexSubImage2D(He,Ie,Ge,dt,qe,tt,ze,Pe);Me.bindFramebuffer(H.READ_FRAMEBUFFER,null),Me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ai?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(He,Ie,Ge,dt,Ft,ze,Pe,Fe,bt,en,Et.data):W.isCompressedArrayTexture?H.compressedTexSubImage3D(He,Ie,Ge,dt,Ft,ze,Pe,Fe,bt,Et.data):H.texSubImage3D(He,Ie,Ge,dt,Ft,ze,Pe,Fe,bt,en,Et):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,Ge,dt,ze,Pe,bt,en,Et.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,Ge,dt,Et.width,Et.height,bt,Et.data):H.texSubImage2D(H.TEXTURE_2D,Ie,Ge,dt,ze,Pe,bt,en,Et);Me.pixelStorei(H.UNPACK_ROW_LENGTH,an),Me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_t),Me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ti),Me.pixelStorei(H.UNPACK_SKIP_ROWS,tn),Me.pixelStorei(H.UNPACK_SKIP_IMAGES,hr),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&H.generateMipmap(He),Me.unbindTexture()},this.initRenderTarget=function(T){Q.get(T).__webglFramebuffer===void 0&&k.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?k.setTextureCube(T,0):T.isData3DTexture?k.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?k.setTexture2DArray(T,0):k.setTexture2D(T,0),Me.unbindTexture()},this.resetState=function(){G=0,C=0,I=null,Me.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}const Qe={title:"长夜常青",eyebrow:"EVERGREEN · NOCTURNE",subtitle:"一棵属于你的圣诞树",recipient:"给亲爱的你",blessing:"愿这一夜的光，留到很远的以后。",year:"2026",footer:"MERRY CHRISTMAS · 2026",anniversary:"",photos:[{file:"01-winter-window.jpg",id:"winter-window",order:1,aspect:.8,title:"十二月的窗",date:"2026 · 12 · 03",place:"窗边",note:"窗上起了雾，屋里刚好有一盏灯。"},{file:"02-first-snow.jpg",id:"first-snow",order:2,aspect:.8,title:"第一场雪",date:"2026 · 12 · 08",place:"雪街",note:"雪落下来的时候，整条街都安静了。"},{file:"03-hot-cocoa.jpg",id:"hot-cocoa",order:3,aspect:.8,title:"热可可",date:"2026 · 12 · 12",place:"家里",note:"你说冬天最适合捧着一杯热的东西。"},{file:"04-old-record.jpg",id:"old-record",order:4,aspect:.8,title:"旧唱片",date:"2026 · 12 · 16",place:"客厅",note:"同一首歌，今年听起来不太一样。"},{file:"10-snow-tram.jpg",id:"snow-tram",order:5,aspect:1.5,title:"雪夜电车",date:"2026 · 12 · 18",place:"街角",note:"末班车从雪里开过来，像一小段暖色的梦。"},{file:"05-walk-home.jpg",id:"walk-home",order:6,aspect:.8,title:"晚归的路",date:"2026 · 12 · 19",place:"回家的路",note:"灯把影子拉得很长，像一条回家的丝带。"},{file:"06-gifts.jpg",id:"gifts",order:7,aspect:.8,title:"树下的礼物",date:"2026 · 12 · 21",place:"圣诞树下",note:"包装纸有点皱，但心意是平整的。"},{file:"11-fire-cat.jpg",id:"fire-cat",order:8,aspect:.8,title:"炉边猫",date:"2026 · 12 · 22",place:"炉边",note:"它把整个冬天，蜷成了一个温暖的圆。"},{file:"07-kitchen-light.jpg",id:"kitchen-light",order:9,aspect:.8,title:"厨房里的光",date:"2026 · 12 · 23",place:"厨房",note:"烤箱亮着，冬天就有了具体的形状。"},{file:"08-christmas-eve.jpg",id:"christmas-eve",order:10,aspect:.8,title:"平安夜",date:"2026 · 12 · 24",place:"窗边",note:"愿这一夜的光，留到很远的以后。"},{file:"09-eve-table.jpg",id:"eve-table",order:11,aspect:.8,title:"平安夜桌",date:"2026 · 12 · 24",place:"餐桌",note:"两只杯子，一束松枝，窗外正好落雪。"},{file:"12-park-bench.jpg",id:"park-bench",order:12,aspect:1,title:"雪停之后",date:"2026 · 12 · 24",place:"公园",note:"长椅空着，雪替谁坐了一会儿。"}],defaultPhotoTitle:"被记住的一瞬",star:{hint:"轻触树顶的星",lines:["这些微光，","都是与你有关的夜晚。"],signature:"愿你的每一个愿望，都有回音"},letter:{enabled:!0,hint:"还有一封信，想交给你",theme:"ivory",kicker:"A LETTER FOR YOU",title:"写在这个圣诞夜",recipientName:"亲爱的你",envelopeNote:"这一封信，想在圣诞夜交给你",envelopeHint:"轻触火漆 · 拆开这封信",salutation:"给亲爱的你：",paragraphs:["这一年里，我们一起看过雪，也一起等过灯亮。很多瞬间很小，小到当时没有拍照，却在后来反复想起。","如果这棵树能替我说一句话，我想说的是：愿以后每一个冬天，我们都能这样坐在一起，慢慢看完一整个夜晚。","谢谢你愿意和我一起，把普通的日子过成值得记住的夜晚。"],closing:"圣诞快乐。",signature:"一直站在你身边的人",date:"2026 · 圣诞夜"},theme:{ink:"#04121a",skyTop:"#01060b",skyHorizon:"#0b2027",haze:"#14373b",treeDeep:"#14503f",treeMid:"#2b7a5f",treeLight:"#68aa80",frost:"#d7e7e7",gold:"#d9b776",warm:"#ffb877",ember:"#ff8f4d",cool:"#8fd9d0"},options:{autoRotate:!0,idleSpeed:.022,sound:!0,musicVolume:1,snow:1,photoFocus:!0,easterEgg:!0},performance:{maxPixelRatioDesktop:1.75,maxPixelRatioMobile:2,minPixelRatioMobile:1.5,bloomScaleDesktop:.5,bloomScaleMobile:.34,targetFps:55}},_n={time:{value:0},starColor:{value:new _e("#ffd6a0")},egg:{value:0},fogColor:{value:new _e("#071a22")},pixelRatio:{value:1}},Ve=(i,e,t)=>Math.min(t,Math.max(e,i)),En=(i,e,t)=>i+(e-i)*t,kn=(i,e,t)=>{if(t===void 0){const s=Ve(i,0,1);return s*s*(3-2*s)}const n=Ve((t-i)/Math.max(1e-6,e-i),0,1);return n*n*(3-2*n)},sx=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2;function qt(i,e,t,n){return En(i,e,1-Math.exp(-t*n))}function rx(i){let e=i>>>0;return function(){e+=1831565813;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Nt(i=1){const e=rx(i);return{next:e,range:(t,n)=>t+e()*(n-t),int:(t,n)=>Math.floor(t+e()*(n-t+1)),pick:t=>t[Math.floor(e()*t.length)]}}function ax(i,e){return`${String(i+1).padStart(2,"0")} / ${String(e).padStart(2,"0")}`}class ox{constructor(e){this.camera=e,this.target=new E(0,4.45,0),this.theta=.22,this.thetaGoal=.22,this.phi=1.35,this.phiGoal=1.35,this.radius=13,this.radiusGoal=13,this.basePhi=1.35,this.baseRadius=13,this.fov=38,this.fovGoal=38,this.aspect=1,this.isMobile=!1,this.pointer=new ue,this.pointerSmooth=new ue,this.overrideWeight=0,this.overrideGoal=0,this.overridePos=new E,this.overrideTarget=new E,this.transitionFromPos=new E,this.transitionFromLook=new E,this.transitionT=0,this.transitionDuration=1.45,this.transitioning=!1,this.orbitPos=new E,this.lookTarget=new E,this.blendTarget=new E,this.autoRotate=!0,this.autoSpeed=.035,this.userActive=0}setAspect(e){this.aspect=e,this.isMobile=e<.78,this.isLandscape=e>2,this.isMobile?(this.basePhi=1.32,this.baseRadius=24.6,this.fovGoal=50,this.target.set(-.7,4.55,0)):e<1.25?(this.basePhi=1.32,this.baseRadius=17.1,this.fovGoal=46,this.target.set(0,4.5,0)):e>1.9?(this.basePhi=1.335,this.baseRadius=16.4,this.fovGoal=44,this.target.set(0,4.7,0)):(this.basePhi=1.335,this.baseRadius=16.7,this.fovGoal=40,this.target.set(0,4.55,0)),this.radiusGoal=this.baseRadius,this.phiGoal=this.basePhi}drag(e,t){this.userActive=1,this.thetaGoal-=e*.0042,this.phiGoal=Ve(this.phiGoal-t*.0026,1.13,1.62)}zoomBy(e){this.userActive=1,this.radiusGoal=Ve(this.radiusGoal*(1+e*.0012),9.4,Math.max(19.5,this.baseRadius+2.5))}setPointer(e,t){this.pointer.set(Ve(e,-1,1),Ve(t,-1,1))}setOverride(e,t){this.overrideWeight>.35?(this.transitionFromPos.copy(this.camera.position),this.transitionFromLook.copy(this.lookTarget),this.transitionT=0,this.transitioning=!0):this.transitioning=!1,this.overridePos.copy(e),this.overrideTarget.copy(t),this.overrideGoal=1}clearOverride(){this.overrideGoal=0,this.transitioning=!1}update(e,t){this.userActive=Math.max(0,this.userActive-e*.8),this.autoRotate&&this.userActive<.25&&this.overrideGoal<.5&&(this.thetaGoal+=this.autoSpeed*e);const n=1-Ve(this.overrideWeight,0,1);this.theta=qt(this.theta,this.thetaGoal,4.2,e),this.phi=qt(this.phi,this.phiGoal,4.2,e),this.radius=qt(this.radius,this.radiusGoal,4,e),this.fov=qt(this.fov,this.fovGoal,4,e),this.overrideWeight=qt(this.overrideWeight,this.overrideGoal,2.8,e),this.pointerSmooth.x=qt(this.pointerSmooth.x,this.pointer.x,3,e),this.pointerSmooth.y=qt(this.pointerSmooth.y,this.pointer.y,3,e);const s=this.theta+this.pointerSmooth.x*.075*n,r=Ve(this.phi+this.pointerSmooth.y*.035*n,1.1,1.68),a=this.radius;if(this.orbitPos.set(this.target.x+a*Math.sin(r)*Math.sin(s),this.target.y+a*Math.cos(r),this.target.z+a*Math.sin(r)*Math.cos(s)),this.lookTarget.copy(this.target),this.overrideWeight>5e-4&&(this.orbitPos.lerp(this.overridePos,this.overrideWeight),this.lookTarget.lerp(this.overrideTarget,this.overrideWeight)),this.transitioning){this.transitionT=Math.min(this.transitionDuration,this.transitionT+e);const c=sx(this.transitionT/this.transitionDuration);this.camera.position.copy(this.transitionFromPos).lerp(this.orbitPos,c),this.blendTarget.copy(this.transitionFromLook).lerp(this.lookTarget,c),this.lookTarget.copy(this.blendTarget),this.transitionT>=this.transitionDuration&&(this.transitioning=!1)}else this.camera.position.copy(this.orbitPos);this.camera.lookAt(this.lookTarget);const o=this.fov;Math.abs(this.camera.fov-o)>.01&&(this.camera.fov=o,this.camera.updateProjectionMatrix())}}class lx{constructor(e,t={}){this.canvas=e,this.handlers=t,this.pointers=new Map,this.dragging=!1,this.pinchDistance=0,this.pressX=0,this.pressY=0,this.lastX=0,this.lastY=0,this.pointerNorm=new ue,this.suppressTap=!1,this.abort=new AbortController,this.bind()}bind(){const e=this.abort.signal,t=this.canvas;t.addEventListener("pointerdown",s=>{if(!(s.pointerType==="mouse"&&s.button!==0))if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.suppressTap=!1,this.pointers.size===1){this.dragging=!0,this.pressX=s.clientX,this.pressY=s.clientY,this.lastX=s.clientX,this.lastY=s.clientY;try{t.setPointerCapture(s.pointerId)}catch{}t.classList.add("is-dragging"),this.handlers.onPointerDown?.()}else this.pointers.size===2&&(this.dragging=!1,this.suppressTap=!0,this.pinchDistance=this.distanceBetweenPointers())},{signal:e}),t.addEventListener("pointermove",s=>{const r=t.getBoundingClientRect();if(this.pointerNorm.set((s.clientX-r.left)/r.width*2-1,(s.clientY-r.top)/r.height*2-1),this.handlers.onPointerMove?.(this.pointerNorm.x,this.pointerNorm.y,s.clientX,s.clientY,s.pointerType),!this.pointers.has(s.pointerId))return;if(this.pointers.set(s.pointerId,{x:s.clientX,y:s.clientY}),this.pointers.size===2){const l=this.distanceBetweenPointers();this.pinchDistance>0&&this.handlers.onZoom?.(this.pinchDistance-l),this.pinchDistance=l;return}if(!this.dragging)return;const a=s.clientX-this.lastX,o=s.clientY-this.lastY;this.lastX=s.clientX,this.lastY=s.clientY;const c=Math.hypot(s.clientX-this.pressX,s.clientY-this.pressY);c>7&&(this.suppressTap=!0),c>2&&this.handlers.onDrag?.(a,o)},{signal:e});const n=s=>{const r=this.pointers.has(s.pointerId);this.pointers.delete(s.pointerId);try{t.releasePointerCapture(s.pointerId)}catch{}if(this.pointers.size===0){t.classList.remove("is-dragging");const a=this.dragging;this.dragging=!1,r&&!this.suppressTap&&a&&this.handlers.onTap?.(s.clientX,s.clientY),this.handlers.onPointerUp?.()}else if(this.pointers.size===1){const a=this.pointers.values().next().value;this.lastX=a.x,this.lastY=a.y,this.pressX=a.x,this.pressY=a.y,this.dragging=!0}this.pinchDistance=0};t.addEventListener("pointerup",n,{signal:e}),t.addEventListener("pointercancel",n,{signal:e}),t.addEventListener("pointerleave",()=>{this.handlers.onPointerLeave?.()},{signal:e}),t.addEventListener("wheel",s=>{s.preventDefault(),this.handlers.onZoom?.(s.deltaY*.9)},{passive:!1,signal:e}),t.addEventListener("contextmenu",s=>s.preventDefault(),{signal:e})}distanceBetweenPointers(){const e=Array.from(this.pointers.values());return e.length<2?0:Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y)}destroy(){this.abort.abort(),this.canvas.classList.remove("is-dragging"),this.pointers.clear()}}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ys{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const cx=new Nl(-1,1,1,-1,0,1);class hx extends pt{constructor(){super(),this.setAttribute("position",new $e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new $e([0,2,0,0,2,0],2))}}const ux=new hx;class Fl{constructor(e){this._mesh=new Xe(ux,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Nu extends ys{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ir.clone(e.uniforms),this.material=new wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Fl(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mh extends ys{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class dx extends ys{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class fx{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:mn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Nu(ta),this.copyPass.material.blending=Ii,this.timer=new op}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(a instanceof mh?n=!0:a instanceof dx&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class px extends ys{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const mx={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class _s extends ys{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new gn(r,a,{type:mn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new gn(r,a,{type:mn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new gn(r,a,{type:mn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=mx;this.highPassUniforms=ir.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ir.clone(ta.uniforms),this.blendMaterial=new wt({uniforms:this.copyUniforms,vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,premultipliedAlpha:!0,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new rn,this._fsQuad=new Fl(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=_s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=_s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new wt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}}_s.BlurDirectionX=new ue(1,0);_s.BlurDirectionY=new ue(0,1);const qr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class gx extends ys{constructor(){super(),this.isOutputPass=!0,this.uniforms=ir.clone(qr.uniforms),this.material=new Mu({name:qr.name,uniforms:this.uniforms,vertexShader:qr.vertexShader,fragmentShader:qr.fragmentShader}),this._fsQuad=new Fl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ft.getTransfer(this._outputColorSpace)===St&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ol?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ll?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ul?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const vx={uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new ue(1,1)},uVignette:{value:.5},uGrain:{value:.05},uCA:{value:.0016},uFocus:{value:0},uFocusCenter:{value:new ue(.5,.47)},uFocusHalf:{value:new ue(.16,.3)},uAspect:{value:1}},vertexShader:`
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
  `};class xx{constructor(e,t,n,s={}){this.renderer=e,this.scene=t,this.camera=n,this.mobile=s.mobile??!1;const r=e.getSize(new ue),a=e.getDrawingBufferSize(new ue);this.composer=new fx(e),this.composer.renderTarget1.samples=this.mobile?0:4,this.composer.renderTarget2.samples=this.mobile?0:4,this.renderPass=new px(t,n),this.composer.addPass(this.renderPass);const o=new ue(Math.max(1,Math.round(a.x*.5)),Math.max(1,Math.round(a.y*.5)));this.bloomPass=new _s(o,.3,.55,1.15),this.composer.addPass(this.bloomPass),this.gradePass=new Nu(vx);const c=s.grain||"light";this.gradePass.uniforms.uGrain.value=c==="0"||c==="off"?0:c==="original"?this.mobile?.02:.016:this.mobile?.0025:.003,this.gradePass.uniforms.uVignette.value=.52,this.composer.addPass(this.gradePass),this.outputPass=new gx,this.composer.addPass(this.outputPass),this.focus=0,this.focusTarget=0,this.composer.setSize(r.x,r.y),this.time=0}setSize(e,t){this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t);const n=this.renderer.getDrawingBufferSize(new ue);this.gradePass.uniforms.uResolution.value.copy(n),this.gradePass.uniforms.uAspect.value=n.x/Math.max(1,n.y)}setFocus(e,t,n,s,r){this.focusTarget=e?1:0,Number.isFinite(t)&&Number.isFinite(n)&&this.gradePass.uniforms.uFocusCenter.value.set(t,n),Number.isFinite(s)&&Number.isFinite(r)&&this.gradePass.uniforms.uFocusHalf.value.set(Math.max(.05,s),Math.max(.06,r))}updateFocus(e){this.focus=qt(this.focus,this.focusTarget,4.2,e),this.gradePass.uniforms.uFocus.value=this.focus}setQuality(e){this.bloomPass.enabled=e<3,e<=1?(this.bloomPass.strength=this.mobile?.5:.58,this.bloomPass.radius=.8,this.bloomPass.threshold=.7,this.gradePass.uniforms.uCA.value=.0016):e===2?(this.bloomPass.strength=.45,this.bloomPass.radius=.7,this.bloomPass.threshold=.78,this.gradePass.uniforms.uCA.value=.001):(this.bloomPass.strength=.36,this.bloomPass.radius=.62,this.bloomPass.threshold=.85,this.gradePass.uniforms.uCA.value=6e-4)}render(e){this.time+=e,this.gradePass.uniforms.uTime.value=this.time,this.composer.render(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.gradePass.dispose(),this.outputPass.dispose?.()}}function Uu({mobile:i,forced:e}){if(e==="low"||e==="compat")return 3;if(e==="medium"||e==="balanced")return 2;if(e==="high"||e==="cinema")return 1;const t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory||4;return i?3:t<=4||n<=4?2:1}class _x{constructor(e=3){this.window=e,this.elapsed=0,this.frames=0,this.average=60,this.settled=!1,this.samples=[]}feed(e){return this.elapsed+=e,this.frames+=1,this.elapsed>=this.window&&(this.average=this.frames/this.elapsed,this.samples.push(this.average),this.samples.length>12&&this.samples.shift(),this.elapsed=0,this.frames=0,this.settled=!0),this.average}percentile(e=.5){if(!this.samples.length)return this.average;const t=[...this.samples].sort((n,s)=>n-s);return t[Math.min(t.length-1,Math.max(0,Math.round((t.length-1)*e)))]}}class Mx{constructor({renderer:e,post:t,onLevelChange:n,forced:s,mobile:r}={}){this.renderer=e,this.post=t,this.onLevelChange=n,this.mobile=r??(matchMedia("(pointer: coarse)").matches||window.innerWidth<780),this.level=Uu({mobile:this.mobile,forced:s}),this.initialLevel=this.level,this.maxDpr=this.mobile?2:1.75,this.minDpr=this.mobile?1.5:1.25,this.dpr=Ve(window.devicePixelRatio||1,this.minDpr,this.maxDpr),this.frames=new _x(3.2),this.cooldown=5,this.degraded=0,this.recovered=0,this.locked=!1,this.reason=s?`手动选择 ${s}`:this.mobile?"移动端轻几何 + 全分辨率画布":"桌面自适应"}apply(){this.renderer.setPixelRatio(this.dpr),this.post?.setQuality(this.level),this.onLevelChange?.(this.level,this.dpr)}setLocked(e){this.locked=!!e}setLevel(e,t="手动切换"){const n=Ve(Number(e)||3,1,3);this.level=n,this.reason=t,this.frames.settled=!1,this.cooldown=8,this.apply()}setUserLevel(e){this.dpr=this.maxDpr,this.setLevel(e,`手动选择 ${e===1?"高清":e===2?"均衡":"流畅"}`)}tick(e){this.cooldown-=e;const t=this.frames.feed(e);if(!(!this.frames.settled||this.cooldown>0||this.locked)){if(t<38&&this.level<3){this.level+=1,this.reason=`帧率 ${t.toFixed(1)} FPS，先降几何档`,this.frames.settled=!1,this.cooldown=8,this.degraded+=1,console.info(`[evergreen] quality -> ${this.level} (fps ${t.toFixed(1)})`),this.apply();return}if(t<30&&this.dpr>this.minDpr+.01){this.dpr=Math.max(this.minDpr,this.dpr-.12),this.reason=`帧率 ${t.toFixed(1)} FPS，画布密度降至 ${this.dpr.toFixed(2)}x`,this.frames.settled=!1,this.cooldown=10,this.degraded+=1,this.apply();return}this.frames.samples.length>=4&&this.frames.samples.slice(-3).every(n=>n>52)&&this.dpr<this.maxDpr-.01&&(this.dpr=Math.min(this.maxDpr,this.dpr+.12),this.reason=`连续稳定，画布密度恢复至 ${this.dpr.toFixed(2)}x`,this.cooldown=12,this.recovered+=1,this.apply())}}clampDpr(e){return Ve(e,this.minDpr,this.maxDpr)}snapshot(){const e=this.renderer?.domElement;return{level:this.level,levelName:["cinema","balanced","light"][this.level-1]||"light",dpr:Number(this.dpr.toFixed(2)),maxDpr:this.maxDpr,minDpr:this.minDpr,css:e?{width:e.clientWidth,height:e.clientHeight}:null,buffer:e?{width:e.width,height:e.height}:null,avgFps:Number(this.frames.average.toFixed(1)),fpsP50:Number(this.frames.percentile(.5).toFixed(1)),fpsP10:Number(this.frames.percentile(.1).toFixed(1)),degraded:this.degraded,recovered:this.recovered,reason:this.reason,locked:this.locked}}}const Us=()=>typeof performance<"u"?performance.now():Date.now();function Sx(i){return new Promise(e=>setTimeout(e,i))}class yx{constructor({renderer:e=null,health:t=null,retries:n=2,timeout:s=8500}={}){this.renderer=e,this.health=t,this.retries=n,this.timeout=s,this.records=new Map,this.startedAt=Us()}record(e,t={}){const s={...this.records.get(e)||{name:e,status:"pending",attempts:0,startedAt:Us(),finishedAt:null,error:null,width:0,height:0,fallback:!1},...t};return this.records.set(e,s),s}loadTexture(e,t,{fallback:n=null,anisotropy:s=8,colorSpace:r=mt,retries:a=this.retries,timeout:o=this.timeout,onStatus:c=null}={}){const l=this.record(e,{url:t,status:"loading",fallback:!!n,error:null,startedAt:Us()}),h=(async()=>{for(let u=1;u<=a+1;u+=1){l.attempts=u,c?.({...l,status:"loading"});try{const d=await this.loadOnce(t,o);return d.colorSpace=r,d.anisotropy=s,d.minFilter=pn,d.magFilter=$t,d.needsUpdate=!0,this.renderer?.initTexture&&this.renderer.initTexture(d),l.status="ready",l.finishedAt=Us(),l.width=d.image?.width||0,l.height=d.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-ready",{name:e,attempt:u,ms:l.ms}),d}catch(d){l.error=String(d?.message||d||"texture load failed"),this.health?.record("texture-error",{name:e,attempt:u,error:l.error}),u<=a&&await Sx(260*u)}}return l.status="fallback",l.finishedAt=Us(),l.fallbackUsed=!0,l.width=n?.image?.width||0,l.height=n?.image?.height||0,l.ms=Math.round(l.finishedAt-l.startedAt),c?.({...l}),this.health?.record("texture-fallback",{name:e,error:l.error,attempts:l.attempts}),n})();return l.promise=h,h}loadOnce(e,t){return new Promise((n,s)=>{let r=!1;const a=setTimeout(()=>{r||(r=!0,s(new Error(`texture timeout after ${t}ms`)))},t);new Ni().load(e,c=>{if(r){c.dispose?.();return}r=!0,clearTimeout(a);const l=c.image;if(!l||!l.width||!l.height){c.dispose?.(),s(new Error("texture decoded to an empty image"));return}n(c)},void 0,c=>{r||(r=!0,clearTimeout(a),s(new Error(c?.message||"texture network/decode error")))})})}get ready(){return Promise.all([...this.records.values()].map(e=>e.promise).filter(Boolean))}get progress(){const e=[...this.records.values()];return e.length===0?0:e.filter(n=>n.status!=="loading"&&n.status!=="pending").length/e.length}snapshot(){return{progress:Number(this.progress.toFixed(3)),records:[...this.records.values()].map(e=>({name:e.name,status:e.status,attempts:e.attempts,error:e.error,width:e.width,height:e.height,ms:e.ms||0,fallbackUsed:!!e.fallbackUsed}))}}}class bx{constructor({ui:e=null,health:t=null,marks:n=null}={}){this.ui=e,this.health=t,this.marks=n,this.progress=0,this.detail=""}mark(e){this.marks?.(e)}set(e,t=""){const n=Math.max(this.progress,Math.min(1,Number(e)||0));return this.progress=n,this.detail=t,this.ui?.setLoading(n),this.ui?.setLoadingDetail?.(t),n}async wait(e,{timeout:t=9e3,fallback:n=null,label:s="",weight:r=.2}={}){const a=this.progress;this.set(a,s);let o=0;const c=await Promise.race([Promise.resolve(e).catch(l=>(this.health?.record("boot-wait-error",{label:s,error:String(l?.message||l)}),n)),new Promise(l=>{o=setTimeout(()=>{this.health?.record("boot-wait-timeout",{label:s,timeout:t}),l(n)},t)})]);return clearTimeout(o),this.set(this.progress+r,s),c}finish(e=""){this.set(1,e)}}class wx{constructor(){this.startedAt=performance.now(),this.events=[],this.firstFrameAt=null,this.contextLostCount=0,this.contextRestoredCount=0,this.textureFallbacks=0,this.shaderErrors=0,this.photoErrors=0}record(e,t={}){const n={type:e,at:Math.round(performance.now()-this.startedAt),...t};return this.events.push(n),n.type==="texture-fallback"&&(this.textureFallbacks+=1),n.type==="shader-error"&&(this.shaderErrors+=1),n.type==="context-lost"&&(this.contextLostCount+=1),n.type==="context-restored"&&(this.contextRestoredCount+=1),n.type==="photo-error"&&(this.photoErrors+=1),n.type==="first-frame"&&this.firstFrameAt==null&&(this.firstFrameAt=n.at),this.events.length>160&&this.events.splice(0,this.events.length-160),n}snapshot(){return{firstFrameAt:this.firstFrameAt,contextLostCount:this.contextLostCount,contextRestoredCount:this.contextRestoredCount,textureFallbacks:this.textureFallbacks,shaderErrors:this.shaderErrors,photoErrors:this.photoErrors,events:this.events.slice(-60)}}}function Ex(i){const e=new iu,t=[],n=[],s=new fn(18,32,16),r=new rn({color:new _e("#0a2028"),side:Qt});t.push(s),n.push(r),e.add(new Xe(s,r));const a=new Pt(8,4);t.push(a);const o=[{color:"#ffcf9a",position:[-6,7,-4],scale:1.4},{color:"#8fd9cf",position:[8,3,2],scale:1},{color:"#fff2da",position:[0,2,10],scale:1.2},{color:"#7a4b2a",position:[0,-2,-8],scale:1.6}];for(const u of o){const d=new rn({color:new _e(u.color),side:vt});n.push(d);const f=new Xe(a,d);f.position.set(...u.position),f.lookAt(0,2,0),f.scale.setScalar(u.scale),e.add(f)}const c=new sr(i);c.compileCubemapShader();const h=c.fromScene(e,.04).texture;for(const u of t)u.dispose();for(const u of n)u.dispose();return c.dispose(),{texture:h,dispose(){h.dispose()}}}function Tx(){const e=[];for(let n=0;n<6;n+=1){const s=document.createElement("canvas");s.width=64,s.height=64;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,64);a.addColorStop(0,"#0a2028"),a.addColorStop(.55,"#17302f"),a.addColorStop(1,"#2a2018"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=r.createRadialGradient(64*.62,64*.45,2,64*.62,64*.45,64*.42);o.addColorStop(0,"rgba(255, 214, 166, 0.95)"),o.addColorStop(.45,"rgba(255, 178, 108, 0.38)"),o.addColorStop(1,"rgba(255, 150, 80, 0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const c=r.createRadialGradient(64*.18,64*.72,1,64*.18,64*.72,64*.38);c.addColorStop(0,"rgba(150, 226, 210, 0.55)"),c.addColorStop(1,"rgba(120, 200, 190, 0)"),r.fillStyle=c,r.fillRect(0,0,64,64),e.push(s)}const t=new Rl(e);return t.colorSpace=mt,t.needsUpdate=!0,{texture:t,dispose(){t.dispose()}}}const Ax=""+new URL("01-winter-window-CRRO10it.jpg",import.meta.url).href,Rx=""+new URL("02-first-snow-Cu6_KP89.jpg",import.meta.url).href,Cx=""+new URL("03-hot-cocoa-DRg2KvDJ.jpg",import.meta.url).href,Px=""+new URL("04-old-record-B86Z7Ip6.jpg",import.meta.url).href,Lx=""+new URL("05-walk-home-UyKapklV.jpg",import.meta.url).href,Ix=""+new URL("06-gifts-DrfNlOj3.jpg",import.meta.url).href,Dx=""+new URL("07-kitchen-light-CALmHfi-.jpg",import.meta.url).href,Nx=""+new URL("08-christmas-eve-Ct-2a0av.jpg",import.meta.url).href,Ux=""+new URL("09-eve-table-DJoVyolS.jpg",import.meta.url).href,Fx=""+new URL("10-snow-tram-Cox5zvpb.jpg",import.meta.url).href,Ox=""+new URL("11-fire-cat-Dsf932OK.jpg",import.meta.url).href,Bx=""+new URL("12-park-bench-DlxRHjqY.jpg",import.meta.url).href,zx=""+new URL("01-winter-window-BuR7MbZj.jpg",import.meta.url).href,kx=""+new URL("02-first-snow-DZR5CxIh.jpg",import.meta.url).href,Gx=""+new URL("03-hot-cocoa-vCfH6lcx.jpg",import.meta.url).href,Hx=""+new URL("04-old-record-CdYxG9wa.jpg",import.meta.url).href,Vx=""+new URL("05-walk-home-B3pIzmMH.jpg",import.meta.url).href,Wx=""+new URL("06-gifts-X5CPjLYu.jpg",import.meta.url).href,Xx=""+new URL("07-kitchen-light-C0TBgYhK.jpg",import.meta.url).href,qx=""+new URL("08-christmas-eve-Bgud-_VJ.jpg",import.meta.url).href,Yx=""+new URL("09-eve-table-DtuMs32w.jpg",import.meta.url).href,$x=""+new URL("10-snow-tram-BYcXUNUI.jpg",import.meta.url).href,Zx=""+new URL("11-fire-cat-ay1LgtHf.jpg",import.meta.url).href,Kx=""+new URL("12-park-bench-Ct1CmRjt.jpg",import.meta.url).href,Jx=Object.assign({"/src/assets/photos/01-winter-window.jpg":Ax,"/src/assets/photos/02-first-snow.jpg":Rx,"/src/assets/photos/03-hot-cocoa.jpg":Cx,"/src/assets/photos/04-old-record.jpg":Px,"/src/assets/photos/05-walk-home.jpg":Lx,"/src/assets/photos/06-gifts.jpg":Ix,"/src/assets/photos/07-kitchen-light.jpg":Dx,"/src/assets/photos/08-christmas-eve.jpg":Nx,"/src/assets/photos/09-eve-table.jpg":Ux,"/src/assets/photos/10-snow-tram.jpg":Fx,"/src/assets/photos/11-fire-cat.jpg":Ox,"/src/assets/photos/12-park-bench.jpg":Bx,"/src/assets/photos/thumbs/01-winter-window.jpg":zx,"/src/assets/photos/thumbs/02-first-snow.jpg":kx,"/src/assets/photos/thumbs/03-hot-cocoa.jpg":Gx,"/src/assets/photos/thumbs/04-old-record.jpg":Hx,"/src/assets/photos/thumbs/05-walk-home.jpg":Vx,"/src/assets/photos/thumbs/06-gifts.jpg":Wx,"/src/assets/photos/thumbs/07-kitchen-light.jpg":Xx,"/src/assets/photos/thumbs/08-christmas-eve.jpg":qx,"/src/assets/photos/thumbs/09-eve-table.jpg":Yx,"/src/assets/photos/thumbs/10-snow-tram.jpg":$x,"/src/assets/photos/thumbs/11-fire-cat.jpg":Zx,"/src/assets/photos/thumbs/12-park-bench.jpg":Kx});function rr(i=""){return i.split(/[\\/]/).pop()||i}function Ol(i=""){return rr(i).replace(/\.[a-z0-9]+$/i,"")}function Qx(i=""){return String(i).trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g,"-").replace(/^-+|-+$/g,"")||"memory"}function jx(i=[]){const e=new Map,t=new Map,n=new Map;return i.forEach((s,r)=>{const a={...s,position:r};s.file&&(e.set(rr(s.file).toLowerCase(),a),t.set(Ol(s.file).toLowerCase(),a)),s.id&&n.set(String(s.id).toLowerCase(),a)}),{byFile:e,byBase:t,byId:n}}function e_(i,e){const t=rr(i).toLowerCase(),n=Ol(i).toLowerCase();return e.byFile.get(t)||e.byBase.get(n)||e.byId.get(n)||e.byId.get(t)||null}function so(i,e=[],t=new Map){const n=jx(e),s=new Map;for(const a of i)(a.path.includes("/thumbs/")||a.path.includes("\\thumbs\\"))&&s.set(rr(a.path).toLowerCase(),a.src);return i.filter(a=>!a.path.includes("/thumbs/")&&!a.path.includes("\\thumbs\\")).map((a,o)=>{const c=e_(a.path,n),l=rr(a.path);return{path:a.path,src:a.src,file:l,id:c?.id||Qx(Ol(l)),order:Number.isFinite(c?.order)?c.order:c?.position??1e3+o,aspect:t.get(a.path)||c?.aspect||.8,configuredAspect:c?.aspect??null,title:c?.title||"",date:c?.date||"",place:c?.place||"",note:c?.note||"",focus:c?.focus||null,thumb:s.get(l.toLowerCase())||null,captionIndex:c?.position??-1}}).sort((a,o)=>a.order-o.order||a.file.localeCompare(o.file,"en")).map((a,o)=>({...a,index:o,title:a.title||"",thumb:a.thumb||a.src}))}async function gh({onProgress:i=null,deferAspect:e=!0,onAspect:t=null}={}){const n=Object.entries(Jx).map(([o,c])=>({path:o,src:c})),s=n.filter(o=>!o.path.includes("/thumbs/")&&!o.path.includes("\\thumbs\\"));if(s.length===0)return i?.(1),Fu();const r=async()=>{const o=new Map;let c=0;return await Promise.all(s.map(async l=>{const h=n.find(d=>(d.path.includes("/thumbs/")||d.path.includes("\\thumbs\\"))&&d.path.split(/[\\/]/).pop()===l.path.split(/[\\/]/).pop()),u=await n_(h?.src||l.src);u&&o.set(l.path,u),c+=1,i?.(c/s.length)})),o};if(e){const o=so(n,Qe.photos,new Map);if(!o.some(h=>!h.configuredAspect))return i?.(1),o;const l=await r();return so(n,Qe.photos,l)}const a=await r();return t&&setTimeout(()=>{for(const[o,c]of a)t(o,c)},0),so(n,Qe.photos,a)}function t_(i){const e=document.createElement("canvas");e.width=720,e.height=900;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,720,900);n.addColorStop(0,"#0c2a2b"),n.addColorStop(.55,"#123b3a"),n.addColorStop(1,"#081a1d"),t.fillStyle=n,t.fillRect(0,0,720,900);for(let s=0;s<26;s+=1){const r=Math.random()*720,a=Math.random()*900,o=Math.random()*90+10,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,s%3===0?"rgba(255,190,120,0.22)":"rgba(180,230,220,0.16)"),c.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=c,t.fillRect(r-o,a-o,o*2,o*2)}return t.strokeStyle="rgba(217,183,118,0.45)",t.lineWidth=1,t.strokeRect(46,46,628,808),t.fillStyle="rgba(244,232,212,0.72)",t.font="300 34px Georgia, serif",t.textAlign="center",t.fillText(String(i+1).padStart(2,"0"),360,470),t.fillStyle="rgba(244,232,212,0.42)",t.font='300 16px "Microsoft YaHei", sans-serif',t.fillText("A MEMORY",360,506),e.toDataURL("image/jpeg",.82)}function Fu(i=12){const e=Math.max(12,i,Qe.photos.length);return Array.from({length:e},(t,n)=>{const s=Qe.photos[n]||{};return{id:s.id||`placeholder-${n+1}`,src:t_(n),thumb:null,file:s.file||`placeholder-${String(n+1).padStart(2,"0")}.jpg`,index:n,order:n,aspect:s.aspect??.8,title:s.title||`${Qe.defaultPhotoTitle} ${n+1}`,date:s.date||"",place:s.place||"",note:s.note||"把照片放进 src/assets/photos，它就会挂到这里。",focus:s.focus||null,isPlaceholder:!0}})}function n_(i){return new Promise(e=>{if(!i){e(null);return}const t=new Image;t.decoding="async",t.onload=()=>{e(t.naturalWidth&&t.naturalHeight?t.naturalWidth/t.naturalHeight:null)},t.onerror=()=>e(null),t.src=i})}function Ou(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);const n=Nt(97),s=i*.5,r=i*.975,a=i*.035,o=(h,u,d,f,m,v,p)=>{const g=d-h,_=f-u,M=Math.hypot(g,_)||1,y=-_/M,A=g/M;t.fillStyle=`rgba(255,255,255,${p})`,t.beginPath(),t.moveTo(h+y*m*.5,u+A*m*.5),t.lineTo(d+y*v*.5,f+A*v*.5),t.lineTo(d-y*v*.5,f-A*v*.5),t.lineTo(h-y*m*.5,u-A*m*.5),t.closePath(),t.fill()};t.strokeStyle="rgba(255,255,255,0.9)",t.lineWidth=i*.022,t.beginPath(),t.moveTo(s,r),t.quadraticCurveTo(s+i*.012,i*.52,s,a),t.stroke();const c=11;for(let h=0;h<c;h+=1){const u=h/(c-1),d=i*(.86-u*.72),f=i*(.17+(1-u)*.14)*n.range(.85,1.1);for(const m of[-1,1]){const v=Math.PI*(.24+n.range(-.03,.06)),p=s+m*Math.sin(v)*f,g=d-Math.cos(v)*f,_=s+m*i*.012,M=d;o(_,M,p,g,i*.014,i*.004,.88);const y=7;for(let A=0;A<y;A+=1){const R=.16+A/y*.82,x=_+(p-_)*R,b=M+(g-M)*R,F=f*(.42+(1-R)*.1);for(const L of[-1,1]){const D=v*L*.9+(L===1?.28:-.28),B=x+Math.sin(D)*F*L*.55+i*.006*L,$=b-Math.cos(D)*F*.55;o(x,b,B,$,i*.011,i*.002,n.range(.55,.92))}}}}for(let h=0;h<9;h+=1){const u=(h/8-.5)*1.5,d=i*(.12+n.next()*.06);o(s,i*.045,s+Math.sin(u)*d,i*.045-Math.cos(u)*d,i*.01,i*.002,.88)}const l=new zt(e);return l.colorSpace=mt,l.anisotropy=8,l.needsUpdate=!0,l}function vh(i=0){const t=document.createElement("canvas");t.width=512,t.height=512;const n=t.getContext("2d");n.clearRect(0,0,512,512);const s=Ou(512).image,r=512*.5,a=512*.96,o=i%2===0?[-.52,-.18,.2,.54]:[-.42,-.06,.3,.6];for(let u=0;u<o.length;u+=1)n.save(),n.globalAlpha=.78+u%2*.14,n.translate(r,a),n.rotate(o[u]),n.drawImage(s,-r,-512,512,512),u<2&&(n.globalAlpha=.34,n.drawImage(s,-r+(u===0?-512*.06:512*.06),-512*.92,512,512)),n.restore();n.globalCompositeOperation="source-atop";const c=n.createLinearGradient(0,0,512,512);c.addColorStop(0,"rgba(30, 76, 48, 0.66)"),c.addColorStop(.55,"rgba(42, 94, 58, 0.56)"),c.addColorStop(1,"rgba(16, 56, 34, 0.72)"),n.fillStyle=c,n.fillRect(0,0,512,512);const l=n.createLinearGradient(0,0,512,512);l.addColorStop(0,"rgba(205,232,220,0.12)"),l.addColorStop(.55,"rgba(255,255,255,0.02)"),l.addColorStop(1,"rgba(120,190,160,0.1)"),n.fillStyle=l,n.fillRect(0,0,512,512),n.globalCompositeOperation="source-over";const h=new zt(t);return h.colorSpace=mt,h.anisotropy=4,h.needsUpdate=!0,h}function li(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);s.addColorStop(0,"rgba(255,255,255,1)"),s.addColorStop(.18,"rgba(255,244,224,0.72)"),s.addColorStop(.45,"rgba(255,214,160,0.22)"),s.addColorStop(.78,"rgba(255,190,120,0.05)"),s.addColorStop(1,"rgba(255,190,120,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);const r=new zt(e);return r.colorSpace=mt,r}function Bu(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2;t.clearRect(0,0,i,i);const s=(o,c,l,h)=>{t.save(),t.translate(n,n),t.rotate(o);const u=t.createLinearGradient(-c,0,c,0);u.addColorStop(0,"rgba(255,225,170,0)"),u.addColorStop(.35,`rgba(255,230,185,${h*.5})`),u.addColorStop(.5,`rgba(255,248,225,${h})`),u.addColorStop(.65,`rgba(255,230,185,${h*.5})`),u.addColorStop(1,"rgba(255,225,170,0)"),t.fillStyle=u,t.fillRect(-c,-l/2,c*2,l),t.restore()};s(0,n*.96,i*.012,.9),s(Math.PI/2,n*.7,i*.01,.75),s(Math.PI/4,n*.34,i*.006,.35),s(-Math.PI/4,n*.34,i*.006,.35);const r=t.createRadialGradient(n,n,0,n,n,n*.2);r.addColorStop(0,"rgba(255,252,240,0.95)"),r.addColorStop(.4,"rgba(255,226,170,0.35)"),r.addColorStop(1,"rgba(255,210,140,0)"),t.fillStyle=r,t.fillRect(0,0,i,i);const a=new zt(e);return a.colorSpace=mt,a}function Bl(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=i/2,s=t.createRadialGradient(n,n,0,n,n,n);return s.addColorStop(0,"rgba(0,0,0,0.72)"),s.addColorStop(.42,"rgba(0,0,0,0.36)"),s.addColorStop(.72,"rgba(0,0,0,0.1)"),s.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=s,t.fillRect(0,0,i,i),new zt(e)}function i_(i,e=8,t=256){const n=t,s=Math.round(t*1.22),r=document.createElement("canvas");r.width=n,r.height=s;const a=r.getContext("2d"),o=a.createRadialGradient(n*.5,s*.36,n*.05,n*.5,s*.55,n*.8);o.addColorStop(0,"#17453a"),o.addColorStop(.55,"#0c2a23"),o.addColorStop(1,"#061611"),a.fillStyle=o,a.fillRect(0,0,n,s);const c=Nt(31+i);for(let p=0;p<900;p+=1){const g=c.range(.02,.07);a.fillStyle=`rgba(220,240,225,${g})`,a.fillRect(c.range(0,n),c.range(0,s),1,1)}const l=n*.085;a.strokeStyle="rgba(201,164,92,0.72)",a.lineWidth=2,a.strokeRect(l,l,n-l*2,s-l*2),a.strokeStyle="rgba(201,164,92,0.24)",a.lineWidth=1,a.strokeRect(l+6,l+6,n-l*2-12,s-l*2-12);const h=n*.5,u=s*.38,d=n*.115,f=d*.16;a.beginPath();for(let p=0;p<8;p+=1){const g=p/8*Math.PI*2-Math.PI/2,_=p%2===0?d:f,M=h+Math.cos(g)*_,y=u+Math.sin(g)*_;p===0?a.moveTo(M,y):a.lineTo(M,y)}a.closePath(),a.fillStyle="rgba(224,190,120,0.92)",a.fill(),a.textAlign="center",a.fillStyle="rgba(232,219,190,0.9)",a.font=`600 ${Math.round(n*.072)}px Georgia, 'Times New Roman', serif`,a.fillText("EVERGREEN",h,s*.68),a.fillStyle="rgba(201,164,92,0.78)",a.font=`500 ${Math.round(n*.05)}px Georgia, 'Times New Roman', serif`,a.fillText("A QUIET ARCHIVE",h,s*.745);const m=String(i+1).padStart(2,"0");a.fillStyle="rgba(232,219,190,0.62)",a.font=`500 ${Math.round(n*.045)}px Georgia, 'Times New Roman', serif`,a.fillText(`NO. ${m} / ${String(e).padStart(2,"0")}`,h,s*.86);const v=new zt(r);return v.colorSpace=mt,v.anisotropy=4,v.needsUpdate=!0,v}const Mt={height:8.85,baseY:.12,baseRadius:3.22,topRadius:.08,tiers:27};function Rt(i){const e=Ve(i,0,1),t=1-Math.pow(e,1.18),n=1+.028*Math.cos(e*Math.PI*7.2)+.012*Math.sin(e*Math.PI*17);return Mt.topRadius+(Mt.baseRadius-Mt.topRadius)*t*n}function Bt(i){return Mt.baseY+Ve(i,0,1)*Mt.height}function s_(i){return Rt((i-Mt.baseY)/Mt.height)}const ua=Math.PI*2,xh=new E(0,1,0),r_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,a_=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.0095 * smoothstep( 0.0, 3.2, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.72 + treePos.y * 0.52 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp + sin( swayPhase * 2.3 + 1.7 ) * swayAmp * 0.3;
  treePos.z += cos( swayPhase * 0.83 ) * swayAmp * 0.8;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,o_=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,l_=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.62;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.60, 0.26 ) * diffuseColor.rgb * wave * 3.4;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.30;
  }
`,c_=rt.normal_fragment_begin.replace("normal *= faceDirection;","");function h_(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#0a1a12",t.fillRect(0,0,i,i);let n=20261225;const s=()=>(n=(n*1664525+1013904223)%4294967296,n/4294967296);for(let a=0;a<2600;a+=1){const o=s()*i,c=s()*i,l=4+s()*12,h=s()*.5,u=.1+s()*.32;t.strokeStyle=`rgba(${Math.round(18+u*40)},${Math.round(42+u*72)},${Math.round(30+u*46)},${.35+h*.4})`,t.lineWidth=1,t.beginPath(),t.moveTo(o,c),t.lineTo(o+(s()-.5)*3,c+l),t.stroke()}const r=new zt(e);return r.colorSpace=mt,r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(3,5),r.anisotropy=4,r}function u_(){const i=[],e=[],t=[],n=[];for(let a=0;a<7;a+=1){const o=a/7*Math.PI*2+a%2*.22,c=Math.sin(o),l=Math.cos(o),h=Math.cos(o)*.085,u=-Math.sin(o)*.085,d=.22+a%3*.05,f=.86+a%2*.14,m=i.length/3;i.push(-h,0,-u,h,0,u,c*f*.55-h*.55,f*.48-d*.3,l*f*.55-u*.55,c*f*.55+h*.55,f*.48-d*.3,l*f*.55+u*.55,c*f,f-d,l*f);for(let v=0;v<5;v+=1)e.push(0,1,0);t.push(0,0,1,0,.25,.5,.75,.5,.5,1),n.push(m,m+1,m+2,m+1,m+3,m+2,m+2,m+3,m+4)}const r=new pt;return r.setAttribute("position",new $e(i,3)),r.setAttribute("normal",new $e(e,3)),r.setAttribute("uv",new $e(t,2)),r.setIndex(n),r}function _h(i){const e=[0];for(let t=1;t<i.length;t+=1)e.push(e[t-1]+i[t].distanceTo(i[t-1]));return{cumulative:e,length:e[e.length-1]}}function d_(i,e,t){const n=Ve(t,0,1)*e[e.length-1];let s=0;for(;s<i.length-2&&e[s+1]<n;)s+=1;const r=e[s],a=e[s+1],o=a>r?(n-r)/(a-r):0;return i[s].clone().lerp(i[s+1],o)}function f_(i,e,t,n){const s=Ve(e,0,1)*i.length,{points:r,cumulative:a}=i;let o=0;for(;o<r.length-2&&a[o+1]<s;)o+=1;const c=r[o],l=r[o+1],h=a[o],u=a[o+1],d=u>h?(s-h)/(u-h):0;t.copy(c).lerp(l,d),n.copy(l).sub(c).normalize()}function Mh(i,e,t){const n=new E(e.x*Math.cos(t),Math.sin(t),e.z*Math.cos(t));return new E().crossVectors(i,n).normalize().addScaledVector(e,.3).normalize()}function zu(i=20261225){const e=Nt(i),t=[],n=[],s=15;for(let r=0;r<s;r+=1){const a=(r+.32)/(s+.1),o=Bt(a),c=Rt(a)*1.015,l=Math.max(4,Math.round(En(14,5,Math.pow(a,.82)))),h=e.range(0,ua);for(let u=0;u<l;u+=1){const d=h+u/l*ua+e.range(-.1,.1),f=c*e.range(.9,1.05);if(f<.09)continue;const m=e.range(.13,.23),v=e.range(.38,.5),p=new E(Math.cos(d),0,Math.sin(d)),g=new E(-Math.sin(d),0,Math.cos(d)),_=[],M=14;for(let b=0;b<=M;b+=1){const F=b/M,L=f*(1.04*F-.04*F*F),D=o+f*(m*F-v*F*F);_.push(new E(p.x*L,D,p.z*L))}const y=Math.atan((m-v)/1),A={points:_,..._h(_),up:Mh(g,p,y),s:a,isMain:!0,scale:1};t.push(A);const R=_[_.length-1];n.push({position:R.clone(),direction:p.clone(),s:a,t:a});const x=Math.min(8,Math.max(2,Math.round(f*1.55)));for(let b=0;b<=x;b+=1){const F=.14+b/x*.82,L=d_(A.points,A.cumulative,F),B=(b%2===0?1:-1)*(.98-.36*F)+e.range(-.08,.08),$=f*.42*Math.pow(1-F,.72)+.06+e.range(0,.03);if($<.07)continue;const N=p.clone().applyAxisAngle(xh,B),U=g.clone().applyAxisAngle(xh,B),G=[],C=6;for(let I=0;I<=C;I+=1){const P=I/C,V=$*P,X=L.y-$*(.06*P+.24*P*P);G.push(new E(L.x+N.x*V,X,L.z+N.z*V))}t.push({points:G,..._h(G),up:Mh(U,N,-.26),s:a,isMain:!1,scale:.74})}}}return{branches:t,tips:n}}function p_(i={}){const e=Math.max(6e3,Math.round(i.count??64e3)),t=Nt(i.seed??20261225),{branches:n,tips:s}=zu(i.seed??20261225),r=n.reduce((q,ve)=>q+ve.length,0),a=n.map(q=>q.length/r*e),o=a.map(q=>Math.floor(q));let c=e-o.reduce((q,ve)=>q+ve,0);const l=a.map((q,ve)=>({i:ve,fraction:q-Math.floor(q)})).sort((q,ve)=>ve.fraction-q.fraction);for(let q=0;q<l.length&&c>0;q+=1)o[l[q].i]+=1,c-=1;const h=new Float32Array(e*16),u=new Float32Array(e*3),d=new Float32Array(e*4),f=new _e(Qe.theme.treeDeep),m=new _e(Qe.theme.treeMid),v=new _e(Qe.theme.treeLight),p=new _e(Qe.theme.frost),g=new _e,_=new at,M=new E,y=new E,A=new E,R=new E,x=new E,b=new E,F=new E,L=new E;let D=0;n.forEach((q,ve)=>{const Ce=o[ve];for(let Be=0;Be<Ce;Be+=1){const De=q.isMain?t.range(.24,1):t.range(.04,1);f_(q,De,M,y),A.crossVectors(y,q.up),A.lengthSq()<1e-6&&A.set(1,0,0),A.normalize();const We=t.range(0,ua);R.copy(A).multiplyScalar(Math.cos(We)).addScaledVector(q.up,Math.sin(We)*.55).normalize();const H=t.range(.58,1.16);x.copy(y).multiplyScalar(Math.cos(H)).addScaledVector(R,Math.sin(H)).normalize();const ke=q.scale*t.range(.115,.185),Ye=ke*t.range(.09,.125);b.crossVectors(x,q.up),b.lengthSq()<1e-6&&b.set(1,0,0),b.normalize(),F.crossVectors(x,b).normalize(),L.copy(M).addScaledVector(R,.004),_.makeBasis(b.multiplyScalar(Ye),x.multiplyScalar(ke),F),_.setPosition(L),_.toArray(h,D*16);const je=Math.hypot(M.x,M.z),Me=Math.max(Rt(q.s),.05),ht=Ve(je/Me,0,1.1),Q=En(.42,1,kn(.06,.72,ht));g.copy(f).lerp(m,kn(.1,.62,ht)),g.lerp(v,kn(.5,1.04,ht)*t.range(.2,.62)),g.multiplyScalar(Q*t.range(.82,1.14));const k=Ve(F.y*.82+.5,0,1),w=.3*kn(.55,1.05,ht)*Math.pow(t.next(),2.4)*k;g.lerp(p,Ve(w,0,.62)),u[D*3]=g.r,u[D*3+1]=g.g,u[D*3+2]=g.b,d[D*4]=t.next(),d[D*4+1]=t.next(),d[D*4+2]=q.s,d[D*4+3]=t.next(),D+=1}});const B=Array.from({length:e},(q,ve)=>ve);for(let q=e-1;q>0;q-=1){const ve=Math.floor(t.next()*(q+1));[B[q],B[ve]]=[B[ve],B[q]]}const $=new Float32Array(e*16),N=new Float32Array(e*3),U=new Float32Array(e*4);for(let q=0;q<e;q+=1){const ve=B[q];$.set(h.subarray(ve*16,ve*16+16),q*16),N.set(u.subarray(ve*3,ve*3+3),q*3),U.set(d.subarray(ve*4,ve*4+4),q*4)}const G=new pt;G.setAttribute("position",new nt(new Float32Array([-.5,0,0,.5,0,0,.17,1,0,-.17,1,0]),3)),G.setAttribute("normal",new nt(new Float32Array([0,0,1,0,0,1,0,0,1,0,0,1]),3)),G.setIndex([0,1,2,0,2,3]),G.setAttribute("aSeed",new Di(U,4));const C={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}},I=new lt({color:"#ffffff",roughness:.76,metalness:.02,side:vt,envMapIntensity:.56,emissive:new _e("#0a2417"),emissiveIntensity:.8});I.onBeforeCompile=q=>{Object.assign(q.uniforms,C),q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
${r_}`).replace("#include <project_vertex>",a_),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
${o_}`).replace("#include <normal_fragment_begin>",c_).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${l_}`)},I.customProgramCacheKey=()=>"evergreen-v3-needles";const P=new Xt(G,I,e);P.instanceMatrix=new Di($,16),P.instanceColor=new Di(N,3),P.frustumCulled=!1,P.name="foliage";const V=[],X=30;for(let q=0;q<=X;q+=1){const ve=q/X;V.push(new ue(Math.max(.015,Rt(ve)*.34),Bt(ve)-.02))}const K=new Gi(V,24),oe=h_(),Y=new lt({color:"#0b2418",map:oe,bumpMap:oe,bumpScale:.12,roughness:1,metalness:0,side:vt,emissive:"#04150e",emissiveIntensity:.4}),de=new Xe(K,Y);de.name="tree-core";const he=1.9,xe=new Yt(.1,.34,he,12,1),ge=new lt({color:"#160f0a",roughness:.97,metalness:0}),ye=new Xe(xe,ge);ye.position.y=he*.5-.18,ye.name="tree-trunk";const Oe=Math.max(900,Math.round(e*.03)),Ae=u_(),Le=new lt({color:"#ffffff",roughness:.98,metalness:0,side:vt,emissive:"#061711",emissiveIntensity:.5}),Re=new Xt(Ae,Le,Oe);Re.name="inner-foliage",Re.frustumCulled=!1;const se=new Tt,fe=new _e,Z=Nt((i.seed??20261225)+17);for(let q=0;q<Oe;q+=1){const ve=Z.range(.012,.955),Ce=Z.range(0,ua),Be=Rt(ve)*Z.range(.06,.5),De=Bt(ve)+Z.range(-.16,.16);se.position.set(Math.sin(Ce)*Be,De,Math.cos(Ce)*Be),se.rotation.set(0,Ce,0),se.rotateX(Math.PI*.5+Z.range(-.32,.1));const We=Z.range(.24,.44);se.scale.set(We,We,We),se.updateMatrix(),Re.setMatrixAt(q,se.matrix),fe.setHSL(.33,Z.range(.26,.42),Z.range(.05,.09)),Re.setColorAt(q,fe)}Re.instanceMatrix.needsUpdate=!0,Re.instanceColor.needsUpdate=!0;const pe=new Dt;return pe.name="tree",pe.add(P,de,Re,ye),{group:pe,foliage:P,core:de,trunk:ye,uniforms:C,branches:n,tips:s,needleCount:e,setNeedleRatio(q){P.count=Math.max(2e3,Math.floor(e*Ve(q,.15,1)))},setWave(q,ve){C.uWave.value=q,C.uWaveStrength.value=ve},setWarm(q){C.uWarm.value=Ve(q,0,1)},update(q){C.uTime.value=q},dispose(){G.dispose(),I.dispose(),K.dispose(),Y.dispose(),oe.dispose(),Ae.dispose(),Le.dispose(),xe.dispose(),ge.dispose()}}}const m_=""+new URL("fir-cluster-a-DCttN715.webp",import.meta.url).href,g_=""+new URL("fir-cluster-b-Du7aFQDy.webp",import.meta.url).href,vi=Math.PI*2,v_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  varying vec3 vTreePos;
`,x_=`
  vec4 treePos = instanceMatrix * vec4( transformed, 1.0 );
  float swayAmp = uSway * 0.011 * smoothstep( 0.45, 3.4, length( treePos.xz ) ) * ( 0.35 + 0.65 * aSeed.y );
  float swayPhase = uTime * 0.62 + treePos.y * 0.48 + aSeed.x * 6.2831853;
  treePos.x += sin( swayPhase ) * swayAmp;
  treePos.z += cos( swayPhase * 0.87 + 1.4 ) * swayAmp * 0.78;
  vTreePos = treePos.xyz;
  vec4 mvPosition = modelViewMatrix * treePos;
  gl_Position = projectionMatrix * mvPosition;
`,__=`
  uniform float uWave;
  uniform float uWaveStrength;
  uniform float uWarm;
  varying vec3 vTreePos;
`,M_=`
  {
    float dw = ( vTreePos.y - uWave ) / 0.58;
    float wave = exp( - dw * dw ) * uWaveStrength;
    totalEmissiveRadiance += vec3( 1.0, 0.62, 0.28 ) * diffuseColor.rgb * wave * 3.2;
    totalEmissiveRadiance += diffuseColor.rgb * uWarm * 0.20;
  }
`;function S_(){return new Pt(1,1,1,1)}function Pn(i,{position:e,normal:t,tangent:n,width:s,height:r,tint:a,roll:o=0,seed:c=0,flip:l=!1}){const h=t.clone().normalize(),u=n.clone().sub(h.clone().multiplyScalar(n.dot(h)));u.lengthSq()<1e-6&&u.set(1,0,0),u.normalize();const d=new E().crossVectors(h,u).normalize();o&&(u.applyAxisAngle(h,o),d.applyAxisAngle(h,o)),l&&u.multiplyScalar(-1);const f=new at().makeBasis(u.multiplyScalar(s),d.multiplyScalar(r),h);f.setPosition(e),i.push({matrix:f,color:a,seed:c})}function Fn(i,e,t=!1){const n=new _e;return t?n.setHSL(.335+e.range(-.012,.012),.16,e.range(.34,.48)):n.setHSL(.335+e.range(-.018,.02),.13,e.range(.7,.92)),i>.55&&n.offsetHSL(0,0,(i-.55)*.08),n}function y_(i={}){const e=Ve(i.density??1,.6,1.2),t=Nt(i.seed??20261225),{tips:n}=zu(i.seed??20261225),s=[],r=[],a=31;for(let I=0;I<a;I+=1){const P=(I+.55)/a,V=Bt(P),X=Rt(P),K=Math.max(11,Math.round(En(38,15,Math.pow(P,.72))*e)),oe=I*2.399963+t.range(-.18,.18),Y=.78+Math.min(.2,X*.06);for(let de=0;de<K;de+=1){const he=oe+de/K*vi+t.range(-.08,.08),xe=new E(Math.sin(he),0,Math.cos(he)),ge=new E(Math.cos(he),0,-Math.sin(he));for(let ye=0;ye<2;ye+=1){const Oe=X*(ye===0?t.range(.92,1.04):t.range(.72,.9)),Ae=V+t.range(-.4,.4)-(1-Oe/Math.max(X,.05))*.05,Le=Y*t.range(.84,1.14),Re=new E(xe.x*t.range(.12,.3),t.range(.78,1),xe.z*t.range(.12,.3)).normalize(),se=xe.clone().applyAxisAngle(new E(0,1,0),t.range(-.22,.22)),fe=Fn(P,t);if(Pn(s,{position:new E(xe.x*Oe,Ae,xe.z*Oe),normal:Re,tangent:se,width:Le,height:Le*t.range(.5,.64),tint:fe,roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5}),t.next()<.46){const Z=t.range(-.5,.5);Pn(s,{position:new E(xe.x*Oe*1.01,Ae+t.range(-.1,.06),xe.z*Oe*1.01),normal:new E(xe.x,t.range(-.22,.22),xe.z).normalize(),tangent:ge.clone().applyAxisAngle(new E(0,1,0),Z),width:Le*t.range(.48,.68),height:Le*t.range(.46,.58),tint:fe.clone().multiplyScalar(t.range(.8,.96)),roll:t.range(-.5,.5),seed:t.next(),flip:t.next()<.5})}}for(let ye=0;ye<2;ye+=1){if(t.next()>.64)continue;const Oe=X*t.range(.36,.86),Ae=new E(xe.x*t.range(.18,.42),t.range(.55,.9),xe.z*t.range(.18,.42)).normalize(),Le=Y*t.range(.86,1.06);Pn(s,{position:new E(xe.x*Oe,V+t.range(-.3,.06),xe.z*Oe),normal:Ae,tangent:xe.clone().applyAxisAngle(new E(0,1,0),t.range(-.3,.3)),width:Le,height:Le*t.range(.5,.64),tint:Fn(P,t,!0).multiplyScalar(1.55),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}if(t.next()<.9){const ye=X*t.range(.9,1.07),Oe=t.range(.28,.46);Pn(r,{position:new E(xe.x*ye,V-t.range(.02,.14),xe.z*ye),normal:new E(xe.x,t.range(-.4,.4),xe.z).normalize(),tangent:ge.clone().applyAxisAngle(new E(0,1,0),t.range(-.6,.6)),width:Oe,height:Oe*t.range(.58,.8),tint:Fn(P,t).multiplyScalar(t.range(.86,1.05)),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}}}for(let I=0;I<24;I+=1){const P=I/24*vi+t.range(-.09,.09),V=t.range(1.7,2.35),X=t.range(.95,1.35);Pn(s,{position:new E(Math.sin(P)*V,t.range(.3,.68),Math.cos(P)*V),normal:new E(Math.sin(P)*.2,1,Math.cos(P)*.2).normalize(),tangent:new E(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.46,.6),tint:Fn(.05,t).multiplyScalar(.9),roll:t.range(-.4,.4),seed:t.next(),flip:t.next()<.5})}for(let I=0;I<20;I+=1){const P=I/20*vi+t.range(-.12,.12),V=t.range(1.35,2.35),X=t.range(1,1.4);Pn(s,{position:new E(Math.sin(P)*V,t.range(.1,.3),Math.cos(P)*V),normal:new E(Math.sin(P)*.16,1,Math.cos(P)*.16).normalize(),tangent:new E(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.44,.56),tint:Fn(.02,t,!0).multiplyScalar(1.05),roll:t.range(-.35,.35),seed:t.next(),flip:t.next()<.5})}for(let I=0;I<190;I+=1){const P=t.range(.03,.93),V=Rt(P),X=t.range(0,vi),K=V*t.range(1,1.16),oe=t.range(.3,.52);Pn(r,{position:new E(Math.sin(X)*K,Bt(P)+t.range(-.2,.16),Math.cos(X)*K),normal:new E(Math.sin(X),t.range(-.45,.35),Math.cos(X)).normalize(),tangent:new E(Math.cos(X),0,-Math.sin(X)),width:oe,height:oe*t.range(.52,.76),tint:Fn(P,t).multiplyScalar(t.range(.9,1.08)),roll:t.range(-.7,.7),seed:t.next(),flip:t.next()<.5})}for(let I=0;I<380;I+=1){const P=t.range(.02,.94),V=Rt(P),X=t.range(0,vi),K=V*t.range(.82,1),oe=t.range(.5,.82)*(.75+Math.min(.25,V*.06));Pn(s,{position:new E(Math.sin(X)*K,Bt(P)+t.range(-.52,.52),Math.cos(X)*K),normal:new E(Math.sin(X),t.range(-.4,.45),Math.cos(X)).normalize(),tangent:new E(Math.cos(X),0,-Math.sin(X)),width:oe,height:oe*t.range(.46,.64),tint:Fn(P,t),roll:t.range(-.6,.6),seed:t.next(),flip:t.next()<.5})}for(let I=0;I<52;I+=1){const P=t.range(.07,.88),V=Rt(P),X=t.range(0,vi),K=new E(Math.sin(X),0,Math.cos(X)),oe=new E(Math.cos(X),0,-Math.sin(X)),Y=t.range(.9,1.5)*(.7+Math.min(.45,V*.13));Pn(r,{position:new E(K.x*(V*.98+Y*.3),Bt(P)-t.range(.08,.28),K.z*(V*.98+Y*.3)),normal:new E(oe.x,t.range(-.1,.2),oe.z).normalize(),tangent:K,width:Y,height:Y*t.range(.3,.45),tint:Fn(P,t).multiplyScalar(t.range(.88,1.02)),roll:t.range(-.16,.16),seed:t.next(),flip:t.next()<.5})}const o=Math.round(420*e);for(let I=0;I<o;I+=1){const P=t.range(.02,.93),V=Rt(P),X=t.range(0,vi),K=V*t.range(.08,.6),oe=t.range(.45,.78);Pn(s,{position:new E(Math.sin(X)*K,Bt(P)+t.range(-.18,.18),Math.cos(X)*K),normal:new E(Math.sin(X)*t.range(.4,1),t.range(-.6,.6),Math.cos(X)*t.range(.4,1)).normalize(),tangent:new E(Math.cos(X),0,-Math.sin(X)),width:oe,height:oe*t.range(.55,.75),tint:Fn(P,t,!0),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}for(let I=0;I<34;I+=1){const P=t.range(0,vi),V=t.range(.01,.1),X=t.range(.16,.3);Pn(r,{position:new E(Math.sin(P)*V,Mt.baseY+Mt.height-t.range(.05,.6),Math.cos(P)*V),normal:new E(Math.sin(P),t.range(.2,.8),Math.cos(P)).normalize(),tangent:new E(Math.cos(P),0,-Math.sin(P)),width:X,height:X*t.range(.7,1),tint:Fn(.9,t).multiplyScalar(1.06),roll:t.range(-.9,.9),seed:t.next(),flip:t.next()<.5})}const c=new Dt;c.name="tree";const l=I=>{const P=new Ni().load(new URL(Object.assign({"../assets/v4/fir-cluster-a.webp":m_,"../assets/v4/fir-cluster-b.webp":g_})[`../assets/v4/${I}`],import.meta.url).href);return P.colorSpace=mt,P.anisotropy=8,P},h=l("fir-cluster-a.webp"),u=l("fir-cluster-b.webp"),d={uTime:{value:0},uSway:{value:1},uWave:{value:-20},uWaveStrength:{value:0},uWarm:{value:0}};function f(I,P){const V=new lt({map:I,color:"#ffffff",alphaTest:.34,alphaToCoverage:!1,transparent:!1,side:vt,roughness:.82,metalness:.01,envMapIntensity:.55,emissive:new _e("#123522"),emissiveIntensity:.7});return V.onBeforeCompile=X=>{Object.assign(X.uniforms,d),X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
${v_}`).replace("#include <project_vertex>",x_),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
${__}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${M_}`)},V.customProgramCacheKey=()=>`evergreen-v4-${P}`,V}const m=f(h,"a"),v=f(u,"b");function p(I,P,V){const X=S_(),K=new Xt(X,V,I.length),oe=new Float32Array(I.length*4);return I.forEach((Y,de)=>{K.setMatrixAt(de,Y.matrix),K.setColorAt(de,Y.color),oe[de*4]=Y.seed,oe[de*4+1]=t.next(),oe[de*4+2]=.5,oe[de*4+3]=t.next()}),X.setAttribute("aSeed",new Di(oe,4)),K.instanceMatrix.needsUpdate=!0,K.instanceColor.needsUpdate=!0,K.frustumCulled=!1,K.name=P,K.castShadow=!1,K.receiveShadow=!1,K}const g=s.filter((I,P)=>P%2===0),_=s.filter((I,P)=>P%2===1),M=r.filter((I,P)=>P%2===0),y=r.filter((I,P)=>P%2===1),A=p(g,"foliage-a",m),R=p(_,"foliage-b",v),x=p(M,"fine-foliage-a",m),b=p(y,"fine-foliage-b",v);c.add(A,R,x,b);const F=[],L=28;for(let I=0;I<=L;I+=1){const P=I/L;F.push(new ue(Math.max(.015,Rt(P)*.5),Math.max(.62,Bt(P)-.04)))}const D=new Gi(F,20),B=new lt({color:"#123123",roughness:.98,metalness:0,side:vt,emissive:"#071a10",emissiveIntensity:.55}),$=new Xe(D,B);$.name="tree-core",c.add($);const N=.95,U=new Yt(.16,.26,N,10,3),G=new lt({color:"#1a120c",roughness:.96,metalness:0}),C=new Xe(U,G);return C.position.y=Mt.baseY+N*.5-.08,C.name="tree-trunk",c.add(C),{group:c,foliage:A,fineFoliage:x,core:$,trunk:C,uniforms:d,tips:n,scheme:"v4",cardCount:s.length+r.length,setNeedleRatio(I){const P=Ve(I,.65,1);x.count=Math.max(20,Math.floor(M.length*P)),b.count=Math.max(20,Math.floor(y.length*P))},setWave(I,P){d.uWave.value=I,d.uWaveStrength.value=P},setWarm(I){d.uWarm.value=Ve(I,0,1)},update(I){d.uTime.value=I},dispose(){[A,R,x,b].forEach(I=>I.geometry.dispose()),m.dispose(),v.dispose(),h.dispose(),u.dispose(),D.dispose(),B.dispose(),U.dispose(),G.dispose()}}}const cn=Math.PI*2,da=new E(0,1,0),b_=`
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uSway;
  uniform float uWaveY;
  uniform float uWaveStrength;
  varying vec3 vTreePos;
`,w_=`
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
`,E_=`
  uniform float uWarm;
  uniform float uWaveY;
  uniform float uWaveStrength;
  uniform float uBulbWarm;
  uniform float uTime;
  varying vec3 vTreePos;
`,T_=`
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
`;function il(i,e=new E){const t=Math.abs(i.y)<.86?da:new E(1,0,0);return e.crossVectors(i,t).normalize()}function A_(i,{position:e,tangent:t,normal:n,width:s,height:r,tint:a,seed:o}){const c=n.clone().normalize(),l=t.clone().normalize(),h=new E().crossVectors(l,c);if(h.lengthSq()<1e-6)return;h.normalize(),l.crossVectors(c,h).normalize();const u=new at().makeBasis(h.multiplyScalar(s*.46),l.multiplyScalar(r*1.85),c);u.setPosition(e),i.push({matrix:u,color:a,seed:o})}function On(i,e,t=!1){const n=new _e;return t?n.setHSL(.335+e.range(-.014,.016),.3,e.range(.16,.3)):(n.setHSL(.335+e.range(-.02,.02),.34,e.range(.46,.76)),i<.12&&n.offsetHSL(0,.02,-.05),i>.72&&n.offsetHSL(0,0,(i-.72)*.1)),n}function as(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=il(n);for(let c=0;c<4;c+=1){const l=n.clone().addScaledVector(o,e.range(-.16,.16)).add(new E(0,e.range(-.12,.12),0)).normalize(),h=il(l).applyAxisAngle(l,e.range(0,cn)+c*1.57),u=s*e.range(.78,1.12);A_(i,{position:t.clone().add(new E(e.range(-.04,.04),e.range(-.04,.04),e.range(-.04,.04))),tangent:l,normal:h,width:u,height:u*e.range(.66,.76),tint:r.clone().multiplyScalar(e.range(.88,1.08)),seed:e.next()})}}function R_(){const i=[],e=[],t=[];let s=0;for(let a=0;a<10;a+=1){const o=(a+.5)/10,c=.035+o*.93,l=4;for(let h=0;h<l;h+=1){const u=h/l*cn+a*.62,d=new E(Math.cos(u),0,Math.sin(u)),f=.2-o*.44,m=d.clone().add(new E(0,f,0)).normalize(),v=.125*(.76+.24*Math.sin(a*1.7+h*2.3))*(1-o*.12),p=d.clone().multiplyScalar(.007).add(new E(0,c,0)),g=p.clone().addScaledVector(m,v);g.y-=v*.16;const _=new E().crossVectors(m,da);_.lengthSq()<1e-5&&_.set(1,0,0),_.normalize().multiplyScalar(.0062),i.push(p.x-_.x,p.y-_.y,p.z-_.z,p.x+_.x,p.y+_.y,p.z+_.z,g.x,g.y,g.z);const M=.82+.24*((a*7+h*3)%5)/4;e.push(M,M,M,M,M,M,M,M,M),t.push(s,s+1,s+2),s+=3}}const r=new pt;return r.setAttribute("position",new $e(i,3)),r.setAttribute("color",new $e(e,3)),r.setIndex(t),r.computeVertexNormals(),r}function Yr(i,e,{position:t,tangent:n,scale:s,tint:r,seed:a}){const o=n.clone().normalize(),c=il(o),l=new E().crossVectors(c,o).normalize(),h=e.range(0,cn);c.applyAxisAngle(o,h),l.applyAxisAngle(o,h);const u=new at().makeBasis(c.multiplyScalar(s*.72),o.multiplyScalar(s),l.multiplyScalar(s*.72));u.setPosition(t),i.push({matrix:u,color:r,seed:a})}function C_(i={}){const e=Ve(i.density??1,.64,1.2),t=Nt(i.seed??20261225),n=[],s=[],r=[],a=[],o=[],c=[],l=27;function h({start:Q,end:k,radiusStart:w,radiusEnd:S,segments:z=6}){const ee=Q.clone().lerp(k,.58);ee.y+=(k.y-Q.y)*.18+.06;const J=new xa(Q,ee,k);let le=J.getPoint(0);for(let me=1;me<=z;me+=1){const ne=J.getPoint(me/z),ae=le.clone().add(ne).multiplyScalar(.5),Se=ne.clone().sub(le),O=Se.length();if(O>1e-4){Se.normalize();const ce=new qn().setFromUnitVectors(da,Se),re=En(w,S,me/z)*.62,Ee=new at().compose(ae,ce,new E(re,O*1.03,re));c.push({matrix:Ee,color:new _e("#2a3623")})}le=ne}return J}function u(Q,k,w,S=!0){const z=Math.max(10,Math.round(En(19,13,w)*(S?1:.8)*e));for(let le=0;le<z;le+=1){const me=Ve(.12+(le+t.range(.04,.92))/z*.88,.1,.995),ne=Q.getPoint(me),ae=Q.getTangent(me).normalize(),Se=new E(ne.x,0,ne.z);Se.lengthSq()<1e-5&&Se.copy(ae),Se.normalize();const O=me>.58;S&&O&&le%3===1&&o.push({position:ne.clone().addScaledVector(Se,.07).add(new E(0,.04,0))});const ce=(S?.48:.35)*(.86+Math.min(.28,k*.07))*t.range(.82,1.14);if(as(n,t,{position:ne.clone().addScaledVector(Se,t.range(-.02,.06)),tangent:ae,scale:ce,tint:On(w,t,!O).multiplyScalar(t.range(.9,1.06)),seed:t.next()}),S&&(le%3===0||O)&&Yr(r,t,{position:ne.clone().addScaledVector(Se,t.range(.05,.16)),tangent:ae,scale:ce*t.range(.62,.86),tint:On(w,t,!1).multiplyScalar(t.range(.88,1.06)),seed:t.next()}),S&&le%3===1){const re=ae.clone().applyAxisAngle(da,t.range(.32,.72)*(t.next()<.5?-1:1));re.y-=t.range(.04,.18),re.normalize();const Ee=k*t.range(.24,.42),we=ne.clone().addScaledVector(re,Ee);we.y-=t.range(.03,.15);const Te=h({start:ne.clone(),end:we,radiusStart:.009,radiusEnd:.003,segments:3});u(Te,Ee,w,!1)}}const ee=Q.getPoint(t.range(.9,1)),J=Q.getTangent(1).normalize();as(n,t,{position:ee,tangent:J,scale:.26*t.range(.8,1.2),tint:On(w,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),Yr(r,t,{position:ee.clone().addScaledVector(J,.03),tangent:J,scale:.4*t.range(.8,1.2),tint:On(w,t).multiplyScalar(t.range(.92,1.08)),seed:t.next()}),a.push({position:ee.clone(),t:w,angle:Math.atan2(ee.z,ee.x)})}for(let Q=0;Q<l;Q+=1){const k=.06+Q/(l-1)*.94,w=Bt(k),S=Rt(k),z=Math.max(7,Math.round(En(15,7,Math.pow(k,.58))*e)),ee=Q*2.399963+t.range(-.16,.16);for(let J=0;J<z;J+=1){const le=ee+J/z*cn+t.range(-.09,.09),me=new E(Math.sin(le),0,Math.cos(le)),ne=S*t.range(.84,1.12);if(ne<.08)continue;const ae=new E(me.x*.08,w+t.range(-.24,.24),me.z*.08),Se=Math.min(ne*t.range(.24,.42),Math.max(.06,w-.2)),O=new E(me.x*ne,w-Se-(k<.12?.02:0),me.z*ne),ce=h({start:ae,end:O,radiusStart:.018+S*.004,radiusEnd:.004,segments:6});u(ce,ne,k,!0)}for(let J=0;J<3;J+=1){const le=t.range(0,cn);as(n,t,{position:new E(Math.cos(le)*t.range(.02,.1),w+t.range(-.12,.12),Math.sin(le)*t.range(.02,.1)),tangent:new E(Math.cos(le),t.range(.15,.5),Math.sin(le)).normalize(),scale:t.range(.3,.42),tint:On(k,t,!1).multiplyScalar(.84),seed:t.next()})}}const d=Nt(31415926);for(let Q=0;Q<1800;Q+=1){const k=d.range(.06,.66),w=Rt(k),S=d.range(0,cn),z=new E(Math.sin(S),0,Math.cos(S)),ee=z.clone();ee.y=d.range(-.28,-.06),ee.normalize(),as(s,d,{position:new E(z.x*w*d.range(.7,.98),Bt(k)+d.range(-.2,.16),z.z*w*d.range(.7,.98)),tangent:ee,scale:d.range(.17,.28),tint:On(k,d,!1).multiplyScalar(d.range(.82,.98)),seed:d.next()})}const f=[],m=Nt(8675309);for(let Q=0;Q<1200;Q+=1){const k=m.range(.025,.24),w=Rt(k),S=m.range(0,cn),z=new E(Math.sin(S),0,Math.cos(S)),ee=z.clone();ee.y=m.range(-.34,-.08),ee.normalize(),as(f,m,{position:new E(z.x*w*m.range(.82,1.06),Bt(k)+m.range(-.18,.14),z.z*w*m.range(.82,1.06)),tangent:ee,scale:m.range(.25,.4),tint:On(k,m,!1).multiplyScalar(m.range(.86,1.04)),seed:m.next()})}for(let Q=0;Q<Math.round(900*e);Q+=1){const k=t.range(.02,.94),w=Rt(k),S=t.range(0,cn),z=w*t.range(.12,.86),ee=new E(Math.cos(S),t.range(-.5,.5),-Math.sin(S)).normalize();as(s,t,{position:new E(Math.sin(S)*z,Bt(k)+t.range(-.24,.24),Math.cos(S)*z),tangent:ee,scale:t.range(.28,.48),tint:On(k,t,!0).multiplyScalar(t.range(.7,.9)),seed:t.next()})}for(let Q=0;Q<Math.round(1500*e);Q+=1){const k=t.range(.02,.94),w=Rt(k),S=t.range(0,cn),z=w*t.range(.22,.96),ee=new E(Math.cos(S),t.range(-.6,.3),-Math.sin(S)).normalize();Yr(r,t,{position:new E(Math.sin(S)*z,Bt(k)+t.range(-.24,.24),Math.cos(S)*z),tangent:ee,scale:t.range(.34,.52),tint:On(k,t,!1).multiplyScalar(t.range(.74,.96)),seed:t.next()})}for(let Q=0;Q<32;Q+=1){const k=t.range(0,cn),w=new E(Math.sin(k)*t.range(.01,.12),Mt.baseY+Mt.height-t.range(.02,.62),Math.cos(k)*t.range(.01,.12));Yr(r,t,{position:w,tangent:new E(Math.sin(k),.55,Math.cos(k)).normalize(),scale:t.range(.26,.4),tint:On(.92,t).multiplyScalar(1.08),seed:t.next()})}const v=[],p=4;for(let Q=0;Q<p;Q+=1){const k=Q/p*cn+t.range(-.18,.18),w=68;for(let S=0;S<w;S+=1){const ee=.07+(S+.5)/w*.9,J=Bt(ee),le=k+ee*cn*3.15+Math.sin(ee*7.2+Q*1.7)*.08,me=Math.max(.16,Rt(ee)*1.055+.05+t.range(-.03,.04));v.push({position:new E(Math.cos(le)*me,J+t.range(-.07,.07),Math.sin(le)*me),phase:t.range(0,cn),speed:t.range(.22,2.15),warm:t.next(),strand:Q,index:S})}}for(let Q=0;Q<100;Q+=1){const k=a[t.int(0,a.length-1)];if(!k)break;const w=new E(k.position.x,0,k.position.z).normalize();v.push({position:k.position.clone().addScaledVector(w,.03).add(new E(0,t.range(-.12,-.03),0)),phase:t.range(0,cn),speed:t.range(.22,2.3),warm:t.next()})}const g=new Dt;g.name="tree";const _=i.assets||null,M=vh(0),y=vh(1);let A=M,R=y;const x=new URL(""+new URL("fir-tuft-a-B2KsQus-.png",import.meta.url).href,import.meta.url).href,b=new URL(""+new URL("fir-tuft-b-DMk9cF_e.png",import.meta.url).href,import.meta.url).href,F=(Q,k,w)=>{if(!_){const S=new Ni;return new Promise(z=>{S.load(Q,ee=>{ee.colorSpace=mt,ee.anisotropy=8,ee.minFilter=pn,ee.magFilter=$t,w(ee),z(ee)},void 0,()=>z(k))})}return _.loadTexture(Q===x?"fir-tuft-a":"fir-tuft-b",Q,{fallback:k,anisotropy:8,timeout:8500,retries:2}).then(S=>(w(S),S))},L={uTime:{value:0},uSway:{value:1},uWarm:{value:0},uWaveY:{value:-20},uWaveStrength:{value:0},uBulbWarm:{value:1}};function D(Q,k){const w=new lt({map:Q,color:"#ffffff",alphaTest:.16,transparent:!1,side:vt,roughness:.72,metalness:.01,envMapIntensity:.38,emissive:new _e("#14351f"),emissiveIntensity:.48});return w.onBeforeCompile=S=>{Object.assign(S.uniforms,L),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
${b_}`).replace("#include <project_vertex>",w_),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
${E_}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${T_}`)},w.customProgramCacheKey=()=>`evergreen-v5-${k}`,w}const B=D(A,"a"),$=D(R,"b");let N;const U=new Promise(Q=>{N=Q});let G=0;const C=()=>{G+=1,!(G<2)&&(A===M&&R!==y?(A=R,B.map=R,B.needsUpdate=!0):R===y&&A!==M&&(R=A,$.map=A,$.needsUpdate=!0),N({a:A,b:R,fallbackA:A===M,fallbackB:R===y}))},I=F(x,M,Q=>{A=Q||M,A!==M&&(B.map=A,B.needsUpdate=!0)}).finally(C),P=F(b,y,Q=>{R=Q||y,R!==y&&($.map=R,$.needsUpdate=!0)}).finally(C);for(let Q=r.length-1;Q>0;Q-=1){const k=t.int(0,Q);[r[Q],r[k]]=[r[k],r[Q]]}const V=R_(),X=new lt({color:"#ffffff",vertexColors:!0,roughness:.76,metalness:0,side:vt,emissive:new _e("#0a2416"),emissiveIntensity:.42,envMapIntensity:.32}),K=new Xt(V,X,Math.max(1,r.length));r.forEach((Q,k)=>{K.setMatrixAt(k,Q.matrix),K.setColorAt(k,Q.color)}),r.length===0&&(K.count=0),K.instanceMatrix.needsUpdate=!0,K.instanceColor&&(K.instanceColor.needsUpdate=!0),K.frustumCulled=!1,K.name="v5-needles",g.add(K);function oe(Q,k,w){const S=new Pt(1,1,1,1),z=new Xt(S,w,Math.max(1,Q.length)),ee=new Float32Array(Math.max(1,Q.length)*4);return Q.forEach((J,le)=>{z.setMatrixAt(le,J.matrix),z.setColorAt(le,J.color),ee[le*4]=J.seed,ee[le*4+1]=t.next(),ee[le*4+2]=.5,ee[le*4+3]=t.next()}),Q.length===0&&(z.count=0),S.setAttribute("aSeed",new Di(ee,4)),z.instanceMatrix.needsUpdate=!0,z.instanceColor&&(z.instanceColor.needsUpdate=!0),z.frustumCulled=!1,z.name=k,z}for(const Q of[n,s])for(let k=Q.length-1;k>0;k-=1){const w=t.int(0,k);[Q[k],Q[w]]=[Q[w],Q[k]]}const Y=n.filter((Q,k)=>k%2===0),de=n.filter((Q,k)=>k%2===1),he=s.filter((Q,k)=>k%2===0),xe=s.filter((Q,k)=>k%2===1),ge=f.filter((Q,k)=>k%2===0),ye=f.filter((Q,k)=>k%2===1),Oe=oe(Y,"v5-foliage-a",B),Ae=oe(de,"v5-foliage-b",$),Le=oe(he,"v5-fine-a",B),Re=oe(xe,"v5-fine-b",$),se=oe(ge,"v5-skirt-a",B),fe=oe(ye,"v5-skirt-b",$);g.add(Oe,Ae,Le,Re,se,fe);const Z=new Yt(1,1,1,5,1,!0),pe=new lt({color:"#1c2118",roughness:.96,metalness:0}),q=new Xt(Z,pe,c.length);c.forEach((Q,k)=>{q.setMatrixAt(k,Q.matrix),q.setColorAt(k,Q.color)}),q.instanceMatrix.needsUpdate=!0,q.instanceColor&&(q.instanceColor.needsUpdate=!0),q.frustumCulled=!1,q.name="v5-branches",g.add(q);const ve=[];for(let Q=0;Q<=22;Q+=1){const k=Q/22;ve.push(new ue(Math.max(.012,Rt(k)*.42),Math.max(.58,Bt(k)-.03)))}const Ce=new Gi(ve,18),Be=new lt({color:"#1d3824",roughness:.96,metalness:0,side:vt,emissive:"#102b1a",emissiveIntensity:.55}),De=new Xe(Ce,Be);De.name="v5-core",g.add(De);const We=new Yt(.14,.3,.78,10,2),H=new lt({color:"#21160e",roughness:.97,metalness:0}),ke=new Xe(We,H);ke.position.y=Mt.baseY+.34,ke.name="v5-trunk",g.add(ke);const Ye=new fn(1,6,4),je=new lt({color:"#e6f2f1",roughness:.9,metalness:0,emissive:"#375355",emissiveIntensity:.26,flatShading:!0}),Me=Math.round(140*e),ht=new Xt(Ye,je,Math.max(1,Me));for(let Q=0;Q<Me;Q+=1){const k=o.length?o[t.int(0,o.length-1)]:{position:a[t.int(0,a.length-1)].position},w=t.range(.055,.105),S=new at().compose(k.position.clone().add(new E(t.range(-.06,.06),t.range(.015,.045),t.range(-.06,.06))),new qn().setFromEuler(new Yn(0,t.range(0,cn),0)),new E(w,w*t.range(.2,.34),w*t.range(1,1.65)));ht.setMatrixAt(Q,S)}return Me===0&&(ht.count=0),ht.instanceMatrix.needsUpdate=!0,ht.name="v5-snow-caps",g.add(ht),{group:g,foliage:Oe,fineFoliage:Le,branches:q,core:De,trunk:ke,uniforms:L,tips:a,lightPoints:v,branchCount:c.length,cardCount:n.length+s.length,sprayCount:r.length,scheme:"v5",ready:U,texturePromise:Promise.all([I,P]),getTextureSnapshot(){return[{name:"fir-tuft-a",map:B.map,fallback:A===M},{name:"fir-tuft-b",map:$.map,fallback:R===y}].map(Q=>({name:Q.name,fallback:Q.fallback,width:Q.map?.image?.width||0,height:Q.map?.image?.height||0,complete:Q.map?.image?.complete??null}))},setNeedleRatio(Q){const k=Ve(Q,.55,1),w=k<.95?k:1;Oe.count=Math.max(4e3,Math.floor(Y.length*w)),Ae.count=Math.max(4e3,Math.floor(de.length*w)),K.count=Math.max(200,Math.floor(r.length*Math.max(.84,k*.96))),q.count=Math.max(1200,Math.floor(c.length*Math.max(.84,k))),Le.count=he.length,Re.count=xe.length,se.count=Math.max(10,Math.floor(ge.length*Math.max(.92,k))),fe.count=Math.max(10,Math.floor(ye.length*Math.max(.92,k))),ht.count=Math.min(Me,Math.max(12,Math.floor(Me*(.55+.45*k))))},setWave(Q=-20,k=0){L.uWaveY.value=Number.isFinite(Q)?Q:-20,L.uWaveStrength.value=Ve(Number(k)||0,0,2.2)},setWarm(Q){L.uWarm.value=Ve(Q,0,1)},setBulbWarm(Q){L.uBulbWarm.value=Ve(Number(Q)||0,0,1.6)},update(Q){L.uTime.value=Q},dispose(){[Oe,Ae,Le,Re,se,fe,q,ht].forEach(k=>k.geometry.dispose()),V.dispose(),X.dispose(),B.dispose(),$.dispose();const Q=new Set([A,R,M,y]);for(const k of Q)k?.dispose?.();pe.dispose(),Ce.dispose(),Be.dispose(),We.dispose(),H.dispose(),je.dispose()}}}function Fs(i,e,t,n,s,r,a,o,c=0){const l=new E().crossVectors(t,n).normalize(),h=t.clone().multiplyScalar(s*.5),u=n.clone().multiplyScalar(r*.5),d=[e.clone().sub(h).sub(u),e.clone().add(h).sub(u),e.clone().add(h).add(u),e.clone().sub(h).add(u)],f=[[0,0],[1,0],[1,1],[0,1]],m=Ve(.3+.7*o,0,1),v=[0,1,2,0,2,3];for(const p of v)i.position.push(d[p].x,d[p].y,d[p].z),i.normal.push(l.x,l.y,l.z),i.uv.push(f[p][0],f[p][1]),i.color.push(a.r*m,a.g*m,a.b*m),i.phase.push(c)}function zl(i,e=1.03){const t=[];for(let r=0;r<3;r+=1){const a=r/3*Math.PI*2;for(let o=0;o<268;o+=1){const c=o/267,l=.52+c*(Mt.height-.62),u=a+c*Math.PI*2*2.9+Math.sin(c*7.4+r*1.7)*.09+i.range(-.05,.05),d=s_(l)*e+.04+i.range(-.05,.06);t.push({position:new E(Math.cos(u)*d,l+i.range(-.07,.07),Math.sin(u)*d),phase:i.range(0,Math.PI*2),speed:i.range(.35,1.5),warm:i.next()})}}return t}function P_(i={}){const e=Ve(i.density??1,.5,1.2),t=Nt(11),n=new Dt;n.name="tree";const s={position:[],normal:[],uv:[],color:[],phase:[]},r=new _e(Qe.theme.treeDeep),a=new _e(Qe.theme.treeMid),o=new _e(Qe.theme.treeLight),c=new _e(Qe.theme.frost),l=new _e("#7b4a26"),h=[],u=[],d=Math.max(20,Math.round(Mt.tiers*(.82+e*.18)));for(let L=0;L<d;L+=1){const D=L/(d-1),B=Bt(D),$=Rt(D),N=Math.max(5,Math.round(En(22,6,Math.pow(D,.68))*e)),U=L*2.399963+t.range(-.3,.3);for(let G=0;G<N;G+=1){const C=U+G/N*Math.PI*2+t.range(-.09,.09),I=new E(Math.cos(C),0,Math.sin(C)),P=$*t.range(.9,1.05)*(L<3?1.08:1);if(P<.1)continue;const V=P*t.range(.1,.24)+(L<4?.08:0),X=new E(I.x*.1,B+t.range(-.04,.04),I.z*.1),K=new E(I.x*P*.62,B+P*.12-V*.08,I.z*P*.62),oe=new E(I.x*P,B-V,I.z*P),Y=new xa(X,K,oe),de=Math.max(12,Math.round(En(22,32,Ve(P/Mt.baseRadius,0,1))*t.range(.9,1.1)));for(let xe=0;xe<de;xe+=1){const ge=Ve(.2+(xe+t.range(-.3,.3))/de*.82,.16,1),ye=Y.getPoint(ge),Oe=Y.getTangent(ge).normalize(),Ae=new E(ye.x,0,ye.z);Ae.lengthSq()<1e-5&&Ae.copy(I),Ae.normalize();const Le=t.range(-.9,.9),Re=Ae.clone().applyAxisAngle(Oe,Le),se=new E().crossVectors(Oe,Re).normalize(),fe=new E().crossVectors(Re,se).normalize(),pe=(.56+P/Mt.baseRadius*.3)*t.range(.88,1.18)*(.86+Math.sin(ge*Math.PI)*.2);let q=r.clone().lerp(a,t.range(.35,.95));ge>.7&&q.lerp(o,t.range(.08,.42)),ge<.32&&q.lerp(l,t.range(.02,.1)),q.multiplyScalar(t.range(.86,1.12));const ve=Ve(.32+Math.pow(ge,.7)*.7,0,1)*t.range(.9,1),Ce=t.range(0,Math.PI*2);Fs(s,ye,se,fe,pe*1.02,pe*1.08,q,ve,Ce);const Be=Le+t.range(1.15,1.75),De=Ae.clone().applyAxisAngle(Oe,Be),We=new E().crossVectors(Oe,De).normalize(),H=new E().crossVectors(De,We).normalize(),ke=q.clone().multiplyScalar(t.range(.78,.96));if(Fs(s,ye,We,H,pe*.94,pe,ke,ve*.92,Ce+1.7),ge>.8&&t.next()<.12){const Ye=q.clone().lerp(c,t.range(.34,.62));Fs(s,ye.clone().add(new E(0,.03,0)),se,fe,pe*.62,pe*.44,Ye,ve,Ce)}}for(let xe=0;xe<3;xe+=1){const ge=.88+xe*.045,ye=Y.getPoint(ge),Oe=Y.getTangent(ge).normalize(),Le=new E(ye.x,0,ye.z).normalize().clone().applyAxisAngle(Oe,t.range(-.5,.5)),Re=new E().crossVectors(Oe,Le).normalize(),se=new E().crossVectors(Le,Re).normalize(),fe=(.76+P/Mt.baseRadius*.34)*t.range(.95,1.2),Z=a.clone().lerp(o,t.range(.25,.55));Fs(s,ye,Re,se,fe*1.05,fe*1.12,Z,.92,t.range(0,6.2))}h.push({curve:Y,t:D,angle:C,length:P});const he=Y.getPoint(t.range(.84,.98));u.push({position:he,t:D,angle:C})}}for(let L=0;L<12;L+=1){const D=L/12*Math.PI*2,B=new E(Math.cos(D),0,Math.sin(D)),$=new E(B.x*.06,Mt.baseY+Mt.height+t.range(-.06,.16),B.z*.06),N=B.clone(),U=new E().crossVectors(new E(0,1,0),N).normalize(),G=new E().crossVectors(N,U).normalize();Fs(s,$,U,G,.34,.78,a.clone().lerp(o,.4),.86,t.range(0,6.28))}const f=zl(t);for(let L=0;L<150;L+=1){const D=u[t.int(0,u.length-1)];if(!D)break;f.push({position:D.position.clone().add(new E(t.range(-.05,.05),t.range(-.16,-.04),t.range(-.05,.05))),phase:t.range(0,Math.PI*2),speed:t.range(.5,1.5),warm:t.next()})}const m=new pt;m.setAttribute("position",new $e(s.position,3)),m.setAttribute("normal",new $e(s.normal,3)),m.setAttribute("uv",new $e(s.uv,2)),m.setAttribute("color",new $e(s.color,3)),m.computeBoundingSphere();const v=Ou(512);v.wrapS=dn,v.wrapT=dn;const p=new lt({map:v,color:"#ffffff",vertexColors:!0,alphaTest:.28,transparent:!1,side:vt,roughness:.74,metalness:.02,emissive:new _e("#0a2419"),emissiveIntensity:.38,envMapIntensity:.32}),g=new Xe(m,p);g.name="foliage",n.add(g);const _=[],M=16;for(let L=0;L<=M;L+=1){const D=L/M;_.push(new ue(Math.max(.02,Rt(D)*.5),Bt(D)))}const y=new Gi(_,24),A=new lt({color:"#06140f",roughness:1,metalness:0,side:vt}),R=new Xe(y,A);R.name="tree-core",n.add(R);const x=new Yt(.09,.34,2.2,12,1),b=new lt({color:"#1a110b",roughness:.98,metalness:0}),F=new Xe(x,b);return F.position.y=1.05,n.add(F),{group:n,foliage:g,core:R,trunk:F,branches:h,tips:u,lightPoints:f,scheme:"card",setNeedleRatio(){},setWave(){},setWarm(){},update(){},dispose(){m.dispose(),y.dispose(),x.dispose(),p.dispose(),A.dispose(),b.dispose(),v.dispose()}}}function L_(i={}){const e=Nt(11),t=Ve(i.density??1,.4,1.2),n=i.needleCount??62e3,s=p_({count:Math.round(n*t),seed:i.seed??20261225}),r=zl(e,1.08);for(let a=0;a<150;a+=1){const o=s.tips[e.int(0,s.tips.length-1)];if(!o)break;r.push({position:o.position.clone().add(new E(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...s,lightPoints:r,branches:s.branches,scheme:"needle"}}function I_(i={}){const e=Nt(11),t=Ve(i.density??1,.55,1.2),n=y_({density:t,style:i.style==="cluster"?"cluster":"photo",seed:i.seed??20261225}),s=zl(e,1.08);for(let r=0;r<150;r+=1){const a=n.tips[e.int(0,n.tips.length-1)];if(!a)break;s.push({position:a.position.clone().add(new E(e.range(-.05,.05),e.range(-.2,-.05),e.range(-.05,.05))),phase:e.range(0,Math.PI*2),speed:e.range(.5,1.5),warm:e.next()})}return{...n,lightPoints:s,scheme:"v4"}}function D_(i={}){return{...C_({density:Ve(i.density??1,.6,1.2),seed:i.seed??20261225,assets:i.assets}),scheme:"v5"}}function N_(i={}){return i.scheme==="card"?P_(i):i.scheme==="needle"?L_(i):i.scheme==="v4"?I_(i):D_(i)}function Wn(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new pt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Sh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let v=0;v<a[h].length;++v)f.push(a[h][v][d]);const m=Sh(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Sh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new nt(a,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const v=h.getComponent(d,m);o.setComponent(d+u,m,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function U_(i,e,t=8.85){const s=(.12+t*i-e)/.7;return Math.exp(-s*s)}const F_=`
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
`,O_=`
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
`,B_={gold:{color:"#d8a63e",metalness:1,roughness:.17,clearcoat:.4,envMapIntensity:1.6},glass:{color:"#14614c",metalness:.2,roughness:.06,clearcoat:1,envMapIntensity:2.3},pearl:{color:"#d8c6a4",metalness:.22,roughness:.42,clearcoat:.5,envMapIntensity:1.2},wine:{color:"#6e2430",metalness:.38,roughness:.15,clearcoat:.9,envMapIntensity:1.7}};function z_(i=.11,e=.045){const t=new Vn;for(let n=0;n<10;n+=1){const s=n%2===0?i:e,r=n/10*Math.PI*2-Math.PI/2,a=Math.cos(r)*s,o=Math.sin(r)*s;n===0?t.moveTo(a,o):t.lineTo(a,o)}return t.closePath(),t}function k_(){const i=[new ue(.01,0),new ue(.065,.012),new ue(.085,.07),new ue(.055,.12),new ue(.022,.14)],e=new Gi(i,14),t=new or(.022,.0065,4,10);t.translate(0,.155,0);const n=new fn(.024,8,6);n.translate(0,.035,0);const s=Wn([e,t,n].map(r=>r.toNonIndexed()),!1);return e.dispose(),t.dispose(),n.dispose(),s.computeVertexNormals(),s}function G_(){const i=[],e=new fn(.15,9,8);e.scale(1,1.55,1),i.push(e);const t=new E,n=new qn,s=new at,r=new E(0,1,0);for(let c=0;c<4;c+=1){const l=-.17+c*.115,h=.145-Math.abs(l+.02)*.16,u=7+c%2;for(let d=0;d<u;d+=1){const f=d/u*Math.PI*2+c*.55;t.set(Math.cos(f)*.92,-.28,Math.sin(f)*.92).normalize();const m=new ar(.034,.085,3,1);m.translate(0,.038,0),n.setFromUnitVectors(r,t),s.compose(new E(Math.cos(f)*h,l,Math.sin(f)*h),n,new E(1,1,1)),m.applyMatrix4(s),i.push(m)}}const a=new Yt(.022,.028,.08,5);a.translate(0,.26,0),i.push(a);const o=Wn(i.map(c=>c.toNonIndexed()),!1);return i.forEach(c=>c.dispose()),o.scale(3.4,3.4,3.4),o.computeVertexNormals(),o}function H_({low:i=!1}={}){const e=[],t=i?7:24,n=i?1:2;for(const c of[-1,1])for(let l=0;l<2;l+=1){const h=l===0?1:.82,u=new Vn;if(u.absellipse(0,0,.19*h,.115*h,0,Math.PI*2,!1,0),!i){const f=new ms;f.absellipse(0,0,.125*h,.06*h,0,Math.PI*2,!0,0),u.holes.push(f)}const d=new oi(u,{depth:.024,bevelEnabled:!i,bevelSize:.006,bevelThickness:.005,bevelSegments:n,curveSegments:t,steps:1});d.translate(0,0,-.012),d.rotateZ(c*(.18+l*.28)),d.rotateY(c*(l===0?-.38:.28)),d.rotateX(-.16-l*.08),d.translate(c*(.115+l*.025),.04+l*.028,l===0?.015:-.012),e.push(d)}const s=new fn(1,i?10:18,i?7:12);s.scale(.082,.058,.055),s.translate(0,.045,.02),e.push(s);const r=new Vn;r.moveTo(-.045,0),r.lineTo(.045,0),r.lineTo(.062,-.26),r.lineTo(.018,-.225),r.lineTo(0,-.285),r.lineTo(-.018,-.225),r.lineTo(-.062,-.26),r.closePath();for(const c of[-1,1]){const l=new oi(r,{depth:.02,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:1,curveSegments:4,steps:1});l.translate(0,0,-.01),l.rotateZ(c*.26),l.rotateY(c*.16),l.translate(c*.065,-.015,0),e.push(l)}const a=e.map(c=>{if(!c.index)return c;const l=c.toNonIndexed();return c.dispose(),l}),o=Wn(a,!1);return a.forEach(c=>c.dispose()),o}function V_(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d"),t=e.createRadialGradient(128,128,8,128,128,124);t.addColorStop(0,"rgba(255,196,128,0.62)"),t.addColorStop(.3,"rgba(255,168,92,0.3)"),t.addColorStop(.62,"rgba(255,142,70,0.08)"),t.addColorStop(1,"rgba(255,142,70,0)"),e.fillStyle=t,e.fillRect(0,0,256,256);const n=new zt(i);return n.colorSpace=mt,n}function W_(i,{mobile:e=!1}={}){const t=new Dt;t.name="decor-v5";const n=Nt(2301),s=i.lightPoints??[],r=[];let a=-20,o=0;const c=[],l=[],h=[],u=[],d=[],f=[],m=[],v=["#ffd7a1","#ffc46b","#ff9f58","#ffe6bb","#bcefe6"];s.forEach((k,w)=>{const S=n.next(),z=new _e(v[S<.4?0:S<.7?1:S<.88?2:S<.96?3:4]);c.push(k.position.x,k.position.y,k.position.z),l.push(z.r,z.g,z.b),h.push(k.phase),u.push(k.speed),d.push(n.range(.07,.13));const ee=n.range(.016,.032),J=new at().compose(k.position.clone(),new qn().setFromEuler(new Yn(n.range(-.35,.35),n.range(0,Math.PI*2),n.range(-.35,.35))),new E(ee,ee*n.range(1,1.5),ee));f.push(J),m.push(z)});const p=new pt;p.setAttribute("position",new $e(c,3)),p.setAttribute("aColor",new $e(l,3)),p.setAttribute("aPhase",new $e(h,1)),p.setAttribute("aSpeed",new $e(u,1)),p.setAttribute("aSize",new $e(d,1));const g=(k,w)=>new wt({uniforms:{uTime:_n.time,uViewScale:{value:1e3},uSizeMul:{value:k},uOpacity:{value:w},uWaveY:{value:-20},uWaveStrength:{value:0}},vertexShader:F_,fragmentShader:O_,transparent:!0,depthWrite:!1,depthTest:!0,blending:At}),_=g(1.35,.13),M=g(.46,.55),y=new Dn(p,_);y.name="v5-lights-halo",y.frustumCulled=!1;const A=new Dn(p,M);A.name="v5-lights-core",A.frustumCulled=!1,t.add(y,A);const R=new lt({color:"#6d4a24",emissive:"#c07a35",emissiveIntensity:.45,roughness:.52,metalness:.35,toneMapped:!0}),x=[];for(let k=0;k<4;k+=1){const w=s.filter(J=>J.strand===k).sort((J,le)=>(J.index??0)-(le.index??0)).map((J,le,me)=>{const ne=J.position.clone(),ae=me.length>1?le/(me.length-1):0;return ne.y-=Math.sin(ae*Math.PI)*.032,ne});if(w.length<3)continue;const S=new js(w,!1,"catmullrom",.08),z=new vs(S,w.length*2,.006,5,!1),ee=new Xe(z,R);ee.name=`v5-light-wire-${k}`,ee.frustumCulled=!1,x.push(ee),t.add(ee)}const b=new fn(1,8,6),F=new lt({color:"#ffe0ad",emissive:"#ffb15c",emissiveIntensity:1.3,roughness:.28,metalness:.08,toneMapped:!1}),L=new Xt(b,F,f.length);f.forEach((k,w)=>{L.setMatrixAt(w,k),L.setColorAt(w,m[w])}),L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),L.name="v5-bulbs",L.frustumCulled=!1,t.add(L);const D=new un("#ffbd72",0,5.2,2);D.name="v5-wave-light",D.position.set(0,5.5,5.8),e||t.add(D);const B=[];(e?[.18,.5,.84]:[.14,.3,.47,.64,.81,.93]).forEach((k,w)=>{const S=w%4,z=.12+8.85*k,ee=w*2.3999632+.35;let J=null,le=1/0;for(const ne of s){if(ne.strand!==void 0&&ne.strand!==S)continue;const ae=Math.atan2(ne.position.z,ne.position.x),Se=Math.abs(Math.atan2(Math.sin(ae-ee),Math.cos(ae-ee))),O=Math.abs(ne.position.y-z)+Se*1.35;O<le&&(le=O,J=ne)}if(!J)return;const me=new un("#ffc178",0,5.2,1.8);me.name=`v8-bulb-light-${w}`,me.position.copy(J.position),me.position.multiplyScalar(1.035),me.userData.baseIntensity=3.3+k*1.3,me.userData.phase=k*5.1,me.userData.band=k,t.add(me),B.push(me)});const N=new un("#ff9d54",2.1,5.4,1.75);N.name="v8-inner-ember",N.position.set(.1,4.35,.2),e||t.add(N);const U=new un("#ffb066",.78,7.2,2);U.name="v8-ground-warm",U.position.set(.3,1.78,2.82),t.add(U);const G=V_(),C=new Xe(new Pt(9.6,9.6),new rn({map:G,color:"#ffb36e",transparent:!0,opacity:.3,depthWrite:!1,fog:!1,blending:At}));C.name="v8-warm-pool",C.rotation.x=-Math.PI/2,C.position.set(0,.16,.4),C.renderOrder=2,t.add(C);let I=!0;const P=[...i.tips??[]].filter(k=>k.t<.93&&k.position.y>.72).map(k=>({...k,score:n.next()})).sort((k,w)=>k.score-w.score),V=[];for(const k of P){if(V.length>=68)break;const w=k.position;let S=!1;for(const me of V)if(me.position.distanceToSquared(w)<.52*.52){S=!0;break}if(S)continue;const z=new E(w.x,0,w.z);z.lengthSq()<1e-4&&z.set(0,0,1),z.normalize();const ee=Ve(.12+n.next()*.095,.12,.215),J=n.next(),le=J<.4?"gold":J<.68?"wine":J<.88?"glass":"pearl";V.push({position:w.clone().addScaledVector(z,.13).add(new E(0,-ee*1.15,0)),anchor:w.clone(),radius:ee,family:le})}const X=new fn(1,e?12:20,e?8:14),K=new Yt(.2,.26,.2,8),oe=new hn({color:"#c9a45c",metalness:1,roughness:.26,envMapIntensity:1.4}),Y=new Xt(K,oe,V.length);Y.name="v5-ornament-caps";const de=[],he=new Tt;let xe=0;for(const[k,w]of Object.entries(B_)){const S=V.filter(J=>J.family===k);if(S.length===0)continue;const z=new hn({color:w.color,metalness:w.metalness,roughness:w.roughness,clearcoat:w.clearcoat,clearcoatRoughness:.08,envMapIntensity:w.envMapIntensity,emissive:new _e(w.color).multiplyScalar(.08),emissiveIntensity:.16}),ee=new Xt(X,z,S.length);ee.name=`v5-ornaments-${k}`,S.forEach((J,le)=>{he.position.copy(J.position),he.scale.setScalar(J.radius),he.rotation.set(0,n.range(0,Math.PI*2),0),he.updateMatrix(),ee.setMatrixAt(le,he.matrix),he.position.copy(J.position).add(new E(0,J.radius*.92,0)),he.scale.setScalar(J.radius),he.rotation.set(0,0,0),he.updateMatrix(),Y.setMatrixAt(xe,he.matrix),xe+=1,de.push(J.anchor.x,J.anchor.y-.03,J.anchor.z),de.push(J.position.x,J.position.y+J.radius*1.1,J.position.z)}),ee.instanceMatrix.needsUpdate=!0,r.push(ee),t.add(ee)}Y.instanceMatrix.needsUpdate=!0,t.add(Y);const ge=new pt;ge.setAttribute("position",new $e(de,3));const ye=new Al({color:"#b99758",transparent:!0,opacity:.42,depthWrite:!1}),Oe=new lu(ge,ye);Oe.name="v5-ornament-hangers",t.add(Oe);const Ae=G_(),Le=new lt({color:"#5a3a24",roughness:.9,metalness:0,flatShading:!0}),Re=(i.tips??[]).filter(k=>k.position.z>.12&&k.position.y>1.1),se=36,fe=new Xt(Ae,Le,se);for(let k=0;k<se;k+=1){const w=Re[n.int(0,Math.max(0,Re.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new E(0,2,0)},S=new E(w.position.x,0,w.position.z);S.lengthSq()<1e-4&&S.set(0,0,1),S.normalize();const z=n.range(.09,.14);he.position.copy(w.position).addScaledVector(S,.22).add(new E(n.range(-.04,.04),-z*1.6,n.range(-.04,.04))),he.scale.set(z*.7,z*1.05,z*.7),he.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),he.updateMatrix(),fe.setMatrixAt(k,he.matrix)}fe.instanceMatrix.needsUpdate=!0,fe.name="v5-pinecones",t.add(fe);const Z=k_(),pe=new hn({color:"#c9a45c",metalness:1,roughness:.24,clearcoat:.35,envMapIntensity:1.4}),q=18,ve=new Xt(Z,pe,q);for(let k=0;k<q;k+=1){const w=Re[n.int(0,Math.max(0,Re.length-1))]??i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new E(0,2,0)},S=new E(w.position.x,0,w.position.z);S.lengthSq()<1e-4&&S.set(0,0,1),S.normalize();const z=n.range(1.4,1.9);he.position.copy(w.position).addScaledVector(S,.2).add(new E(n.range(-.06,.06),-.24,n.range(-.06,.06))),he.scale.setScalar(z),he.rotation.set(0,n.range(0,Math.PI*2),0),he.updateMatrix(),ve.setMatrixAt(k,he.matrix)}ve.instanceMatrix.needsUpdate=!0,ve.name="v5-bells",t.add(ve);const Ce=new js([new E(0,-.14,0),new E(.015,.02,0),new E(.04,.14,0),new E(.11,.18,0),new E(.16,.12,0)]),Be=new vs(Ce,12,.018,5,!1),De=new hn({color:"#7c2638",roughness:.3,metalness:.05,clearcoat:.5,clearcoatRoughness:.15,sheen:.7,sheenColor:new _e("#d98c9a")}),We=new Xt(Be,De,10);for(let k=0;k<10;k+=1){const w=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new E(0,2,0)};he.position.copy(w.position).add(new E(n.range(-.1,.1),-.16,n.range(-.1,.1))),he.scale.setScalar(n.range(.8,1.2)),he.rotation.set(0,n.range(0,Math.PI*2),n.range(-.2,.2)),he.updateMatrix(),We.setMatrixAt(k,he.matrix)}We.instanceMatrix.needsUpdate=!0,We.name="v5-candy-canes",t.add(We);const H=new Ll(z_(.1,.042)),ke=new hn({color:"#d8b06a",metalness:.9,roughness:.24,clearcoat:.3,side:vt,envMapIntensity:1.4}),Ye=new Xt(H,ke,10);for(let k=0;k<10;k+=1){const w=i.tips?.[n.int(0,(i.tips?.length??1)-1)]??{position:new E(0,2,0)};he.position.copy(w.position).add(new E(n.range(-.06,.06),-.18,n.range(-.06,.06))),he.scale.setScalar(n.range(.75,1.1)),he.rotation.set(0,n.range(0,Math.PI*2),0),he.updateMatrix(),Ye.setMatrixAt(k,he.matrix)}Ye.instanceMatrix.needsUpdate=!0,Ye.name="v5-little-stars",t.add(Ye);const je=H_({low:e}),Me=new hn({color:"#6e1f2f",roughness:.52,metalness:0,clearcoat:.18,clearcoatRoughness:.5,sheen:1,sheenRoughness:.58,sheenColor:new _e("#d78a98"),side:vt}),ht=(i.tips??[]).filter(k=>k.t>.28&&k.t<.78),Q=new Xt(je,Me,12);for(let k=0;k<12;k+=1){const w=ht.length?ht[n.int(0,ht.length-1)]:{position:new E(0,3,0)},S=new E(w.position.x,0,w.position.z).normalize();he.position.copy(w.position).addScaledVector(S,.2),he.scale.setScalar(n.range(.8,1.2)),he.rotation.set(n.range(-.3,.3),n.range(0,Math.PI*2),n.range(-.3,.3)),he.updateMatrix(),Q.setMatrixAt(k,he.matrix)}return Q.instanceMatrix.needsUpdate=!0,Q.name="v5-velvet-bows",t.add(Q),{group:t,ornamentMeshes:r,bulbs:L,corePoints:A,haloPoints:y,setEnvironment(k){F.envMap=k,F.needsUpdate=!0;for(const w of r)w.material.envMap=k,w.material.needsUpdate=!0;oe.envMap=k,oe.needsUpdate=!0,pe.envMap=k,pe.needsUpdate=!0,ke.envMap=k,ke.needsUpdate=!0,Me.envMap=k,Me.needsUpdate=!0},setWave(k=-20,w=0){a=Number.isFinite(k)?k:-20,o=Ve(Number(w)||0,0,2.2),_.uniforms.uWaveY.value=a,_.uniforms.uWaveStrength.value=o,M.uniforms.uWaveY.value=a,M.uniforms.uWaveStrength.value=o,D.position.y=a,D.intensity=o*.16},setBulbLighting(k){I=!!k;for(const w of B)w.visible=I;N.visible=I,U.visible=I,C.visible=I,F.emissiveIntensity=I?1.3:.18,_.uniforms.uOpacity.value=I?.11:0,M.uniforms.uOpacity.value=I?.55:0,i.setBulbWarm?.(I?1:0)},update(k,w,S=0){const z=ni.degToRad(k.fov),ee=w/(2*Math.tan(z/2));if(_.uniforms.uViewScale.value=ee,M.uniforms.uViewScale.value=ee,_.uniforms.uOpacity.value=I?.11+S*.035+o*.012:0,M.uniforms.uOpacity.value=I?.55+S*.12+o*.09:0,F.emissiveIntensity=I?1.15+Math.sin(_n.time.value*1.8)*.08+o*.22:.16,D.position.z=5.8+Math.sin(_n.time.value*2.2)*.2,I){for(let J=0;J<B.length;J+=1){const le=B[J],me=.92+Math.sin(_n.time.value*.62+le.userData.phase)*.07,ne=U_(le.userData.band,a,8.85)*o;le.intensity=le.userData.baseIntensity*me*(1+ne*.55)+ne*1.8}N.intensity=1.75+Math.sin(_n.time.value*.43)*.12+S*.35,U.intensity=.78+S*.32,U.position.z=2.82+Math.sin(_n.time.value*.8)*.08}},dispose(){p.dispose(),_.dispose(),M.dispose(),b.dispose(),F.dispose(),R.dispose();for(const k of x)k.geometry.dispose();X.dispose(),K.dispose(),oe.dispose();for(const k of r)k.material.dispose();ge.dispose(),ye.dispose(),Ae.dispose(),Le.dispose(),Z.dispose(),pe.dispose(),Be.dispose(),De.dispose(),H.dispose(),ke.dispose(),je.dispose(),Me.dispose()}}}const X_=new _e("#f4c66d"),q_=new _e("#a8761f");function Y_(i=.49,e=.194,t=.15){const n=new Vn;for(let r=0;r<10;r+=1){const a=r%2===0?i:e,o=Math.PI/2+r/10*Math.PI*2,c=Math.cos(o)*a,l=Math.sin(o)*a;r===0?n.moveTo(c,l):n.lineTo(c,l)}n.closePath();const s=new oi(n,{depth:t,bevelEnabled:!0,bevelThickness:.026,bevelSize:.03,bevelSegments:2,steps:1,curveSegments:2});return s.center(),s}const $_=`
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
`,Z_=`
  precision highp float;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float core = 1.0 - smoothstep(0.0, 0.5, r);
    gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (0.8 + 1.4 * core), core * vAlpha);
  }
`;function K_(i={}){const e=new Dt;e.name="top-star";const t=i.touch??!1,n=Mt.baseY+Mt.height+.52;e.position.set(0,n,0);const s=Y_(),r=new hn({color:"#d9a44f",metalness:.72,roughness:.34,clearcoat:.18,clearcoatRoughness:.3,envMapIntensity:1,emissive:"#c98534",emissiveIntensity:.16,flatShading:!0}),a=new Xe(s,r);a.name="star-solid",e.add(a);const o=new gf(s,34),c=new Al({color:"#ffe1a1",transparent:!0,opacity:.26,depthWrite:!1,blending:At,toneMapped:!1}),l=new lu(o,c);l.name="star-edge",l.scale.setScalar(1.002),l.renderOrder=2,a.add(l);const h=new Hn({map:li(128),color:"#ffe9bf",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:At}),u=new ai(h);u.scale.set(.62,.62,1),u.position.z=.12,e.add(u);const d=new Hn({map:li(128),color:"#ffcf8d",transparent:!0,opacity:.035,depthWrite:!1,depthTest:!0,blending:At}),f=new ai(d);f.scale.set(1.05,1.05,1),e.add(f);const m=Bu(256),v=new Hn({map:m,color:"#ffe2b0",transparent:!0,opacity:0,depthWrite:!1,depthTest:!0,blending:At}),p=new ai(v);p.scale.set(1.3,1.3,1),e.add(p);const g=new fn(t?1.08:.82,12,8),_=new rn({visible:!1}),M=new Xe(g,_);M.name="star-hit",e.add(M);const y=new or(.74,.009,6,72),A=new rn({color:"#ffd79a",transparent:!0,opacity:0,depthWrite:!1,blending:At}),R=new Xe(y,A);R.name="star-ring",e.add(R);const x=26,b=new pt,F=new Float32Array(x),L=new Float32Array(x),D=new Float32Array(x),B=new Float32Array(x),$=new Float32Array(x*3);for(let P=0;P<x;P+=1)F[P]=Math.random()*Math.PI*2,L[P]=.72+Math.random()*.5,D[P]=.35+Math.random()*.5,B[P]=.035+Math.random()*.03;b.setAttribute("position",new nt($,3)),b.setAttribute("aPhase",new nt(F,1)),b.setAttribute("aRadius",new nt(L,1)),b.setAttribute("aSpeed",new nt(D,1)),b.setAttribute("aSize",new nt(B,1));const N=new wt({uniforms:{uTime:{value:0},uScale:{value:1e3}},vertexShader:$_,fragmentShader:Z_,transparent:!0,depthWrite:!1,blending:At}),U=new Dn(b,N);U.name="star-sparkles",e.add(U);const G=new un("#ffc27a",0,11,2);G.position.set(0,.05,.55),e.add(G);const C={flash:0,hover:0,egg:0,pulse:0,charge:0,chargeTarget:0},I=1;return{group:e,mesh:a,glow:f,flare:p,light:G,hit:M,material:r,ring:R,get position(){return e.position},get pulse(){return C.pulse},update(P,V,X=1/60){P&&(e.rotation.y=Math.atan2(P.position.x-e.position.x,P.position.z-e.position.z)),a.rotation.y=Math.sin(V*.42)*.24,a.rotation.z=Math.sin(V*.27)*.03,C.flash=qt(C.flash,0,1.9,X),C.hover=qt(C.hover,i.hovered?1:0,6,X),C.charge=qt(C.charge,C.chargeTarget||0,8,X);const K=.5+.5*Math.sin(V*1.1);C.pulse=K;const oe=C.flash,Y=C.charge;r.emissiveIntensity=.16+K*.04+oe*.7+Y*.55,r.emissive.lerpColors(q_,X_,Ve(.55+oe+Y*.2,0,1)),c.opacity=.2+K*.05+oe*.18+Y*.24;const de=1+K*.012+oe*.1-Y*.055;a.scale.setScalar(I*de),a.rotation.z=Math.sin(V*.27)*.03+Math.sin(V*15)*Y*.018,d.opacity=.028+K*.012+oe*.1+Y*.12,f.scale.setScalar(1.04+K*.04+oe*.3-Y*.12),h.opacity=K*.008+oe*.05+Y*.08,u.scale.setScalar(.5+K*.02+oe*.1-Y*.06),v.opacity=oe*.08+Y*.04,p.scale.setScalar(1.15+K*.06+oe*.35-Y*.2),A.opacity=C.hover*.18+oe*.1+Y*.12,R.scale.setScalar(1+C.hover*.04+K*.008-Y*.08),R.quaternion.copy(P.quaternion),G.intensity=.28+K*.1+oe*1.8+Y*1.4,G.distance=10+oe*6+Y*2,N.uniforms.uTime.value=V,N.uniforms.uScale.value=(P.userData.viewScale??900)*1,e.updateMatrixWorld()},setHovered(P){i.hovered=!!P},setEgg(P){C.egg=Ve(P,0,1)},setCharge(P){C.chargeTarget=Ve(Number(P)||0,0,1)},flash(P=1){C.flash=Math.min(2.2,C.flash+P)},dispose(){s.dispose(),r.dispose(),o.dispose(),c.dispose(),h.map?.dispose(),h.dispose(),d.map?.dispose(),d.dispose(),m.dispose(),v.dispose(),g.dispose(),_.dispose(),y.dispose(),A.dispose(),b.dispose(),N.dispose()}}}const yh={desktop:{tStart:.15,tEnd:.9,turns:1.18,startAngle:.26,radiusScale:1,radiusPad:1.12,cardWidth:.9,maxHeight:1.24,minHeight:.62,roll:.16},compact:{tStart:.17,tEnd:.88,turns:1.4,startAngle:.26,radiusScale:.9,radiusPad:1,cardWidth:.74,maxHeight:1,minHeight:.56,roll:.14},landscape:{tStart:.16,tEnd:.88,turns:1.42,startAngle:.26,radiusScale:1,radiusPad:1.24,cardWidth:.8,maxHeight:1.14,minHeight:.6,roll:.15}};function sl(i,e=1){const t=i/Math.max(1,e);return i<780&&t<.85?"compact":t>1.95?"landscape":"desktop"}function J_(i){return Math.round(Math.min(1.8,Math.max(.55,i))*100)/100}function bh({count:i,aspects:e=[],preset:t="desktop"}){const n=yh[t]||yh.desktop,s=Math.max(1,i),r=n.tEnd-n.tStart,a=Math.pow(12/s,.34),o=s<=2?Math.max(n.turns,1.25):Math.max(2.15,Math.min(3,.95+s*.082)),c=n.cardWidth*Math.max(.66,Math.min(1.12,a)),l=Math.max(.12,Math.min(.24,2.6/s)),h=.42,u=.78,d=[];for(let p=0;p<s;p+=1){const g=s===1?.5:p/(s-1),_=n.tStart+r*g,M=Bt(_),y=Rt(_)*n.radiusScale+n.radiusPad,A=n.startAngle+o*Math.PI*2*_,R=Math.sin(A)*y,x=Math.cos(A)*y,b={x:Math.sin(A),y:0,z:Math.cos(A)},F={x:Math.cos(A),y:0,z:-Math.sin(A)},L=e[p]??.8,D=Math.min(1.8,Math.max(.55,L)),B=c,$=Math.min(n.maxHeight,Math.max(n.minHeight,B/D));d.push({index:p,t:_,y:M,angle:A,radius:y,position:{x:R,y:M,z:x},outward:b,tangent:F,width:B,height:$,aspect:D,roll:Math.sin(A*1.7)*n.roll,revealOrder:p,revealDelay:p*l})}const f=h+(s-1)*l+u,m=Math.max(2.35,f+.12),v=Math.max(2.95,m+.55);return{preset:t,items:d,startT:n.tStart,endT:n.tEnd,turns:o,startAngle:n.startAngle,cardWidth:c,radiusPad:n.radiusPad,radiusScale:n.radiusScale,revealStep:l,revealDuration:u,leadIn:h,revealTiming:{count:s,leadIn:h,step:l,duration:u,lastRevealEnd:f,panelAt:m,done:v}}}function wh(i,e){const t=i.startAngle+i.turns*Math.PI*2*e,n=Rt(e)*(i.radiusScale??1)+(i.radiusPad??.52);return{x:Math.sin(t)*n,y:Bt(e)+.02,z:Math.cos(t)*n,angle:t,radius:n}}const Q_=`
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
`,j_=`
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
`,eM=`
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
`,tM=`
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
`;function Eh(i){const t=[],n=[],s=[],r=[],a=[];for(let c=0;c<620;c+=1){const l=.1+c/619*.8,h=wh(i,l),u=wh(i,Math.min(.905,l+.004));new E(u.x-h.x,u.y-h.y,u.z-h.z).normalize();const d=new E(Math.sin(h.angle),0,Math.cos(h.angle)),f=l>.86?Math.max(.08,1-(l-.86)/.045):1,m=(.24+.05*Math.sin(l*Math.PI)+(l<.14?(.14-l)*3.2:0))*f;for(const v of[-1,1]){const p=new E(h.x-d.x*.012,h.y+v*m*.5,h.z-d.z*.012);t.push(p.x,p.y,p.z),s.push(d.x,.25,d.z),n.push(c/619,v<0?0:1),r.push(l)}if(c>0){const v=(c-1)*2;a.push(v,v+1,v+2,v+1,v+3,v+2)}}const o=new pt;return o.setAttribute("position",new $e(t,3)),o.setAttribute("normal",new $e(s,3)),o.setAttribute("uv",new $e(n,2)),o.setAttribute("aT",new $e(r,1)),o.setIndex(a),o.computeBoundingSphere(),o}function nM(i,e){const t=new Vn,n=.045,s=-i/2,r=-e/2;t.moveTo(s+n,r),t.lineTo(s+i-n,r),t.quadraticCurveTo(s+i,r,s+i,r+n),t.lineTo(s+i,r+e-n),t.quadraticCurveTo(s+i,r+e,s+i-n,r+e),t.lineTo(s+n,r+e),t.quadraticCurveTo(s,r+e,s,r+e-n),t.lineTo(s,r+n),t.quadraticCurveTo(s,r,s+n,r);const a=new ms,o=.075;a.moveTo(s+o+n,r+o),a.lineTo(s+i-o-n,r+o),a.quadraticCurveTo(s+i-o,r+o,s+i-o,r+o+n),a.lineTo(s+i-o,r+e-o-n),a.quadraticCurveTo(s+i-o,r+e-o,s+i-o-n,r+e-o),a.lineTo(s+o+n,r+e-o),a.quadraticCurveTo(s+o,r+e-o,s+o,r+e-o-n),a.lineTo(s+o,r+o+n),a.quadraticCurveTo(s+o,r+o,s+o+n,r+o),t.holes.push(a);const c=new oi(t,{depth:.038,bevelEnabled:!0,bevelSegments:2,bevelSize:.012,bevelThickness:.012,curveSegments:3});return c.translate(0,0,-.019),c}function iM(i,e={}){const t=i.map(C=>C.aspect??.8);let n=bh({count:i.length,aspects:t,preset:e.preset??"desktop"});const s=new Dt;s.name="ribbon";const r=[],a=new Map,o=[],c=[],l=Eh(n),h={uProgress:{value:-1},uReveal:{value:0},uOpacity:{value:0},uWine:{value:new _e("#511722")},uWineDeep:{value:new _e("#1d060b")},uGold:{value:new _e("#c9a45c")},uMagic:{value:0},uTime:{value:0}},u=new wt({uniforms:h,vertexShader:eM,fragmentShader:tM,transparent:!0,depthWrite:!1,side:vt}),d=new Xe(l,u);d.name="ribbon-band",s.add(d);const f=li(128),m=new Ni,v=(C,I)=>{const P=`${J_(C/I)}:${C.toFixed(2)}:${I.toFixed(2)}`;return a.has(P)||a.set(P,nM(C,I)),a.get(P)};i.forEach((C,I)=>{const P=n.items[I],V=new Dt;V.name=`photo-${I}`,V.position.set(P.position.x,P.position.y,P.position.z);const X=v(P.width,P.height),K=new hn({color:"#e2d2b3",metalness:.08,roughness:.62,clearcoat:.18,clearcoatRoughness:.5,envMapIntensity:.9,emissive:"#3a2c18",emissiveIntensity:.16,transparent:!0,opacity:0}),oe=new Xe(X,K);oe.name="frame";const Y=.13,de=P.width-Y*2,he=P.height-Y*2,xe=new lt({color:"#e7dbc3",roughness:.86,metalness:.02,emissive:"#2b2318",emissiveIntensity:.12,transparent:!0,opacity:0,side:vt}),ge=new Xe(new Pt(P.width-.15,P.height-.15),xe);ge.position.z=.022,ge.name="photo-mat";const ye=new wt({uniforms:{uPhoto:{value:null},uOpacity:{value:0},uFocus:{value:0},uTime:{value:0},uImageAspect:{value:P.aspect},uSlotAspect:{value:P.width/P.height}},vertexShader:Q_,fragmentShader:j_,transparent:!0,side:vt,depthWrite:!1}),Oe=new Xe(new Pt(de,he),ye);Oe.position.z=.03,Oe.name="photo-surface";const Ae=new lt({map:i_(I,i.length,256),roughness:.86,metalness:.05,transparent:!0,opacity:0,side:vt});c.push(Ae.map);const Le=new Xe(new Pt(de,he),Ae);Le.position.z=-.026,Le.rotation.y=Math.PI,Le.name="photo-back";const Re=new Hn({map:f,color:"#ffbf76",transparent:!0,opacity:0,depthWrite:!1,blending:At}),se=new ai(Re);se.scale.set(P.width*2.5,P.height*2.1,1),se.position.z=-.06;const fe=new Xe(new Pt(P.width*1.12,P.height*1.1),new rn({visible:!1}));fe.position.z=.04,fe.name="hit",fe.userData.index=I,V.add(se,oe,ge,Oe,Le,fe),s.add(V);const Z={index:I,group:V,frame:oe,mat:ge,photo:Oe,back:Le,glow:se,hit:fe,layout:P,width:P.width,height:P.height,reveal:0,revealTarget:0,opacity:0,frontFactor:1,basePosition:new E(P.position.x,P.position.y,P.position.z),baseScale:1,focusAmount:0,hoverAmount:0,haloMix:0,haloPosition:new E,haloOutward:new E(P.outward.x,0,P.outward.z),outward:new E(P.outward.x,0,P.outward.z),loaded:!1,failed:!1,hasFull:!!C.thumb,fullRequested:!1,fullLoaded:!1,photoSrc:C.src},pe=e.preset==="compact"?3:4.05,q=I/i.length*Math.PI*2+.25;Z.haloPosition.set(Math.sin(q)*pe,Mt.baseY+Mt.height*.56+Math.sin(I*1.7)*.12,Math.cos(q)*pe*.62),Z.haloOutward.set(Math.sin(q),0,Math.cos(q));const ve=De=>{De.colorSpace=mt,De.anisotropy=e.anisotropy??8,De.minFilter=pn,De.magFilter=$t,o.push(De),ye.uniforms.uPhoto.value=De,ye.uniforms.uImageAspect.value=De.image?.width&&De.image?.height?De.image.width/De.image.height:P.aspect,ye.needsUpdate=!0,Z.loaded=!0,e.onPhotoReady?.(I)},Ce=De=>{Z.failed=!0,e.onPhotoError?.(I,De)},Be=C.thumb||C.src;m.load(Be,ve,void 0,De=>{C.src&&C.src!==Be?m.load(C.src,ve,void 0,Ce):Ce(De)}),r.push(Z)});const p={preset:n.preset,revealed:!1,revealing:!1,revealClock:0,revealDelay:0,collapsing:!1,collapseClock:0,visibleCount:0,focusIndex:-1,orbit:0,haloMode:!1,haloAmount:0,haloMixTarget:0,hoverIndex:-1},g=new E,_=new E,M=new E,y=[];let A=0,R=1,x=1;const b=new E,F=new E,L=new E;function D(C){!C||!C.hasFull||C.fullRequested||C.failed||(C.fullRequested=!0,m.load(C.photoSrc,I=>{I.colorSpace=mt,I.anisotropy=e.anisotropy??8,I.minFilter=pn,I.magFilter=$t,o.push(I),C.photo.material.uniforms.uPhoto.value=I,C.photo.material.uniforms.uImageAspect.value=I.image?.width&&I.image?.height?I.image.width/I.image.height:C.layout.aspect,C.photo.material.needsUpdate=!0,C.fullLoaded=!0,e.onFullPhotoReady?.(C.index)},void 0,()=>{C.fullRequested=!1}))}function B(C,I,P){const V=g;p.haloAmount>.001?V.copy(C.basePosition).lerp(C.haloPosition,p.haloAmount):V.copy(C.basePosition);const X=C.reveal,K=C.focusAmount,oe=C.outward;C.group.position.copy(V);const Y=(.58+.42*X)*(1+K*.24)*C.baseScale;C.group.scale.setScalar(Math.max(.001,Y));const de=_.copy(V).addScaledVector(oe,.32).lerp(P.position,.86);C.group.lookAt(de),C.group.rotateZ(C.layout.roll*(1-K*.85)*(1-p.haloAmount*.6));const he=C.outward.dot(M.copy(P.position).sub(V).normalize()),xe=kn(-.42,.12,he),ge=p.haloAmount>.01?kn(-.3,.2,C.haloOutward.dot(M)):1;C.frontFactor=En(xe,ge,p.haloAmount);const ye=X*(.72+.28*C.frontFactor),Oe=p.focusIndex===-1||p.focusIndex===C.index?1:1-K*.92,Ae=p.focusIndex===C.index;C.opacity=Ae?1:ye*Oe*(1-p.haloAmount*.1),C.frame.material.opacity=Math.min(1,C.opacity*1.55),C.mat.material.opacity=Math.min(1,C.opacity*1.16);const Le=kn(.06,.72,X);C.photo.material.uniforms.uOpacity.value=C.opacity*Le,C.photo.material.uniforms.uFocus.value=K,C.back.material.opacity=C.opacity*Le,C.frame.material.emissiveIntensity=.16+(1-Le)*1.15+K*.25,C.glow.material.opacity=C.opacity*(.1+K*.24)+X*(1-X)*.55,C.group.visible=Ae||C.reveal>.006&&C.opacity>.004&&C.frontFactor>.38}function $(C){if(p.preset!=="compact"||p.focusIndex!==-1||p.haloMode)return;const I=Math.max(1,R),P=Math.max(1,x);L.setFromMatrixColumn(C.matrixWorld,0);const V=[],X=r.filter(K=>K.group.visible&&K.frontFactor>.32).sort((K,oe)=>oe.frontFactor-K.frontFactor);for(const K of X){K.group.getWorldPosition(b),b.project(C),K.group.getWorldPosition(F),F.addScaledVector(L,K.width*.5).project(C);const oe=Math.hypot((F.x-b.x)*I*.5,(F.y-b.y)*P*.5),Y=(b.x*.5+.5)*I,de=(-b.y*.5+.5)*P;V.some(xe=>Math.hypot(Y-xe.x,de-xe.y)<(oe+xe.radius)*1.02)?K.group.visible=!1:V.push({x:Y,y:de,radius:oe})}}function N(C){if(p.revealed){p.revealClock+=C;const I=n.leadIn+(i.length-1)*n.revealStep+n.revealDuration;p.revealClock>=I&&(p.revealClock=I,p.revealing=!1)}else p.collapsing&&(p.collapseClock+=C);r.forEach((I,P)=>{if(p.revealed){const K=Ve((p.revealClock-n.leadIn-P*n.revealStep)/n.revealDuration,0,1);I.revealTarget=K}else if(p.collapsing){const K=(i.length-1-P)*.055;I.revealTarget=1-Ve((p.collapseClock-K)/.46,0,1)}else I.revealTarget=0;const V=p.revealed?6.5:7.5;I.reveal=qt(I.reveal,I.revealTarget,V,C);const X=p.focusIndex===P?1:0;I.focusAmount=qt(I.focusAmount,X,5.2,C),I.haloMix=qt(I.haloMix,p.haloMixTarget,3.4,C)}),p.visibleCount=r.filter(I=>I.group.visible&&I.reveal>.06).length,p.haloAmount=r.length>0?r[0].haloMix:0}function U(C,I){h.uTime.value=I;const P=p.revealed?p.revealClock:-1;h.uProgress.value=En(h.uProgress.value,P,1-Math.exp(-6*C));const V=p.revealed?1:0;h.uReveal.value=qt(h.uReveal.value,V,2.2,C);const X=p.revealed&&p.revealClock>=0,K=p.revealed?kn(n.leadIn+.55,n.leadIn+1.05,p.revealClock):0,oe=X?(p.focusIndex>=0?.42:.66)*K:0;h.uOpacity.value=qt(h.uOpacity.value,oe,3,C);const Y=1-kn(n.leadIn+.55,n.leadIn+1.5,p.revealClock);h.uMagic.value=qt(h.uMagic.value,Y,2.6,C)}const G={group:s,items:r,layout:n,state:p,preset:n.preset,pendingPreset:null,get baseScale(){return 1},get visibleCount(){return p.visibleCount},get revealed(){return p.revealed},get hoverIndex(){return p.hoverIndex},get revealTiming(){return n.revealTiming},setViewport(C,I){R=C,x=I;const P=sl(C,I);P!==p.preset&&(G.pendingPreset=P)},setEnvironment(C){for(const I of r)I.frame.material.envMap=C,I.frame.material.needsUpdate=!0},setHaloMode(C){p.haloMode=!!C,p.haloMixTarget=p.haloMode?1:0,p.haloMode&&G.setRevealed(!0)},setRevealed(C,{delay:I=0}={}){const P=!!C;P!==p.revealed&&(P?(p.revealed=!0,p.revealing=!0,p.revealDelay=Math.max(0,Number(I)||0),p.revealClock=-p.revealDelay,p.collapsing=!1,p.focusIndex=-1,y.length=0,r.forEach(V=>{V.hasFull&&y.push(V)}),y.length&&D(y.shift())):(p.revealed=!1,p.revealing=!1,p.collapsing=!0,p.revealDelay=0,p.collapseClock=0,p.revealClock=0,p.focusIndex=-1))},setFocus(C){p.focusIndex=C,d.visible=C<0},setHover(C){p.hoverIndex=C;for(const I of r)I.hoverAmount=I.index===C?1:0},photoWorldPosition(C){return r[C]?.group.position??null},update(C,I,P){const V=p.focusIndex>=0?p.orbit:Math.sin(I*.057)*(p.hoverIndex>=0?.035:.18);p.orbit=qt(p.orbit,V,p.focusIndex>=0?3:.55,C),s.rotation.y=p.orbit,N(C),U(C,I),p.revealed&&(A+=C,A>.09&&y.length&&(A=0,D(y.shift())));for(const X of r)(X.group.visible||X.revealTarget>.001)&&B(X,C,P),X.photo.material.uniforms.uTime.value=I;$(P)},relayout(C){if(C===p.preset)return!1;const I=bh({count:i.length,aspects:t,preset:C});n=I,G.layout=I,G.preset=C,p.preset=C;const P=d.geometry;return d.geometry=Eh(I),P.dispose(),r.forEach((V,X)=>{const K=I.items[X];V.layout=K,V.width=K.width,V.height=K.height,V.basePosition.set(K.position.x,K.position.y,K.position.z),V.frame.geometry=v(K.width,K.height);const oe=.062;V.photo.geometry.dispose(),V.photo.geometry=new Pt(K.width-oe*2,K.height-oe*2),V.back.geometry.dispose(),V.back.geometry=new Pt(K.width-oe*2,K.height-oe*2),V.hit.geometry.dispose(),V.hit.geometry=new Pt(K.width*1.12,K.height*1.1),V.glow.scale.set(K.width*2.5,K.height*2.1,1),V.photo.material.uniforms.uSlotAspect.value=K.width/K.height;const Y=I.preset==="compact"?3:4.05,de=X/i.length*Math.PI*2+.25;V.haloPosition.set(Math.sin(de)*Y,Mt.baseY+Mt.height*.56+Math.sin(X*1.7)*.12,Math.cos(de)*Y*.62),V.outward.set(K.outward.x,0,K.outward.z),V.haloOutward.set(Math.sin(de),0,Math.cos(de))}),!0},dispose(){l.dispose(),u.dispose(),f.dispose();for(const C of a.values())C.dispose();for(const C of o)C.dispose();for(const C of c)C.dispose();for(const C of r)C.frame.material.dispose(),C.mat.geometry.dispose(),C.mat.material.dispose(),C.photo.geometry.dispose(),C.photo.material.dispose(),C.back.geometry.dispose(),C.back.material.dispose(),C.glow.material.dispose(),C.hit.geometry.dispose(),C.hit.material.dispose()}};for(const C of r)C.group.visible=!1;return G}const sM=`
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
`,rM=`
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
`;function ro(i,e,{near:t=!1,far:n=!1}={}){const s=Nt(e),r=new Float32Array(i*3),a=new Float32Array(i),o=new Float32Array(i),c=new Float32Array(i),l=new Float32Array(i),h=new Float32Array(i),u=new Float32Array(i*3);for(let f=0;f<i;f+=1){const m=n?s.range(18,58):t?s.range(1.2,4.2):s.range(3.6,18),v=s.range(0,Math.PI*2);r[f*3]=Math.cos(v)*m,r[f*3+1]=s.range(0,16),r[f*3+2]=Math.sin(v)*m-2,a[f]=n?s.range(.35,.72):t?s.range(.12,.28):s.range(.42,.95),o[f]=s.range(0,Math.PI*2),c[f]=n?s.range(.03,.055):t?s.range(.03,.058):s.range(.03,.062),l[f]=n?s.range(.24,.48):t?s.range(.1,.2):s.range(.22,.42);const g=new _e(n?"#b8d4da":"#edf7f6").clone().lerp(new _e("#fff0da"),t?.2:s.range(0,.08));u[f*3]=g.r,u[f*3+1]=g.g,u[f*3+2]=g.b;const _=Math.hypot(r[f*3],r[f*3+2]);h[f]=n?0:Math.max(0,1-_/15)*s.range(.2,.9)}const d=new pt;return d.setAttribute("position",new nt(r,3)),d.setAttribute("aSpeed",new nt(a,1)),d.setAttribute("aPhase",new nt(o,1)),d.setAttribute("aSize",new nt(c,1)),d.setAttribute("aOpacity",new nt(l,1)),d.setAttribute("aWarm",new nt(h,1)),d.setAttribute("aTint",new nt(u,3)),d}function aM(i=1){const e=new Dt;e.name="snow-v5";const t=Math.min(1.15,Math.max(.45,i)),n={far:Math.round(1900*t),mid:Math.round(1150*t),near:Math.round(48*t)},s=ro(n.far,61,{far:!0}),r=ro(n.mid,89,{}),a=ro(n.near,137,{near:!0}),o={value:0},c=(v,p,g,_)=>new wt({uniforms:{uTime:o,uViewScale:{value:1e3},uSizeMul:{value:p},uOpacity:{value:v},uWarm:{value:g},uMaxSize:{value:_}},vertexShader:sM,fragmentShader:rM,transparent:!0,depthWrite:!1,blending:Si}),l=c(.72,.86,0,3.2),h=c(.58,.78,.3,4.8),u=c(.4,1,.3,10),d=new Dn(s,l);d.name="snow-far",d.frustumCulled=!1;const f=new Dn(r,h);f.name="snow-mid",f.frustumCulled=!1;const m=new Dn(a,u);return m.name="snow-near",m.frustumCulled=!1,e.add(d,f,m),{group:e,far:d,mid:f,near:m,count:n.far+n.mid+n.near,nearCount:n.near,rate:1,targetRate:1,setDensity(v){const p=Math.min(1,Math.max(.2,v));s.setDrawRange(0,Math.max(1,Math.floor(n.far*p))),r.setDrawRange(0,Math.max(1,Math.floor(n.mid*p))),a.setDrawRange(0,Math.max(1,Math.floor(n.near*Math.max(.55,p))))},update(v,p,g,_=1){this.rate+=(this.targetRate-this.rate)*Math.min(1,v*2.2),o.value+=v*_*this.rate;const M=ni.degToRad(p.fov),y=g/(2*Math.tan(M/2));for(const A of[l,h,u])A.uniforms.uViewScale.value=y;m.position.set(p.position.x,0,p.position.z),h.uniforms.uOpacity.value=.92+Math.sin(o.value*.7)*.05},setRate(v){this.targetRate=Math.min(1.6,Math.max(.05,v))},dispose(){s.dispose(),r.dispose(),a.dispose(),l.dispose(),h.dispose(),u.dispose()}}}const oM=`
  varying vec3 vDir;

  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,lM=`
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
`;function cM(){const i=new fn(70,48,32),e=new wt({uniforms:{uTop:{value:new _e(Qe.theme.skyTop)},uHorizon:{value:new _e(Qe.theme.skyHorizon)},uHaze:{value:new _e(Qe.theme.haze)},uWarm:{value:new _e(Qe.theme.warm)},uCool:{value:new _e(Qe.theme.cool)},uTime:_n.time,uEgg:_n.egg},vertexShader:oM,fragmentShader:lM,side:Qt,depthWrite:!1,depthTest:!1}),t=new Xe(i,e);t.name="sky",t.renderOrder=-10,t.frustumCulled=!1;const n=150,s=new Float32Array(n*3),r=new Float32Array(n*3);for(let l=0;l<n;l+=1){const h=Math.random()*Math.PI*2,u=22+Math.random()*18;s[l*3]=Math.cos(h)*u,s[l*3+1]=-.4+Math.random()*3.4,s[l*3+2]=Math.sin(h)*u;const d=new _e(Qe.theme.warm).multiplyScalar(.8+Math.random()*.5);r[l*3]=d.r,r[l*3+1]=d.g,r[l*3+2]=d.b}const a=new pt;a.setAttribute("position",new nt(s,3)),a.setAttribute("aColor",new nt(r,3));const o=new wt({uniforms:{uPixelRatio:_n.pixelRatio,uTime:_n.time},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:At}),c=new Dn(a,o);return c.name="horizon-lights",c.frustumCulled=!1,{mesh:t,dots:c,dispose(){i.dispose(),e.dispose(),a.dispose(),o.dispose()}}}function ls(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453123;return t-Math.floor(t)}function ao(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),c=ls(t,n),l=ls(t+1,n),h=ls(t,n+1),u=ls(t+1,n+1);return c*(1-a)*(1-o)+l*a*(1-o)+h*(1-a)*o+u*a*o}function Ms(i,e){return ao(i,e)*.55+ao(i*2.02+4.2,e*2.02-1.7)*.28+ao(i*4.13-9.1,e*4.13+6.4)*.17}function hM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=Nt(8841),s=t.createImageData(512,512);for(let a=0;a<512;a+=1)for(let o=0;o<512;o+=1){const c=o/512,l=a/512,h=Ms(c*5,l*5),u=ls(o*1.7,a*1.9),d=126+h*42+(u-.5)*20,f=(a*512+o)*4;s.data[f]=d,s.data[f+1]=d,s.data[f+2]=d,s.data[f+3]=255}t.putImageData(s,0,0);for(let a=0;a<760;a+=1){const o=n.range(0,512),c=n.range(0,512);t.fillStyle=`rgba(255,255,255,${n.range(.14,.34)})`,t.beginPath(),t.arc(o,c,n.range(.45,1),0,Math.PI*2),t.fill()}const r=new zt(e);return r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(8,8),r.colorSpace=zn,r}function uM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512);for(let r=0;r<512;r+=1)for(let a=0;a<512;a+=1){const o=a/512,c=r/512,l=Ms(o*4.2+3.1,c*4.2-5.8),h=Ms(o*13-2,c*13+7.4),u=214+(l-.5)*34+(h-.5)*18,d=(r*512+a)*4;n.data[d]=u+4,n.data[d+1]=u+5,n.data[d+2]=u+3,n.data[d+3]=255}t.putImageData(n,0,0);const s=new zt(e);return s.colorSpace=mt,s.wrapS=Ut,s.wrapT=Ut,s.repeat.set(7,7),s}function dM(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createImageData(512,512),s=(o,c,l)=>{const h=o*l,u=c*l,d=Math.floor(h),f=Math.floor(u),m=h-d,v=u-f,p=m*m*(3-2*m),g=v*v*(3-2*v),_=b=>(b%l+l)%l,M=(b,F)=>ls(_(b),_(F)),y=M(d,f),A=M(d+1,f),R=M(d,f+1),x=M(d+1,f+1);return y*(1-p)*(1-g)+A*p*(1-g)+R*(1-p)*g+x*p*g},r=(o,c)=>{const l=o/512,h=c/512;return s(l,h,5)*.55+s(l,h,11)*.3+s(l,h,23)*.15};for(let o=0;o<512;o+=1)for(let c=0;c<512;c+=1){const l=(r(c+1,o)-r(c-1,o))*3.2,h=(r(c,o+1)-r(c,o-1))*3.2,u=Math.hypot(l,h,1),d=(o*512+c)*4;n.data[d]=Math.round((-l/u*.5+.5)*255),n.data[d+1]=Math.round((-h/u*.5+.5)*255),n.data[d+2]=Math.round((1/u*.5+.5)*255),n.data[d+3]=255}t.putImageData(n,0,0);const a=new zt(e);return a.wrapS=Ut,a.wrapT=Ut,a.repeat.set(12,12),a.colorSpace=zn,a}function fM(){const t=document.createElement("canvas");t.width=256,t.height=512;const n=t.getContext("2d"),s=n.createLinearGradient(0,0,256,0);s.addColorStop(0,"rgba(126,150,156,0)"),s.addColorStop(.24,"rgba(126,150,156,0.15)"),s.addColorStop(.5,"rgba(110,137,144,0.24)"),s.addColorStop(.76,"rgba(126,150,156,0.15)"),s.addColorStop(1,"rgba(126,150,156,0)"),n.fillStyle=s,n.fillRect(0,0,256,512);const r=(c,l,h,u)=>{n.save(),n.translate(c,l),n.rotate(h),n.scale(u,1),n.fillStyle="rgba(62,83,92,0.32)",n.beginPath(),n.ellipse(0,7,12,19,0,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(0,-12,10,12,0,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(238,247,247,0.28)",n.lineWidth=2,n.beginPath(),n.ellipse(0,5,14,21,0,-1.15,1.15),n.stroke(),n.restore()},a=[[84,72,-.18,1],[166,148,.12,-1],[78,248,-.14,1],[170,330,.16,-1],[88,426,-.1,1]];for(const[c,l,h,u]of a)r(c,l,h,u);const o=new zt(t);return o.colorSpace=mt,o.wrapS=dn,o.wrapT=Ut,o.anisotropy=4,o}function pM(i){const e=[new E(-11.6,0,-17.4),new E(-10.2,0,-12.8),new E(-8.2,0,-7.4),new E(-7,0,-2.4),new E(-6.4,0,2.6),new E(-6,0,7.6)],t=new js(e,!1,"catmullrom",.35),n=150,s=.95,r=[],a=[],o=[];let c=0,l=null;for(let m=0;m<=n;m+=1){const v=m/n,p=t.getPoint(v);l&&(c+=p.distanceTo(l)),l=p.clone();const g=t.getTangent(v).setY(0).normalize(),_=new E(-g.z,0,g.x);for(const M of[-1,1]){const y=p.x+_.x*s*M,A=p.z+_.z*s*M;r.push(y,i(y,A)+.014,A),a.push(M<0?0:1,c/3.4)}if(m<n){const M=m*2;o.push(M,M+1,M+2,M+1,M+3,M+2)}}const h=new pt;h.setAttribute("position",new $e(r,3)),h.setAttribute("uv",new $e(a,2)),h.setIndex(o),h.computeVertexNormals();const u=fM(),d=new lt({map:u,color:"#c9d7d7",transparent:!0,opacity:.7,roughness:.94,metalness:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,side:vt}),f=new Xe(h,d);return f.name="v5-snow-path",f.renderOrder=2,{mesh:f,dispose(){h.dispose(),d.dispose(),u.dispose()}}}function mM(i){const e=[[-14.8,2.4,2.6,.22,1.5],[-16.6,-3.2,2.1,.18,1.3],[-13.6,8.2,3,.2,1.7],[12.6,3.4,2.7,.18,1.5],[15.8,-3.8,2.3,.24,1.4],[11.6,9,2.1,.16,1.6],[-9.8,12,2,.14,1.2],[9.6,13.4,2.3,.15,1.3],[-3.2,12.6,1.6,.12,1],[5.4,11,1.5,.12,1.1]],t=new fn(1,14,8),n=t.attributes.position;for(let o=0;o<n.count;o+=1){const c=n.getX(o),l=n.getY(o),h=n.getZ(o),u=1+.14*Math.sin(c*7.3+h*5.1)+.08*Math.sin(h*11.7-c*3.4);n.setXYZ(o,c*u,l*(1+.05*Math.sin(c*9.1+h*6.7)),h*u)}t.computeVertexNormals();const s=new lt({color:"#dfeae8",roughness:.93,metalness:0,envMapIntensity:.18}),r=new Xt(t,s,e.length);r.name="v5-snow-banks";const a=new Tt;return e.forEach(([o,c,l,h,u],d)=>{a.position.set(o,i(o,c)-h*.42,c),a.rotation.set(0,d*1.37,0),a.scale.set(l,h,u),a.updateMatrix(),r.setMatrixAt(d,a.matrix)}),r.instanceMatrix.needsUpdate=!0,r.receiveShadow=!0,{mesh:r,dispose(){t.dispose(),s.dispose()}}}function Os(i,e){const t=Math.hypot(i,e),n=ni.smoothstep(t,2.2,10.5),s=Ms(i*.09+2.1,e*.09-4.3),r=Ms(i*.34-7.2,e*.34+3.8);let a=(s-.42)*.62+(r-.5)*.14;a*=n;const o=Math.sin(i*.72+Math.sin(e*.22)*2.1+e*.34)*.5+Math.sin(i*1.63-e*.87+1.7)*.24;a+=o*.11*ni.smoothstep(t,3.2,10);const c=Math.sin(i*2.7+e*1.9)*Math.sin(e*2.3-i*.8);a+=c*.028*ni.smoothstep(t,3,10);const l=[[7,-6,2.8,.18],[-9,-2,3.2,.14],[10,4,2.4,.12],[-4,-10,3.6,.11],[2,-18,4.2,.09]];for(const[d,f,m,v]of l){const p=((i-d)*(i-d)+(e-f)*(e-f))/(m*m);a+=v*Math.exp(-p)}a+=Math.exp(-Math.pow(t/2.6,2))*.008;const h=-9.5+Math.sin(e*.07)*1.2,u=Math.exp(-Math.pow((i-h)/2.8,2))*ni.smoothstep(e,-27,-22)*(1-ni.smoothstep(e,2,6));return a-=u*.07,a}function gM({mobile:i=!1}={}){const e=new Dt;e.name="ground-v5";const t=i?120:220,n=new Pt(150,150,t,t);n.rotateX(-Math.PI/2);const s=n.attributes.position,r=new Float32Array(s.count*3),a=new _e("#dfe9e4"),o=new _e("#efe7d6"),c=new _e("#9bb2b8");for(let M=0;M<s.count;M+=1){const y=s.getX(M),A=s.getZ(M),R=Os(y,A);s.setY(M,R);const x=.585+(Ms(y*.3,A*.3)-.5)*.09,b=c.clone().lerp(a,ni.clamp(x,0,1));b.lerp(o,.018),R<-.02&&b.lerp(c,Math.min(.24,Math.abs(R)*.7)),r[M*3]=b.r,r[M*3+1]=b.g,r[M*3+2]=b.b}n.setAttribute("color",new nt(r,3)),n.computeVertexNormals();const l=hM(),h=dM(),u=uM(),d=new lt({color:"#ffffff",map:u,vertexColors:!0,roughness:.84,metalness:0,bumpMap:l,bumpScale:.12,normalMap:h,normalScale:new ue(1.15,1.15),envMapIntensity:.28}),f=new Xe(n,d);f.name="snow-terrain",f.receiveShadow=!0,e.add(f);const m=pM(Os),v=mM(Os);e.add(v.mesh);const p=Bl(256),g=new rn({map:p,transparent:!0,opacity:.18,depthWrite:!1}),_=new Xe(new Pt(10.8,10.8),g);return _.rotation.x=-Math.PI/2,_.position.y=Os(0,0)+.009,_.renderOrder=1,e.add(_),{group:e,mesh:f,sampleHeight:Os,dispose(){n.dispose(),d.dispose(),l.dispose(),h.dispose(),u.dispose(),p.dispose(),g.dispose(),m.dispose(),v.dispose()}}}const Bs=new E;function bn(i,e,t,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;Bs.copy(e),Bs[n]=0,Bs.normalize();const l=.5*a/(a+o),h=1-Bs.angleTo(i)/c;return Math.sign(Bs[t])===1?h*l:o/(a+o)+l+l*(1-h)}class _i extends wi{constructor(e=1,t=1,n=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const c=new E,l=new E,h=new E(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,v=new E,p=.5/a;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*p,l.y-=Math.sign(l.y)*p,l.z-=Math.sign(l.z)*p,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/m)){case 0:v.set(1,0,0),f[_+0]=bn(v,l,"z","y",r,n),f[_+1]=1-bn(v,l,"y","z",r,t);break;case 1:v.set(-1,0,0),f[_+0]=1-bn(v,l,"z","y",r,n),f[_+1]=1-bn(v,l,"y","z",r,t);break;case 2:v.set(0,1,0),f[_+0]=1-bn(v,l,"x","z",r,e),f[_+1]=bn(v,l,"z","x",r,n);break;case 3:v.set(0,-1,0),f[_+0]=1-bn(v,l,"x","z",r,e),f[_+1]=1-bn(v,l,"z","x",r,n);break;case 4:v.set(0,0,1),f[_+0]=1-bn(v,l,"x","y",r,e),f[_+1]=1-bn(v,l,"y","x",r,t);break;case 5:v.set(0,0,-1),f[_+0]=bn(v,l,"x","y",r,e),f[_+1]=1-bn(v,l,"y","x",r,t);break}}static fromJSON(e){return new _i(e.width,e.height,e.depth,e.segments,e.radius)}}function ku(i,{name:e="merged-static"}={}){if(!i)return 0;i.updateWorldMatrix(!0,!0);const t=new at().copy(i.matrixWorld).invert(),n=new Map,s=[];i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||a.isSkinnedMesh||Array.isArray(a.material)||!a.material||a.morphTargetInfluences?.length||a.userData?.noStaticMerge)return;const o=a.geometry;if(!o?.attributes?.position)return;const c=a.material,l=[c.uuid,a.renderOrder,o.index?"indexed":"plain"].join("|");let h=n.get(l);h||(h={material:c,renderOrder:a.renderOrder,geometries:[],objects:[],castShadow:!1,receiveShadow:!1},n.set(l,h));const u=o.clone(),d=new at().multiplyMatrices(t,a.matrixWorld);u.applyMatrix4(d),u.attributes.normal||u.computeVertexNormals(),h.geometries.push(u),h.objects.push(a),h.castShadow||(h.castShadow=a.castShadow),h.receiveShadow||(h.receiveShadow=a.receiveShadow)});let r=0;for(const a of n.values()){if(a.geometries.length<2){a.geometries.forEach(l=>l.dispose());continue}const o=Wn(a.geometries,!1);if(a.geometries.forEach(l=>l.dispose()),!o)continue;o.computeBoundingSphere();const c=new Xe(o,a.material);c.name=`${e}-${r}`,c.renderOrder=a.renderOrder,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.frustumCulled=!1,i.add(c),s.push(...a.objects),r+=1}if(r>0)for(const a of s)a.parent&&a.parent.remove(a);return r}function $r(i,e,t=1,n="dots"){const r=document.createElement("canvas");r.width=256,r.height=256;const a=r.getContext("2d"),o=Nt(t);a.fillStyle=i,a.fillRect(0,0,256,256);for(let l=0;l<2600;l+=1){const h=o.range(0,256),u=o.range(0,256),d=o.range(1,7);a.strokeStyle=o.next()<.5?`rgba(255,255,255,${o.range(.018,.055)})`:`rgba(0,0,0,${o.range(.015,.045)})`,a.lineWidth=o.range(.4,1.1),a.beginPath(),a.moveTo(h,u),a.lineTo(h+d,u+o.range(-.8,.8)),a.stroke()}if(n==="stripes"){a.strokeStyle="rgba(232,196,132,0.42)",a.lineWidth=5;for(let l=-256;l<256*2;l+=34)a.beginPath(),a.moveTo(l,0),a.lineTo(l+256*.55,256),a.stroke()}else if(n==="snowflakes"){a.strokeStyle="rgba(226,190,122,0.5)",a.lineWidth=2.6;const l=22;for(let h=0;h<l;h+=1){const u=o.range(16,240),d=o.range(16,240),f=o.range(9,16);for(let m=0;m<6;m+=1){const v=m/6*Math.PI*2;a.beginPath(),a.moveTo(u,d),a.lineTo(u+Math.cos(v)*f,d+Math.sin(v)*f),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v+.55)*f*.82,d+Math.sin(v+.55)*f*.82),a.stroke(),a.beginPath(),a.moveTo(u+Math.cos(v)*f*.58,d+Math.sin(v)*f*.58),a.lineTo(u+Math.cos(v-.55)*f*.82,d+Math.sin(v-.55)*f*.82),a.stroke()}}}else if(n==="dots"){a.fillStyle=e,a.globalAlpha=.55;for(let l=0;l<288;l+=32)for(let h=0;h<288;h+=32){const u=Math.floor(l/32)%2*16;a.beginPath(),a.arc(h+u,l+16,4.2,0,Math.PI*2),a.fill()}a.globalAlpha=1}if(e){a.fillStyle=e;for(let l=0;l<34;l+=1){const h=o.range(8,248),u=o.range(8,248),d=o.range(.35,.9);a.globalAlpha=o.range(.18,.42),a.beginPath(),a.arc(h,u,d,0,Math.PI*2),a.fill()}a.globalAlpha=1}const c=new zt(r);return c.colorSpace=mt,c.wrapS=Ut,c.wrapT=Ut,c.repeat.set(2,2),c.anisotropy=4,c}function vM(){const i=document.createElement("canvas");i.width=128,i.height=128;const e=i.getContext("2d");e.fillStyle="#b8b8b8",e.fillRect(0,0,128,128);const t=Nt(913);e.lineWidth=1;for(let s=0;s<260;s+=1){const r=t.range(0,128),a=Math.round(t.range(120,225));e.strokeStyle=`rgba(${a},${a},${a},0.18)`,e.beginPath(),e.moveTo(0,r),e.lineTo(128,r+t.range(-1.2,1.2)),e.stroke()}const n=new zt(i);return n.wrapS=Ut,n.wrapT=Ut,n.repeat.set(6,2),n}function rl(i){const e=i.map(n=>n.index?n.toNonIndexed():n),t=Wn(e,!1);return i.forEach(n=>n.dispose()),e.forEach(n=>{i.includes(n)||n.dispose()}),t}function xM(i,e,t,n=1){const s=Math.max(.55,Math.min(1.05,Math.min(i,e)*.85*n)),r=[];for(const o of[-1,1]){const c=new Vn;c.absellipse(0,0,.27*s,.12*s,0,Math.PI*2,!1,0);const l=new ms;l.absellipse(0,0,.145*s,.052*s,0,Math.PI*2,!0,0),c.holes.push(l);const h=new oi(c,{depth:.036*s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.011*s,bevelThickness:.011*s,curveSegments:24});h.rotateZ(o*.44),h.rotateY(o*-.34),h.rotateX(-.18),h.translate(o*.15*s,t+.12*s,.02*s),r.push(h);const u=new Vn;u.absellipse(0,0,.17*s,.072*s,0,Math.PI*2,!1,0);const d=new ms;d.absellipse(0,0,.072*s,.024*s,0,Math.PI*2,!0,0),u.holes.push(d);const f=new oi(u,{depth:.03*s,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.009*s,bevelThickness:.009*s,curveSegments:20});f.rotateZ(o*.78),f.rotateY(o*.14),f.rotateX(-.26),f.translate(o*.08*s,t+.145*s,.072*s),r.push(f)}for(const o of[-1,1]){const c=new Vn;c.moveTo(-.055*s,0),c.lineTo(.055*s,0),c.lineTo(.085*s,-.2*s),c.lineTo(.05*s,-.4*s),c.lineTo(.015*s,-.32*s),c.lineTo(0,-.45*s),c.lineTo(-.015*s,-.32*s),c.lineTo(-.05*s,-.4*s),c.lineTo(-.085*s,-.2*s),c.closePath();const l=new oi(c,{depth:.026*s,bevelEnabled:!0,bevelSegments:1,steps:1,bevelSize:.007*s,bevelThickness:.007*s,curveSegments:8});l.rotateZ(o*.3),l.rotateX(.12),l.translate(o*.06*s,t-.02,.03),r.push(l)}const a=new _i(.13*s,.1*s,.085*s,3,.028*s);return a.rotateY(.2),a.translate(0,t+.04*s,.055*s),r.push(a),rl(r)}function _M({x:i,z:e,w:t,h:n,d:s,baseY:r=0,rotation:a=0,paper:o,ribbon:c,bowScale:l=1,shadowTexture:h}){const u=new Dt;u.position.set(i,r,e),u.rotation.y=a;const d=[],f=new _i(t,n,s,4,Math.min(.055,n*.12));f.translate(0,n*.5,0),d.push(f);const m=Math.max(.07,n*.17),v=new _i(t*1.045,m,s*1.045,3,Math.min(.035,m*.28));v.translate(0,n-m*.5+.004,0),d.push(v);const p=new Xe(rl(d),o);u.add(p);const g=[],_=new _i(t*1.015,n*.135,s*1.015,2,.018);_.translate(0,n*.49,0),g.push(_);const M=new _i(t*.14,n*1.012,s*1.015,2,.016);M.translate(0,n*.5,0),g.push(M);const y=new _i(t*1.02,.014,s*.14,2,.006);y.translate(0,n+.01,0),g.push(y),g.push(xM(t,s,n,l));const A=new Xe(rl(g),c);u.add(A);const R=new Xe(new Pt(t*2.05,s*2.05),new rn({map:h,transparent:!0,opacity:.46,depthWrite:!1}));return R.rotation.x=-Math.PI/2,R.position.y=.008,u.add(R),u.userData.size={w:t,h:n,d:s},u}function MM(){const e=document.createElement("canvas");e.width=256,e.height=256;const t=e.getContext("2d"),n=t.createRadialGradient(256/2,256/2,256*.08,256/2,256/2,256*.5);n.addColorStop(0,"#ffffff"),n.addColorStop(.52,"#e8e8e8"),n.addColorStop(.82,"#5a5a5a"),n.addColorStop(1,"#000000"),t.fillStyle=n,t.fillRect(0,0,256,256);const s=new zt(e);return s.wrapS=dn,s.wrapT=dn,s}function SM(i,e,t){const n=new Pt(1,1,32,24),s=n.attributes.position;for(let r=0;r<s.count;r+=1){const a=s.getX(r),o=s.getY(r),c=Math.min(1,Math.hypot(a*2,o*2)),l=t*Math.pow(1-c*c,2);s.setZ(r,l)}return n.rotateX(-Math.PI/2),n.scale(i,1,e),n.computeVertexNormals(),n}function yM({sampleHeight:i=()=>0}={}){const e=new Dt;e.name="winter-scenery";const t=Bl(256),n=li(128),s=[],r=MM(),a=new lt({color:"#d8e3df",roughness:.93,metalness:0,alphaMap:r,transparent:!0,opacity:.92,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),o=[{x:0,z:0,sx:2.25,sz:1.75,sy:.16},{x:-.55,z:.5,sx:1.45,sz:1.1,sy:.12},{x:.7,z:-.35,sx:1.5,sz:1.15,sy:.11}];for(const M of o){const y=new Xe(SM(M.sx,M.sz,M.sy),a);y.position.set(M.x,i(M.x,M.z)+.005,M.z),y.name="tree-snow-mound",e.add(y)}const c={cranberry:new hn({map:$r("#6e2230","#d6ad69",3,"dots"),roughness:.62,metalness:0,clearcoat:.06,clearcoatRoughness:.7,sheen:.35,sheenColor:new _e("#b86a70"),bumpMap:null,bumpScale:.012}),cream:new hn({map:$r("#cdbb9f","#b48b4f",7,"stripes"),roughness:.7,metalness:0,clearcoat:.03,sheen:.22,sheenColor:new _e("#efe3cd"),bumpScale:.014}),pine:new hn({map:$r("#1d3c31","#c5a264",13,"snowflakes"),roughness:.6,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new _e("#6c9a7d"),bumpScale:.012}),plum:new hn({map:$r("#432d3e","#c7a66a",19,"dots"),roughness:.58,metalness:0,clearcoat:.05,sheen:.3,sheenColor:new _e("#9b7894"),bumpScale:.012})};for(const M of Object.values(c))M.bumpMap=M.map;const l=new hn({color:"#c9a25c",roughness:.42,metalness:.26,clearcoat:.16,clearcoatRoughness:.3,sheen:.6,sheenColor:new _e("#ffe2a4")}),h=new hn({color:"#7c2638",roughness:.38,metalness:.08,clearcoat:.2,sheen:.9,sheenColor:new _e("#d98c9a")});for(const M of[l,h])M.side=vt;const u=new hn({color:"#d9c7a9",roughness:.42,metalness:.06,clearcoat:.16,sheen:.75,sheenColor:new _e("#fff4de"),side:vt}),d=vM();for(const M of[l,h,u])M.roughnessMap=d,M.bumpMap=d,M.bumpScale=.004;const f=new Dt;f.name="presents";const m=[{x:-3.72,z:1.35,w:1.06,h:.7,d:.88,rotation:.2,paper:c.cranberry,ribbon:l},{x:-3.58,z:1.36,w:.58,h:.42,d:.52,rotation:-.12,baseY:.7,paper:c.cream,ribbon:h},{x:-2.86,z:2.05,w:.62,h:.5,d:.58,rotation:-.38,paper:c.pine,ribbon:u},{x:-4.22,z:.78,w:.56,h:.46,d:.58,rotation:.48,paper:c.cream,ribbon:l},{x:3.08,z:1.6,w:1.18,h:.82,d:.96,rotation:-.14,paper:c.pine,ribbon:l},{x:4,z:.82,w:.66,h:.54,d:.62,rotation:.36,paper:c.cranberry,ribbon:u},{x:2.18,z:2.35,w:.76,h:.58,d:.68,rotation:.1,paper:c.cream,ribbon:h},{x:4.26,z:1.75,w:.48,h:.42,d:.48,rotation:-.24,paper:c.plum,ribbon:l}];for(const M of m)f.add(_M({...M,baseY:i(M.x,M.z)+(M.baseY||0)-.012,shadowTexture:t}));ku(f,{name:"v8-gift-merged"}),e.add(f);const v=new Xe(new Pt(9.4,9.4),new rn({map:t,transparent:!0,opacity:.42,depthWrite:!1}));v.name="tree-contact-shadow",v.rotation.x=-Math.PI/2,v.position.y=i(0,0)+.012,v.renderOrder=-1,e.add(v);const p=new Set,g=new Set,_=new Set([t,n,r]);return e.traverse(M=>{M.geometry&&p.add(M.geometry);const y=Array.isArray(M.material)?M.material:[M.material];for(const A of y)A&&(g.add(A),A.map&&_.add(A.map))}),{group:e,gifts:f,setViewport(M,y=1){const A=M<780&&y>M*1.2;f.scale.setScalar(A?.86:1.06),f.position.set(A?.1:0,0,A?.2:0),v.scale.setScalar(A?.86:1)},update(M,y){for(const A of s)A.sprite.position.x=A.baseX+Math.sin(y*.015+A.phase)*.9,A.sprite.position.z=A.baseZ+Math.cos(y*.012+A.phase)*.5,A.sprite.material.opacity=A.baseOpacity*(.8+.2*Math.sin(y*.05+A.phase))},dispose(){for(const M of p)M.dispose();for(const M of g)M.dispose();for(const M of _)M.dispose()}}}function Gu(){const i=new Pt(1,1,1,1);i.translate(0,.5,0);const e=i.clone();e.rotateY(Math.PI/2);const t=Wn([i,e],!1);return i.dispose(),e.dispose(),t}function zs({sampleHeight:i,texture:e,radius:t,count:n,minHeight:s,maxHeight:r,color:a,seed:o,jitter:c=3}){const l=Nt(o),h=new Xt(Gu(),new rn({map:e,alphaTest:.26,transparent:!1,side:vt,depthWrite:!0,fog:!0,color:"#ffffff"}),n);h.name=`v5-photo-forest-${t}`;const u=new Tt,d=new _e;for(let f=0;f<n;f+=1){const m=Math.PI*2/n,v=f/n*Math.PI*2+l.range(-.52,.52)*m,p=Math.sin(v*3+o*.73)*2.6+Math.sin(v*7+o*1.9)*1,g=t+p+l.range(-c,c),_=Math.cos(v)*g,M=Math.sin(v)*g,y=l.next()<.035?.001:l.range(s,r),A=y*l.range(.56,.7);u.position.set(_,i(_,M)-.16,M),u.rotation.set(0,v+l.range(-.12,.12),0),u.scale.set(A*(l.next()<.34?-1:1),y,A),u.updateMatrix(),h.setMatrixAt(f,u.matrix),d.set(a).offsetHSL(l.range(-.012,.012),l.range(-.04,.04),l.range(-.035,.035)),h.setColorAt(f,d)}return h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.frustumCulled=!1,h}function Th({sampleHeight:i,texture:e,specs:t}){const n=new Xt(Gu(),new rn({map:e,alphaTest:.28,transparent:!1,side:vt,depthWrite:!0,fog:!0,color:"#748b93"}),t.length);n.name="v5-photo-midground";const s=new Tt,r=new _e;return t.forEach((a,o)=>{const c=a.h*.66;s.position.set(a.x,i(a.x,a.z)-.08,a.z),s.rotation.set(0,a.seed*1.71%(Math.PI*2),0),s.scale.set(c,a.h,c),s.updateMatrix(),n.setMatrixAt(o,s.matrix),r.setHSL(.36,.04,.72+o%3*.032),n.setColorAt(o,r)}),n.instanceMatrix.needsUpdate=!0,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.frustumCulled=!1,n}function bM({width:i=2048,height:e=512,treeCount:t=90,seed:n=1,color:s="#1b383b",snow:r="#9fb6b8",minHeight:a=.32,maxHeight:o=.8,blur:c=1.1}={}){const l=document.createElement("canvas");l.width=i,l.height=e;const h=l.getContext("2d"),u=Nt(n),d=(p,g,_,M)=>{h.fillStyle=s,h.fillRect(p-Math.max(1,M*.014),g-_*.86,Math.max(1,M*.028),_*.86);const y=24,A=u.range(0,6.28);for(let R=0;R<y;R+=1){const x=R/y,b=g-_*(.09+x*.88),F=Math.pow(1-x,.8),L=Math.max(1,M*.5*F*(.84+.2*Math.sin(x*19+A))),D=_*(.014+.012*Math.pow(1-x,2));for(const B of[-1,1])h.beginPath(),h.moveTo(p,b+_*.006),h.lineTo(p+B*L*.62,b-_*.005),h.lineTo(p+B*L,b+D),h.lineTo(p+B*L*.7,b+D*1.55),h.lineTo(p,b+_*.002),h.closePath(),h.fill(),h.strokeStyle=r,h.globalAlpha=.09+.1*Math.pow(1-x,1.4),h.lineWidth=Math.max(.7,_*.0018),h.beginPath(),h.moveTo(p+B*L*.34,b+D*.5),h.lineTo(p+B*L*.94,b+D*1.15),h.stroke(),h.globalAlpha=1}h.globalAlpha*=.75,h.beginPath(),h.moveTo(p-M*.13,g-_*.06),h.lineTo(p,g-_*.97),h.lineTo(p+M*.13,g-_*.06),h.closePath(),h.fill(),h.globalAlpha/=.75},f=(i-40)/t;for(let p=0;p<t;p+=1){const g=20+p*f+u.range(-f*.45,f*.45),_=e*u.range(a,o),M=e*u.range(.95,1.02),y=_*u.range(.1,.17);d(g,M,_,y),g<i*.14&&d(g+i,M,_,y),g>i*.86&&d(g-i,M,_,y)}let m=l;if(c>0){const p=document.createElement("canvas");p.width=i,p.height=e;const g=p.getContext("2d");g.filter=`blur(${c}px)`,g.drawImage(l,0,0),m=p}const v=new zt(m);return v.colorSpace=mt,v.wrapS=Ut,v.wrapT=dn,v.anisotropy=4,v}function Ah(){return new lt({color:"#dbe6e5",roughness:.9,metalness:0,envMapIntensity:.2})}function it(i,e,t,n,s,r,a,o=0,c=0,l=0){const h=new Xe(new wi(i,e,t),n);return h.position.set(s,r,a),h.rotation.set(o,c,l),h}function wM(i,e){const t=new wi(7.2,.28,3.38,26,1,12),n=t.attributes.position;for(let l=0;l<n.count;l+=1){const h=n.getX(l),u=n.getY(l),d=n.getZ(l);if(u>0){const f=.015+Math.sin(h*1.7+d*2.3)*.035+Math.sin(h*4.6-d*3.1+1.7)*.022+Math.sin(d*9.4+h*.7)*.012;n.setY(l,.14+f)}Math.abs(h)>3.55&&n.setX(l,h+Math.sign(h)*Math.sin(d*3.1)*.025)}t.computeVertexNormals(),t.rotateX(i*.61),t.translate(0,4.3,i*1.25);const s=new Xe(t,e);s.name=`v5-roof-snow-${i}`;const r=new Dt;r.name=`v5-roof-snow-group-${i}`,r.add(s);const a=[];for(let l=0;l<15;l+=1){const u=-3.35+l/14*6.7+(l*17%5-2)*.035,d=.32+l*13%7*.03,f=new fn(1,7,5);f.scale(d*1.55,.085+l%3*.01,.21+l%4*.016),f.translate(u,3.42+l%3*.008,i*2.9),a.push(f)}for(let l=0;l<11;l+=1){const h=-3.2+l/10*6.4,u=new fn(1,7,5),d=.28+l*7%5*.025;u.scale(d*1.35,.11,.24),u.translate(h,4.8+l%2*.008,(l%3-1)*.045),a.push(u)}const o=Wn(a,!1);a.forEach(l=>l.dispose());const c=new Xe(o,e);return c.name=`v5-roof-snow-lumps-${i}`,r.add(c),r}function EM(i=128){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.clearRect(0,0,i,i);for(let s=0;s<7;s+=1){const r=i*(.36+Math.random()*.28),a=i*(.36+Math.random()*.28),o=i*(.16+Math.random()*.22),c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(214,224,220,0.20)"),c.addColorStop(.55,"rgba(190,204,203,0.10)"),c.addColorStop(1,"rgba(180,195,195,0)"),t.fillStyle=c,t.fillRect(0,0,i,i)}const n=new zt(e);return n.colorSpace=mt,n.needsUpdate=!0,n}function TM(i=512){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=Nt(811),s=t.createLinearGradient(0,0,0,i);s.addColorStop(0,"#8a6245"),s.addColorStop(.42,"#6b4a34"),s.addColorStop(1,"#4b3225"),t.fillStyle=s,t.fillRect(0,0,i,i);for(let a=0;a<90;a+=1){const o=n.range(0,i),c=n.range(1,5),l=n.range(.02,.12);t.strokeStyle=n.next()>.5?`rgba(18,9,6,${l})`:`rgba(190,140,96,${l*.55})`,t.lineWidth=n.range(.5,2.2),t.beginPath();for(let h=-20;h<=i+20;h+=14){const u=o+Math.sin(h*.022+a)*c+Math.sin(h*.071+a*2.7)*c*.35;h<0?t.moveTo(h,u):t.lineTo(h,u)}t.stroke()}for(let a=0;a<7;a+=1){const o=n.range(40,i-40),c=n.range(40,i-40),l=n.range(4,11);t.strokeStyle="rgba(16,8,5,0.28)",t.lineWidth=1.4,t.beginPath(),t.ellipse(o,c,l,l*.48,n.range(-.3,.3),0,Math.PI*2),t.stroke(),t.strokeStyle="rgba(16,8,5,0.16)",t.beginPath(),t.ellipse(o,c,l*1.7,l*.8,0,0,Math.PI*2),t.stroke()}const r=new zt(e);return r.colorSpace=mt,r.wrapS=Ut,r.wrapT=Ut,r.repeat.set(3,1),r.anisotropy=4,r}function AM(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d");t.fillStyle="#8b8b8b",t.fillRect(0,0,i,i);const n=Nt(4921);for(let r=0;r<2600;r+=1){const a=n.range(0,i),o=n.range(0,i),c=n.range(.4,2.2),l=n.range(.3,1);t.fillStyle=`rgba(255,255,255,${.08+l*.18})`,t.beginPath(),t.arc(a,o,c,0,Math.PI*2),t.fill(),t.fillStyle="rgba(0,0,0,0.07)",t.beginPath(),t.arc(a+c*.8,o+c*.6,c*.65,0,Math.PI*2),t.fill()}const s=new zt(e);return s.wrapS=Ut,s.wrapT=Ut,s.repeat.set(5,3),s}function RM(i=256){const e=document.createElement("canvas");e.width=i,e.height=i;const t=e.getContext("2d"),n=t.createLinearGradient(0,0,0,i);n.addColorStop(0,"#8b4a24"),n.addColorStop(.28,"#d98a42"),n.addColorStop(.62,"#ffd18a"),n.addColorStop(.84,"#ffb466"),n.addColorStop(1,"#7d3a22"),t.fillStyle=n,t.fillRect(0,0,i,i);const s=t.createRadialGradient(i*.62,i*.61,2,i*.62,i*.61,i*.36);s.addColorStop(0,"rgba(255,252,226,0.98)"),s.addColorStop(.18,"rgba(255,230,168,0.7)"),s.addColorStop(.55,"rgba(255,180,94,0.18)"),s.addColorStop(1,"rgba(255,150,70,0)"),t.fillStyle=s,t.fillRect(0,0,i,i);for(const c of[0,1]){const l=c===0?0:i,h=c===0?1:-1,u=t.createLinearGradient(l,0,l+h*i*.3,0);u.addColorStop(0,"rgba(55,20,22,0.94)"),u.addColorStop(.55,"rgba(91,33,31,0.82)"),u.addColorStop(.82,"rgba(126,53,40,0.55)"),u.addColorStop(1,"rgba(126,53,40,0)"),t.fillStyle=u,t.beginPath(),t.moveTo(l,0),t.lineTo(l+h*i*(.22+Math.sin(2.7)*.015),0);for(let d=0;d<=i;d+=16){const f=Math.sin(d*.06+c*1.4)*i*.012;t.lineTo(l+h*(i*.2+f),d)}t.lineTo(l,i),t.closePath(),t.fill();for(let d=0;d<4;d+=1){t.strokeStyle=`rgba(28,10,11,${.16+d*.03})`,t.lineWidth=i*.012,t.beginPath();const f=l+h*i*(.035+d*.045);t.moveTo(f,0);for(let m=0;m<=i;m+=18)t.lineTo(f+Math.sin(m*.05+d)*i*.008,m);t.stroke()}}t.fillStyle="rgba(68,29,18,0.55)",t.fillRect(i*.32,i*.74,i*.34,i*.035),t.fillStyle="rgba(64,27,18,0.72)",t.beginPath(),t.moveTo(i*.58,i*.52),t.lineTo(i*.7,i*.52),t.lineTo(i*.74,i*.7),t.lineTo(i*.54,i*.7),t.closePath(),t.fill(),t.fillRect(i*.63,i*.7,i*.025,i*.06);const r=t.createLinearGradient(0,i*.8,0,i);r.addColorStop(0,"rgba(38,14,10,0)"),r.addColorStop(1,"rgba(38,14,10,0.7)"),t.fillStyle=r,t.fillRect(0,i*.8,i,i*.2);const a=t.createLinearGradient(0,0,0,i*.2);a.addColorStop(0,"rgba(255,245,208,0.5)"),a.addColorStop(1,"rgba(255,245,208,0)"),t.fillStyle=a,t.fillRect(0,0,i,i*.2);const o=new zt(e);return o.colorSpace=mt,o.anisotropy=4,o}function CM({x:i,z:e,sampleHeight:t,mobile:n=!1}){const s=new Dt;s.name="v5-cabin";const r=t(i,e)-.01;s.position.set(i,r,e),s.rotation.y=.18;const a=new Xe(new va(1,36),new rn({map:Bl(256),color:"#020708",transparent:!0,opacity:.28,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.set(0,.025,.15),a.scale.set(4.7,3.5,1),s.add(a);const o=TM(),c=new lt({color:"#bd906c",map:o,bumpMap:o,bumpScale:.018,roughness:.8,metalness:0,emissive:"#1d1109",emissiveIntensity:.26,envMapIntensity:.22}),l=new lt({color:"#6d4e3a",map:o,bumpMap:o,bumpScale:.016,roughness:.86}),h=new lt({color:"#6d6962",roughness:.94}),u=Ah(),d=Ah();d.color.set("#c8dada"),d.roughness=.74,d.envMapIntensity=.3,d.bumpMap=AM(),d.bumpScale=.035;const f=new lt({color:"#3c312c",roughness:.86,metalness:.04}),m=RM(),v=new lt({color:"#d9b08a",map:m,emissive:"#ffb15e",emissiveMap:m,emissiveIntensity:.62,roughness:.3,metalness:.02,toneMapped:!0});s.add(it(6.4,.42,5.2,h,0,.21,0));const p=[];for(let U=0;U<14;U+=1){const G=.43+U*.202;for(const C of[-1,1]){const I=new Yt(.155,.155,6,9,1);I.rotateZ(Math.PI/2),I.translate(0,G,C*2.58),p.push(I)}for(const C of[-1,1]){const I=new Yt(.155,.155,5.1,9,1);I.rotateX(Math.PI/2),I.translate(C*2.98,G,0),p.push(I)}}const g=Wn(p,!1);p.forEach(U=>U.dispose()),s.add(new Xe(g,c));for(const U of[-1,1])for(const G of[-1,1])s.add(it(.22,3.12,.22,l,U*3,1.92,G*2.6));for(const U of[-1,1])s.add(it(.16,3.06,.18,l,U*3.04,1.9,2.63)),s.add(it(.18,3.06,.16,l,U*3.04,1.9,-2.63));for(const U of[-1,1]){const G=[];for(let P=0;P<13;P+=1){const V=2.92+P*.165,X=5.92*(1-P/14.2),K=new Yt(.086,.086,X,8,1);K.rotateZ(Math.PI/2),K.translate(0,V,U*2.55),G.push(K)}const C=Wn(G,!1);G.forEach(P=>P.dispose());const I=new Xe(C,c);I.name=`v8-gable-logs-${U}`,s.add(I)}for(const U of[-1,1]){const G=U*1,C=3.96;s.add(it(.44,.36,.1,l,G,C,U*2.72));const I=it(.32,.26,.06,v,G,C,U*2.78);s.add(I),s.add(it(.04,.26,.08,l,G,C,U*2.81)),s.add(it(.32,.04,.08,l,G,C,U*2.81)),s.add(it(.38,.04,.07,l,G,C+.2,U*2.82)),s.add(it(.38,.04,.07,l,G,C-.2,U*2.82)),s.add(it(.04,.4,.07,l,G-.19,C,U*2.82)),s.add(it(.04,.4,.07,l,G+.19,C,U*2.82))}for(const U of[-1,1]){const G=it(7.1,.22,3.4,f,0,4.12,U*1.24,U*.61,0,0);s.add(G),s.add(wM(U,d))}const _=new Xe(new Yt(.15,.19,7.55,9),d);_.rotation.z=Math.PI/2,_.position.set(0,4.8,0),s.add(_);for(const U of[-1,1]){const G=new Xe(new Yt(.14,.19,7.15,8),d);G.rotation.z=Math.PI/2,G.position.set(0,3.38,U*2.87),s.add(G)}const M=[];for(const U of[-1,1])for(let G=0;G<14;G+=1){const C=.12+G*7%5*.055,I=new ar(.026+G%3*.008,C,5,1);I.rotateX(Math.PI),I.translate(-3.3+G*.5,3.24-C*.5,U*2.88),M.push(I)}const y=Wn(M,!1);M.forEach(U=>U.dispose()),s.add(new Xe(y,new lt({color:"#bed8df",roughness:.22,metalness:.04,transparent:!0,opacity:.82,emissive:"#1d3941",emissiveIntensity:.35})));const A=new lt({color:"#7d5338",map:o,bumpMap:o,bumpScale:.02,roughness:.84});s.add(it(1.02,1.9,.16,A,0,1.4,2.7)),s.add(it(.07,2.02,.2,l,-.56,1.4,2.72)),s.add(it(.07,2.02,.2,l,.56,1.4,2.72)),s.add(it(1.22,.09,.2,l,0,2.43,2.72)),s.add(it(.1,.1,.1,new lt({color:"#c9a45c",metalness:1,roughness:.3}),.38,1.35,2.8));for(const U of[-.31,0,.31])s.add(it(.018,1.72,.035,l,U,1.4,2.79));s.add(it(2,.14,1.25,f,0,2.86,3.15,.08,0,0)),s.add(it(2.12,.11,1.35,u,0,2.96,3.16,.08,0,0));const R=new Xe(new Yt(.09,.13,2.14,9),u);R.rotation.z=Math.PI/2,R.position.set(0,2.93,3.79),s.add(R);for(const U of[-.82,.82])s.add(it(.11,1.45,.11,l,U,2.18,3.58)),s.add(it(.2,.12,.2,h,U,1.47,3.58));s.add(it(1.5,.12,.65,l,0,.48,3.05)),s.add(it(1.75,.12,.72,u,0,.56,3.12));const x=new Xe(new Pt(3.6,7.2,12,24),new lt({color:"#c9d7d8",roughness:.92,metalness:0,transparent:!0,opacity:.48,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.set(.4,.035,5.4),x.name="v8-cabin-snow-path",s.add(x);const b=new lt({color:"#1f4a2f",roughness:.86,metalness:0}),F=new Xe(new or(.24,.05,7,22),b);F.position.set(0,1.78,2.83),s.add(F);const L=new lt({color:"#9d2f34",roughness:.55,metalness:.05});for(let U=0;U<5;U+=1){const G=U*1.26+.3,C=new Xe(new fn(.032,6,5),L);C.position.set(Math.cos(G)*.24,1.78+Math.sin(G)*.24,2.87),s.add(C)}s.add(it(.16,.05,.05,L,0,2.05,2.87,0,0,.35));for(const U of[-1.75,1.75]){const G=new ai(new Hn({map:li(128),color:"#ffad61",transparent:!0,opacity:.24,depthWrite:!1,blending:At}));G.position.set(U,1.76,2.9),G.scale.set(2.1,1.5,1),s.add(G)}for(const U of[-1.75,1.75]){s.add(it(1.15,1.05,.12,l,U,1.75,2.68));const G=it(.92,.82,.06,v,U,1.75,2.75);s.add(G),s.add(it(.06,.82,.08,l,U,1.75,2.79)),s.add(it(.92,.06,.08,l,U,1.75,2.79)),s.add(it(1.3,.13,.3,u,U,1.19,2.76)),s.add(it(1.06,.06,.18,l,U,2.29,2.78)),s.add(it(1.06,.05,.16,l,U,1.25,2.78)),s.add(it(.09,.92,.18,l,U-.49,1.75,2.78)),s.add(it(.09,.92,.18,l,U+.49,1.75,2.78))}s.add(it(.62,2.2,.62,h,-1.72,4.85,-1.55)),s.add(it(.78,.16,.78,u,-1.72,5.98,-1.55));const D=EM(128),B=new Hn({map:D,color:"#c4d1ce",transparent:!0,opacity:.055,depthWrite:!1,blending:Si}),$=[];for(let U=0;U<4;U+=1){const G=new ai(B.clone());G.position.set(-1.72,6.05,-1.55),G.scale.set(.8,.9,1),G.userData.phase=U*.23,G.userData.drift=(U-1.5)*.06,s.add(G),$.push(G)}const N=new ai(new Hn({map:li(128),color:"#ff9c4c",transparent:!0,opacity:.06,depthWrite:!1,blending:At}));if(N.position.set(0,2,3.15),N.scale.set(1.7,1.4,1),s.add(N),s.userData.glow=N,s.userData.warmMat=v,s.userData.smoke=$,!n){const U=new un("#ffd0a2",3.4,11,1.95);U.name="v8-cabin-fill",U.position.set(1.2,3.25,6.1),s.add(U)}return ku(s,{name:"v8-cabin-merged"}),{group:s,dispose(){s.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&(U.material.map&&U.material.map.dispose(),U.material.dispose())})}}}function oo({x:i,z:e,scale:t=1,sampleHeight:n}){const s=new Dt;s.name="v5-lantern";const r=n(i,e);s.position.set(i,r,e);const a=new lt({color:"#2b241f",roughness:.52,metalness:.55}),o=new lt({color:"#ffd09a",emissive:"#ff9c45",emissiveIntensity:.34,roughness:.34,metalness:0,toneMapped:!0}),c=new Xe(new Yt(.045*t,.075*t,2.4*t,8),a);c.position.y=1.2*t,s.add(c),s.add(it(.5*t,.1*t,.5*t,a,0,2.36*t,0));const l=it(.36*t,.5*t,.36*t,o,0,2.58*t,0);s.add(l);for(const d of[-1,1])for(const f of[-1,1])s.add(it(.035*t,.54*t,.035*t,a,d*.165*t,2.58*t,f*.165*t));s.add(it(.37*t,.035*t,.37*t,a,0,2.58*t,0)),s.add(it(.5*t,.08*t,.5*t,a,0,2.86*t,0));const h=new Xe(new ar(.34*t,.22*t,4),a);h.position.y=2.98*t,h.rotation.y=Math.PI/4,s.add(h);const u=new ai(new Hn({map:li(128),color:"#ffb768",transparent:!0,opacity:.08,depthWrite:!1,blending:At}));return u.position.y=2.58*t,u.scale.set(1.55*t,1.55*t,1),s.add(u),s.userData.glow=u,s}function PM({mobile:i=!1}={}){const e=new Dt;e.name="v8-forest-backdrop";const t=[{radius:80,height:31,y:4.2,repeat:3,color:"#263943",opacity:.95,seed:101,blur:1.6,trees:120},{radius:59,height:24,y:.6,repeat:5,color:"#314750",opacity:.9,seed:211,blur:1.1,trees:150}],n=[],s=[];for(const r of t){const a=bM({width:i?2048:4096,height:i?512:1024,treeCount:i?Math.round(r.trees*.62):r.trees,seed:r.seed,color:r.color,snow:"#9fb7b8",minHeight:.55,maxHeight:.9,blur:i?Math.max(.7,r.blur-.4):r.blur});a.repeat.set(r.repeat,1);const o=new Yt(r.radius,r.radius,r.height,96,1,!0),c=new rn({map:a,color:"#ffffff",alphaTest:.16,transparent:!1,side:Qt,depthWrite:!0,fog:!0,toneMapped:!0}),l=new Xe(o,c);l.position.y=r.y,l.rotation.y=r.seed*.1,l.name=`v8-forest-backdrop-${r.radius}`,l.frustumCulled=!1,e.add(l),n.push(c),s.push(o)}return{group:e,dispose(){for(const r of n)r.map?.dispose(),r.dispose();for(const r of s)r.dispose()}}}function LM({sampleHeight:i=()=>0,mobile:e=!1}={}){const t=new Dt;t.name="v5-environment";const n=PM({mobile:e});t.add(n.group);const s=new Ni().load(new URL(""+new URL("fir-full-photo-BhxaaM87.png",import.meta.url).href,import.meta.url).href);s.colorSpace=mt,s.anisotropy=8,s.minFilter=pn;const r=new Ni().load(new URL(""+new URL("fir-alt-a-8jfooXSf.png",import.meta.url).href,import.meta.url).href),a=new Ni().load(new URL(""+new URL("fir-alt-b-CvEr_s4x.png",import.meta.url).href,import.meta.url).href);for(const f of[r,a])f.colorSpace=mt,f.anisotropy=8,f.minFilter=pn;t.add(zs({sampleHeight:i,texture:r,radius:31,count:24,minHeight:7.6,maxHeight:12.6,color:"#667f89",seed:27,jitter:4.5})),t.add(zs({sampleHeight:i,texture:r,radius:46,count:68,minHeight:9.2,maxHeight:15.5,color:"#69828c",seed:41})),t.add(zs({sampleHeight:i,texture:a,radius:47,count:68,minHeight:9.6,maxHeight:15.8,color:"#69828c",seed:47,jitter:3.4})),t.add(zs({sampleHeight:i,texture:s,radius:58,count:100,minHeight:13,maxHeight:21,color:"#4f6670",seed:63,jitter:4})),t.add(zs({sampleHeight:i,texture:r,radius:58.5,count:64,minHeight:13.4,maxHeight:20.2,color:"#526a73",seed:71,jitter:4.2}));const o=[{x:-19,z:-22,h:12.8,seed:11},{x:-24.5,z:-30,h:15.2,seed:12},{x:-33,z:-23,h:16.8,seed:13},{x:17,z:-27,h:14.2,seed:14},{x:27,z:-19,h:15.6,seed:15},{x:10.5,z:-36,h:13,seed:16},{x:33,z:-35,h:18,seed:17},{x:-25,z:-8,h:9.6,seed:18},{x:20,z:-6,h:8.8,seed:19}];t.add(Th({sampleHeight:i,texture:r,specs:o.slice(0,5)})),t.add(Th({sampleHeight:i,texture:a,specs:o.slice(5)}));const c=CM({x:-12.4,z:-18.2,sampleHeight:i,mobile:e});c.group.scale.setScalar(.94),t.add(c.group);const l=[oo({x:-6.4,z:-5.8,scale:.78,sampleHeight:i}),oo({x:-9.2,z:-10.2,scale:.86,sampleHeight:i}),oo({x:-11.4,z:-14.2,scale:.92,sampleHeight:i})];for(const f of l)t.add(f);const h=new un("#ffae67",12,18,1.8);if(h.position.set(-10.9,3.1,-13.9),t.add(h),!e){const f=new un("#ffc07b",6,10,1.8);f.position.set(-8.2,1.8,-9),t.add(f)}const u=new Xe(new va(4.4,40),new rn({map:li(256),color:"#ff9d55",transparent:!0,opacity:.09,depthWrite:!1,blending:At}));u.rotation.x=-Math.PI/2,u.position.set(-9.6,i(-9.6,-11.5)+.025,-11.5),u.scale.set(1.5,1,1),t.add(u);const d=[];return{group:t,cabin:c,getForestState(){const f=[];return t.traverse(m=>{if(!m.isMesh||!/forest|midground/.test(m.name))return;const v=m.material;f.push({name:m.name,visible:m.visible,instances:m.count??1,texture:v?.map?.image?{complete:v.map.image.complete??(v.map.isCanvasTexture?!0:null),width:v.map.image.width||0,height:v.map.image.height||0}:null,materialVisible:v?.visible!==!1})}),f},update(f,m){const v=c.group.userData.glow;v&&(v.material.opacity=.06+Math.sin(f*1.3)*.006);const p=c.group.userData.smoke||[];for(let g=0;g<p.length;g+=1){const _=p[g],M=(f*.045+_.userData.phase)%1;_.position.set(-1.72+_.userData.drift*M+Math.sin(f*.22+g)*.08*M,6.05+M*2.1,-1.55+M*.18);const y=.55+M*1.15;_.scale.set(y,y*1.1,1),_.material.opacity=.055*(1-M)*Math.min(1,M*4)}for(let g=0;g<l.length;g+=1){const _=l[g].userData.glow;_&&(_.material.opacity=.14+Math.sin(f*(.8+g*.15)+g*2.1)*.02)}h.intensity=11.2+Math.sin(f*.7)*.35,m&&(u.material.opacity=.13+Math.sin(f*.5)*.01)},dispose(){c.dispose(),n.dispose();for(const f of l)f.traverse(m=>{m.geometry&&m.geometry.dispose(),m.material&&(m.material.map&&m.material.map.dispose(),m.material.dispose())});s.dispose(),r.dispose(),a.dispose();for(const f of t.children)f.isMesh&&(f.geometry?.dispose(),f.material?.dispose());for(const f of d)f.dispose?.()}}}const ti={chargeEnd:.62,burstAt:.55,cascadeStart:1.32,cascadeLength:1.82,revealDelay:2.15,eggPanelAt:4.05,done:5.8,closeLength:1.15};function IM({ribbon:i,star:e,tree:t,decor:n,magic:s,cameraRig:r,ui:a,chime:o,audio:c=null,reducedMotion:l=!1}){const h=Mt.baseY+Mt.height+.52,u=.55,d=i.revealTiming??{},f={...ti,revealDelay:ti.revealDelay,eggPanelAt:Math.max(ti.eggPanelAt,ti.revealDelay+(d.panelAt??0)),done:Math.max(ti.done,ti.revealDelay+(d.done??0)+.35)},m={act:"sealed",clock:0,cascade:0,waveStrength:0},v={burst:!1,flow:!1,reveal:!1,finale:!1};let p=r.baseRadius,g=r.basePhi;function _(){p=r.baseRadius,g=r.basePhi}function M(){v.burst=!1,v.flow=!1,v.reveal=!1,v.finale=!1}function y(){return m.act!=="sealed"?!1:(_(),m.act="igniting",m.clock=0,m.cascade=0,m.waveStrength=0,M(),e.setCharge(.001),e.flash(1.35),o?.star?.(),c?.setScene("igniting",{fade:2.6}),s?.trigger(),i.setRevealed(!0,{delay:f.revealDelay}),r.radiusGoal=Math.min(19.5,p*1.07),r.phiGoal=Ve(g+.015,1.13,1.62),a.setHint("星光正在醒来 · 让金色光流经过树冠"),!0)}function A(){return m.act==="sealed"||m.act==="closing"?!1:(m.act="closing",m.clock=0,c?.setScene("closing",{fade:2.2}),i.setRevealed(!1),s?.stop(),e.setCharge(0),a.closeEgg(),a.setHint("拖动旋转 · 轻触照片 · 再次点亮树顶的星"),_(),r.radiusGoal=p,r.phiGoal=g,!0)}function R(){m.act="sealed",m.clock=0,m.cascade=0,m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0),e.setCharge(0),e.setEgg(0),c?.setScene("sealed",{fade:1.8})}function x(b,F,L){if(s?.update(b,F,L),m.act==="sealed"){t.setWave(-20,0),n.setWave(-20,0),t.setWarm(0);return}m.clock+=b;const D=m.clock;if(m.act==="igniting"||m.act==="revealing"){const B=Ve(D/ti.chargeEnd,0,1);e.setCharge(D<ti.chargeEnd?B:0),!v.burst&&D>=ti.burstAt&&(v.burst=!0,o?.magicBurst?.());const $=Ve((D-f.cascadeStart)/f.cascadeLength,0,1);if(m.cascade=$,D>=f.cascadeStart&&$<1){v.flow||(v.flow=!0,o?.magicFlow?.());const N=En(h,u,$),U=Math.sin(Math.PI*$)*1.35;m.waveStrength=U,t.setWave(N,U),n.setWave(N,U*.92)}else $>=1&&(m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0));t.setWarm(kn(Ve((D-.8)/3.2,0,1))),!v.reveal&&D>=f.revealDelay&&(v.reveal=!0,o?.photoReveal?.()),D>=f.eggPanelAt&&m.act==="igniting"&&(m.act="revealing",c?.setScene("open",{fade:.9}),l||a.openEgg(Qe.star),a.setHint("光流经过的地方 · 回忆正在一张一张亮起")),D>=f.done&&(m.act="open",m.waveStrength=0,t.setWave(-20,0),n.setWave(-20,0),t.setWarm(1),e.setCharge(0),e.setEgg(1),v.finale||(v.finale=!0,o?.finale?.()),c?.setScene("open",{fade:.9}),a.setHint("轻触照片 · 再次点亮树顶的星收起回忆"));return}if(m.act==="open"){t.setWarm(1),e.setEgg(1);return}if(m.act==="closing"){const B=Ve(D/f.closeLength,0,1);t.setWarm(1-B),n.setWave(-20,0),t.setWave(-20,0),e.setEgg(1-B),e.setCharge(0),B>=1&&R()}}return{get act(){return m.act},get clock(){return m.clock},get cascade(){return m.cascade},get waveStrength(){return m.waveStrength},get open(){return m.act==="open"||m.act==="revealing"},get busy(){return m.act==="igniting"||m.act==="closing"},trigger:y,close:A,update:x,forceClosed:R,timeline:f,magic:s}}const DM=`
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
`,NM=`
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
`,UM=`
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
`,FM=`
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
`,Rh=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ch=`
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
`,OM=`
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
`,BM=`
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
`,zM=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,kM=`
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
`;function GM(i,e){const t=Number(i)||2,n=t>=3,s=t===2,r=n?.48:s?.72:1;return{level:t,low:n,chargeCount:Math.round((e?90:150)*r),burstCount:Math.round((e?170:300)*r),trailCount:Math.round((e?100:180)*r),flowCount:Math.round((e?130:260)*r),ribbonCount:n?2:3,ribbonSegments:n?64:s?96:132,ribbonRadial:n?4:6,rings:n?2:4,rays:n?4:7,afterglow:Math.round((e?60:110)*r)}}function HM(i,{topY:e,height:t}){const n=[];for(let r=0;r<=46;r+=1){const a=r/46,o=1-a,c=e-a*(t+.08),l=Rt(o)*1.08+.72+.08*Math.sin(a*Math.PI*5+i),h=i+a*Math.PI*4.55;n.push(new E(Math.cos(h)*l,c,Math.sin(h)*l))}return new js(n,!1,"centripetal",.5)}function VM({topY:i,baseY:e,height:t,quality:n=2,touch:s=!1}={}){const r=GM(n,s),a=new Dt;a.name="magic-flow-v7",a.visible=!1;const o=Nt(71211),c=li(128),l=Bu(256),h=new pt,u=new Float32Array(r.chargeCount*3),d=new Float32Array(r.chargeCount),f=new Float32Array(r.chargeCount);for(let Z=0;Z<r.chargeCount;Z+=1){const pe=o.range(0,Math.PI*2),q=o.range(.55,2.8),ve=o.range(.2,2.8);u[Z*3]=Math.cos(pe)*q,u[Z*3+1]=i-.4+ve,u[Z*3+2]=Math.sin(pe)*q,d[Z]=o.range(.045,.13),f[Z]=o.next()}h.setAttribute("position",new nt(u,3)),h.setAttribute("aStart",new nt(u,3)),h.setAttribute("aSize",new nt(d,1)),h.setAttribute("aSeed",new nt(f,1));const m=new wt({uniforms:{uCharge:{value:0},uOpacity:{value:0},uScale:{value:900},uTopY:{value:i}},vertexShader:DM,fragmentShader:NM,transparent:!0,depthWrite:!1,blending:At}),v=new Dn(h,m);v.frustumCulled=!1,a.add(v);const p=new pt,g=new Float32Array(r.burstCount*3),_=new Float32Array(r.burstCount*3),M=new Float32Array(r.burstCount),y=new Float32Array(r.burstCount),A=new Float32Array(r.burstCount),R=new Float32Array(r.burstCount);for(let Z=0;Z<r.burstCount;Z+=1){const pe=o.range(0,Math.PI*2),q=o.range(-.55,1),ve=Math.hypot(1,q);_[Z*3]=Math.cos(pe)*(1-Math.abs(q)*.36)/ve,_[Z*3+1]=(q*.8+.18)/ve,_[Z*3+2]=Math.sin(pe)*(1-Math.abs(q)*.36)/ve,M[Z]=o.range(.38,1.5),y[Z]=o.next()*.2,A[Z]=o.range(.045,.12),R[Z]=o.next()}p.setAttribute("position",new nt(g,3)),p.setAttribute("aDir",new nt(_,3)),p.setAttribute("aSpeed",new nt(M,1)),p.setAttribute("aDelay",new nt(y,1)),p.setAttribute("aSize",new nt(A,1)),p.setAttribute("aSeed",new nt(R,1));const x=new wt({uniforms:{uProgress:{value:0},uScale:{value:900},uOrigin:{value:new E(0,i,0)}},vertexShader:UM,fragmentShader:FM,transparent:!0,depthWrite:!1,blending:At}),b=new Dn(p,x);b.frustumCulled=!1,a.add(b);const F=[];for(let Z=0;Z<r.rays;Z+=1){const pe=new Hn({map:l,color:Z%3===0?"#ffe4af":"#ffc979",transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:At}),q=new ai(pe);q.position.set(0,i,0),q.scale.setScalar(4.2),a.add(q),F.push({sprite:q,material:pe,angle:Z/r.rays*Math.PI*2+o.range(-.2,.2),speed:o.range(.7,1.25),size:o.range(2.8,5.4)})}const L=new Pt(1,1),D=[];for(let Z=0;Z<r.rings;Z+=1){const pe=new wt({uniforms:{uOpacity:{value:0},uColor:{value:new _e(Z%2===0?"#ffd38c":"#fff0cd")}},vertexShader:zM,fragmentShader:kM,transparent:!0,depthWrite:!1,depthTest:!1,side:vt,blending:At}),q=new Xe(L,pe);Z%2===0?q.rotation.x=-Math.PI/2:q.rotation.set(0,0,Z/r.rings*Math.PI+.2),q.position.y=i-.15-Z*.36,q.visible=!1,q.renderOrder=5,a.add(q),D.push({mesh:q,material:pe,delay:Z*.11,span:Z<2?1:1.35})}const B=[],$=[],N=[],U=[],G=[],C=Math.max(1,Math.round(r.flowCount/r.ribbonCount));for(let Z=0;Z<r.ribbonCount;Z+=1){const pe=HM(Z*(Math.PI*2/r.ribbonCount)+.36,{topY:i,height:t}),q=new vs(pe,r.ribbonSegments,(r.low?.058:.075)+Z%2*.011,r.ribbonRadial,!1),ve=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Rh,fragmentShader:Ch,transparent:!0,depthWrite:!1,blending:Si,side:vt}),Ce=new Xe(q,ve);if(Ce.renderOrder=3,a.add(Ce),B.push({mesh:Ce,material:ve,curve:pe,offset:Z*.16}),!r.low&&r.level===0){const Be=new vs(pe,Math.max(28,Math.round(r.ribbonSegments*.6)),.12,4,!1),De=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uOpacity:{value:0}},vertexShader:Rh,fragmentShader:Ch,transparent:!0,depthWrite:!1,blending:At,side:vt}),We=new Xe(Be,De);We.renderOrder=2,a.add(We),$.push({mesh:We,material:De,offset:Z*.16})}for(let Be=0;Be<C;Be+=1){const De=(Be+o.range(.15,.85))/C,We=pe.getPointAt(Ve(De,0,1));N.push(We.x+o.range(-.12,.12),We.y,We.z+o.range(-.12,.12)),U.push(De),G.push(o.next())}}const I=new pt,P=new Float32Array(N),V=new Float32Array(U),X=new Float32Array(G),K=new Float32Array(U.length);for(let Z=0;Z<K.length;Z+=1)K[Z]=o.range(.035,.095);I.setAttribute("position",new nt(P,3)),I.setAttribute("aT",new nt(V,1)),I.setAttribute("aSeed",new nt(X,1)),I.setAttribute("aSize",new nt(K,1));const oe=new wt({uniforms:{uProgress:{value:0},uTime:{value:0},uScale:{value:900},uOpacity:{value:0}},vertexShader:OM,fragmentShader:BM,transparent:!0,depthWrite:!1,blending:At}),Y=new Dn(I,oe);Y.frustumCulled=!1,a.add(Y);const de=new pt,he=new Float32Array(r.afterglow*3),xe=new Float32Array(r.afterglow),ge=new Float32Array(r.afterglow);for(let Z=0;Z<r.afterglow;Z+=1){const pe=o.next(),q=o.range(0,Math.PI*2),ve=Rt(pe)+o.range(.2,1.3);he[Z*3]=Math.cos(q)*ve,he[Z*3+1]=e+pe*t+o.range(-.2,.3),he[Z*3+2]=Math.sin(q)*ve,xe[Z]=o.next(),ge[Z]=o.range(.03,.075)}de.setAttribute("position",new nt(he,3)),de.setAttribute("aSeed",new nt(xe,1)),de.setAttribute("aSize",new nt(ge,1));const ye=new wt({uniforms:{uTime:{value:0},uOpacity:{value:0},uScale:{value:900}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:At}),Oe=new Dn(de,ye);Oe.frustumCulled=!1,a.add(Oe);const Ae=new un("#ffc77a",0,9.5,2);Ae.position.set(0,i-.25,1.1),a.add(Ae);let Le=!1,Re=0;const se=6.9,fe={charge:0,burst:0,flow:0,afterglow:0};return{group:a,duration:se,preset:r,get active(){return Le},get clock(){return Re},trigger(){Le=!0,Re=0,a.visible=!0,m.uniforms.uCharge.value=0,m.uniforms.uOpacity.value=0,x.uniforms.uProgress.value=0,oe.uniforms.uProgress.value=0,oe.uniforms.uOpacity.value=0,D.forEach(Z=>{Z.mesh.visible=!0,Z.mesh.scale.setScalar(.2)}),F.forEach(Z=>{Z.sprite.visible=!0,Z.material.opacity=0}),Ae.intensity=0},stop(){Le=!1,Re=0,a.visible=!1,D.forEach(Z=>{Z.mesh.visible=!1}),F.forEach(Z=>{Z.sprite.visible=!1})},update(Z,pe,q){if(!Le)return;Re+=Z;const ve=Ve(Re/.62,0,1),Ce=1-Ve((Re-.54)/.22,0,1),Be=Ve((Re-.55)/1.12,0,1),De=Ve((Re-1.28)/2.08,0,1),We=Ve((Re-4.7)/1.4,0,1);fe.charge=ve,fe.burst=Be,fe.flow=De,fe.afterglow=We,m.uniforms.uCharge.value=ve,m.uniforms.uOpacity.value=Ce*.8*(r.low?.8:1),m.uniforms.uScale.value=q,x.uniforms.uProgress.value=Be,x.uniforms.uScale.value=q,Ae.intensity=Be>0?(1-Math.min(1,Math.max(0,(Re-.55-.9)/.8)))*(r.low?3.4:7.2):0,F.forEach((ke,Ye)=>{const je=Ve((Re-.56-Ye*.025)/.75,0,1),Me=1-Ve((Re-1)/.7,0,1);ke.material.opacity=je*Me*(r.low?.22:.35),ke.material.rotation=ke.angle+je*.6,ke.sprite.scale.setScalar(ke.size*(.48+je*1.25))}),D.forEach((ke,Ye)=>{const je=Ve((Re-.58-ke.delay)/ke.span,0,1);ke.material.uniforms.uOpacity.value=je>0&&je<1?Math.sin(Math.PI*je)*(r.low?.12:.16):0;const Me=.2+je*(r.low?.9:1);ke.mesh.scale.setScalar(Me),je>=1&&(ke.mesh.visible=!1)});const H=WM((Re-1.22)/.4)*(1-Ve((Re-4.55)/1.55,0,1));B.forEach(ke=>{const Ye=Ve(De-ke.offset,0,1);ke.material.uniforms.uProgress.value=Ye,ke.material.uniforms.uTime.value=pe,ke.material.uniforms.uOpacity.value=H*(r.low?.55:.58),ke.mesh.visible=Ye>.001&&H>.01}),$.forEach(ke=>{const Ye=Ve(De-ke.offset,0,1);ke.material.uniforms.uProgress.value=Ye,ke.material.uniforms.uTime.value=pe,ke.material.uniforms.uOpacity.value=H*.05,ke.mesh.visible=Ye>.001&&H>.01}),oe.uniforms.uProgress.value=De,oe.uniforms.uTime.value=pe,oe.uniforms.uScale.value=q,oe.uniforms.uOpacity.value=H*(r.low?.7:1),ye.uniforms.uTime.value=pe,ye.uniforms.uScale.value=q,ye.uniforms.uOpacity.value=We*(.28+.28*Math.sin(pe*.5)),Oe.visible=We>.01,Re>se&&(Le=!1,a.visible=!1,D.forEach(ke=>{ke.mesh.visible=!1}),F.forEach(ke=>{ke.sprite.visible=!1}))},debug(){return{active:Le,clock:Number(Re.toFixed(2)),...fe,ribbons:B.length,burst:r.burstCount,charge:r.chargeCount,quality:r.level}},dispose(){h.dispose(),m.dispose(),p.dispose(),x.dispose(),L.dispose(),D.forEach(Z=>Z.material.dispose()),F.forEach(Z=>Z.material.dispose()),B.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),$.forEach(Z=>{Z.mesh.geometry.dispose(),Z.material.dispose()}),I.dispose(),oe.dispose(),de.dispose(),ye.dispose(),c.dispose(),l.dispose()}}}function WM(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}class Ph{constructor(){this.el={loading:document.getElementById("loading"),loadingBar:document.getElementById("loading-bar"),loadingTrack:document.querySelector(".loading-track"),loadingDetail:document.getElementById("loading-detail"),masthead:document.getElementById("masthead"),eyebrow:document.getElementById("masthead-eyebrow"),title:document.getElementById("masthead-title"),lede:document.getElementById("masthead-lede"),hint:document.getElementById("hint"),caption:document.getElementById("caption"),capIndex:document.getElementById("cap-index"),capTitle:document.getElementById("cap-title"),capDate:document.getElementById("cap-date"),capNote:document.getElementById("cap-note"),capClose:document.getElementById("cap-close"),egg:document.getElementById("egg"),eggClose:document.getElementById("egg-close"),eggLines:Array.from(document.querySelectorAll(".egg-line")),eggSign:document.querySelector(".egg-sign"),letterOpen:document.getElementById("letter-open"),sound:document.getElementById("sound"),soundLabel:document.querySelector(".sound-label"),soundCue:document.getElementById("sound-cue"),volume:document.getElementById("volume"),toast:document.getElementById("toast"),fallback:document.getElementById("fallback"),starKey:document.getElementById("star-key"),a11y:document.getElementById("a11y-photos"),foot:document.getElementById("foot"),footMark:document.getElementById("foot-mark")},this.toastTimer=0,this.abort=new AbortController,this.lastFocus=null,this.el.caption.inert=!0,this.el.egg.inert=!0,this.applyContent(Qe)}applyContent(e){document.title=`${e.title} · Evergreen Nocturne`,this.el.eyebrow.textContent=e.eyebrow,this.el.title.textContent=e.title,this.el.lede.textContent=e.subtitle,this.el.footMark.textContent=e.footer,this.el.letterOpen.textContent=e.letter?.hint||"还有一封信",this.el.letterOpen.hidden=!e.letter?.enabled,this.el.hint.textContent=e.star?.hint||"点亮树顶的星"}bind({onClosePhoto:e,onCloseEgg:t,onToggleSound:n,onVolume:s,onStarKey:r,onOpenLetter:a}){const o=this.abort.signal;this.el.capClose.addEventListener("click",()=>e?.(),{signal:o}),this.el.eggClose.addEventListener("click",()=>t?.(),{signal:o}),this.el.sound.addEventListener("click",()=>n?.(),{signal:o}),this.el.soundCue.addEventListener("click",()=>n?.(),{signal:o}),this.el.volume.addEventListener("input",c=>s?.(Number(c.target.value)),{signal:o}),this.el.starKey.addEventListener("click",()=>r?.(),{signal:o}),this.el.letterOpen.addEventListener("click",()=>a?.(),{signal:o})}setLoading(e){const t=Math.round(e*100);this.el.loadingBar.style.width=`${t}%`,this.el.loadingTrack?.classList.toggle("is-busy",e>.58&&e<1)}setLoadingDetail(e){this.el.loadingDetail&&(this.el.loadingDetail.textContent=e||"")}finishLoading(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showRecovering(){document.body.classList.add("is-booting"),this.el.loading.classList.remove("is-done"),this.setLoading(.34),this.setLoadingDetail("画面暂时中断，正在恢复这一夜的光")}hideRecovering(){this.el.loading.classList.add("is-done"),window.setTimeout(()=>document.body.classList.remove("is-booting"),1050)}showFallback(){this.el.fallback.hidden=!1}showStaticCard({onStar:e,onPhoto:t,onOpenLetter:n,onToggleSound:s}={}){const r=Qe.letter||{},a=Qe.blessing||"愿这一夜的光，留到很远的以后。",c=window.__EVERGREEN_STATIC_SCENE__||"./fallback-scene.webp";this.el.fallback.hidden=!1,this.el.fallback.classList.add("is-card"),this.el.fallback.innerHTML=`
      <img class="static-scene" src="${c}" alt="雪夜里的常青圣诞树" />
      <div class="static-snow" aria-hidden="true"></div>
      <div class="static-veil" aria-hidden="true"></div>
      <div class="static-content">
        <p class="eyebrow">${Qe.eyebrow||"EVERGREEN · NOCTURNE"}</p>
        <h1>${Qe.title||"长夜常青"}</h1>
        <p class="static-lede">${Qe.subtitle||"一棵属于你的圣诞树"}</p>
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
        <p class="static-foot">MERRY CHRISTMAS &middot; ${Qe.year||"2026"}</p>
      </div>
    `,document.getElementById("static-star")?.addEventListener("click",()=>e?.()),document.getElementById("static-album")?.addEventListener("click",()=>t?.(0)),document.getElementById("static-letter")?.addEventListener("click",()=>n?.()),document.getElementById("static-sound")?.addEventListener("click",()=>s?.())}playStaticMagic(){const e=this.el.fallback;if(!e)return;e.classList.remove("is-magic"),e.offsetWidth,e.classList.add("is-magic");const t=document.getElementById("static-hint");t&&(t.textContent="金色星尘正沿着树冠落下来"),clearTimeout(this.staticMagicTimer),this.staticMagicTimer=setTimeout(()=>{e.classList.remove("is-magic"),t&&(t.textContent="轻触照片，慢慢看这一晚的回忆")},5200)}setSoundState(e){const t=!!e?.playing,n=!!e?.loading;this.el.sound.setAttribute("aria-pressed",String(t)),this.el.sound.classList.toggle("is-on",t),this.el.sound.classList.toggle("is-loading",n),this.el.soundLabel.textContent=t?"音乐开启":n?"正在开启":"开启声音";const s=!!(e?.enabled&&!t&&!n&&(e?.blocked||!e?.unlocked));this.el.soundCue.hidden=!s,s&&(this.el.soundCue.lastElementChild.textContent="开启声音，聆听这个圣诞夜");const r=document.getElementById("static-sound");if(r&&(r.textContent=t?"音乐开启":n?"正在开启声音":"开启声音",r.setAttribute("aria-pressed",String(t))),e&&Number.isFinite(e.volume)){const a=String(Math.round(e.volume*100)/100);this.el.volume.value!==a&&(this.el.volume.value=a)}}setHint(e){this.el.hint.textContent=e}hideMasthead(){this.el.masthead.style.opacity="0",this.el.masthead.style.transform="translateY(-8px)"}openCaption(e,t){const n=this.el;this.lastFocus=document.activeElement,n.caption.inert=!1,n.capIndex.textContent=ax(e.index,t),n.capTitle.textContent=e.title,n.capDate.textContent=e.date||"",n.capNote.textContent=e.note||"",n.capDate.style.display=e.date?"":"none",n.capNote.style.display=e.note?"":"none",n.caption.classList.add("is-open"),n.caption.setAttribute("aria-hidden","false"),n.capClose.focus({preventScroll:!0})}closeCaption(){this.el.caption.classList.remove("is-open"),this.el.caption.setAttribute("aria-hidden","true"),this.el.caption.inert=!0,this.restoreFocus()}openEgg(e){const t=this.el;this.lastFocus=document.activeElement,t.egg.inert=!1;const n=t.eggLines;n[0]&&(n[0].textContent=e.lines?.[0]||""),n[1]&&(n[1].textContent=e.lines?.[1]||""),t.eggSign&&(t.eggSign.textContent=e.signature||""),t.letterOpen.hidden=!Qe.letter?.enabled,t.egg.classList.add("is-open"),t.egg.setAttribute("aria-hidden","false"),t.eggClose.focus({preventScroll:!0})}closeEgg(){this.el.egg.classList.remove("is-open"),this.el.egg.setAttribute("aria-hidden","true"),this.el.egg.inert=!0,this.el.letterOpen.hidden=!0,this.restoreFocus()}restoreFocus(){const e=this.lastFocus;this.lastFocus=null,e&&e.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}toast(e,t=2600){const n=this.el.toast;n.textContent=e,n.classList.add("is-open"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>n.classList.remove("is-open"),t)}buildA11y(e,t){const n=this.el.a11y;n.innerHTML="",e.forEach((s,r)=>{const a=document.createElement("button");a.type="button",a.textContent=`打开照片 ${r+1}：${s.title}`,a.addEventListener("click",()=>t(r)),n.appendChild(a)})}setStarKeyVisible(e){this.el.starKey.style.display=e?"":"none"}setFocusModeUI(e){this.el.masthead.style.opacity=e?"0":"",this.el.masthead.style.transform=e?"translateY(-8px)":"",this.el.foot.style.opacity=e?"0":"",this.el.hint.style.opacity=e?"0":"",this.el.starKey.style.display=e?"none":"";const t=this.el.egg.classList.contains("is-open");this.el.egg.style.opacity=e?"0":"",this.el.egg.style.pointerEvents=e?"none":"",this.el.egg.inert=e?!0:!t}destroy(){this.abort.abort(),clearTimeout(this.toastTimer),clearTimeout(this.staticMagicTimer),this.el.a11y.innerHTML=""}}class Lh{constructor({onPrev:e,onNext:t,onClose:n}={}){this.el={root:document.getElementById("photo-viewer"),image:document.getElementById("viewer-image"),figure:document.getElementById("viewer-figure"),index:document.getElementById("viewer-index"),title:document.getElementById("viewer-title"),meta:document.getElementById("viewer-meta"),note:document.getElementById("viewer-note"),prev:document.getElementById("viewer-prev"),next:document.getElementById("viewer-next"),close:document.getElementById("viewer-close"),counter:document.getElementById("viewer-counter")},this.onPrev=e,this.onNext=t,this.onClose=n,this.photos=[],this.index=-1,this.open=!1,this.lastFocus=null,this.loadToken=0,this.switchTimer=0,this.abort=new AbortController,this.bind(),this.el.root.inert=!0}bind(){const e=this.abort.signal;this.el.prev.addEventListener("click",()=>this.onPrev?.(),{signal:e}),this.el.next.addEventListener("click",()=>this.onNext?.(),{signal:e}),this.el.close.addEventListener("click",()=>this.onClose?.(),{signal:e});let t=null;this.el.figure.addEventListener("pointerdown",n=>{n.pointerType!=="mouse"&&(t={x:n.clientX,y:n.clientY,id:n.pointerId})},{signal:e}),this.el.figure.addEventListener("pointerup",n=>{if(!t||n.pointerId!==t.id)return;const s=n.clientX-t.x,r=n.clientY-t.y;t=null,Math.abs(s)>48&&Math.abs(s)>Math.abs(r)*1.2&&(s>0?this.onPrev?.():this.onNext?.())},{signal:e}),this.el.figure.addEventListener("pointercancel",()=>{t=null},{signal:e})}show(e,t){if(!t?.length)return;const n=!this.open;this.photos=t,this.index=(e%t.length+t.length)%t.length,this.open=!0,n&&(this.lastFocus=document.activeElement,this.el.root.inert=!1,this.el.root.offsetWidth,this.el.root.classList.add("is-open"),this.el.root.setAttribute("aria-hidden","false"),document.body.classList.add("is-viewing-photo"),this.el.close.focus({preventScroll:!0})),this.render({animate:!n})}render({animate:e=!0}={}){const t=this.photos[this.index];if(!t)return;const n=++this.loadToken;clearTimeout(this.switchTimer);const s=()=>{if(n!==this.loadToken)return;this.el.image.src=t.thumb||t.src,this.el.image.alt=`${t.title||"回忆照片"}${t.place?`，${t.place}`:""}`;const r=t.aspect||.8;this.el.figure.style.setProperty("--photo-aspect",String(r)),this.el.figure.classList.toggle("is-portrait",r<.92),this.el.figure.classList.toggle("is-square",r>=.92&&r<=1.12),this.el.figure.classList.toggle("is-landscape",r>1.12),this.el.index.textContent=String(this.index+1).padStart(2,"0"),this.el.counter.textContent=`${String(this.index+1).padStart(2,"0")} / ${String(this.photos.length).padStart(2,"0")}`,this.el.title.textContent=t.title||Qe.defaultPhotoTitle;const a=[t.date,t.place].filter(Boolean).join(" · ");if(this.el.meta.textContent=a,this.el.meta.hidden=!a,this.el.note.textContent=t.note||"",this.el.note.hidden=!t.note,this.el.prev.disabled=this.photos.length<2,this.el.next.disabled=this.photos.length<2,this.el.image.classList.remove("is-switching"),this.el.figure.classList.remove("is-switching"),!t.thumb||t.thumb===t.src)return;const o=new Image;o.decoding="async",o.onload=()=>{n===this.loadToken&&(this.el.image.src=t.src)},o.src=t.src};e?(this.el.image.classList.add("is-switching"),this.el.figure.classList.add("is-switching"),this.switchTimer=setTimeout(s,180)):s();for(const r of[-1,1,2]){const a=this.photos[(this.index+r+this.photos.length)%this.photos.length];if(a){const o=new Image;o.decoding="async",o.src=a.src}}}next(){!this.open||this.photos.length<2||(this.index=(this.index+1)%this.photos.length,this.render())}prev(){!this.open||this.photos.length<2||(this.index=(this.index-1+this.photos.length)%this.photos.length,this.render())}close(){if(!this.open)return;this.open=!1,this.loadToken+=1,clearTimeout(this.switchTimer),this.el.root.classList.remove("is-open"),this.el.root.setAttribute("aria-hidden","true"),this.el.root.inert=!0,document.body.classList.remove("is-viewing-photo");const e=this.lastFocus;this.lastFocus=null,e?.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}get currentIndex(){return this.index}destroy(){this.abort.abort(),clearTimeout(this.switchTimer),this.close()}}class Ih{constructor({onClose:e,onOpen:t}={}){this.el={root:document.getElementById("letter"),stage:document.querySelector(".letter-stage"),envelope:document.getElementById("letter-envelope"),seal:document.getElementById("letter-seal"),envKicker:document.getElementById("letter-env-kicker"),envName:document.getElementById("letter-env-name"),envNote:document.getElementById("letter-env-note"),envHint:document.getElementById("letter-env-hint"),paper:document.getElementById("letter-paper"),kicker:document.getElementById("letter-kicker"),title:document.getElementById("letter-title"),salutation:document.getElementById("letter-salutation"),body:document.getElementById("letter-body"),closing:document.getElementById("letter-closing"),signature:document.getElementById("letter-signature"),date:document.getElementById("letter-date"),close:document.getElementById("letter-close")},this.onClose=e,this.onOpen=t,this.open=!1,this.stage="closed",this.lastFocus=null,this.timer=0,this.abort=new AbortController;const n=this.abort.signal;this.el.close.addEventListener("click",()=>this.onClose?.(),{signal:n}),this.el.envelope.addEventListener("click",s=>{(s.target.closest(".env-seal")||s.target.closest(".letter-envelope"))&&this.openEnvelope()},{signal:n}),this.el.envelope.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),this.openEnvelope())},{signal:n}),this.el.root.addEventListener("click",s=>{(s.target===this.el.root||s.target.classList.contains("letter-backdrop"))&&this.onClose?.()},{signal:n}),window.addEventListener("keydown",s=>{this.open&&s.key==="Escape"&&this.onClose?.()},{signal:n}),this.el.root.inert=!0}get enabled(){return!!Qe.letter?.enabled}applyTheme(){const e=new URLSearchParams(window.location.search).get("letter"),n=new Set(["ivory","midnight","memoir"]).has(e)?e:Qe.letter?.theme||"ivory";return this.el.root.dataset.theme=n,n}fillContent(){const e=Qe.letter;this.el.envKicker.textContent=e.kicker||"A LETTER FOR YOU",this.el.envName.textContent=e.recipientName||Qe.recipient||"亲爱的你",this.el.envNote.textContent=e.envelopeNote||"这一封信，想在圣诞夜交给你",this.el.envHint.textContent=e.envelopeHint||"轻触火漆 · 拆开这封信",this.el.kicker.textContent=e.kicker||"",this.el.title.textContent=e.title||"",this.el.salutation.textContent=e.salutation||"",this.el.body.innerHTML="";for(const t of e.paragraphs||[]){const n=document.createElement("p");n.textContent=t,this.el.body.appendChild(n)}this.el.closing.textContent=e.closing||"",this.el.signature.textContent=e.signature||"",this.el.date.textContent=e.date||""}setStage(e){this.stage=e,this.el.root.dataset.stage=e,this.el.root.classList.toggle("is-opening",e==="opening"),this.el.root.classList.toggle("is-reading",e==="reading")}show(){!this.enabled||this.open||(this.fillContent(),this.applyTheme(),this.open=!0,this.lastFocus=document.activeElement,this.setStage("envelope"),this.el.root.inert=!1,this.el.root.classList.add("is-open"),this.el.root.setAttribute("aria-hidden","false"),this.el.paper.scrollTop=0,this.el.seal.focus({preventScroll:!0}),this.onOpen?.())}openEnvelope(){!this.open||this.stage!=="envelope"||(this.setStage("opening"),this.el.root.classList.add("is-sealed-break"),clearTimeout(this.timer),this.timer=window.setTimeout(()=>{this.open&&(this.setStage("reading"),this.el.paper.focus?.({preventScroll:!0}),this.el.close.focus({preventScroll:!0}))},1120))}close(){if(!this.open)return;this.open=!1,clearTimeout(this.timer),this.setStage("closed"),this.el.root.classList.remove("is-open","is-sealed-break"),this.el.root.setAttribute("aria-hidden","true"),this.el.root.inert=!0;const e=this.lastFocus;this.lastFocus=null,e?.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0})}destroy(){clearTimeout(this.timer),this.abort.abort(),this.close()}}class Dh{constructor({music:e=null}={}){this.music=e,this.context=null,this.master=null,this.enabled=!1}attach(e){this.music=e}ensure(){if(this.music){const e=this.music.ensureContext();return e?(this.context=e,this.master=this.music.sfxBus,e):null}if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;this.context=new e,this.master=this.context.createGain(),this.master.gain.value=.35,this.master.connect(this.context.destination)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}setEnabled(e){this.enabled=e}bell(e,t=0,n=.5,s=1.4){const r=this.context;if(!r||!this.master)return;const a=r.currentTime+t,o=r.createOscillator(),c=r.createOscillator(),l=r.createGain(),h=r.createBiquadFilter();o.type="sine",o.frequency.value=e,c.type="sine",c.frequency.value=e*.5,h.type="lowpass",h.frequency.value=e*3.2,h.Q.value=.7,l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(n,a+.04),l.gain.exponentialRampToValueAtTime(1e-4,a+s),o.connect(h),c.connect(h),h.connect(l),l.connect(this.master),o.start(a),c.start(a),o.stop(a+s+.05),c.stop(a+s+.05)}star(){if(!this.enabled||!this.ensure())return;[523.25,659.25,783.99,1046.5].forEach((n,s)=>this.bell(n,s*.16,.35-s*.05,1.6)),this.bell(1318.5,.72,.18,2.2)}charge(){!this.enabled||!this.ensure()||[1567.98,1975.53,2349.32].forEach((t,n)=>{this.bell(t,n*.09,.07-n*.015,.8)})}magicBurst(){!this.enabled||!this.ensure()||[523.25,659.25,987.77,1318.5].forEach((t,n)=>{this.bell(t,n*.055,.2-n*.025,1.5)})}magicFlow(){!this.enabled||!this.ensure()||[1046.5,880,783.99,659.25,523.25].forEach((t,n)=>{this.bell(t,n*.19,.12,1.2)})}photoReveal(){!this.enabled||!this.ensure()||(this.bell(783.99,0,.11,1),this.bell(1174.66,.08,.08,1.1))}finale(){!this.enabled||!this.ensure()||[392,523.25,659.25,783.99].forEach((t,n)=>{this.bell(t,n*.12,.11-n*.018,2)})}photo(){!this.enabled||!this.ensure()||this.bell(880,0,.16,.9)}click(){!this.enabled||!this.ensure()||this.bell(660,0,.08,.5)}dispose(){this.enabled=!1,!this.music&&this.context&&this.context.close?.().catch(()=>{}),this.context=null,this.master=null}}const XM=""+new URL("christmas-nocturne-D8H-c14g.m4a",import.meta.url).href,qM=""+new URL("memory-nocturne-BbzbD2xk.m4a",import.meta.url).href,Kt={tracks:{christmas:{id:"christmas",title:"长夜常青 · 圣诞夜",author:"SeedMusic 原创生成",src:XM,license:"AI 原创纯音乐，随本项目分发；不含第三方商业录音",sourceUrl:"https://aka.doubaocdn.com/s/E7lHe3YE1X",generatedAt:"2026-12-11",volume:.62,fadeIn:2.4,fadeOut:2.4,loop:!0},memory:{id:"memory",title:"长夜常青 · 给你的回忆",author:"SeedMusic 原创生成",src:qM,license:"AI 原创纯音乐，随本项目分发；不含第三方商业录音",sourceUrl:"https://aka.doubaocdn.com/s/e9pV3aAvxB",generatedAt:"2026-12-11",volume:.56,fadeIn:2.8,fadeOut:2.4,loop:!0}},sceneTracks:{sealed:"christmas",igniting:"memory",revealing:"memory",open:"memory",focus:"memory",closing:"christmas",hidden:null,disposed:null},masterVolume:.9,sfxVolume:.55,crossfade:2.4,autoplayPrompt:"开启声音，聆听这个圣诞夜",storageKey:"evergreen-nocturne-v6-sound",volumeStorageKey:"evergreen-nocturne-v6-volume"},YM={enabled:!0,unlocked:!1,playing:!1,loading:!1,blocked:!1,hidden:!1,scene:"sealed",desiredTrack:"christmas",currentTrack:null,volume:1,error:null};function Nh(i,e=null){try{return window.localStorage.getItem(i)??e}catch{return e}}function lo(i,e){try{window.localStorage.setItem(i,e)}catch{}}function co(i){return Math.max(0,Math.min(1,Number(i)))}function ho(i,e,t=32,n="in"){const s=new Float32Array(t+1);for(let r=0;r<=t;r+=1){const a=r/t,o=n==="out"?Math.cos(a*Math.PI/2):Math.sin(a*Math.PI/2),c=n==="out"?i*o:i+(e-i)*o;s[r]=Math.max(1e-4,c)}return s}class Uh{constructor({enabled:e=!0,volume:t=1,onState:n=null}={}){const s=Nh(Kt.storageKey),r=Nh(Kt.volumeStorageKey);this.state={...YM,enabled:s==="0"?!1:!!e,volume:r==null?co(t):co(r)},this.context=null,this.master=null,this.sfxBus=null,this.capture=null,this.buffers=new Map,this.bufferPromises=new Map,this.active=new Map,this.positions=new Map,this.timers=new Set,this.onState=n,this.disposed=!1,this.attempted=!1,this.preloaded=!1,this._playToken=0,this.emit()}emit(){this.onState&&this.onState(this.state)}get captureStream(){return this.capture?.stream??null}get contextState(){return this.context?.state??"closed"}get targetVolume(){return Kt.masterVolume*this.state.volume}ensureContext(){if(this.disposed)return null;if(!this.context){const e=window.AudioContext||window.webkitAudioContext;if(!e)return this.state.error="当前浏览器不支持 Web Audio",this.emit(),null;this.context=new e({latencyHint:"playback"}),this.master=this.context.createGain(),this.master.gain.value=this.state.enabled?this.targetVolume:1e-4,this.master.connect(this.context.destination);try{this.capture=this.context.createMediaStreamDestination(),this.master.connect(this.capture)}catch{this.capture=null}this.sfxBus=this.context.createGain(),this.sfxBus.gain.value=Kt.sfxVolume,this.sfxBus.connect(this.master)}return this.context.state==="suspended"&&this.context.resume().catch(()=>{}),this.context}async unlock(){if(this.disposed||!this.state.enabled)return!1;const e=this.ensureContext();if(!e)return!1;try{if(e.state==="suspended"){const n=e.resume().catch(()=>{});await Promise.race([n,new Promise(s=>setTimeout(s,350))])}}catch{}const t=e.state==="running";return this.state.unlocked=t,this.state.blocked=!t,this.emit(),t?(this.state.blocked=!1,await this.playDesired(),!0):!1}async tryAutoplay(){return this.disposed||!this.state.enabled||this.attempted?!1:(this.attempted=!0,this.unlock())}setScene(e,{fade:t=Kt.crossfade}={}){if(this.disposed)return;this.state.scene=e;const n=Kt.sceneTracks[e];if(n&&(this.state.desiredTrack=n),e==="disposed"){this.stopAll(.2);return}this.emit(),this.state.enabled&&this.state.unlocked&&this.state.desiredTrack&&this._playTrack(this.state.desiredTrack,t).catch(s=>this.fail(s))}async playDesired({fade:e=Kt.crossfade}={}){if(this.disposed||!this.state.enabled)return!1;const t=this.state.desiredTrack;if(!t||!this.context&&!this.ensureContext())return!1;if(this.context.state==="suspended")try{await this.context.resume()}catch{return this.state.blocked=!0,this.emit(),!1}return this._playTrack(t,e)}async _load(e){if(this.buffers.has(e))return this.buffers.get(e);if(this.bufferPromises.has(e))return this.bufferPromises.get(e);const t=Kt.tracks[e];if(!t)throw new Error(`unknown track: ${e}`);const n=(async()=>{const s=this.ensureContext();if(!s)throw new Error("AudioContext unavailable");const r=await fetch(t.src,{cache:"force-cache"});if(!r.ok)throw new Error(`music HTTP ${r.status}`);const a=await r.arrayBuffer(),o=await s.decodeAudioData(a.slice(0));if(!o?.duration)throw new Error("music decode returned empty buffer");return this.buffers.set(e,o),o})();this.bufferPromises.set(e,n);try{return await n}catch(s){throw this.bufferPromises.delete(e),s}}_fadeOut(e,t){const n=this.active.get(e);if(!n||!this.context)return;const s=this.context.currentTime,r=Math.max(.05,t),a=n.gain.gain,o=Math.max(1e-4,a.value);a.cancelScheduledValues(s),a.setValueAtTime(o,s);try{a.setValueCurveAtTime(ho(o,1e-4,32,"out"),s,r)}catch{a.linearRampToValueAtTime(1e-4,s+r)}this.positions.set(e,this._positionOf(n));try{n.source.stop(s+r+.06)}catch{}n.source.onended=()=>{try{n.source.disconnect()}catch{}try{n.gain.disconnect()}catch{}},this.active.delete(e)}_positionOf(e){if(!this.context||!e)return 0;const n=e.source.buffer?.duration||1;return((this.context.currentTime-e.startedAt)%n+n)%n}async _playTrack(e,t=Kt.crossfade){if(this.disposed||!this.state.enabled||!e)return!1;const n=++this._playToken;this.state.loading=!0,this.state.error=null,this.emit();let s;try{s=await this._load(e)}catch(m){return this.fail(m),!1}if(this.disposed||!this.state.enabled||this.state.desiredTrack!==e||n!==this._playToken)return this.state.loading=!1,this.emit(),!1;const r=this.ensureContext();if(!r||r.state!=="running")return this.state.loading=!1,this.state.blocked=!0,this.state.playing=!1,this.emit(),!1;const a=this.active.get(e);if(a&&this.state.currentTrack===e){const m=r.currentTime;a.gain.gain.cancelScheduledValues(m),a.gain.gain.setValueAtTime(Math.max(1e-4,a.gain.gain.value),m);try{a.gain.gain.setValueCurveAtTime(ho(a.gain.gain.value,Kt.tracks[e].volume,32,"in"),m,Math.max(.2,t))}catch{a.gain.gain.linearRampToValueAtTime(Kt.tracks[e].volume,m+Math.max(.2,t))}return this.state.playing=!0,this.state.loading=!1,this.emit(),!0}for(const m of[...this.active.keys()])m!==e&&this._fadeOut(m,t);const o=Kt.tracks[e],c=r.createBufferSource();c.buffer=s,c.loop=o.loop!==!1;const l=r.createGain();l.gain.value=1e-4,c.connect(l),l.connect(this.master);const h=this.positions.get(e)||0,u=s.duration>0?h%s.duration:0;c.start(0,u);const d=r.currentTime,f=Math.max(.18,t);l.gain.cancelScheduledValues(d),l.gain.setValueAtTime(1e-4,d);try{l.gain.setValueCurveAtTime(ho(1e-4,o.volume,32,"in"),d,f)}catch{l.gain.linearRampToValueAtTime(o.volume,d+f)}if(this.active.set(e,{source:c,gain:l,startedAt:d-u,volume:o.volume}),this.state.currentTrack=e,this.state.playing=!0,this.state.loading=!1,this.state.unlocked=!0,this.state.blocked=!1,this.emit(),!this.preloaded){this.preloaded=!0;const m=setTimeout(()=>{if(this.timers.delete(m),!this.disposed)for(const v of Object.keys(Kt.tracks))v!==e&&this._load(v).catch(()=>{})},650);this.timers.add(m)}return!0}fail(e){this.state.loading=!1,this.state.error=String(e?.message||e||"music error");const t=[...this.active.entries()].find(([n])=>n!==this.state.desiredTrack);t?(this.state.playing=!0,this.state.currentTrack=t[0]):(this.state.playing=!1,this.state.currentTrack=null),this.emit()}async enable(){if(this.disposed)return!1;this.state.enabled=!0,lo(Kt.storageKey,"1"),this.emit();const e=this.ensureContext();if(e&&this.master){const t=e.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),t),this.master.gain.linearRampToValueAtTime(this.targetVolume,t+.7)}return this.unlock()}disable(){if(!this.disposed){if(this.state.enabled=!1,lo(Kt.storageKey,"0"),this.context&&this.master){const e=this.context.currentTime;this.master.gain.cancelScheduledValues(e),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),e),this.master.gain.linearRampToValueAtTime(1e-4,e+.6)}this.stopAll(.55),this.state.playing=!1,this.state.currentTrack=null,this.emit()}}toggle(){return this.state.enabled?(this.disable(),!1):this.enable()}setVolume(e){const t=co(e);if(this.state.volume=t,lo(Kt.volumeStorageKey,String(t)),this.context&&this.master&&this.state.enabled&&!this.state.hidden){const n=this.context.currentTime;this.master.gain.cancelScheduledValues(n),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),n),this.master.gain.linearRampToValueAtTime(this.targetVolume,n+.2)}this.emit()}setHidden(e){if(this.state.hidden=!!e,!this.context||!this.master){this.emit();return}const t=this.context.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setValueAtTime(Math.max(1e-4,this.master.gain.value),t);const n=e?this.targetVolume*.06:this.targetVolume;this.master.gain.linearRampToValueAtTime(Math.max(1e-4,n),t+(e?.8:.5)),!e&&this.state.enabled&&(this.context.resume().catch(()=>{}),this.state.playing||this.playDesired({fade:.8}).catch(s=>this.fail(s))),this.emit()}stopAll(e=.4){for(const t of[...this.active.keys()])this._fadeOut(t,e);this.state.playing=!1,this.emit()}dispose(){if(!this.disposed){this.disposed=!0;for(const e of this.timers)clearTimeout(e);this.timers.clear();for(const e of this.active.values()){try{e.source.stop()}catch{}try{e.source.disconnect()}catch{}try{e.gain.disconnect()}catch{}}this.active.clear(),this.buffers.clear(),this.bufferPromises.clear();try{this.capture?.disconnect()}catch{}try{this.sfxBus?.disconnect()}catch{}try{this.master?.disconnect()}catch{}this.context?.close?.().catch(()=>{}),this.context=null,this.master=null,this.sfxBus=null,this.capture=null,this.state.playing=!1,this.state.loading=!1,this.state.enabled=!1,this.state.scene="disposed",this.onState?.(this.state),this.onState=null}}debugState(){return{...this.state,contextState:this.contextState,tracks:Object.fromEntries(Object.entries(Kt.tracks).map(([e,t])=>[e,{title:t.title,src:t.src,volume:t.volume,loop:t.loop,duration:this.buffers.get(e)?.duration??null}])),active:[...this.active.keys()],currentTime:this.context?.currentTime??0}}}const $M="拖动旋转 · 点亮树顶的星";function ZM(){try{const i=document.createElement("canvas");return!!(i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl"))}catch{return!1}}function KM(i){try{const e=i.getContext(),t=e.getExtension("WEBGL_debug_renderer_info"),n=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"";return/swiftshader|llvmpipe|software/i.test(n)}catch{return!1}}class JM{constructor(){this.stage=document.getElementById("stage"),this.canvas=document.getElementById("scene"),this.params=new URLSearchParams(window.location.search);const e=(()=>{try{return localStorage.getItem("evergreen-quality")}catch{return null}})();if(this.forcedQuality=this.params.get("quality")||(e==="high"||e==="low"?e:null),this.forceFallback=this.params.get("fallback")==="1",this.treeScheme=this.params.get("tree")==="card"?"card":this.params.get("tree")==="needle"?"needle":this.params.get("tree")==="v4"?"v4":"v5",this.haloMode=this.params.get("ring")==="1",this.errors=[],this.health=new wx,this.fallbackMode=!1,this.photoLoaded=0,this.ready=!1,this.focusIndex=-1,this.timeScale=1,this.elapsed=0,this.realElapsed=0,this.fps=60,this.idleTime=0,this.resizePending=!0,this.hoverDirty=!1,this.pointerInside=!1,this.lastPointer={x:0,y:0},this.destroyed=!1,this.contextLost=!1,this.reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches,this.raycaster=new cp,this.ndc=new ue,this.tmpVec=new E,this.tmpVecB=new E,this.abort=new AbortController,this.onWindowError=t=>{const n=String(t.message||t.error||"unknown error");this.errors.push(n),this.health.record("window-error",{message:n.slice(0,400)})},!ZM()||this.forceFallback){this.startFallback().catch(t=>{console.error("[evergreen] static fallback failed",t),this.errors.push(String(t?.message||t)),this.ui?.showFallback?.(),this.ui?.finishLoading?.()});return}try{this.init().catch(t=>{console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)})}catch(t){console.error("[evergreen] init failed",t),this.errors.push(String(t?.message||t)),this.showFallback(t)}}get mode(){return this.fallbackMode?"fallback":this.ready?this.focusIndex>=0?"focus":this.egg&&this.egg.act!=="sealed"?"egg":"idle":this.bootMode||"boot"}get act(){return this.egg?.act??"boot"}async startFallback(e){if(this.fallbackMode){e&&console.error("[evergreen]",e);return}this.fallbackMode=!0,this.bootMode="fallback",this.stopLoop(),this.health.record("static-fallback",{error:String(e?.message||e||"WebGL unavailable")}),e&&console.warn("[evergreen]",e),this.ui=this.ui||new Ph,this.ui.setLoading(.12),this.ui.setLoadingDetail("正在准备一张可以打开的圣诞贺卡"),this.viewer=new Lh({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new Ih({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music||(this.music=new Uh({enabled:!!Qe.options.sound,volume:Qe.options.musicVolume??1,onState:t=>this.ui.setSoundState(t)})),this.chimes=this.chimes||new Dh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state);try{this.photos=await gh({deferAspect:!0,onProgress:t=>this.ui.setLoading(.18+t*.68)})}catch(t){this.errors.push(`fallback photos: ${t}`),this.photos=Fu()}this.egg={act:"open",open:!0,busy:!1,update(){},trigger(){return!1},close(){return!1}},this.ui.showStaticCard({onStar:()=>this.staticMagic(),onPhoto:t=>this.showStaticPhoto(t),onOpenLetter:()=>this.openLetter(),onToggleSound:()=>this.toggleSound()}),this.ui.setSoundState(this.music.state),this.ui.setLoading(1),this.ui.setLoadingDetail(""),this.ui.finishLoading(),this.ready=!0,this.music.tryAutoplay().catch(()=>{}),this.exposeApi()}staticMagic(){this.ui?.playStaticMagic?.(),this.chimes?.star?.(),this.music?.setScene("open",{fade:2.2})}showStaticPhoto(e){this.photos?.length&&(this.focusIndex=Math.max(0,Math.min(this.photos.length-1,Number(e)||0)),this.viewer?.show(this.focusIndex,this.photos),this.chimes?.photo?.(),this.stage?.classList.add("is-focus"))}showFallback(e){if(this.fallbackMode){this.ui?.toast?.("贺卡模式已经打开",1800);return}this.startFallback(e)}async init(){this.bootPhases={};const e=r=>{this.bootPhases[r]=Math.round(performance.now())};this._mark=e,e("start"),this.ui=new Ph,this.boot=new bx({ui:this.ui,health:this.health,marks:e}),this.boot.set(.04,"正在准备第一束灯光"),this.mobile=window.matchMedia("(pointer: coarse)").matches||window.innerWidth<780,this.adaptive=this.params.get("adaptive")!=="0",this.dprCap=this.mobile?Qe.performance.maxPixelRatioMobile:Qe.performance.maxPixelRatioDesktop,this.initialLevel=Uu({mobile:this.mobile,forced:this.forcedQuality}),this.viewer=new Lh({onPrev:()=>this.stepFocus(-1),onNext:()=>this.stepFocus(1),onClose:()=>this.closeFocus()}),this.letter=new Ih({onClose:()=>this.closeLetter(),onOpen:()=>this.chimes?.click()}),this.music=new Uh({enabled:!!Qe.options.sound,volume:Qe.options.musicVolume??1,onState:r=>this.ui.setSoundState(r)}),this.chimes=new Dh({music:this.music}),this.chimes.setEnabled(this.music.state.enabled),this.ui.setSoundState(this.music.state),this.photos=await gh({deferAspect:!0,onProgress:r=>this.boot.set(.05+r*.09,"正在整理回忆的照片")}),this.boot.set(.14,"正在搭建冬夜"),this.renderer=new ix({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.info.autoReset=!1,this.renderer.outputColorSpace=mt,this.renderer.toneMapping=pa,this.renderer.toneMappingExposure=1.16,this.renderer.setClearColor(new _e(Qe.theme.ink),1);const t=Math.max(1,this.stage.clientWidth),n=Math.max(1,this.stage.clientHeight);this.renderer.setSize(t,n,!1),this.renderer.debug.checkShaderErrors=!0,this.renderer.debug.onShaderError=(r,a,o,c)=>{const l=r.getProgramInfoLog(a)||"",h=r.getShaderInfoLog(o)||"",u=r.getShaderInfoLog(c)||"";this.health.record("shader-error",{program:String(l).slice(0,500),vertex:String(h).slice(0,500),fragment:String(u).slice(0,500)}),this.errors.push(`shader: ${String(l||h||u).slice(0,240)}`)},this.assets=new yx({renderer:this.renderer,health:this.health,retries:1,timeout:this.mobile?9e3:7e3}),e("renderer"),this.scene=new iu,this.scene.fog=new El("#0a2024",.021),this.scene.background=new _e(Qe.theme.ink),this.camera=new wn(38,t/n,.1,140),this.cameraRig=new ox(this.camera),this.cameraRig.setAspect(t/n),this.cameraRig.autoRotate=!!Qe.options.autoRotate,this.cameraRig.autoSpeed=Qe.options.idleSpeed??.035,e("preWorld"),this.post=new xx(this.renderer,this.scene,this.camera,{mobile:this.mobile,grain:this.params.get("grain")}),this.setupLights(),this.setupWorld(),e("world"),this.quality=new Mx({renderer:this.renderer,post:this.post,forced:this.forcedQuality,onLevelChange:r=>{this.post.setQuality(r),this.applySnowDensity(r),this.applyNeedleDensity(r),this.resizePending=!0}}),this.mobile=this.quality.mobile,this.quality.apply(),this.ui.bind({onClosePhoto:()=>this.closeFocus(),onCloseEgg:()=>this.exitEgg(),onToggleSound:()=>this.toggleSound(),onVolume:r=>this.music.setVolume(r),onStarKey:()=>this.illuminate(),onOpenLetter:()=>this.openLetter()}),this.bindSettings(),this.ui.setSoundState(this.music.state),this.ui.setStarKeyVisible(!1),e("quality"),this.egg=IM({star:this.star,ribbon:this.ribbon,tree:this.tree,decor:this.decor,magic:this.magic,cameraRig:this.cameraRig,ui:this.ui,chime:this.chimes,audio:this.music,reducedMotion:this.reduceMotion}),this.input=new lx(this.canvas,{onDrag:(r,a)=>{this.focusIndex<0&&this.cameraRig.drag(r,a)},onZoom:r=>{this.focusIndex<0&&this.cameraRig.zoomBy(r)},onTap:(r,a)=>this.handleTap(r,a),onPointerMove:(r,a,o,c,l)=>this.handlePointerMove(r,a,o,c,l),onPointerLeave:()=>this.handlePointerLeave(),onPointerUp:()=>{this.hoverDirty=!0}}),this.bindWindowEvents(),this.resize(),this.applySnowDensity(this.quality.level),this.applyNeedleDensity(this.quality.level),this.ui.buildA11y(this.photos,r=>this.focusPhoto(r)),this.cameraRig.update(.016,0);const s=this.compileBootShaders().finally(()=>{this.destroyed||(this.startLoop(),e("loop"))});this.clock=null,this.lastFrame=performance.now(),this.boot.set(.3,"正在准备灯光与树影"),this.finishBoot(s),e("finishBoot"),this.exposeApi()}setupLights(){this.hemi=new ip("#7fa8ad","#040d11",.78),this.scene.add(this.hemi),this.keyLight=new to("#c4d9de",1.35),this.keyLight.position.set(-5.5,10,7),this.scene.add(this.keyLight),this.treeGlow=new un("#ffb26e",7.2,13,2),this.treeGlow.position.set(0,3.9,4.8),this.scene.add(this.treeGlow),this.mobile||(this.treeTopGlow=new un("#ffc07a",4.6,8,2),this.treeTopGlow.position.set(-.4,6.5,4.2),this.scene.add(this.treeTopGlow),this.fillLight=new un("#ffd0a3",2.8,13,2),this.fillLight.position.set(3.6,2.2,6.2),this.scene.add(this.fillLight)),this.rimLight=new un("#70c9c3",5.6,16,2),this.rimLight.position.set(-5.5,4.2,-6),this.scene.add(this.rimLight),this.mobile||(this.baseGlow=new un("#ffc185",2.2,6.2,2),this.baseGlow.position.set(.9,2.35,4.2),this.scene.add(this.baseGlow),this.leftFill=new un("#b9dcd6",2.5,14,2),this.leftFill.position.set(-5.6,5.2,5.4),this.scene.add(this.leftFill)),this.moonLight=new to("#8fc6d2",.8),this.moonLight.position.set(-12,16,-18),this.scene.add(this.moonLight),this.snowRake=new to("#a9cdd5",.68),this.snowRake.position.set(-14,4,7),this.scene.add(this.snowRake)}setupWorld(){const e=this.initialLevel,t=e===3?.82:e===2?.92:1,n=this.mobile?54e3:9e4,s=Number(this.params.get("photos"));if(this.params.get("stress")==="1"&&s>this.photos.length&&s<=48){const c=this.photos.slice();this.photos=Array.from({length:s},(l,h)=>{const u=c[h%c.length];return{...u,id:`${u.id}-stress-${h+1}`,index:h,title:`${u.title} · ${String(h+1).padStart(2,"0")}`}})}this.tree=N_({scheme:this.treeScheme,density:t,needleCount:n,seed:20261225,assets:this.assets}),this.scene.add(this.tree.group),this.decor=W_(this.tree,{mobile:this.mobile}),this.scene.add(this.decor.group),this.params.get("bulblights")==="0"&&this.decor.setBulbLighting(!1),this.star=K_({touch:this.mobile}),this.scene.add(this.star.group);const r=Math.max(1,this.stage.clientWidth),a=Math.max(1,this.stage.clientHeight);this.ribbon=iM(this.photos,{preset:sl(r,a),anisotropy:this.renderer.capabilities.getMaxAnisotropy(),onPhotoReady:()=>{this.photoLoaded+=1},onPhotoError:c=>{this.errors.push(`photo ${c+1} failed to decode`),this.health.record("photo-error",{index:c,source:"ribbon-thumb"})}}),this.scene.add(this.ribbon.group);const o=e===3?.55:e===2?.8:1;this.snow=aM(o),this.scene.add(this.snow.group),this.reduceMotion&&(this.cameraRig.autoRotate=!1,this.snow.setRate(.3)),this.sky=cM(),this.scene.add(this.sky.mesh),this.scene.add(this.sky.dots),this.ground=gM({mobile:this.mobile}),this.scene.add(this.ground.group),this.winter=yM({sampleHeight:this.ground.sampleHeight}),this.winter.setViewport(r,a),this.scene.add(this.winter.group),this.environmentV5=LM({sampleHeight:this.ground.sampleHeight,mobile:this.mobile}),this.scene.add(this.environmentV5.group),this.magic=VM({topY:Mt.baseY+Mt.height+.52,baseY:.55,height:Mt.height,quality:this.initialLevel,touch:this.mobile}),this.magic.group.visible=!1,this.scene.add(this.magic.group),this.softwareRenderer=KM(this.renderer),this.environment=this.softwareRenderer?Tx():Ex(this.renderer),this.decor.setEnvironment(this.environment.texture),this.ribbon.setEnvironment(this.environment.texture),this.star.material.envMap=this.environment.texture,this.star.material.needsUpdate=!0,this.haloMode&&this.ribbon.setHaloMode(!0)}applySnowDensity(e){this.snow&&this.snow.setDensity(e===3?.55:e===2?.8:1)}applyNeedleDensity(e){if(this.tree){if(this.tree.scheme==="v5"){this.tree.setNeedleRatio(e===3?.62:e===2?.84:1);return}if(this.tree.scheme==="v4"){this.tree.setNeedleRatio(e===3?.82:e===2?.92:1);return}this.tree.scheme==="needle"&&this.tree.setNeedleRatio(e===3?.48:e===2?.74:1)}}bindWindowEvents(){const e=this.abort.signal;this.onResize=()=>{this.resizePending=!0},window.addEventListener("resize",this.onResize,{signal:e}),window.visualViewport?.addEventListener("resize",this.onResize,{signal:e}),window.addEventListener("keydown",n=>{if(this.letter?.open){n.key==="Escape"&&this.closeLetter();return}if(this.viewer?.open){n.key==="Escape"?this.closeFocus():n.key==="ArrowLeft"?this.stepFocus(-1):n.key==="ArrowRight"&&this.stepFocus(1);return}n.key==="Escape"&&(this.focusIndex>=0?this.closeFocus():this.egg&&this.egg.act!=="sealed"&&this.exitEgg())},{signal:e});const t=()=>{this.music?.state.enabled&&!this.music.state.playing&&this.music.unlock().catch(()=>{})};window.addEventListener("pointerdown",t,{signal:e,once:!0}),window.addEventListener("keydown",t,{signal:e,once:!0}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.stopLoop(),this.music?.setHidden(!0)):this.contextLost||(this.lastFrame=performance.now(),this.startLoop(),this.music?.setHidden(!1))},{signal:e}),this.canvas.addEventListener("webglcontextlost",n=>{n.preventDefault(),this.contextLost=!0,this.health.record("context-lost",{}),this.stopLoop(),this.ui?.showRecovering?.(),this.ui.toast("画面暂时中断，正在等待图形上下文恢复…",4e3),this.errors.push("webgl context lost"),clearTimeout(this.recoveryTimer),this.recoveryTimer=setTimeout(()=>{this.contextLost&&!this.fallbackMode&&this.startFallback(new Error("WebGL context did not recover")).catch(()=>{})},3200)},{signal:e}),this.canvas.addEventListener("webglcontextrestored",()=>{this.contextLost=!1,clearTimeout(this.recoveryTimer),this.lastFrame=performance.now(),this.health.record("context-restored",{}),this.ui?.hideRecovering?.();const n=this.tree?.getTextureSnapshot?.()??[];for(const r of n)if(r.map&&this.renderer?.initTexture)try{this.renderer.initTexture(r.map)}catch{}(this.renderer.compileAsync?this.renderer.compileAsync(this.scene,this.camera).catch(()=>null):Promise.resolve(null)).finally(()=>{this.health.record("context-restore-render",{textures:n.length,treeReady:this.tree?.ready?"promise":"unknown"}),this.startLoop(),this.ui.toast("画面已恢复")})},{signal:e}),window.addEventListener("error",this.onWindowError,{signal:e}),window.addEventListener("unhandledrejection",n=>{this.errors.push(`promise: ${n.reason}`),this.health.record("unhandled-rejection",{reason:String(n.reason).slice(0,400)})},{signal:e})}resize(){if(!this.renderer)return;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);if(this.lastWidth=e,this.lastHeight=t,this.renderer.setPixelRatio(this.quality?this.quality.dpr:Math.min(window.devicePixelRatio||1,this.dprCap)),this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.cameraRig.setAspect(e/t),this.post.setSize(e,t),this.ribbon){this.ribbon.setViewport(e,t);const n=sl(e,t);this.ribbon.state.preset!==n&&this.ribbon.relayout(n)}this.winter?.setViewport(e,t),_n.pixelRatio.value=this.renderer.getPixelRatio(),this.resizePending=!1}needsResize(){if(!this.renderer)return!1;const e=Math.max(1,this.stage.clientWidth),t=Math.max(1,this.stage.clientHeight);return this.resizePending||e!==this.lastWidth||t!==this.lastHeight}startLoop(){if(this.rafId||this.destroyed)return;this.lastFrame=performance.now();const e=()=>{if(this.destroyed)return;this.rafId=requestAnimationFrame(e);const t=performance.now(),n=Math.min((t-this.lastFrame)/1e3,.05);this.lastFrame=t,this.realElapsed+=n;const s=n*this.timeScale;this.elapsed+=s,_n.time.value=this.elapsed,this.fps=this.fps*.9+1/Math.max(n,.001)*.1,this.renderTick(s,n)};this.rafId=requestAnimationFrame(e)}stopLoop(){this.rafId&&cancelAnimationFrame(this.rafId),this.rafId=0}viewScale(){const e=ni.degToRad(this.camera.fov);return this.renderer.domElement.height/(2*Math.tan(e/2))}renderTick(e,t){this.needsResize()&&this.resize(),this.stepWorld(e),this.hoverDirty&&this.focusIndex<0&&this.updateHover(),this.renderer.info.reset(),this.post.render(t),this.captureInfo(),this.ready&&this.adaptive&&!this.egg.busy&&this.timeScale>0&&this.quality.tick(t)}stepWorld(e){this.cameraRig.update(e,this.elapsed);const t=this.viewScale();if(this.egg.update(e,this.elapsed,t),this.camera.userData.viewScale=t,this.star.update(this.camera,this.elapsed,e),this.decor.update(this.camera,this.renderer.domElement.height,this.egg.open?.7:0),this.ribbon.update(e,this.elapsed,this.camera),this.snow.update(e,this.camera,this.renderer.domElement.height,1),this.winter.update(e,this.elapsed),this.environmentV5.update(this.elapsed,this.camera),this.focusIndex>=0&&this.ribbon?.group.visible){const n=this.photoScreenRect(this.focusIndex);n?this.post.setFocus(!0,n.cx,n.cy,n.hx,n.hy):this.post.setFocus(!1)}else this.post.setFocus(!1);this.post.updateFocus(e),document.body.dataset.act!==this.egg.act&&(document.body.dataset.act=this.egg.act)}advance(e){this.needsResize()&&this.resize();const t=Ve(Number(e)||0,0,16),n=1/60;let s=0;for(;s<t;){const r=Math.min(n,t-s);this.elapsed+=r,_n.time.value=this.elapsed,this.realElapsed+=r,this.stepWorld(r),s+=r}this.renderer.info.reset(),this.post.render(n),this.captureInfo()}captureInfo(){const e=this.renderer.info;this.lastInfo={drawCalls:e.render.calls,triangles:e.render.triangles,points:e.render.points,lines:e.render.lines,programs:e.programs?.length??0,geometries:e.memory.geometries,textures:e.memory.textures}}handlePointerMove(e,t,n,s,r){this.pointerInside=!0,this.hoverDirty=!0,this.lastPointer.x=n,this.lastPointer.y=s,r==="mouse"&&this.cameraRig.setPointer(e,t)}handlePointerLeave(){this.pointerInside=!1,this.hoverDirty=!1,this.cameraRig.setPointer(0,0),this.ribbon.setHover(-1),this.star.setHovered(!1),this.canvas.classList.remove("is-pointing")}updateHover(){if(this.hoverDirty=!1,!this.pointerInside)return;const e=this.pick(this.lastPointer.x,this.lastPointer.y);this.star.setHovered(e?.type==="star"),e?.type==="photo"?(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(e.index)):(this.canvas.classList.add("is-pointing"),this.ribbon.setHover(-1)),e||this.canvas.classList.remove("is-pointing")}pick(e,t){if(!this.ribbon||!this.star)return null;const n=this.canvas.getBoundingClientRect();this.ndc.set((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1),this.raycaster.setFromCamera(this.ndc,this.camera),this.scene.updateMatrixWorld(!0);const s=[...this.ribbon.items.filter(a=>a.reveal>.72).map(a=>a.hit),this.star.hit],r=this.raycaster.intersectObjects(s,!1);for(const a of r){const o=a.object;let c=o,l=!0;for(;c;){if(c.visible===!1){l=!1;break}c=c.parent}if(l){if(o===this.star.hit)return{type:"star"};if(typeof o.userData.index=="number")return{type:"photo",index:o.userData.index}}}return null}handleTap(e,t){if(!this.ready)return;const n=this.pick(e,t);if(n?.type==="star"){this.toggleStar();return}if(n?.type==="photo"){this.focusPhoto(n.index);return}this.focusIndex>=0&&this.closeFocus()}toggleStar(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}if(this.egg.act==="sealed"){this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0;return}(this.egg.act==="open"||this.egg.act==="revealing")&&this.exitEgg()}}illuminate(){if(this.ready){if(this.fallbackMode){this.staticMagic();return}this.egg.act==="sealed"&&(this.haloMode&&this.ribbon.setHaloMode(!0),this.egg.trigger(),this.idleTime=0)}}focusPhoto(e){if(!this.ready)return;if(this.fallbackMode){this.showStaticPhoto(e);return}const t=this.ribbon?.items[e];if(!t||!t.loaded||this.egg.act==="sealed")return;if(this.focusIndex>=0){this.focusIndex=e,this.viewer.show(e,this.photos),this.chimes.photo();return}const n=this.cameraRig.target.clone().sub(this.camera.position).normalize(),s=this.camera.position.clone().addScaledVector(n,.82);this.cameraRig.setOverride(s,this.cameraRig.target.clone()),this.focusIndex=e,this.ribbon.setFocus(e),this.ribbon.group.visible=!1,this.tree&&(this.tree.group.visible=!1),this.decor&&(this.decor.group.visible=!1),this.star&&(this.star.group.visible=!1),this.magic&&(this.magic.group.visible=!1),this.ui.setFocusModeUI(!0),this.stage.classList.add("is-focus"),this.viewer.show(e,this.photos),this.chimes.photo(),this.canvas.classList.remove("is-pointing"),this.ribbon.setHover(-1),this.post.setFocus(!1)}stepFocus(e){this.focusIndex<0||!this.viewer?.open||(e>0?this.viewer.next():this.viewer.prev(),this.focusIndex=this.viewer.currentIndex,this.chimes.photo())}closeFocus(){this.focusIndex<0&&!this.viewer?.open||(this.viewer?.close(),this.ribbon?.setFocus(-1),this.ribbon&&(this.ribbon.group.visible=!0),this.tree&&(this.tree.group.visible=!0),this.decor&&(this.decor.group.visible=!0),this.star&&(this.star.group.visible=!0),this.magic&&(this.magic.group.visible=!!(this.egg&&this.egg.act!=="sealed")),this.ui?.setFocusModeUI(!1),this.stage?.classList.remove("is-focus"),this.cameraRig?.clearOverride(),this.focusIndex=-1,this.idleTime=0,this.chimes?.click(),this.post?.setFocus(!1),!this.fallbackMode&&this.egg&&this.egg.act!=="sealed"&&(this.cameraRig.radiusGoal=Math.min(19.5,this.cameraRig.baseRadius*1.07),this.cameraRig.phiGoal=this.cameraRig.basePhi+.015))}bindSettings(){const e=document.getElementById("settings-toggle"),t=document.getElementById("settings-menu");if(!e||!t)return;const n=()=>{t.hidden=!0,e.setAttribute("aria-expanded","false")},s=()=>{for(const r of t.querySelectorAll("[data-quality]")){const a=Number(r.dataset.quality)==="high"?1:3;r.classList.toggle("is-active",this.quality?.level===a)}};e.addEventListener("click",r=>{r.stopPropagation();const a=t.hidden;t.hidden=!a,e.setAttribute("aria-expanded",String(a)),a&&s()},{signal:this.abort.signal}),t.addEventListener("click",r=>{const a=r.target.closest("[data-quality]");if(a){const o=a.dataset.quality==="high"?1:3;this.quality?.setUserLevel(o);try{localStorage.setItem("evergreen-quality",a.dataset.quality)}catch{}s(),this.chimes?.click(),this.ui?.toast?.(o===1?"已切换到高清模式":"已切换到流畅模式",1600),n();return}if(r.target.closest("[data-compat]")){const o=new URL(window.location.href);o.searchParams.set("fallback","1"),o.searchParams.delete("quality"),window.location.href=o.toString()}},{signal:this.abort.signal}),document.addEventListener("click",r=>{r.target.closest(".settings")||n()},{signal:this.abort.signal}),document.addEventListener("keydown",r=>{r.key==="Escape"&&n()},{signal:this.abort.signal})}openLetter(){this.letter?.enabled&&(!this.fallbackMode&&this.egg?.act==="sealed"||((this.viewer?.open||this.focusIndex>=0)&&this.closeFocus(),this.quality?.setLocked(!0),this.stage?.classList.add("is-letter"),this.letter.show(),this.chimes?.click()))}closeLetter(){this.letter?.close(),this.quality?.setLocked(!1),this.stage?.classList.remove("is-letter"),this.chimes?.click()}getPhotoPose(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.photos[e],s=new E;t.group.getWorldDirection(s),s.lengthSq()<1e-6&&s.set(0,0,1),s.normalize();const r=t.group.getWorldPosition(new E),a=this.camera.position.clone().sub(r);return s.dot(a)<0&&s.negate(),{index:e,position:r,normal:s,title:n?.title||Qe.defaultPhotoTitle,date:n?.date||"",note:n?.note||"",width:t.width,height:t.height}}exitEgg(){!this.egg||this.egg.act==="sealed"||(this.focusIndex>=0&&this.closeFocus(),this.egg.close(),this.idleTime=0,this.ribbon?.setHaloMode(!1))}async toggleSound(){if(this.music.state.playing){this.music.disable(),this.chimes.setEnabled(!1),this.ui.toast("声音已关闭",1600);return}this.chimes.setEnabled(!0),await this.music.enable()?(this.chimes.click(),this.ui.toast("声音已开启",1600)):this.ui.toast("浏览器还在等待一次点击，再试一次即可",2400)}photoScreenPosition(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();return this.tmpVec.setFromMatrixPosition(t.group.matrixWorld),this.tmpVec.project(this.camera),{x:n.left+(this.tmpVec.x*.5+.5)*n.width,y:n.top+(-this.tmpVec.y*.5+.5)*n.height,visible:this.tmpVec.z<1&&t.group.visible&&t.group.scale.x>.1&&t.reveal>.72&&t.opacity>.2,reveal:t.reveal,opacity:t.opacity,width:t.width,height:t.height}}photoScreenRect(e){const t=this.ribbon?.items[e];if(!t)return null;const n=this.canvas.getBoundingClientRect();if(n.width<1||n.height<1)return null;this.scene.updateMatrixWorld(!0),this.camera.updateMatrixWorld();const s=t.width*.56,r=t.height*.6,a=[[-s,-r],[s,-r],[s,r],[-s,r]];let o=1/0,c=1/0,l=-1/0,h=-1/0;for(const[d,f]of a){this.tmpVec.set(d,f,.05).applyMatrix4(t.group.matrixWorld).project(this.camera);const m=this.tmpVec.x*.5+.5,v=-this.tmpVec.y*.5+.5;o=Math.min(o,m),l=Math.max(l,m),c=Math.min(c,v),h=Math.max(h,v)}const u=.025;return{cx:(o+l)*.5,cy:(c+h)*.5,hx:(l-o)*.5+u,hy:(h-c)*.5+u}}async finishBoot(e=Promise.resolve(null)){const t=this.tree?.ready||this.tree?.texturePromise||Promise.resolve(!0);await this.boot.wait(t,{timeout:this.mobile?6500:6e3,label:"正在展开树冠",weight:.34}),await this.boot.wait(e,{timeout:this.mobile?4200:6500,label:"正在点亮灯饰",weight:.22}),await this.boot.wait(this.waitForFirstFrame(),{timeout:3500,label:"正在调整最后一束光",weight:.12}),this.boot.finish("圣诞夜准备好了"),this.ready=!0,this.ui.finishLoading(),this.ui.setStarKeyVisible(!0),this.ui.setHint(Qe.star?.hint||$M),this.ui.setFocusModeUI(!1),this.scheduleMagicPrecompile(),this.music.tryAutoplay().catch(()=>{}),this.ui.setSoundState(this.music.state),this.reduceMotion?(this.cameraRig.radius=this.cameraRig.baseRadius,this.cameraRig.phi=this.cameraRig.basePhi,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi):(this.cameraRig.radius=this.cameraRig.baseRadius*1.16,this.cameraRig.phi=1.41,this.cameraRig.theta=this.cameraRig.theta+.28,this.cameraRig.thetaGoal=this.cameraRig.theta-.28,this.cameraRig.radiusGoal=this.cameraRig.baseRadius,this.cameraRig.phiGoal=this.cameraRig.basePhi)}waitForFirstFrame(e=3500){return new Promise(t=>{const n=performance.now(),s=()=>{if((this.lastInfo?.drawCalls||0)>0&&(this.lastInfo?.triangles||0)>0){this.health.record("first-frame",{drawCalls:this.lastInfo.drawCalls,triangles:this.lastInfo.triangles,textures:this.lastInfo.textures,programs:this.lastInfo.programs}),t(!0);return}if(performance.now()-n>e){this.health.record("first-frame-timeout",{timeout:e}),t(!1);return}requestAnimationFrame(s)};s()})}async compileBootShaders(){if(!this.renderer?.compileAsync)return!0;await Promise.race([Promise.resolve(this.tree?.ready).catch(()=>null),new Promise(r=>setTimeout(r,this.mobile?6e3:7e3))]);const e=[];for(const r of[this.ribbon?.group,this.magic?.group])r?.parent===this.scene&&(this.scene.remove(r),e.push(r));const t=this.renderer.getRenderTarget(),n=this.post?.composer?.renderTarget1??null;n&&this.renderer.setRenderTarget(n);const s=performance.now();try{if(this.params.get("shaderfail")==="1")throw new Error("injected shader compile failure");await this.renderer.compileAsync(this.scene,this.camera),this.health.record("shader-compiled",{group:"core-scene",ms:Math.round(performance.now()-s),programs:this.renderer.info.programs?.length??0}),await this.warmGroupTextures(this.scene,"core-scene")}catch(r){this.health.record("shader-compile-error",{group:"core-scene",error:String(r?.message||r)})}finally{this.renderer.setRenderTarget(t);for(const r of e)this.scene.add(r)}return this.params.get("prof")==="1"&&(this.health.record("program-keys-boot",{keys:(this.renderer.info.programs??[]).map(r=>String(r.cacheKey))}),this._bootMaterialKeys=new Map,this.scene.traverse(r=>{const a=Array.isArray(r.material)?r.material:[r.material];for(const o of a){if(!o)continue;const c=this.renderer.properties.get(o).currentProgram;c&&this._bootMaterialKeys.set(o.uuid,{object:r.name||r.type,key:String(c.cacheKey),version:o.version,hasMap:!!o.map,type:o.type})}})),!0}async warmGroupTextures(e,t=""){if(!this.renderer?.initTexture)return;const n=new Set,s=o=>{o?.isTexture&&o.image&&n.add(o)};if(e.traverse(o=>{const c=Array.isArray(o.material)?o.material:[o.material];for(const l of c)if(l){for(const h of["map","alphaMap","emissiveMap","normalMap","roughnessMap","metalnessMap","bumpMap","aoMap","envMap","lightMap"])s(l[h]);if(l.uniforms)for(const h of Object.values(l.uniforms))h?.value?.isTexture&&s(h.value)}}),!n.size)return;const r=performance.now();let a=0;for(const o of n){try{this.renderer.initTexture(o)}catch{}a+=1,a%4===0&&await new Promise(c=>requestAnimationFrame(c))}this.health.record("textures-warmed",{group:t,count:n.size,ms:Math.round(performance.now()-r)})}scheduleMagicPrecompile(){if(!this.renderer?.compileAsync||!this.magic)return;const e=setTimeout(async()=>{if(this.disposed)return;if(this.ribbon?.group){const n=performance.now();try{await this.renderer.compileAsync(this.ribbon.group,this.camera,this.scene),await this.warmGroupTextures(this.ribbon.group,"ribbon-deferred"),this.health.record("ribbon-precompiled",{ms:Math.round(performance.now()-n),programs:this.renderer.info.programs?.length??0})}catch{this.health.record("ribbon-precompile-skipped",{ms:Math.round(performance.now()-n)})}}if(this.disposed||this.magic.active)return;this.magic.group.visible=!0;const t=performance.now();this.renderer.compileAsync(this.magic.group,this.camera,this.scene).then(()=>this.warmGroupTextures(this.magic.group,"magic-deferred")).catch(()=>null).finally(()=>{this.magic?.active||(this.magic.group.visible=!1),this.health.record("magic-precompiled",{ms:Math.round(performance.now()-t),programs:this.renderer.info.programs?.length??0})})},1600);this.timers?.add?.(e),this.magicPrecompileTimer=e}waitForPhotos(e=15e3){return new Promise(t=>{const n=performance.now(),s=()=>{const r=this.photos.length?this.photoLoaded/this.photos.length:1;if(this.ui.setLoading(.3+r*.62),this.photoLoaded>=this.photos.length||performance.now()-n>e){t();return}setTimeout(s,80)};s()})}stats(){const e=this.lastInfo||{};return{ready:this.ready,mode:this.mode,act:this.act,camera:this.camera?this.camera.position.toArray().map(t=>Number(t.toFixed(2))):null,fps:Number(this.fps.toFixed(1)),drawCalls:e.drawCalls??0,triangles:e.triangles??0,points:e.points??0,lines:e.lines??0,geometries:e.geometries??0,textures:e.textures??0,programs:e.programs??0,lights:(()=>{let t=0,n=0;return this.scene?.traverse(s=>{s.isLight&&s.visible&&(t+=1,s.isPointLight&&(n+=1))}),{total:t,point:n}})(),dpr:this.renderer?.getPixelRatio()??0,size:[this.renderer?.domElement.width??0,this.renderer?.domElement.height??0],canvasCss:this.renderer?[this.renderer.domElement.clientWidth,this.renderer.domElement.clientHeight]:null,qualityInfo:this.quality?.snapshot?.()??null,forest:this.environmentV5?.getForestState?.()??null,photos:this.photos?.length??0,loaded:this.photoLoaded,photoAspects:this.photos?.map(t=>Number(Number(t.aspect).toFixed(3)))??[],visiblePhotos:this.ribbon?.visibleCount??0,revealed:this.ribbon?.revealed??!1,needles:this.tree?.needleCount??0,treeScheme:this.tree?.scheme??"",halo:!!this.haloMode,quality:this.quality?.level??0,software:!!this.softwareRenderer,music:this.music?.state??null,musicContext:this.music?.contextState??"none",bootPhases:this.bootPhases||null,assets:this.assets?.snapshot?.()??null,health:this.health?.snapshot?.()??null,treeTextures:this.tree?.getTextureSnapshot?.()??null,loading:{progress:this.boot?.progress??null,detail:this.boot?.detail??"",visible:!this.ui?.el?.loading?.classList.contains("is-done")},errors:this.errors.slice(),heapMB:performance.memory&&performance.memory.usedJSHeapSize?Math.round(performance.memory.usedJSHeapSize/1048576):null}}exposeApi(){const e=this;window.__evergreen={app:e,get ready(){return e.ready},get mode(){return e.mode},get act(){return e.act},get focusIndex(){return e.focusIndex},stats:()=>e.stats(),focusPhoto:t=>e.focusPhoto(t),closeFocus:()=>e.closeFocus(),nextPhoto:()=>e.stepFocus(1),prevPhoto:()=>e.stepFocus(-1),toggleSound:()=>e.toggleSound(),setSound:async t=>t?e.music.enable():(e.music.disable(),!1),setVolume:t=>e.music.setVolume(t),musicState:()=>e.music?.debugState(),captureStream:()=>e.music?.captureStream??null,openLetter:()=>e.openLetter(),closeLetter:()=>e.closeLetter(),triggerStar:()=>e.toggleStar(),enterEgg:()=>e.illuminate(),exitEgg:()=>e.exitEgg(),photoScreenPosition:t=>e.photoScreenPosition(t),setQuality:t=>{e.quality&&(e.quality.level=Ve(Number(t)||1,1,3),e.quality.apply())},freeze:()=>{e.timeScale=0},unfreeze:()=>{e.timeScale=1},setTimeScale:t=>{e.timeScale=Number(t)||0},advance:t=>e.advance(t),hoverPhoto:t=>e.ribbon?.setHover(t),setHalo:t=>{e.haloMode=!!t,e.ribbon?.setHaloMode(e.haloMode)},resetCamera:()=>{e.cameraRig&&(e.cameraRig.clearOverride(),e.cameraRig.thetaGoal=.22,e.cameraRig.radiusGoal=e.cameraRig.baseRadius,e.cameraRig.phiGoal=e.cameraRig.basePhi)},setView:(t={})=>{const n=e.cameraRig;n&&(n.autoRotate=!1,n.clearOverride(),Number.isFinite(t.theta)&&(n.theta=n.thetaGoal=t.theta),Number.isFinite(t.radius)&&(n.radius=n.radiusGoal=t.radius),Number.isFinite(t.phi)&&(n.phi=n.phiGoal=t.phi),Number.isFinite(t.targetY)&&(n.target.y=t.targetY),Number.isFinite(t.targetX)&&(n.target.x=t.targetX),Number.isFinite(t.targetZ)&&(n.target.z=t.targetZ),Number.isFinite(t.fov)&&(n.fov=n.fovGoal=t.fov))},errors:e.errors}}destroy(){this.destroyed||(this.destroyed=!0,this.stopLoop(),this.abort.abort(),this.magicPrecompileTimer&&clearTimeout(this.magicPrecompileTimer),this.input?.destroy(),this.ribbon?.dispose(),this.tree?.dispose(),this.decor?.dispose(),this.star?.dispose(),this.magic?.dispose(),this.snow?.dispose(),this.sky?.dispose(),this.ground?.dispose(),this.winter?.dispose(),this.environmentV5?.dispose(),this.environment?.dispose(),this.post?.dispose(),this.viewer?.destroy(),this.letter?.destroy(),this.chimes?.dispose(),this.music?.dispose(),this.ui?.destroy(),this.renderer?.dispose(),this.renderer?.forceContextLoss?.())}}const Fh="8.0.0";function QM(i){return/MicroMessenger/i.test(i)?"WeChat":/Edg\//i.test(i)?"Edge":/Chrome\//i.test(i)?"Chrome":/Safari\//i.test(i)&&!/Chrome/i.test(i)?"Safari":/Firefox\//i.test(i)?"Firefox":"Unknown"}function Oh(){try{const i=document.createElement("canvas"),e=i.getContext("webgl2")||i.getContext("webgl")||i.getContext("experimental-webgl");if(!e)return{supported:!1,version:0};const t=e.getExtension("WEBGL_debug_renderer_info");return{supported:!0,version:e instanceof WebGL2RenderingContext?2:1,vendor:t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):e.getParameter(e.VENDOR),renderer:t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER),maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),maxRenderbufferSize:e.getParameter(e.MAX_RENDERBUFFER_SIZE)}}catch(i){return{supported:!1,version:0,error:String(i)}}}function jM(){try{return performance.getEntriesByType("resource").map(e=>({name:e.name.split("/").pop()?.split("?")[0]||"",type:e.initiatorType,ms:Math.round(e.duration),bytes:e.transferSize||0,status:e.responseStatus||null})).filter(e=>/\.(js|css|png|jpg|webp|m4a|woff2?|html)$/i.test(e.name)||e.bytes>0)}catch{return[]}}function e1(){try{const i=performance.getEntriesByType("navigation")[0];return i?{ttfbMs:Math.round(i.responseStart),htmlMs:Math.round(i.responseEnd),domReadyMs:Math.round(i.domContentLoadedEventEnd),loadMs:Math.round(i.loadEventEnd),transferBytes:i.transferSize||0}:null}catch{return null}}function t1(){if(new URLSearchParams(window.location.search).get("diag")!=="1")return null;const e=[];window.addEventListener("error",m=>{e.push({type:"error",message:String(m.message||m.error||"").slice(0,500),source:m.filename?String(m.filename).split("/").pop():"",line:m.lineno||null})}),window.addEventListener("unhandledrejection",m=>{e.push({type:"rejection",message:String(m.reason||"").slice(0,500)})});const t=document.createElement("section");t.className="diag",t.id="diag",t.setAttribute("role","dialog"),t.setAttribute("aria-label","长夜常青 V8 诊断报告"),t.innerHTML=`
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
  `,document.body.appendChild(t);const n=t.querySelector("#diag-output"),s=t.querySelector(".diag-close"),r=t.querySelector(".diag-refresh"),a=t.querySelector(".diag-copy"),o=t.querySelector(".diag-download");let c=null;function l(){const m=window.__evergreen?.app,v=m?.stats?.()||{},p=m?.renderer?.domElement||document.getElementById("scene"),g=m?.quality?.snapshot?.()||null;let _=null;try{const M=m?.renderer?.getContext?.();if(M){const y=M.getExtension("WEBGL_debug_renderer_info");_={vendor:y?M.getParameter(y.UNMASKED_VENDOR_WEBGL):M.getParameter(M.VENDOR),renderer:y?M.getParameter(y.UNMASKED_RENDERER_WEBGL):M.getParameter(M.RENDERER),version:M.getParameter(M.VERSION),shading:M.getParameter(M.SHADING_LANGUAGE_VERSION),maxTextureSize:M.getParameter(M.MAX_TEXTURE_SIZE),contextLost:M.isContextLost()}}}catch(M){_={error:String(M)}}return{version:Fh,generatedAt:new Date().toISOString(),url:location.href.split("?")[0],mode:window.__evergreen?.mode||(m?m.mode:"app-not-started"),ready:!!window.__evergreen?.ready,failureLayer:m?v.health?.contextLostCount?"graphics-context":v.software?"software-renderer":"none-detected":"page-startup",userAgent:navigator.userAgent,browser:QM(navigator.userAgent),isWeChat:/MicroMessenger/i.test(navigator.userAgent),language:navigator.language,online:navigator.onLine,screen:{dpr:window.devicePixelRatio||1,viewport:[window.innerWidth,window.innerHeight],canvasCss:p?[p.clientWidth,p.clientHeight]:null,canvasBuffer:p?[p.width,p.height]:null,rendererPixelRatio:m?.renderer?.getPixelRatio?.()??null},webgl:_||Oh(),quality:g,scene:m?{fps:v.fps,drawCalls:v.drawCalls,triangles:v.triangles,points:v.points,textures:v.textures,programs:v.programs,geometries:v.geometries,treeScheme:v.treeScheme,dpr:v.dpr,size:v.size}:null,forest:m?.environmentV5?.getForestState?.()||null,treeTextures:m?.tree?.getTextureSnapshot?.()||null,assets:m?.assets?.snapshot?.()||null,audio:v.music||m?.music?.state||null,boot:{phases:m?.bootPhases||null,firstFrameAt:v.health?.firstFrameAt??null,loading:v.loading||null},health:v.health||null,navigation:e1(),resources:jM(),errors:[...e||[],...v.errors||[]].slice(-30),privacy:"No photo bytes, letter text, location or account identifiers included."}}function h(){try{c=l(),n.textContent=JSON.stringify(c,null,2)}catch(m){n.textContent=JSON.stringify({version:Fh,generatedAt:new Date().toISOString(),fatal:String(m),userAgent:navigator.userAgent,webgl:Oh()},null,2)}}async function u(){const m=n.textContent||"";try{await navigator.clipboard.writeText(m),a.textContent="已复制"}catch{const v=document.createElement("textarea");v.value=m,v.style.position="fixed",v.style.opacity="0",document.body.appendChild(v),v.select(),document.execCommand("copy"),v.remove(),a.textContent="已复制"}setTimeout(()=>{a.textContent="复制报告"},1800)}function d(){const m=new Blob([n.textContent||""],{type:"application/json"}),v=URL.createObjectURL(m),p=document.createElement("a");p.href=v,p.download=`evergreen-v8-diag-${new Date().toISOString().slice(0,19).replace(/[:T]/g,"-")}.json`,p.click(),setTimeout(()=>URL.revokeObjectURL(v),1e3)}s.addEventListener("click",()=>{t.classList.add("is-hidden")}),r.addEventListener("click",h),a.addEventListener("click",u),o.addEventListener("click",d),h();const f=window.setInterval(h,1500);return window.addEventListener("pagehide",()=>window.clearInterval(f),{once:!0}),{refresh:h,get report(){return c}}}t1();function Bh(){try{const i=new JM}catch(i){console.error("[evergreen] failed to start",i);const e=document.getElementById("fallback"),t=document.getElementById("loading");e&&(e.hidden=!1),t&&t.classList.add("is-done")}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Bh,{once:!0}):Bh();
